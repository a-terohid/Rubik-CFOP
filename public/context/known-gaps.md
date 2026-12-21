# Known gaps

Observed on 2026-12-21. Items are marked **run** (seen in a browser or by running a check on a production build) or **code** (established by reading).

## Content

- **Two Cross cases have no image** and carry descriptive names based on their moves: "Left side, wide U'" and "Right side, wide U". `src/data/cross.json` (code)
- **Four Cross names appear twice.** Each pair has the same name and image but different algorithms. `src/data/cross.json` (code)

## PWA

- **The service worker is not registered.** `next-pwa` puts its registration code in the `main` chunk, which App Router pages do not load. No registration existed after loading the site. (run)
- **The committed service worker is out of date.** Its precache list predates several routes and image names. A production build regenerates it. (code)

## Maintenance

- **Apparently unused:** `three`, `@react-three/fiber` and `@react-three/drei` have no direct imports, `autoprefixer` is not enabled in `postcss.config.mjs`, and the Vazirmatn font is declared but not applied. Confirm before removing. (code)
- **Root `README.md` is starter text** and says Geist loads through automatic font optimization; the project uses local font files. (code)
- **No automated tests exist.** (code)

## Unknowns

- Hosting, deployment process and the live site's state were not checked. The repository has no deployment configuration.
- Whether spellings such as `/crose` are intentional is not recorded. External links to that URL may exist.
- Plans for a Persian version are not documented. The site has no localization, and its language is fixed to English.
- Case names and images were not compared with the actual cube positions.
- Browser checks used desktop Chrome, with narrow widths simulated in frames. Real phones, touch input, other browsers and screen readers were not tested.
