# 2027 Vision Board

An interactive, single-page vision board for 2027. Six personal moments are presented as editorial flip cards: hover (or tap on mobile) to reveal the specific moment and the actionable first step to take in January. A **Morning Mode** cycles through motivational phrases, **Focus Mode** hides interface chrome for clean screenshots/presentations, and a **progress tracker** saves started steps locally.

Built as a submission for the **Handshake AI Skills Studio × OpenAI 2027 Vision Board Challenge**.

---

## Features

- **Editorial Design System:** Warm cream (`#F7F3EC`) and terracotta (`#C96F4A`) palette with Fraunces serif + Inter sans-serif typography.
- **Flip Cards:** 3D CSS transitions triggered by hover (desktop) or tap (mobile), with full keyboard accessibility (`Enter` / `Space`).
- **Progress Tracker:** Mark each "first step" as started; progress persists via `localStorage`.
- **Morning Mode:** Rotates six motivational phrases with a smooth fade.
- **Focus Mode:** Hides header controls and footer for a distraction-free view (ideal for LinkedIn 4:5 screenshots).
- **Responsive Grid:** 3 columns on desktop, 2 on tablet, 1 on mobile.
- **Reduced Motion Support:** Respects `prefers-reduced-motion` for accessibility.

---

## Tech Stack

- **HTML5** — semantic structure and accessible markup
- **CSS3** — custom properties, CSS Grid, 3D transforms (`preserve-3d`, `backface-visibility`)
- **Vanilla JavaScript** — no frameworks, no build step, no dependencies
- **Google Fonts** — Fraunces & Inter
- **Web Storage API** — `localStorage` for progress persistence

---

## Project Structure

```text
vision-board-2027/
├── index.html          # Page markup
├── styles.css          # Design tokens and all styles
├── script.js           # Card rendering, flip logic, persistence, modes
├── README.md           # Project documentation
└── photos/
    ├── 01-team.jpg     # My first team project
    ├── 02-10k.jpg      # Crossing the finish line
    ├── 03-lisbon.jpg   # Coffee in Lisbon
    ├── 04-course.jpg   # Course completed
    ├── 05-dinner.jpg   # Dinner at home
    └── 06-savings.jpg  # Three-month cushion
