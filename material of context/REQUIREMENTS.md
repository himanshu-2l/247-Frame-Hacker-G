# HH Goa 2026 Frame Generator — Requirements

## Functional Requirements

### Upload Flow
- [ ] Accept JPG, PNG, HEIC (convert HEIC to canvas)
- [ ] Max file size: 10MB
- [ ] Show upload progress / thumbnail preview
- [ ] Auto-detect face and center crop
- [ ] Fallback to center-crop if no face detected

### Format A: PFP Frame
- [ ] Circular or rounded-square frame
- [ ] Photo fills 70% of frame, branding wraps around
- [ ] HH Goa 2026 logo/branding visible
- [ ] Export as 1:1 square (optimal for X PFP)

### Format B: Builder ID Card
- [ ] Card layout: photo (left) + details (right)
- [ ] Fields: Name (required), Stack/Role (required), Builder Title (auto-generated)
- [ ] Card size: 1200x630 (X card ratio) or 1080x1350 (portrait)
- [ ] QR code linking to event website
- [ ] Event branding, date, location

### Generation
- [ ] < 3 seconds from upload to preview
- [ ] Real-time preview updates as user types
- [ ] Canvas-based rendering for crisp output
- [ ] Export as PNG (transparent support) or JPG

### Share Flow
- [ ] "Share to X" button opens pre-filled tweet
- [ ] Caption: "Just built my HH Goa 2026 builder card! 🏖️ #FrameInGoa"
- [ ] Image attached OR link with OG preview
- [ ] Copy link button as fallback

### Themes
- [ ] 3 selectable themes with live preview
- [ ] Theme switch is instant (no reload)
- [ ] Mobile: swipe between themes

## Non-Functional Requirements
- [ ] Mobile-first responsive design
- [ ] Works offline after initial load (PWA)
- [ ] < 2s initial load time
- [ ] No login / auth required
- [ ] Accessible (keyboard nav, screen reader labels)
