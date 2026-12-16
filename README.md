# IRON FORGE — 3D Gym Website

Next.js 15 + React Three Fiber + GSAP + Lenis. Dark, neon red theme.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Change gym details

Everything (name, phone, WhatsApp, address, hours, plans, trainers, testimonials) is in
`src/lib/site.ts`. The booking form opens WhatsApp with the enquiry pre-filled.

## Images

`public/images/*.png` are 3D renders generated from the same procedural models used on the
site (`src/three/equipment.js`). To re-render after changing models or lighting:

```bash
node scripts/render-images.mjs   # needs Playwright + Chromium
```

To use real photos, just replace the PNGs in `public/images/` with the same file names.

## Image library

`public/images/library/` stores original images to use later:

- `team-cartoon.webp`: cartoon team illustration (its background-removed version is `public/images/team.png`, used in the Trainers section)
- `team-photo.webp`: realistic team photo, 1672×941, white background, not used on the site yet
