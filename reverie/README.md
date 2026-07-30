# Reverie — Cinematic Portal Landing

React 18 + TypeScript + Vite + Tailwind CSS (+ inline styles).
A scroll-linked cinematic experience: opening curtains, a portal you zoom
through, a parallax world, and smooth mouse-tracking — all hardware-accelerated.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/
```

## How it works
- The page is 480vh tall; a single sticky stage spans 100vh.
- Scroll progress (0→1) drives: world scale 1→1.18, portal zoom 1→7.5 (fades
  after 65%), curtains sliding open then off-screen, hero fading out, and the
  "Forge Beyond the Real" CTA fading in.
- A requestAnimationFrame loop lerps mouse position (step 0.07) and writes all
  transforms directly to refs every frame — no per-frame React re-render.
- Entrance: curtains open at 100ms, UI fades in at 600ms, entry transitions are
  disabled at 2200ms so mouse parallax stays lag-free.
- Responsive: mobile (<768) single card + dark brown text; tablet (768–1099)
  3 cards centered; desktop (≥1100) split-screen white text.

## Notes on assets
All images (portal, curtains, world, cards) load from the Cloudinary URLs in
the brief. Preview assets — swap for your own before production. If a Cloudinary
URL 404s, that layer simply won't show; the structure still works.

## Files
```
src/index.css     reset, fonts, scrollbar-gutter, bobUp keyframes
src/helpers.ts    assets, MAG, easeInOut/lerp/clamp, useIsMobile
src/App.tsx       scroll+parallax engine, layers, nav, hero, CTA
```
