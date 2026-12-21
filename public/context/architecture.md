# Architecture

## Stack

| Concern | Used | Evidence |
| --- | --- | --- |
| Framework | Next.js 16.1.3, App Router, webpack mode | `package.json`, `app/` |
| UI | React 19.2.3, TypeScript in strict mode | `tsconfig.json` |
| Styling | Tailwind CSS 3 through PostCSS | `tailwind.config.js`, `postcss.config.mjs` |
| Cube rendering | `cubing` (`TwistyPlayer`) | `src/components/elements/CubeViewer.tsx` |
| Icons | `react-icons` | navbar, section, card, modal |
| PWA | `next-pwa` 5 | `next.config.ts` |

`three`, `@react-three/fiber` and `@react-three/drei` are declared, but nothing in `app/` or `src/` imports them directly.

## Layers

```text
app/<route>/page.tsx        route entry; metadata on some routes
  -> src/components/template/   one full-page component per feature, including HomePage
       -> src/components/elements/  reusable feature pieces
       -> src/data/*.json           bundled content
       -> src/utils/*.ts            helpers, theme store, hydration hook
       -> src/types/                shared content types
app/layout.tsx              shell: Navbar and Footer from src/components/module/
```

Route files stay thin: they render one template and hold any metadata.

The `@/*` alias points to the **repository root**, so imports look like `@/src/components/...`.

## Data flow

Templates import JSON at build time. There is no fetching, server action, route handler, middleware or global state library.

For the four algorithm pages:

1. The template passes its JSON sections to `AlgoLibrary`, which holds the shared page.
2. `AlgoLibrary` maps sections to `AlgoSection`, which renders each case as an `AlgoCard`.
3. Clicking a card passes the case plus its section title up through `onSelect`.
4. `AlgoLibrary` stores it in `selected` and mounts `AlgoritmDetails`.

State is component-local and is lost on navigation. Two things persist, both in the browser's `localStorage`: timer history ([features.md](features.md#scramble-timer)) and the theme choice (below).

All routes were statically prerendered in the build check. Movement, Scramble and the algorithm library are Client Components, which are also rendered on the server, so their initial render must be deterministic. Scramble waits for `useHydrated` because its content is random and browser-specific.

## Theme

`src/utils/theme.ts` owns the preference: `light`, `dark` or `system`. Explicit choices are saved under `rubik_theme`; `system` removes the key.

1. An inline script in `app/layout.tsx` sets or removes the `dark` class on `<html>` before first paint. `suppressHydrationWarning` covers that change.
2. `ThemeSwitcher` reads and writes the store through `useSyncExternalStore`.
3. The store follows operating-system changes while on `system`, and changes made in other tabs.

Colors are CSS variables, so components need no theme logic. See [design-system.md](design-system.md#color).

## Cube rendering

`CubePlayer` adds Play and Reset buttons and is used by the case dialog and homepage. The homepage loads it through `HeroCube`, a client-only dynamic import. `CubeViewer` is the only wrapper around `TwistyPlayer`. It creates the player imperatively in an effect and removes it on cleanup.

| Prop | Effect |
| --- | --- |
| `scramble` | Setup algorithm; defaults to `x2`. A change rebuilds the player |
| `visualization` | `"3D"` (default) or `"2D"`. A change rebuilds the player |
| `replayKey` | Increment to rebuild the player. If `move` is set, it plays again |
| `move` | Plays immediately when set or changed |
| `solve` | Algorithm to play, but only once `playKey` is non-zero |
| `playKey` | Increment to play `solve` |

The counter "keys" are ordinary props used as imperative triggers, not React `key` attributes.

Callers prefix setups with `x2`, a whole-cube rotation that turns the cube over before the case is applied.

`src/utils/expandAlgorithm.ts` flattens grouped tokens such as `( R U ) * 3` before playback, because that spelling is a project format. It throws on unbalanced parentheses or an invalid multiplier. See [content-data.md](content-data.md#algorithm-tokens).

## PWA

`next.config.ts` wraps the config with `next-pwa`, disabled when `NODE_ENV` is `development`. A production build generates `public/sw.js` and `public/workbox-*.js`, which are committed. Do not edit them by hand.

The generated precache list includes files under `public/`, so images, fonts and these context documents are part of it. The service worker is currently **not registered** on App Router pages; see [known-gaps.md](known-gaps.md#pwa).

## Deployment

Page metadata uses a `vercel.app` address, which suggests Vercel hosting. No deployment or CI configuration exists in the repository, so this is an inference.
