# Chocolate — Website Overview

This repository contains a small React single-page website showcasing a chocolate brand and its offerings. The site is built with Create React App and includes a few custom components and local media assets.

This README is focused only on describing the website itself — its structure, key features, and how to run it locally.

---

Project highlights

- Hero section with headline, promo text, and an order button.
- Big banner with a video background to create an immersive header.
- Video reel / divider showcasing product shots.
- Menu grid, specialties, and reservation components for user interaction.
- Simple responsive layout and lightweight animations via AOS.

Key files

- `src/App.js` — main app layout and routing (if any)
- `src/components/Hero.jsx` — top hero section with parallax cinnamon image
- `src/components/BigBanner.jsx` — large banner with background video
<!-- VideoReelDivider component was removed -->
- `src/components/Navbar.jsx` — navigation and scroll handling
- `src/components/*` — other presentational components (Features, Footer, Testimonials, etc.)
- `src/assets/` — (removed) previously used local images and videos. Media is now hosted on Cloudinary and components reference those URLs directly.

How to run (quick)

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

Open http://localhost:3000 to view the site. If port 3000 is busy, run `PORT=3001 npm start`.

Build for production:

```bash
npm run build
```

---

Notes for maintainers

- Assets are hosted on Cloudinary and components reference Cloudinary URLs (no local media in `src/assets/`). If you need to update an asset, replace the Cloudinary URL in the relevant component.
- The project uses AOS for scroll animations; the `aos` package is initialized in components that need it.
- There are a few ESLint warnings about missing React hook dependencies (e.g., `handleScroll` in `Navbar.jsx`). They do not stop the build but should be addressed for correctness.

If you want the README expanded (screenshots, design notes, or deployment scripts), tell me which sections to add and I will update it.

