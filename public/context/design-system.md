# Design system

Clear layered surfaces, thin borders and one blue accent, in light and dark themes. The dark theme is a near-black navy with raised slate surfaces; the light theme is white surfaces on a cool gray page. Styles are Tailwind utilities written inline, plus three small classes in `app/globals.css`. There is no component library.

## Color

Use the semantic tokens. `app/globals.css` defines both values of each one, and `tailwind.config.js` exposes them as Tailwind colors. Opacity modifiers such as `bg-inset/60` work.

| Token | Use |
| --- | --- |
| `canvas` | Page background, and cards nested in a surface |
| `surface` | Navbar, footer, panels, accordions, dialog |
| `inset` | Recessed areas: algorithm strips, cube frame, selected navigation |
| `line` | Borders and dividers |
| `fg`, `muted` | Primary and secondary text |
| `accent`, `accent-hover`, `on-accent` | Links, selection, primary buttons and the text on them |
| `setup`, `solve` | Setup and solving algorithms in the dialog |
| `danger` | Destructive actions and errors |

Every text token has a contrast of at least 4.5:1 on `canvas`, `surface` and `inset` in both themes. Recheck this when changing a value. Avoid raw palette classes such as `text-slate-400`: they do not follow the theme. The dialog backdrop is intentionally black in both.

The browser theme color is separate, in `src/utils/theme.ts`; keep it in step with `canvas`.

## Shared classes

- `.btn`: bordered button or link, 44px minimum height. Add `.btn-primary` for the main action.
- `.panel`: bordered surface with the light `card` shadow.
- `shadow-raised` is for hover lift, menus and the dialog.

A global `:focus-visible` outline uses the accent color. Selected states are styled from `aria-pressed` or `aria-current`, so the visual and announced states match.

## Typography

- **Geist** is loaded from local files in `src/constants/font.ts` (weights 400 to 900) and applied on `body`.
- Vazirmatn, a Persian/Arabic typeface, is also declared there, with preloading off, but not applied anywhere.
- Page titles: `text-4xl lg:text-6xl font-bold`, with `tracking-tight`, through `PageHeader`.
- Section titles: `text-lg lg:text-xl font-semibold`.
- Body and controls: mostly `text-sm`; labels `text-xs`.
- Moves and algorithms: `font-mono`.

## Layout

- Content width: `max-w-7xl mx-auto`; Scramble is `max-w-6xl` and the dialog `max-w-4xl`.
- Page padding is set once, on `main` in `app/layout.tsx`, and clears the fixed navbar.
- Give single-column grids an explicit `grid-cols-1`, so wide content such as the cube cannot stretch them.
- Radius: `rounded-2xl` for cards, accordions and modal; `rounded-xl` for panels; `rounded-lg` for buttons and algorithm strips.

## Breakpoints

Tailwind defaults, mobile first. `lg` (1024px) is the main switch to desktop layouts.

| Grid | Columns |
| --- | --- |
| Algorithm cards | 1, `sm` 2, `lg` 4 |
| Fingering tiles | 2, `sm` 3, `md` 4, `lg` 6 |
| Move buttons | 3, `sm` 6 |
| Homepage stages | 1, `sm` 2, `lg` 4 |

## Icons, images and motion

- Icons come from several `react-icons` sets: `io`, `io5`, `tfi`, `md` and `hi`.
- Case images are PNGs in `public/imgs/`. They are transparent and shown with `next/image`.
- Clickable cards lift with `hover:-translate-y-0.5` and take an accent border.
- Transitions are effectively disabled when the visitor prefers reduced motion. Cube animations play only on request.
