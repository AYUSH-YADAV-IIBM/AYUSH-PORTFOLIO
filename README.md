# Ayush Yadav — Immersive 3D Portfolio

An interactive 3D portfolio built with **React**, **Vite**, **TypeScript**, **Three.js / React Three Fiber**, custom **GLSL shaders**, **GSAP ScrollTrigger**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Custom GLSL 3D Particle Core**: Thousands of electric-blue and white particles forming a futuristic digital core that reacts to mouse/touch movement and morphs smoothly across scroll stages (Digital Core → Torus Knot → Cybersecurity Shield → Network Lattice).
- **Cinematic Intro**: Skippable 2.6-second intro remembered per session via `sessionStorage` and skipped automatically for `prefers-reduced-motion`.
- **Glassmorphism Navigation**: Responsive bar with active section tracking, smooth scrolling, mobile menu, and optional ambient sound toggle (off by default).
- **Interactive Cybersecurity Roadmap**: 8 core learning topics with stage filtering, external learning resources, and browser-persisted progress sliders.
- **Skills & Projects Gallery**: Categorized into Premium and Standard projects with 3D tilt cards, detail modal, real live links (`priyatamedits.in`, `studyzonee.netlify.app`), and editable project statuses.
- **Editable Learning Journey**: Timeline where new milestones can be added and persisted locally.
- **Contact Form**: Client-side validation with honest feedback and configurable backend endpoint.
- **Performance & Fallbacks**: Lazy-loaded 3D chunk, mobile particle reduction, capped DPR, WebGL error boundary, and static fallback.

## Configuration Before Publishing

1. **Social URLs, Email & Form Endpoint**: Edit `src/data/site.ts` (`SITE_CONFIG.contact`).
2. **Project Links & Statuses**: Edit `src/data/projects.ts` to add GitHub URLs or live URLs for projects without one yet.
3. **SEO Domain**: Replace `https://your-domain.com/` in `public/robots.txt` and `public/sitemap.xml`.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

- **Netlify**: Build command `npm run build`, publish directory `dist`.
- **Vercel**: Auto-detects Vite (`npm run build` → `dist`).
