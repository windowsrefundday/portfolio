# Joel Manuel portfolio

This branch is a dark, wide-layout portfolio prototype. The four HTML pages at the repository root are generated and can be served from any static host without installing packages.

To edit the site, change the shared profile and links in `src/content/site.mjs`, project or résumé data in `src/content/*.json`, or rendering in `src/views/` and `src/layout.mjs`. Styles live in `src/styles/`. The contact page uses a small standalone module to open an email draft.

Run `node build.mjs` after editing content or templates, then `node print-resume.mjs` to regenerate `assets/joel-resume.pdf` from the résumé page (needs Chrome). To preview locally, run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000`. The downloadable résumé and original project evidence are in `assets/`.

Anybody and Instrument Sans are embedded in `src/styles/font.css` under the SIL Open Font License (`src/styles/OFL.txt`). Roboto in `assets/fonts/` is used only for the printed résumé.
