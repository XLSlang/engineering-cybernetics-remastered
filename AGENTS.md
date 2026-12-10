# AGENTS.md

## Project
- Single-page Vue 3 + Vite (ESM, `"type":"module"`) site presenting《工程控制论》第一章（引言）.
- No test/lint/typecheck scripts and no CI config; verification is `npm run build` (and `npm run dev` for manual review).

## Commands
- `npm install`
- `npm run dev` — Vite dev server on port 5173 (`vite.config.js` sets `open: true`).
- `npm run build` — production build to `dist/`.
- `npm run preview` — serve the built output.

## Source of truth / structure
- `src/main.js` mounts `App.vue` and imports `src/styles/main.css` (global styles). Component-scoped styles live in `BookHeader.vue` / `ChapterToc.vue`.
- `src/App.vue` is the renderer: it iterates `chapter1.blocks` and switches on `block.type` (`section`, `p`, `eq`, `figure`). To add content, edit `src/content/chapter1.js`; to add a figure, add a drawing in `src/drawings/`, export it, and register it in `App.vue`'s `drawMap` (keyed by the block's `ref`).
- `src/components/MathBlock.vue` renders display equations with KaTeX (`tex`, optional `tag`). Inline math inside `p` blocks is written as `\( ... \)` in HTML strings and typeset by MathJax (CDN, configured in `index.html` with `startup.typeset: false`; `App.vue` calls `window.MathJax.typesetPromise()` on mount). Keep this split in mind when changing math rendering.
- `src/composables/useCanvas.js` scales the canvas for `devicePixelRatio` then calls `draw(ctx, w, h)` with logical (CSS) width/height; drawing functions in `src/drawings/` should use those `w,h` coordinates (not `canvas.width/height`).
- `src/drawings/fig*.js` redraw figures described by the original text (geometry/labels/numbering matter); preserve equation/figure numbering and notation when editing content.

## Notes
- `dist/` exists in the workspace but is build output (gitignored); edit `src/`/`index.html`, not `dist/`.
- `README.md` is the default Vite template and does not describe this project. There are no other agent-instruction files (`CLAUDE.md`, cursor rules, copilot instructions) or `opencode.json`.
- Content is Chinese book text; keep wording/symbols faithful to the source when making content changes.
