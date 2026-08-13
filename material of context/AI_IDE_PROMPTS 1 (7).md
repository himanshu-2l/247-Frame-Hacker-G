# HH Goa 2026 — Frame / ID Card Generator — Requirements

## Deadline
11:59 PM, 13 Aug 2026 (SAME DAY). No login wall, no signup gate, must work start-to-finish in one pass.

## What we're building
**Primary: Format B — Builder ID Card.** Upload photo + name + stack/role → generates a branded
event badge image → download + Share to X.

**Stretch: Format A — PFP Frame.** Same pipeline minus the text fields, output is square/circle-safe
for use as an X profile photo.

## Functional requirements (from brief — non-negotiable)

1. Upload a photo — accept jpg, png, HEIC (iPhone). HEIC must be converted client-side to a
   canvas-drawable format before rendering.
2. (Format B) Collect: name, stack/role, and derive a "builder title" (see design.md).
3. Generate final graphic near-instantly (target: under 2s from upload to preview, no spinner-heavy UX).
4. Handle real photos: portrait, landscape, off-center subject, arbitrary aspect ratio. Do NOT assume
   the user pre-cropped. Use face-detection-driven auto-crop (see design.md) so the subject is
   centered regardless of input shape.
5. On-brand: must be visually unmistakable as HH Goa 2026 — not "logo pasted on a rectangle."
6. Output must be a real downloadable image file (PNG), not a canvas-only render that disappears
   on refresh.
7. Share to X: pre-filled tweet intent with caption + `#FrameInGoa` hashtag, and the link preview
   (OG image) must show the ACTUAL generated card, not a static/default thumbnail.
8. Mobile-first: majority of users are on phones. Upload via camera roll AND live camera capture
   should both work. Touch targets, layout, and file size all need to respect mobile constraints.

## Non-functional requirements

- No backend database required for MVP — card state can be encoded in the URL (see design.md) so
  OG generation is stateless.
- No auth, no gated flow.
- Must survive a live judge test: upload a random photo from their own phone, get a working,
  on-brand, downloadable, shareable result — first try.
- Performance budget: initial page load < 2s on 4G, image generation < 2s after form submit.

## Out of scope for MVP (cut if short on time)

- User accounts / saved history
- Analytics dashboard
- Format A, unless Format B ships with time to spare
- Server-side image storage (use URL-encoded state + edge-rendered OG instead)
- LLM-generated builder titles (use deterministic template engine first; upgrade only if time allows)

## Definition of done (submission checklist)

- [ ] Live URL works with zero setup for a fresh visitor
- [ ] Upload works for jpg/png/HEIC, portrait and landscape
- [ ] Off-center / cropped photos still render a well-composed card
- [ ] Download produces a real PNG file
- [ ] "Share to X" opens a pre-filled tweet with caption + #FrameInGoa
- [ ] Pasting the share link elsewhere shows the actual card as the preview image (test via
      https://cards-dev.twitter.com/validator or a WhatsApp/Slack paste)
- [ ] Works on a phone browser (test on your own device before submitting)
- [ ] Submit live link at https://forms.gle/jM5hTaGvsrfEfixPA before 11:59 PM 13 Aug 2026
