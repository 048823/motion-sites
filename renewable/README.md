# Renewable Energy — Hero Section

React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + lucide-react.
Signature feature: a "boomerang" background video that captures frames while
playing once, then replays them forward→reverse infinitely on a canvas.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
```

## Notes on assets
- Replace `public/image.png` with your own logo (the nav references `/image.png`).
  A placeholder geometric mark is included.
- The background video loads from a third-party CloudFront URL per the brief.
  IMPORTANT: the boomerang frame-capture draws video frames into a <canvas>,
  which requires the video host to send CORS headers (Access-Control-Allow-Origin).
  If the host doesn't, the canvas is "tainted" and capture fails — the video
  will play once and stop. Self-host the video (in public/) to guarantee it works.

## Files
```
src/index.css                       Inter, .liquid-glass, keyframes
src/lib/utils.ts                     cn() helper (clsx + tailwind-merge)
src/components/StaggeredFade.tsx     per-character fade heading
src/components/FadeDown.tsx          fade/slide-down wrapper
src/components/BoomerangVideoBg.tsx  capture + boomerang playback
src/App.tsx                          layout, nav, hero content
public/image.png                     placeholder logo (replace)
```
