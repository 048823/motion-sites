# Prisma — Creative Studio Landing Page

React 18 + Vite + TypeScript + Tailwind CSS 3 + framer-motion + lucide-react.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build to dist/
```

## Structure

```
index.html                      Google Fonts: Almarai + Instrument Serif (italic)
tailwind.config.js              primary #DEDBC8, font-serif Instrument Serif
src/index.css                   global Almarai, .noise-overlay, .bg-noise utilities
src/components/animations.tsx   WordsPullUp, WordsPullUpMultiStyle, AnimatedLetter
src/components/Hero.tsx         inset video, hanging navbar pill, 26vw headline, CTA
src/components/About.tsx        multi-style heading + scroll-linked char reveal
src/components/Features.tsx     noise backdrop, header, 4-card staggered grid
```

## Deploy (Cloudflare Pages)

Build command: `npm run build` · Output directory: `dist`
