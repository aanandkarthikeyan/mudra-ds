<img src="brand/mudra-lockup-sanskrit.svg" alt="Mudra" height="48">

# Mudra

A design system built for people and for AI. Foundations, 70+ components, patterns, and a full AI section (prompt input, streaming messages, citations, agent controls and a customizable chatbot widget), each with light and dark themes and mobile previews.

## Run locally

It is a static site with no build step.

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

- `index.html` loads everything
- `tokens.js` is the single source of design tokens
- `core.js` is the docs engine (navigation, pages, previews, code tabs)
- `pages-*.js` register the pages; `styles.css` and `ai.css` hold the component styles
- `icons.js` holds the Hugeicons used on the site

## Deploy

Any static host works. Live on GitHub Pages: https://aanandkarthikeyan.github.io/mudra-ds/
