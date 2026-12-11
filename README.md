# marcomarcelo.pt

Personal site and online CV of **Marco Marcelo**, Computer Engineering student at ISEC (Coimbra).

Live at **[marcomarcelo.pt](https://marcomarcelo.pt)**.

## What's inside

- **CV** in English and Portuguese: about, skills, projects, experience, education and contact.
- **Bug Runner**: a small endless-runner mini-game in the hero, drawn on a `<canvas>` with a hand-written game loop (delta-time physics, variable jump height, parallax background, collision detection, cash counter and wanted stars as a nod to open-world crime games, high score in `localStorage`). It pauses when it is off screen and respects `prefers-reduced-motion`.

## Tech

React 19 · Vite · Framer Motion · plain CSS · GitHub Pages (deployed by GitHub Actions on every push to `main`).

## Run locally

```bash
npm install
npm run dev
```

## Editing the CV

All text lives in [`src/data.js`](src/data.js), in English (`en`) and Portuguese (`pt`). Contact links, the LinkedIn URL and the downloadable CV are set in the `links` object at the top of that file.
