# Context — HH Goa 2026 Shortlisting Task

## Event
This is Round 1 (shortlisting round) of the HH Goa 2026 hackathon. Submission is a live working
link only, via https://forms.gle/jM5hTaGvsrfEfixPA, due 11:59 PM 13 Aug 2026.

## The ask, in one line
A no-login web tool: upload a photo → get an on-brand HH Goa 2026 graphic (frame or ID card) →
download it and/or share it to X with a pre-filled caption, and the shared link must show the
actual graphic as its preview image.

## Why this task is being used as a filter
It's testing: can you ship a complete, polished, real-world product loop (upload → process →
export → share) fast, under real constraints (arbitrary photos, mobile users, social platform
quirks like OG previews) — not just a algorithm/backend challenge. Judges will personally test the
live link with their own photo, so the entire flow has to work first-try, on mobile, with a real
messy photo (not a perfectly cropped headshot).

## Competitive landscape (why we're differentiating)
Expect most submissions to be: static frame image + `object-fit: cover` crop + basic canvas
composite + download button + a Twitter intent link with a generic static OG image. That satisfies
the letter of the brief but fails the "off-center crops" and "link preview shows the actual
graphic" requirements in practice. Our build specifically targets those two failure points (see
design.md: face-aware crop + dynamic OG image) plus a small delight feature (builder title
generator) to make the output something people actually want to post, not just a checkbox demo.

## Constraints to keep front of mind while building
- Time: same-day deadline. Prioritize the required flow working end-to-end over polish.
- No backend auth/DB needed — keep infra minimal (Next.js + Vercel + Vercel Blob is enough).
- Everything must work without the user creating an account.
- Real photos are messy: different aspect ratios, off-center subjects, HEIC from iPhones. Do not
  assume pre-cropped square photos.
- The OG/link-preview requirement is easy to get wrong — test it with an actual link-preview
  validator before submitting, not just by eyeballing the canvas.

## Assets/inputs still needed from Himanshu before/while building
- HH Goa 2026 brand assets: logo file(s), color palette, any official frame/template artwork
- Confirm which format to ship first if time gets tighter than expected (default: Format B only)
- A Vercel account + (optionally) Vercel Blob enabled for the image-hosting step in the share flow
