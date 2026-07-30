# Password Manager — Hero Section

React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + lucide-react.
Fullscreen looping video background, animated hero content, and a slide-in
mobile menu sheet.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
```

## Notes on assets
- The background video loads from a third-party CloudFront URL exactly as
  specified in the brief. Preview asset — swap for your own before production.
- "Helvetica Now Display Bold" loads from onlinewebfonts.com; if blocked, the
  heading falls back to sans-serif (per the CSS variable).

## Files
```
index.html        Helvetica Now Display Bold font link
src/index.css     Inter import, :root CSS variables, global reset
src/App.tsx       single-component hero, navbar, mobile sheet, CTA
```
