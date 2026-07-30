# Mainframe® — Hero Section

React 18 + TypeScript + Vite + Tailwind CSS. No other UI libraries.
Signature features: a background video scrubbed by horizontal mouse movement
(with seek-flood prevention) and a typewriter intro line.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
```

## Notes
- Move your mouse left/right to scrub the background video forward/backward.
- The video does NOT autoplay — it only seeks. A first frame is shown on load.
- The background video loads from a third-party CloudFront URL per the brief
  (preview asset — swap for your own before production). Scrubbing a
  cross-origin video works without CORS, but for reliable seeking self-hosting
  in public/ is recommended.
- Heading/body fonts load from onlinewebfonts.com; if blocked they fall back to
  Helvetica Neue / Arial via the CSS variables.

## Files
```
index.html               two Helvetica Now Display font links
src/index.css            font vars, blink keyframes
src/useTypewriter.ts     typewriter hook (speed 38ms, startDelay 600ms)
src/App.tsx              scrub video, navbar, overlay, hero, pills
```
