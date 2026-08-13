# Project Context

## Event
- **Name**: HH Goa 2026 (Hacker House Goa 2026)
- **Type**: Hackathon / Builder Event
- **Location**: Goa, India
- **Vibe**: Beach, tech, party, innovation, community

## Target User
- Hackathon participants and builders
- Age: 20-35
- Device: 70% mobile, 30% desktop
- Goal: Create a shareable social media asset quickly
- Pain point: Other tools are generic, slow, or require signup

## Competitive Differentiation
Most submissions will be:
- Basic Canva-like drag-drop
- Single static frame
- Generic tech event branding
- No face detection
- Desktop-only experience

Our differentiation:
- **Emotional**: It feels fun and celebratory, not utilitarian
- **Smart**: Auto-face-detect means zero friction
- **Polished**: Three beautiful themes, smooth animations
- **Shareable**: OG images make every share a marketing asset

## Key Decisions
1. **No backend auth** — everything client-side except OG image API
2. **Canvas rendering** — ensures pixel-perfect output, not DOM screenshot hacks
3. **Face-api.js tiny model** — 80KB, runs in browser, good enough for centering
4. **Vercel OG** — serverless function generates dynamic social previews
