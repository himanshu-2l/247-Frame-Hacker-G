# Design & Architecture — HH Goa 2026 Card Generator

## Differentiators (why this isn't a generic frame-slapper)

1. **Face-aware auto-crop.** Off-center/portrait/landscape photos are auto-composed using
   lightweight client-side face detection instead of naive `object-fit: cover`. This is the single
   biggest thing that separates a polished result from a badly-cropped face half out of frame.
2. **Dynamic OG image per card.** Every generated card gets a shareable URL
   (`/card/[encodedState]`) whose Open Graph image is rendered server-side (Vercel Edge, `@vercel/og`)
   to match the actual card — not a static banner. This is the exact requirement most rushed
   entries will fumble.
3. **Instant "Builder Title" generator.** Deterministic word-bank template
   (`{adjective} {stack-flavored noun}` e.g. "Caffeinated Full-Stack Alchemist") keyed off the
   stack/role input — zero latency, no API call, but feels personalized and fun, which drives shares.

## Tech stack

- **Framework:** Next.js 14 (App Router), deployed on Vercel.
- **Styling:** Tailwind CSS.
- **Rendering engine:** native HTML5 Canvas API (NOT html2canvas/dom-to-image — those are slower
  and less pixel-accurate for a fixed-design card).
- **HEIC support:** `heic2any` (client-side conversion to JPEG before drawing to canvas).
- **Face detection:** `@vladmandic/face-api` (tiny model, ~1-2MB, runs client-side, fast enough for
  "a few seconds" budget) OR MediaPipe Tasks Vision face detector — pick whichever installs faster
  in your environment; face-api is simpler to wire up.
- **OG image generation:** `@vercel/og` in a Next.js Edge Route (`/api/og`), reading card state from
  URL search params.
- **State passing:** encode {name, role, builderTitle, photo-reference} as a compact base64/URL param
  string. NOTE: raw photo bytes are too large for a URL — see "Photo handling for OG" below.
- **Download:** `canvas.toBlob()` → `URL.createObjectURL()` → anchor `download` attribute. Real file,
  works on mobile Safari and Chrome.
- **Share to X:** `https://twitter.com/intent/tweet?text=...&url=...&hashtags=FrameInGoa`

## Photo handling for OG previews (the tricky part)

The X link-preview crawler cannot execute client-side canvas — it needs a server-renderable image.
Two viable approaches, pick based on time budget:

- **Fast path (recommended given deadline):** On "Share to X," upload the final canvas PNG (already
  rendered client-side) to a throwaway object store (Vercel Blob, or even a free image host like
  imgur's anonymous API) to get a public URL, then use THAT url directly as the shared image via
  Twitter's image-attach intent, or embed it as the `og:image` on a tiny per-card page
  (`/card/[id]`) that just points `og:image` at the uploaded blob URL. This avoids re-implementing
  the whole card design in `@vercel/og`.
- **Pure edge-render path (more "impressive" but more work):** Encode all card fields (not the
  photo bytes) in the URL, require the user's photo to also be uploaded to Vercel Blob at generation
  time (small, fast), then `@vercel/og` fetches the blob URL and re-composites the full card
  server-side as the OG image. This guarantees the OG image is pixel-identical to the client render.

Given the deadline, **do the fast path first** (upload rendered PNG to Vercel Blob → point og:image
at it). Only attempt the pure edge-render path if there's time left after everything else works.

## Data flow

```
1. User lands on / → sees upload zone + (Format B) fields for name/role
2. On file select:
   - If HEIC → convert to JPEG via heic2any
   - Run face-api detection → get bounding box → compute smart crop rect
3. User fills name + stack/role (Format B) → builderTitle auto-generated from role (live preview)
4. Canvas render pipeline runs (client-side, <2s):
   a. Draw background/brand template (pre-made PNG/SVG assets)
   b. Draw cropped+positioned photo into the designated photo slot
   c. Draw text fields (name, role, builderTitle) with brand typography
   d. Draw HH Goa 2026 branding elements (logo, event date, frame border)
5. Result shown as <canvas> preview instantly
6. Download button → canvas.toBlob() → download PNG
7. Share button:
   a. canvas.toBlob() → upload to Vercel Blob → get public URL
   b. Create/update a minimal /card/[id] page with og:image = that URL
   c. Open twitter intent URL with text + #FrameInGoa + link to /card/[id]
```

## Visual brand system (fill in once you have HH Goa 2026 brand assets)

- Primary color(s): [pull from event branding — goa/hackerhouse palette]
- Logo: place as a fixed-position asset baked into the canvas template, not a floating overlay
- Typography: pick 1 display font (for name/title) + 1 body font (for role), load via `next/font`
- Card dimensions: Format B → 1200x1500 (portrait, good for both X post and story reshare);
  Format A → 1200x1200 (square, safe for circular PFP crop — keep subject centered within the
  inner ~85% safe zone since X crops PFPs to a circle)

## Mobile considerations

- Upload input: `<input type="file" accept="image/*" capture="environment">` to allow direct camera
  capture as well as gallery pick
- Canvas render must be tested on actual mobile Safari (iOS canvas/blob quirks are common)
- Keep total JS bundle lean — face-api model should lazy-load only after a photo is selected, not
  on initial page load, to protect the <2s load budget
