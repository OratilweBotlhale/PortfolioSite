# Oratilwe Radikeledi — Portfolio

Static HTML, CSS and JavaScript. No build step, no dependencies, no backend.

## Run locally
Open `index.html`, or serve the folder: `python3 -m http.server 8000`.

## Edit content
Almost everything is in `assets/js/data.js`: availability line, links, projects, skills, lab items, journey.
The hero, About and contact wording are in `index.html`.

- **Résumé:** add the PDF to `assets/`, then set `site.resume: "assets/Oratilwe_CV.pdf"`.
- **New project:** copy an entry in `projects`. Filters and case-study pages update themselves.
- **Screenshot:** add `assets/img/name.webp` (1400px wide) and `name-sm.webp` (720px), then set `cover: "name"`
  and `gallery: [{ src: "name", alt: "..." }]`.
- **Missing details:** open any page with `?draft` (for example `index.html?draft`) to see gaps in Quick Look and case studies.
- **AWS lab:** when it is real, add a project with `category: "cloud"` and fill `architecture`, `decisions`,
  `security`, `deployment` and `cost`. Then update or replace the lab entry.

## Writing longer case studies
1. Open `project.html?id=ziltrex&draft` (use any project id). Every empty section shows the field to add.
2. In `assets/js/data.js`, find that project and type between the quotes or brackets:

       problem: "What the client needed, in two or three sentences.",
       goals: ["First goal", "Second goal"],
       challenges: ["What went wrong and how you solved it"],

3. Save and refresh. Filled sections appear; empty ones stay hidden from visitors.

Motion effects are in `assets/js/fx.js`; the neon styling is the last block of `styles.css`.

## Deploy to GitHub Pages
1. Back up the current site: `git checkout -b old-site && git push -u origin old-site && git checkout main`.
2. In your `PortfolioSite` repository, replace `index.html` with this folder's contents.
   `styles.css`, `script.js` and `README.txt` in the root are no longer used.
3. Commit and push to `main`. In Settings → Pages, deploy from `main` / root.

If the address changes, update `og:url` and `og:image` in `index.html` and `project.html`.

## Known limits
- `project.html?id=...` still works and is the template for the project pages.

## SEO
- Each project has its own page, `work-<id>.html`. After adding or renaming a project, run `node tools/seo.js`.
  This also rebuilds `sitemap.xml`.
- If the site's address changes, update `BASE` in `tools/seo.js` and the URLs in `index.html` and `project.html`.
- Submit `sitemap.xml` in Google Search Console.
