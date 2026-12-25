# dev SAM Story

Sameer Saifi's portfolio: an illustrated, scroll-driven notebook that walks through what I do, how I got here, the things I've built and how to reach me.

Live at **https://sameer745288.github.io**

## What's inside

| Part | Files |
| --- | --- |
| Page structure and chapters | `index.html` |
| Notebook look and layout | `style.css` |
| Scroll story, projects shelf, desk drawer, learning log | `app.js` |
| ROM workshop pages | `workshop.js`, `workshop.css` |
| Contact inbox and postcard form | `inbox.js`, `inbox.css` |
| Animated scenes and the pause toggle | `motion.js`, `img/motion/` |
| Illustrations and icons | `img/` |

## Running it locally

It's a plain static site with no build step. Serve the folder with any static server:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploying

GitHub Pages serves the `main` branch from the repository root. Every push to `main` goes live.
