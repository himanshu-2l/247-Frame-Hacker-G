# AI IDE Prompts — Copy-Paste Ready

## Prompt 1: Project Scaffold
```
Create a React + Vite + TypeScript project called "hh-goa-frame-generator". 
Set up Tailwind CSS with these custom colors:
- sunset-orange: #FF6B35, sand: #F7C59F, ocean-teal: #2EC4B6, twilight: #1A1A2E
- neon-pink: #FF006E, electric-purple: #8338EC, cyber-blue: #3A86FF
- tropical-green: #06D6A0, sunshine: #FFD166, deep-ocean: #118AB2

Create the main App layout with three sections:
1. Top: Event header with "HH Goa 2026" branding
2. Middle: A two-panel layout - left for upload/controls, right for preview
3. Bottom: Action buttons (Download, Share)

Install and configure: framer-motion, html2canvas, react-dropzone, face-api.js, qrcode, canvas-confetti.

Create a theme system where each theme has: name, colors (primary, secondary, accent, dark, light), and frame style ('pfp' or 'id-card').
```

## Prompt 2: Upload & Face Detection
```
Build an UploadZone component using react-dropzone that:
- Accepts JPG, PNG, HEIC
- Shows a drag-and-drop area with an upload icon and "Drop your photo here" text
- On file drop, shows a loading spinner and text "Detecting face..."
- Uses face-api.js with the tiny_face_detector_model to detect faces
- If face found, returns the face bounding box coordinates
- If no face found, returns center of image
- Passes the uploaded image URL and face center coordinates to parent via onUpload callback

Also handle HEIC files by converting them to JPEG before processing.
```

## Prompt 3: Canvas Frame Renderer
```
Create a CanvasRenderer component that takes:
- imageSrc: string (user photo)
- faceCenter: {x, y} (normalized 0-1)
- theme: Theme object
- format: 'pfp' | 'id-card'
- userData: {name, stack, builderTitle}

For 'pfp' format:
- Create a 1000x1000 canvas
- Draw a circular mask in center (radius 400px)
- Draw the user photo inside the circle, centered on faceCenter
- Draw a decorative ring/frame around the circle with theme colors
- Add "HH GOA 2026" text at bottom
- Add subtle decorative elements (small palm icon, wave pattern)

For 'id-card' format:
- Create a 1200x630 canvas (X card ratio)
- Draw rounded rectangle background with theme gradient
- Left side: photo in rounded square, centered on face
- Right side: Name (large), Builder Title (medium, italic), Stack (small), event info
- Add QR code in bottom right linking to "https://hhgoa2026.dev"
- Add "HH GOA 2026" branding top right

Return the canvas element. Export a function renderToCanvas(props) that returns the canvas.
```

## Prompt 4: Builder Title Generator
```
Create a utility function generateBuilderTitle(stack: string): string that returns a funny, Goa-themed builder title.

Use these word banks:
- prefixes: ["The", "Captain", "Chief", "Legendary", "Midnight"]
- stacks: [user input, or if empty: "Builder", "Hacker", "Dev"]
- goaNouns: ["Feni", "Shack", "Tide", "Palm", "Sunset", "Vibe", "Wave", "Beach", "Goa"]
- suffixes: ["Architect", "Master", "Wizard", "Surfer", "Nomad", "Pirate"]

Templates (randomly pick):
1. "{prefix} {stack} {goaNoun} {suffix}"
2. "{stack} {goaNoun} {suffix}"
3. "{prefix} {goaNoun} {stack}"

Examples:
- "The Full-Stack Feni Master"
- "Solidity Sunset Surfer"
- "Chief React Shack Architect"

Return a random title each time. Add TypeScript types.
```

## Prompt 5: Share & OG Image
```
Create a ShareButton component that:
- Takes the generated canvas and user data as props
- Has two modes:
  1. "Download" — triggers canvas.toBlob() and downloads as "hh-goa-2026-[name].png"
  2. "Share to X" — 
     a. First upload the image to a temporary storage (use a data URL or blob URL)
     b. Open Twitter intent: `https://twitter.com/intent/tweet?text=${encodedText}&hashtags=FrameInGoa`
     c. Text: "Just built my HH Goa 2026 builder card! 🏖️ Check it out 👇"
     d. If Web Share API is available, use it for native sharing

Also create a Vercel OG API route at /api/og.tsx that:
- Accepts query params: name, title, theme
- Returns a dynamic 1200x630 PNG image
- Uses the theme colors to draw a styled card
- Shows the name and title prominently
- This will be used for link previews when users share their card URL
```

## Prompt 6: Mobile UI & Animations
```
Polish the UI with these requirements:

1. Mobile-first layout:
   - On mobile: stack vertically — upload at top, preview in middle, controls in bottom sheet
   - On desktop: side-by-side layout
   - Use Framer Motion for smooth transitions

2. Theme selector:
   - Horizontal scrollable pills on mobile
   - Clicking a theme instantly updates preview with 300ms fade transition
   - Show theme name and a color dot

3. Animations:
   - Upload success: image scales up from 0.8 to 1 with spring physics
   - Theme switch: crossfade between previews
   - Download click: button scales down briefly, then confetti bursts from button position
   - Page load: staggered fade-in of elements

4. Bottom sheet (mobile):
   - Draggable sheet for name/stack inputs
   - Peeks at 20% height, expands to 70% on drag
   - Backdrop blur when expanded

5. Add haptic feedback patterns for mobile (navigator.vibrate):
   - 50ms on upload success
   - 100ms on generation complete
```
