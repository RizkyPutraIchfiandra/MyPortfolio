<div align="center">

# Rizky Putra Ichfiandra — Portfolio

**Software Engineer · UI/UX · Fullstack & AI — one expressive single page.**

[![Live](https://img.shields.io/badge/Live-ichfiandra.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://ichfiandra.vercel.app/)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![TanStack Router](https://img.shields.io/badge/TanStack_Router-000000?style=for-the-badge&logo=react&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

![Portfolio preview](public/og.jpg)

</div>

## Overview

Personal portfolio for **Rizky Putra Ichfiandra (Andra)** — Computer Science student, Software Engineering track, building web & mobile products from the first Figma wireframe to the last deploy. The page collects profile, education, **21 selected projects** (5 Figma designs + 16 web/mobile apps), capabilities, working process, FAQ, and contact — all in one fast, animated page.

## Highlights

- **Original design system** — dark navy palette, Plus Jakarta Sans + JetBrains Mono, pill topbar, bento about, sticky process cards, and CSS-only loading reveal.
- **Interactive moments** — hero beam canvas, rotating role text, cursor-following magnifying lens on the project counter, and a smooth mascot grid CTA where every plush tile has its own expression.
- **All projects in one place** — every card links directly to its **live site** and/or **GitHub repo**, with screenshots optimized to WebP (projects folder is under 1 MB).
- **Contact** — Web3Forms form with honeypot, loading/success/error states, `aria-live` status, plus email, GitHub, LinkedIn, CV, and an embedded map card.
- **Accessible by default** — semantic headings, visible `:focus-visible` styles, `prefers-reduced-motion` support, responsive from 390px to 1280px+.

## Sections

1. **Hero** — availability chip, name with blob mascot, rotating role, console-framed profile card, primary CTAs, and 4 live stats.
2. **Tech marquee** — the tools used day to day.
3. **Flow** — "Dari ide ke produk": Ide → Desain → Kode → Rilis.
4. **Counter + lens** — total projects with a cursor-following magnifying lens and three key facts.
5. **About bento** — bio + photo, current focus, and 17 skill chips.
6. **Selected Work** — Figma designs and shipped code, stacked vertically with live + repo links.
7. **Education** — three chapters: S1 Computer Science, SMAN 1 Cibinong, SMP SMART Cibinong.
8. **Capabilities** — UI/UX Design, Frontend Engineering, Fullstack & AI.
9. **Process** — 01 Discover → 02 Design → 03 Build → 04 Ship, with scroll-spy steps.
10. **FAQ** — five common questions about working together.
11. **Contact** — message form, direct links, CV, and map card.
12. **CTA + Footer** — mascot-grid call to action and site navigation.

## Featured Projects

| Project | Live | Source |
| --- | --- | --- |
| **AlurWorkflow** — workflow & approval automation | [alur-workflow.vercel.app](https://alur-workflow.vercel.app) | [repo](https://github.com/RizkyPutraIchfiandra/AlurWorkflow) |
| **StockFlow** — multi-warehouse inventory | — | [repo](https://github.com/RizkyPutraIchfiandra/StockFlow) |
| **WebNikahV2** — digital wedding invitation (205 guests) | [dimas-intan.vercel.app](https://dimas-intan.vercel.app) | [repo](https://github.com/RizkyPutraIchfiandra/WebNikahV2) |
| **The Lost Signal** — Three.js first-person mystery | [the-lost-signal.vercel.app](https://the-lost-signal.vercel.app) | [repo](https://github.com/RizkyPutraIchfiandra/The-Lost-Signal) |
| **WaspadaLink** — scam link risk scorer | [waspadalink.vercel.app](https://waspadalink.vercel.app) | [repo](https://github.com/RizkyPutraIchfiandra/WaspadaLink) |
| **SiPresMa UCN** — face-recognition attendance | [sipresma-ucn.vercel.app](https://sipresma-ucn.vercel.app) | [repo](https://github.com/RizkyPutraIchfiandra/SiPresMa-UCN) |
| **Moodreader** — in-browser sentiment analysis | [moodreader.netlify.app](https://moodreader.netlify.app) | [repo](https://github.com/RizkyPutraIchfiandra/Moodreader) |
| **Biologi — DNA Toolkit** — 5 DNA tools in one page | [dnatoolkit.vercel.app](https://dnatoolkit.vercel.app) | [repo](https://github.com/RizkyPutraIchfiandra/Biologi-DNA-Toolkit) |

…plus WebNikahV1, Personality Reranker, Finku, AkuMalazzz, EduPulse Indonesia, Needleman-Wunsch, Spam Email Detector, BiWeather, and five Figma case studies (Kiddovate, AbleJobs, EduPulse, Rubesa, FontDale). All project data lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + TypeScript 5, Vite 7 |
| Routing | TanStack Router (file-based) + TanStack Query |
| Styling | Tailwind CSS 4 entry + hand-written `src/site.css` design system, shadcn/ui primitives |
| Motion | Framer Motion (`RotatingText`, topbar sheet), canvas `Beam`, rAF lens + mascot grid |
| Icons | Lucide React, React Icons |
| Forms | Web3Forms API (no backend, no env vars) |
| Images | Sharp-optimized WebP project screenshots, generated OG cover |
| Deploy | Vercel (`vercel.json`, SPA rewrite to `index.html`) |

## Getting Started

```bash
npm install
npm run dev      # http://localhost:8080
npm run build
npm run preview
npm run lint
```

Node.js 20+ is recommended.

## Project Structure

```
src/
├── routes/
│   ├── __root.tsx          # root layout + 404/error screens
│   └── index.tsx           # single-page composition
├── data/
│   └── portfolio.ts        # skills, stats, education, 21 projects
├── components/
│   ├── site/               # Topbar, Hero, Marquee, FlowSection, LensStat,
│   │                       # AboutBento, EducationSection, Capabilities,
│   │                       # Process, Faq, ContactSection, CombCta,
│   │                       # Blob, Beam, useReveal
│   ├── effects/            # RotatingText (+ CSS)
│   ├── ProjectGallery.tsx  # list cards with live + GitHub actions
│   ├── ContactForm.tsx     # Web3Forms form with honeypot + status
│   ├── PhotoCard.tsx       # console-framed profile card
│   ├── Footer.tsx
│   └── ui/                 # shadcn/ui primitives
├── lib/utils.ts
├── styles.css              # fonts, theme tokens, Tailwind entry
└── site.css                # component + responsive styles
public/
├── projects/               # WebP screenshots (21 images, < 1 MB total)
├── og.jpg                  # 1200×630 social preview
├── andra.jpeg
└── CV-Rizky-Putra-Ichfiandra.pdf
```

## Deployment

`vercel.json` sets the build command to `npm run build`, output to `dist`, and rewrites all paths to `index.html` so client-side routing works. The contact form posts directly to Web3Forms; no environment variables are required.

---

Built by [Rizky Putra Ichfiandra](https://github.com/RizkyPutraIchfiandra) · [LinkedIn](https://www.linkedin.com/in/ichfiandra/)
