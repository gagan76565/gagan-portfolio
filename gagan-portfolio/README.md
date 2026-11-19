# I.Gagan — Portfolio

Dark-first, zero-dependency portfolio (vanilla ES modules + CSS, no bundler, no runtime packages).
All content lives in `src/data/` — nothing personal is hard-coded in the UI.

## Run
```bash
npm run dev        # http://localhost:5173  (live, SEO block injected)
npm run build      # → dist/   (copies public/ + src/, writes SEO, robots.txt, sitemap.xml)
npm run preview    # serves dist/ on http://localhost:4173
npm run check:links  # HEAD-checks every external URL in the config (needs internet)
```
Requires Node 18+. There is nothing to `npm install` to run or deploy the site.

## Edit your content
| What | File |
| --- | --- |
| Name, headline, email, LinkedIn, GitHub, education, certifications | `src/data/site.js` |
| The 7 projects (features, status, links, caveats) | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Timeline (approximate periods — edit to real months) | `src/data/journey.js` |
| Contact form backend | `contact.endpoint` in `src/data/site.js` (Formspree / Web3Forms URL). Empty → the form opens the visitor's mail app and says nothing was sent. |
| JanMitra / Wellness links | set `links.github` / `links.live` (and the status label) in `projects.js` |

Feature status badges: `live` (verified on the public site), `built`, `progress`, `planned`, `scope`.

## Assets
```bash
python3 tools/make_cutout.py photo.jpg           # hero portrait: cut-out + plate (+ --mask / --rect to refine)
CHROME_PATH=/usr/bin/google-chrome node tools/make_brand_assets.mjs   # favicons + 1200×630 og-image (needs playwright)
CHROME_PATH=/usr/bin/google-chrome node tools/make_resume.mjs         # rebuild resume PDF from tools/resume/resume.html
```
Resume PDF lives at `public/resume/I-Gagan-Resume.pdf`; the site's buttons switch on automatically when it exists.

## Deploy to Vercel (free Hobby plan)
1. Push this folder to a GitHub repo and import it at vercel.com/new (Framework: **Other**).
   `vercel.json` already sets build command `node scripts/build.mjs` and output `dist`.
2. In Project → Settings → Environment Variables add `SITE_URL=https://your-domain` (enables canonical, og:url, sitemap).
3. Deploy. Add a custom domain later in Settings → Domains.

## Tests
```bash
npm i -D playwright            # once, locally
npm run dev &                  # in another shell
CHROME_PATH=/path/to/chrome node tests/e2e.mjs
```
58 checks: console errors, nav, theme, skills tabs, modal, counters, form validation + submit modes, mobile menu,
cursor, magnetic, reduced motion, overflow at 10 widths, a11y basics. The frame-pacing check is a headless
software-GL regression guard only — not a real-device performance measurement.
