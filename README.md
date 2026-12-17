# I. Gagan · Signal Studio

A dependency-free portfolio exhibit with three persistent accent palettes, project filters and case studies, an architecture walkthrough, and two browser-only synthetic demonstrations. No form backend, analytics, or collection of visitor content. Email links open the visitor’s mail client.

## Run

- `npm run dev`: local server with SEO markup (5173).
- `npm run build`: production output in `dist/`.
- `npm run preview`: serve the built output (4173).
- `npm i --no-save playwright`, then `CHROME_PATH=/path/to/chromium npm test` against the preview. Set `TEST_BASE_URL` to override the default.

`index.html` owns the semantic sections, `src/styles/signal.css` the design and motion, `src/signal.js` the project content and interaction state. The case studies describe public capabilities and explicitly mark synthetic demonstrations. The résumé source is `tools/resume/resume.html`; `tools/make_resume.mjs` creates its PDF.

Deploy through the existing Git-linked Vercel project. Non-production previews should not be indexed. Use the same stable portfolio URL as the production canonical and in the résumé. Motion respects the OS preference; users can also reduce motion on the page.

## Kinetic preview

- Move a mouse across the hero and project artwork to see the trail, portrait parallax, and pointer lens.
- Use Orbit, Prism, Warp, or Pulse on a touchscreen or with the keyboard.
- Reduce motion stops decorative movement without disabling modes, project filters, navigation, or demos.
- `node tests/kinetic.mjs` verifies motion, keyboard and touch on a running preview (Playwright and Chromium required for tests only).
