# STREET RUSH 3D

**Skate. Survive. Collect. Repeat.**

A free-to-play, no-login, 3D endless skateboarding survival game built for desktop and mobile browsers.

> **Status:** Phase 1 in progress — fresh environment and baseline configuration. The public homepage and playable game arrive in later phases. See `docs/PROGRESS.md`.

---

## Tech Stack

- **React 19** + **TypeScript** (strict) + **Vite 8**
- **Three.js** (WebGL 2) — introduced in Phase 2B/3
- **React Router** — homepage `/` and game `/play` (Phase 2A)
- **Oxlint** + **Prettier** — lint and formatting
- **Vitest** + **Playwright** — added at their phases
- **npm** only; lockfile committed; `npm ci` for reproducible installs

---

## Requirements

- Node.js LTS (verified locally: **24.x**)
- npm (bundled with Node)
- Git
- A modern browser with WebGL 2 (Chrome, Edge, Firefox, Safari; Android Chrome; iPhone Safari)

---

## Commands

| Command                         | Purpose                                             |
| ------------------------------- | --------------------------------------------------- |
| `npm install`                   | Install dependencies                                |
| `npm run dev`                   | Start Vite dev server at `http://localhost:5173`    |
| `npm run lint`                  | Oxlint (React, TypeScript, accessibility rules)     |
| `npm run typecheck`             | `tsc -b` across project references                  |
| `npm run format`                | Prettier — write                                    |
| `npm run format:check`          | Prettier — check only                               |
| `npm run build`                 | Production build into `dist/`                       |
| `npm run preview`               | Serve the production build locally                  |
| `npm run dev -- --host 0.0.0.0` | LAN dev server (for phone testing on trusted Wi-Fi) |

---

## Project Structure
