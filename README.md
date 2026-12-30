# 2027 Vision Board

An interactive, single-page vision board for 2027. Six moments are shown as
flip cards: hover (or tap on mobile) to reveal the specific moment and the
first step to take in January. Includes a "Morning Mode" button that rotates
motivational phrases.

## Tech stack

- HTML5
- CSS3 (custom properties, grid, 3D transforms)
- Vanilla JavaScript (no frameworks, no build step)

## Project structure
vision-board-2027/
├── index.html # Page markup
├── styles.css # All styles (theme via CSS variables)
├── script.js # Card rendering + Morning Mode logic
└── photos/ # Your own images (optional)

## How to run locally

1. Clone the repository.
2. Double-click `index.html` — it opens in any modern browser.
3. No build step, no dependencies, no server required.

## Customizing

- **Images:** replace the URLs in the `items` array in `script.js` with your
  own photos (e.g. `"photos/career.jpg"`) or free-to-use images.
- **Text:** edit `phrase`, `moment` and `step` for each card in `script.js`.
- **Colors:** change the CSS variables in `:root` inside `styles.css`.
- **Morning phrases:** edit the `phrases` array in `script.js`.

## Accessibility

- Each card is keyboard-focusable (`tabindex="0"`) and toggles on Enter/Space.
- Cards expose an `aria-label` describing the action.
- The motivational phrase uses `aria-live="polite"`.

## License

Personal project. Images from Unsplash are used as placeholders under the
Unsplash License.
