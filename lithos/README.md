# Lithos — Hero Section

React 18 + TypeScript + Vite + Tailwind CSS + lucide-react.
Signature feature: cursor-following spotlight that reveals a second image
through a soft circular canvas mask.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
```

## Note on assets
The two background images load from a third-party CDN (images.higgs.ai /
CloudFront) as specified in the brief. These are preview assets — swap for
your own before production.

## Files
```
index.html             root + #root mount
src/index.css          Inter + Playfair fonts, hero keyframes
src/App.tsx            hero, nav, RevealLayer spotlight mechanic
```
