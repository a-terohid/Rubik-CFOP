# Development and verification

## Setup

The installed Next.js version requires Node.js 20.9 or later. The repository does not pin a version. `package-lock.json` is committed, so npm is the evident package manager.

```bash
npm ci
npm run dev
```

The development server uses port 3000 by default.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server, webpack mode; PWA generation disabled |
| `npm run build` | Production build, including TypeScript checking |
| `npm run start` | Serve an existing build |
| `npm run lint` | ESLint |

There is no test, type-check or format script. For types alone, run `npx tsc --noEmit`.

Both `dev` and `build` pass `--webpack`; `next-pwa` integrates through webpack, so keep the flag while it is used.

**A production build rewrites `public/sw.js`, which is tracked by Git.** Review that diff, or build in a separate copy when only checking.

## Configuration

No environment variable needs to be set.

| Name | Purpose |
| --- | --- |
| `NODE_ENV` | Set by the Next.js commands. `next.config.ts` reads it to disable the PWA in development |

## Check results

Observed on 2026-12-21 with Node.js 24:

| Check | Result |
| --- | --- |
| `npx next build --webpack` | Passed; all routes prerendered as static |
| `npx tsc --noEmit` | Passed |
| `npx eslint app src` | Passed with no warnings |
| `npx eslint .` | No errors; warnings only from the generated service-worker files, which are not ignored |
| Automated tests | None exist |

## Manual checks

With no tests, check affected behavior in a browser:

- Libraries: open a section and a case, then Play and Reset. Include an OLL case with a repeated group, such as "Positive back and forth pair".
- Movement: select moves of each type, then Repeat.
- Scramble: Start and Stop with buttons and Space, Reset, 2D/3D, reload to confirm history, and Clear History.
- Theme: Light, Dark and System, then reload.
- Images: on a production build, not only in development.
- Navigation: desktop and mobile menus.
- Use a production build for anything involving the PWA.
