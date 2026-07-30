# VANGUARD — Hero Landing

React 18 + TypeScript + Vite + Tailwind CSS + lucide-react.
Fullscreen looping background video with overlaid hero content, responsive
navbar, and an animated mobile menu overlay.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
```

## Note on assets
The background video loads from a third-party CloudFront URL exactly as
specified in the brief. Preview asset — swap for your own before production.
The PODIUM Sharp display font loads from onlinewebfonts.com; if it fails to
load, the brand/heading fall back to sans-serif (set in tailwind.config.js).

## Files
```
index.html        Inter + PODIUM Sharp fonts
src/index.css     .font-podium, fade-up/in/scale keyframes + delay classes
src/App.tsx       single-component hero, navbar, mobile menu, stats
```
