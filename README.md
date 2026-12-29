# Arthi Jagadeesan — Interactive CV

Cyber Purple edition of my professional portfolio, hosted on GitHub Pages.

**Live portfolio:** https://arthijagadeesan.github.io/cyber-purple-cv/

## Project structure

```text
cyber-purple-cv/
├── index.html       # Semantic CV markup and portfolio content
├── styles.css       # Responsive layouts, themes, typography and CSS animations
├── script.js        # Vanilla JavaScript interactions and Canvas animations
├── README.md        # Setup and implementation notes
└── assets/          # Local company logos, certification logos and icons
```

## Technology stack

- HTML5 — semantic sections, accessible navigation, details and dialog elements.
- CSS3 — custom properties, Flexbox, Grid, responsive media queries, transitions and keyframe animations.
- Vanilla JavaScript — event listeners, localStorage preferences, skill filtering, case-study dialogs, copying links, and print handling.
- Canvas 2D API — moving particle network in the hero and circuit-board data pulses across the lower page.
- GitHub Pages — static hosting and deployment.

The portfolio has no external runtime dependencies, framework, backend or database.

## Run locally in VS Code

1. Download or clone this repository.
2. Open its folder in Visual Studio Code.
3. Open `index.html` in a modern browser, or use Live Server from VS Code.
4. Keep the HTML, CSS, JavaScript and assets in their original relative locations.

## How the page works

The HTML owns the CV content. CSS handles appearance, layout, themes and print output. JavaScript progressively adds interactivity and handles the two Canvas animation systems. The animation toggle and the system reduced-motion setting pause motion. The theme preference is retained locally in the browser.

The logo assets identify employers and certification issuers. The insurance portal illustration is a fictional sample; it does not contain proprietary client data.

## Code maintenance

To edit your CV, start with `index.html`. Update the theme in the CSS custom properties, and change case-study details or animation settings in `script.js`.

This source was separated from the previously deployed self-contained HTML version with the assistance of ChatGPT. The content and visual design have been retained.
