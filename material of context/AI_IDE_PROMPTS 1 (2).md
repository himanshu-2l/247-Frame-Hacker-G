# AI IDE Build Prompts — HH Goa 2026 Card Generator

Use these in order in Cursor / Claude Code / Windsurf. Paste `requirements.md`, `design.md`, and
`context.md` into the project root first (or attach them to the IDE's context) so every prompt
below can reference them.

---

## Prompt 1 — Scaffold the project

```
Read requirements.md, design.md, and context.md in this repo before doing anything.

Scaffold a new Next.js 14 App Router project with TypeScript and Tailwind CSS for the HH Goa 2026
Builder ID Card Generator described in those files. Set up:
- /app/page.tsx — landing page with upload zone + form fields (name, stack/role)
- /app/card/[id]/page.tsx — placeholder dynamic page for shareable card links
- /app/api/og/route.tsx — placeholder Edge route for OG image generation
- Install and configure: heic2any, @vladmandic/face-api (or an equivalent lightweight
  client-side face detection lib — pick the one that installs cleanly), @vercel/og
- Basic Tailwind setup with a placeholder brand color palette (I'll swap in real HH Goa colors
  later)

Keep it minimal and working — no filler content, no extra pages. Confirm it builds and runs before
moving on.
```

---

## Prompt 2 — Upload + HEIC handling + face-aware smart crop

```
Implement the photo upload flow on the landing page per design.md's "Data flow" section, steps 1-2:

1. File input that accepts image/*, with capture="environment" so mobile users can use their camera
   directly, not just the gallery.
2. If the uploaded file is HEIC/HEIF (check by mime type or extension), convert it client-side to a
   JPEG blob using heic2any before doing anything else with it.
3. Load the image into an offscreen <img> or ImageBitmap, run face detection on it, and compute a
   "smart crop rect" that centers the detected face (or the geometric center if no face is found)
   within the target card photo-slot aspect ratio. Handle portrait, landscape, and square inputs —
   don't assume the input matches the output aspect ratio.
4. Show a live preview of the cropped photo before the user proceeds, so they can see what will be
   used.

Write this as a reusable hook or utility (e.g. usePhotoProcessor or lib/smartCrop.ts) so it can be
called from both Format B (ID card) and later Format A (PFP frame) without duplicating logic.

Test with at least: a landscape photo, a portrait photo with the subject off to one side, and a
square photo, and confirm the crop keeps the face inside the frame in all three cases.
```

---

## Prompt 3 — Canvas render pipeline for the ID card

```
Implement the canvas-based card renderer per design.md's data flow steps 3-4:

- Card dimensions: 1200x1500 (portrait), per design.md's "Visual brand system" section.
- Draw order: brand background/template first, then the smart-cropped photo into its designated
  slot, then text fields (name, stack/role, and an auto-generated "builder title") on top, then any
  border/logo/branding elements last so they're never occluded by the photo.
- Implement the "builder title" generator as a pure function: takes the stack/role string, returns
  a punchy generated title by combining a word bank of adjectives + role-flavored nouns
  deterministically (no API call, must be instant). Example style: "Caffeinated Full-Stack
  Alchemist". Put this in lib/builderTitle.ts so it's easy to reskin with real word banks later.
- Render should complete and show a preview within ~1-2 seconds of the user submitting the form —
  no artificial loading states.
- For now use placeholder brand assets (solid color background, simple border, placeholder logo
  text) — I'll swap in real HH Goa 2026 assets once I have them, so keep the template drawing code
  isolated in one function (e.g. drawBrandTemplate(ctx)) that's easy to replace.

Show the rendered canvas as a live preview on the page after generation.
```

---

## Prompt 4 — Download + Share to X flow

```
Implement the download and share flow per design.md's data flow steps 6-7 and requirements.md's
"Working share flow" requirement:

1. Download button: canvas.toBlob() → object URL → trigger a real file download (PNG), works on
   both desktop and mobile browsers including iOS Safari.
2. Share to X button, "fast path" from design.md:
   a. Convert the canvas to a blob and upload it somewhere with a public URL. Use Vercel Blob if
      configured; otherwise stub this with a TODO and a clear comment on what needs to be wired up,
      and use a local/mock URL for now so the rest of the flow can be tested.
   b. Create or update the /card/[id] page so its og:image meta tag points at that uploaded image
      URL (use Next.js generateMetadata for dynamic OG tags on that route).
   c. Open a Twitter/X intent URL (https://twitter.com/intent/tweet) with a pre-filled caption
      mentioning HH Goa 2026, the #FrameInGoa hashtag, and a link to the /card/[id] page.

Make sure both buttons work end-to-end in a local test even with placeholder image hosting, and
leave clear TODOs anywhere real credentials/config (like a Vercel Blob token) are needed.
```

---

## Prompt 5 — Mobile polish + final QA pass

```
Do a mobile-focused polish pass against requirements.md's "Definition of done" checklist:

- Verify touch targets and layout on a narrow viewport (375px width)
- Confirm the face-api/detection model lazy-loads only after a photo is selected, not on initial
  page load (check design.md's mobile considerations section)
- Confirm upload works for jpg, png, and a HEIC test file
- Confirm the whole flow (upload → fields → generate → download/share) works with zero page
  reloads and no login/signup step anywhere
- Add basic error handling: what happens if face detection fails, if the file isn't an image, if
  the upload is huge — should degrade gracefully, never hard-crash the page

Then walk through requirements.md's Definition of done checklist item by item and report which
items are done vs still open.
```

---

## Notes for Himanshu while running these

- Prompt 1 and 2 can run back to back with minimal supervision. Watch Prompt 2's output closely —
  face detection library setup is the most likely thing to need manual fixing (wrong model path,
  wrong import).
- Before Prompt 4, decide whether you actually have time to wire up Vercel Blob (needs a Vercel
  account + `BLOB_READ_WRITE_TOKEN`). If not, tell the IDE to keep the mock/local URL and you'll
  submit with a slightly weaker OG preview rather than lose time here — a working download + a
  correctly-captioned tweet intent still satisfies most of the requirement even if the OG image
  step isn't perfect.
- Swap in real HH Goa 2026 brand assets (logo, colors, any official template) as early as you get
  them — the "on-brand" requirement is graded visually and is cheap to fix once the pipeline works.
- Deploy to Vercel early and often (`vercel --prod` or push to a connected repo) so you always have
  a live link to submit even if you run out of time for later polish steps.
