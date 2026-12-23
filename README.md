<img src="brand/mudra-lockup-sanskrit.svg" alt="Mudra" height="48">

# Mudra

A design system built for people and for AI: 180 pages of foundations, components and patterns for web and mobile, with light and dark themes. Live docs: https://aanandkarthikeyan.github.io/mudra-ds/

## Use it

```html
<link rel="stylesheet" href="https://aanandkarthikeyan.github.io/mudra-ds/dist/mudra.css">
<script src="https://aanandkarthikeyan.github.io/mudra-ds/dist/mudra.js" defer></script>

<button class="btn primary">Pay now</button>
```

Set `data-mode="dark"` on `<html>` for the dark theme. Load Inter and Literata from Google Fonts.

| File | What it holds |
| --- | --- |
| `dist/mudra.css` | Tokens and every component |
| `dist/mudra.js` | Menus, tabs, steppers, one-time codes, dialogs (3 KB) |
| `dist/tokens.css`, `dist/tokens.json` | Tokens alone, as CSS variables or W3C design tokens |
| `dist/icons.mjs` | 805 icons, outline and filled, as tree-shakeable SVG strings |
| `dist/components.json`, `llms.txt`, `llms-full.txt` | Component facts for AI tools |

## Work on it

```bash
npm install
npm run build   # writes dist/ and llms*.txt
npm start       # http://localhost:8000
```

- `tokens.js` is the single source of design tokens
- `core.js` is the docs engine; `pages-*.js` register the pages
- `styles.css`, `ai.css`, `more.css` and `plus.css` hold the styles
- `src/mudra.js` is the library behaviour; `tools/icons.json` lists the icons by category
- `index.html` loads `dist/site.css` and `dist/site.js`, so run the build before pushing

Icons are from [Hugeicons](https://hugeicons.com) free, MIT. Pushing to `main` updates GitHub Pages.
