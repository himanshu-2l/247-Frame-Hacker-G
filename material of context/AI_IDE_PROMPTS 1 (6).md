# 🏖️ HH Goa 2026 — Frame / ID Card Generator

> Build a web tool where someone uploads a photo and instantly gets back a branded HH Goa 2026 graphic, ready to download and share on X.

## 📁 Project Docs

| File | Purpose |
|------|---------|
| [REQUIREMENTS.md](REQUIREMENTS.md) | Functional & non-functional requirements checklist |
| [DESIGN.md](DESIGN.md) | Brand colors, typography, animations, mobile patterns |
| [CONTEXT.md](CONTEXT.md) | Event context, target user, competitive differentiation |
| [IMPLEMENTATION.md](IMPLEMENTATION.md) | Phased build plan with time estimates |
| [AI_IDE_PROMPTS.md](AI_IDE_PROMPTS.md) | Copy-paste ready prompts for your AI IDE |

## 🚀 Quick Start

```bash
# 1. Scaffold
npm create vite@latest hh-goa-frame -- --template react-ts
cd hh-goa-frame

# 2. Install dependencies
npm install tailwindcss framer-motion html2canvas react-dropzone face-api.js qrcode canvas-confetti

# 3. Start dev server
npm run dev
```

## 🎯 What Makes This Different

- **Auto Face Detection** — Upload ANY photo, AI centers it automatically
- **3 Dynamic Goa Themes** — Sunset Goa, Neon Night, Beach Vibes
- **AI Builder Title Generator** — "The Full-Stack Feni Master"
- **Drag-to-Position** — Fine-tune your photo in real-time
- **Smart Share with OG Image** — Every tweet preview shows the actual card
- **Celebration Moment** — Confetti + haptics on download

## ⏱️ Time Budget: ~10 Hours

| Phase | Time | Focus |
|-------|------|-------|
| Scaffold | 2h | Project setup, layout, theme system |
| Upload & Face Detect | 2h | react-dropzone + face-api.js |
| Frame Rendering | 3h | Canvas renderer for PFP + ID Card |
| Builder Title | 30m | Random title generator |
| Download & Share | 1.5h | canvas.toBlob, Twitter intent, OG API |
| Polish | 1h | Animations, mobile, confetti, deploy |

## 🔗 Submission

- **Form**: https://forms.gle/jM5hTaGvsrfEfixPA
- **Deadline**: 11:59 pm, 13th August 2026

---

*Built with 🏖️ vibes for HH Goa 2026*
