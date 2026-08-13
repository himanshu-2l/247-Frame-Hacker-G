# Implementation Plan

## Phase 1: Core Scaffold (2 hours)
1. `npm create vite@latest hh-goa-frame -- --template react-ts`
2. Install deps: `tailwindcss framer-motion html2canvas react-dropzone face-api.js qrcode`
3. Set up Tailwind config with brand colors
4. Create basic layout: Header, UploadZone, PreviewArea, Controls

## Phase 2: Upload & Face Detection (2 hours)
1. Build UploadZone with react-dropzone
2. HEIC conversion using heic2any (fallback)
3. Integrate face-api.js:
   - Load tiny_face_detector_model
   - On upload, detect face bounding box
   - Calculate crop coordinates to center face
   - Draw centered image to hidden canvas
4. Show loading state while detecting

## Phase 3: Frame Rendering (3 hours)
1. Create Theme system:
   - Each theme = config object (colors, SVG elements, layout)
   - ThemeSelector component with swipe support
2. Build canvas renderer:
   - Draw background (gradient/pattern)
   - Draw frame decorations (SVG paths)
   - Draw user photo (centered, masked)
   - Draw text (name, title, event info)
   - Draw QR code (for ID card)
3. For PFP: circular mask + ring frame
4. For ID Card: card layout with photo + text columns

## Phase 4: Builder Title Generator (30 min)
1. Create titleGenerator utility:
   - Input: stack/role string
   - Output: randomized funny title
   - Templates: "The [Stack] [Goa Noun]", "[Adjective] [Stack] [Goa Verb]"
   - Goa nouns: Feni, Shacks, Tides, Palms, Sunset, Vibes
   - Adjectives: Full-Stack, Blockchain, Rust, Solidity, React

## Phase 5: Download & Share (1.5 hours)
1. Download: canvas.toBlob() → create download link
2. Share to X:
   - Try Web Share API first (mobile native feel)
   - Fallback: Twitter intent URL with pre-filled text
   - Include #FrameInGoa hashtag
3. OG Image API:
   - Create `/api/og.tsx` using @vercel/og
   - Accept query params: name, title, theme, photo URL
   - Return dynamic PNG for link previews

## Phase 6: Polish (1 hour)
1. Add Framer Motion animations
2. Add confetti on download (canvas-confetti)
3. Mobile testing & touch fixes
4. Performance: lazy load face-api models
5. Deploy to Vercel

## Total Estimated Time: ~10 hours
## Critical Path: Phase 2 → Phase 3 → Phase 5
