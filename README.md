# Muhammad Bin Naveed — Developer Portfolio

Personal portfolio of **Muhammad Bin Naveed**, a **Full Stack MERN & Frontend Developer** based in Lahore, Pakistan, with **1 year of experience** building modern, responsive, and production-ready web applications.

**Live:** https://muhammad-bin-naveed.vercel.app

## About

I build fast, animated, and human-centered web experiences with React, Node.js, Express.js, and MongoDB. This repository contains the portfolio front end — a statically generated React site with Vite and client hydration. The contact form posts to a Google Apps Script endpoint and is protected with reCAPTCHA; there is no application-owned server or database in this repository.

## Highlights

- Scroll-driven desktop hero with a 50-frame sequence, plus a lightweight mobile hero
- Motion and smooth scrolling powered by Framer Motion and Lenis
- Responsive project gallery with swipeable mobile galleries
- Contact page with interactive Three.js 3D models
- Clean path routing (`/`, `/About`, `/Project`, `/Contact`) with Vercel clean URLs
- SEO metadata, JSON-LD structured data, `sitemap.xml`, `robots.txt`, and `llms.txt`

## Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS 4, Framer Motion, Lenis
- **3D:** Three.js, React Three Fiber
- **Backend:** Node.js, Express.js, REST APIs
- **Database:** MongoDB
- **Tools:** Git, GitHub, Vercel

## Featured Projects (selection)

| Project | Stack | Link |
| --- | --- | --- |
| Click2Print Pvt Ltd — printing services website | React + Vite front end, PHP backend, Namecheap hosting | https://click2print.pk/ |
| Faiz Alam Faizi Portfolio | MERN stack (MongoDB, Express.js, React, Node.js) | https://faizalamfaizi.com/ |
| AI Transport Ltd — UK transport and logistics | React + Vite front end, PHP backend | https://www.aitransportltd.co.uk/ |
| IQX Intelligence Quotient — digital agency | React + Vite front end, PHP server-side logic | https://iqx.world/ |

## Getting Started

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/muhammadbinnaveed01-oss/portfolio-.git
cd portfolio-
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # ESLint
npm test          # Vitest
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home — hero, skills, project highlights, contact CTA |
| `/About` | About — bio, skills, internship, projects, education |
| `/Project` | Projects — client case studies |
| `/Contact` | Contact — 3D scenes, details, and the contact form |

Run npm run build to generate the discovery files, build the client, and prerender the four public routes plus 404.html. Deploy dist with clean URLs and no SPA fallback. The source template is for development. Inspect dist/*.html for the production source. Change project descriptions in src/content/work.js and update the last modification date in scripts/generate-sitemap.mjs when publishing substantive edits.

## Project Structure

```text
public/              static assets (images, 3D models, robots.txt, sitemap.xml, llms.txt)
scripts/             image/GLB optimization helpers
src/
  Component/         shared UI and page sections
  hooks/             usePreloader, useMediaQuery
  Pages/             Home, About, Project, Contact
  App.jsx            app shell, navigation, routing, smooth scroll
  main.jsx           entry point with BrowserRouter and icon context
vercel.json          clean URL configuration
```

## Contact

- **Email:** muhammadbinnaveed01@gmail.com
- **WhatsApp:** +92 321 5081609
- **LinkedIn:** https://www.linkedin.com/in/muhammad-bin-naveed-236409252
- **GitHub:** https://github.com/muhammadbinnaveed01-oss
