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
```

---

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/jesustortoleroh/vision-board-2027.git
   ```
2. Open `index.html` in any modern browser — no server or build step required.
3. Or use VS Code with the **Live Server** extension: right-click `index.html` → *Open with Live Server*.

---

## Design & Creative Process

The board was built with ChatGPT as a creative partner, following the contest's guidance:

1. **Themes & Scenes:** Six life areas were chosen (career, health, travel, learning, friendship, money), each translated into a concrete, visualizable moment and a specific January first step.
2. **Visual Direction:** A warm, editorial magazine style — cream background, terracotta accents, serif display type (Fraunces), and clean sans-serif body text (Inter).
3. **Imagery:** Custom editorial photographs were generated with Gemini using detailed, text-free prompts to ensure visual consistency with the palette and mood.
4. **Iteration:** The interface was refined one detail at a time: flip physics, contrast overlays, progress bar, focus mode, and accessibility states.

---

## Accessibility

- Cards are focusable (`tabindex="0"`) and toggle on `Enter` or `Space`.
- Each card has an `aria-label` describing its action.
- Morning Mode phrases use `aria-live="polite"`.
- Visible focus rings (`:focus-visible`) on buttons and cards.
- Color contrast chosen for readability on both light and image backgrounds.
- Honors `prefers-reduced-motion`.

---

## Customization

- **Text & Goals:** Edit the `items` array in `script.js` (`phrase`, `moment`, `step`).
- **Images:** Replace files in `photos/` keeping the same filenames, or update the `img` paths.
- **Palette:** Change the CSS custom properties in `:root` inside `styles.css`.
- **Morning Phrases:** Edit the `phrases` array in `script.js`.

---

## Submission Details

- **Challenge:** Handshake AI Skills Studio × OpenAI 2027 Vision Board Challenge
- **Live URL:** https://jesustortoleroh.github.io/vision-board-2027/
- **Format:** Interactive single-page website
- **Cover Image:** 4:5 portrait capture (1080 × 1350) taken in Focus Mode

---

## License

Personal contest project. All custom images were generated for this project. Typography is provided by Google Fonts under the Open Font License.