# Noventrix Solutions — Landing Page

Marketing landing page for Noventrix Solutions, built with React and Vite.

## Getting started

```bash
npm install
npm run dev      # dev server at http://localhost:5173
```

Other scripts:

```bash
npm run build    # production bundle into dist/
npm run preview  # serve the built bundle locally
```

## Project structure

```
index.html                  document shell, fonts, meta tags
public/favicon.svg
src/
├── main.jsx                entry point (global styles imported first)
├── App.jsx                 page composition
├── data/content.js         all page copy and card data
├── styles/global.css       design tokens, reset, shared primitives
└── components/             one .jsx + .css pair per section
    ├── Navbar / Hero / AiCore
    ├── Architecture / IntelligenceMap / Workforce / Solutions
    ├── Industries / Journey / Technology / FinalCta / Footer
    ├── SectionHeader.jsx   shared section heading
    └── Reveal.jsx          scroll-into-view fade wrapper
```

Text and cards live in [content.js](src/data/content.js) — editing copy or adding a
card there does not require touching a component.

### Styling

Plain CSS with custom properties. Tokens (colour, spacing, radii, easing) are
defined in [global.css](src/styles/global.css) alongside shared primitives
(`.container`, `.section`, `.btn`, `.flow-card`, `.icon-badge`); each component
owns a stylesheet for the rest.

`global.css` is imported before `App.jsx` in [main.jsx](src/main.jsx) so that base
styles land first in the bundle and a component rule wins a specificity tie.

## Responsive behaviour

Breakpoints: 1080px, 1000px, 860px, 760px, 600px, 480px, 420px.

Layout changes rather than merely shrinking:

- **Navigation** — the link row collapses into a hamburger drawer at 1080px, with
  a scrim, background scroll lock, Escape-to-close, and close-on-navigate.
- **Hero AI core** — orbit and core sizes are fluid (`clamp`), so labels stay at a
  readable size. Below 760px the orbiting nodes and the status card leave the
  ring and stack beneath it as a wrapped chip row.
- **Architecture diagram** — the four labels are absolutely positioned around the
  core on wide screens and reflow into a grid below it at 760px.
- **Transformation journey** — a seven-across horizontal timeline becomes a
  vertical timeline at 560px.
- **Industries** — the challenge/solution panel stacks and its arrow rotates to
  point downward.
- Buttons and tap targets are at least 44px tall; hero buttons go full width on
  phones.

## Accessibility

- Industry tabs implement the ARIA tab pattern with arrow/Home/End key support
  and a roving tabindex.
- The menu button exposes `aria-expanded` / `aria-controls`.
- Visible `:focus-visible` outlines throughout.
- `scroll-padding-top` keeps anchor targets clear of the fixed navbar.
- `prefers-reduced-motion` disables the orbit animation, scroll reveals, and
  smooth scrolling; reveal animations are skipped entirely when
  `IntersectionObserver` is unavailable, so content is never left hidden.
