# Amal Raj V — Portfolio (v2)

A redesigned, interactive portfolio built with **React + Vite + Framer Motion**.
New "Aurora Noir" theme (emerald → cyan → violet on deep slate) with motion-driven UX.

## ✨ Features

- **Custom animated cursor** with a smooth-following ring that grows on interactive elements
- **Magnetic buttons & icons** that pull toward the pointer
- **3D tilt project cards** with a cursor-tracking spotlight glow
- **Scroll-reveal** animations on every section (Framer Motion `whileInView`)
- **Animated aurora blobs** + grain overlay background
- **Rotating role text**, animated skill bars, and an infinite skills marquee
- **Scroll progress bar** + sticky glass navbar with mobile slide-in menu
- Fully **responsive** and accessible (cursor/motion gracefully disabled on touch)

## 🚀 Getting started

```bash
npm install
npm run dev      # start dev server → http://localhost:5173
npm run build    # production build → /dist
npm run preview  # preview the production build
```

## 🎨 Customize

- **Content** — everything (bio, skills, projects, experience, education, links) lives in `src/data.js`
- **Theme/colors** — CSS variables at the top of `src/index.css` (`--emerald`, `--cyan`, `--violet`, `--coral`, `--accent-gradient`)
- **Sections** — each lives in `src/components/` with its own CSS file

## 🛠 Tech

React 18 · Vite 5 · Framer Motion · react-icons · Space Grotesk / Inter
