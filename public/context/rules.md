# Rules and conventions

## Explicit rules

The repository has no `AGENTS.md`, `CLAUDE.md`, contribution guide or written style guide. `README.md` is the unmodified starter text. The only explicit rules are in configuration:

- TypeScript strict mode: `tsconfig.json`.
- Next.js core-web-vitals and TypeScript lint rules: `eslint.config.mjs`. `app/` and `src/` pass them.
- `.env*` files are ignored by Git: `.gitignore`.

## Inferred conventions

These are repeated patterns, not stated requirements.

| Convention | Examples |
| --- | --- |
| Routes only render a template and define metadata | `app/OLL/page.tsx`, `app/movement/page.tsx` |
| Components are split into `template` (pages), `module` (shell) and `elements` (reusable pieces) | `src/components/` |
| Components are arrow functions with a default export. `CubeViewer` is a named-export exception | `AlgoCard.tsx`, `Navbar.tsx` |
| Component files use PascalCase; utilities use camelCase | `AlgoSection.tsx`, `expandAlgorithm.ts` |
| Templates import with `@/src/...` for data and utilities, and relative paths for sibling components | `OLLPage.tsx`, `ScramblePage.tsx` |
| Learning content lives in JSON, not in components | `src/data/` |
| Styling is inline Tailwind with semantic color tokens; no CSS modules | all components, `app/globals.css` |
| Interface text is English. Some code comments are Persian | `src/utils/expandAlgorithm.ts` |

Formatting (indentation, quotes, semicolons) varies between files and no formatter is configured. Follow the file being edited.

## Constraints that are easy to break

- Preserve existing misspelled identifiers and the `/crose` URL unless the change is a deliberate rename of every use.
- Keep `rubik_records_v1` compatible with saved timer records.
- Do not hand-edit `public/sw.js` or `public/workbox-*.js`; production builds regenerate them.
- Do not change the letter case of algorithms.
- Do not put commas in image paths.

Reasons are in [architecture.md](architecture.md), [content-data.md](content-data.md) and [ui.md](ui.md).
