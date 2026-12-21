# UI structure

## Routes


| Route | Entry | Template | Page metadata |
| --- | --- | --- | --- |
| `/` | `app/page.tsx` | `HomePage` | inherited |
| `/F2L` | `app/F2L/page.tsx` | `F2LPage` | own |
| `/OLL` | `app/OLL/page.tsx` | `OLLPage` | own |
| `/PLL` | `app/PLL/page.tsx` | `PLLPage` | own |
| `/fingering` | `app/fingering/page.tsx` | `FingeringPage` | own title and description |
| `/crose` | `app/crose/page.tsx` | `CrossPage` | own title and description |
| `/scramble` | `app/scramble/page.tsx` | `ScramblePage` | own title and description |
| `/movement` | `app/movement/page.tsx` | `MovementPage` | own title and description |

`/crose` is the real URL for the Cross page; `/cross` returns 404. There are no dynamic routes, nested layouts, or custom loading, error or not-found files.

## Shell

`app/layout.tsx` wraps every page:

```text
body (Geist, bg-canvas, text-fg, column layout)
  Navbar     fixed, z-50
  main       page padding, clears the navbar
  Footer     src/components/module/Fotter.tsx
```

## Navigation

`src/components/module/Navbar.tsx` holds the `items` array used by both menus. Order: Cross, F2L, OLL, PLL, Movement, Fingering, Scramble. The brand text links to `/`.

- From `lg`: an inline list.
- Below `lg`: a toggle opens a panel under the bar with a backdrop. It closes from the backdrop, the toggle, Escape, or a route change.
- The active link is an exact match on `pathname`, marked with `aria-current="page"`.
- `ThemeSwitcher` is visible at every width.

## Page composition

| Page | Structure |
| --- | --- |
| Home | Introduction with cube, stage cards, tool list |
| Cross, F2L, OLL, PLL | Centered header, stacked `AlgoSection` accordions, conditional `AlgoritmDetails` |
| Fingering | Centered header, tile grid |
| Movement | Header, then move list beside a sticky detail panel from `lg`; below, the detail comes first |
| Scramble | Header, then scramble and timer beside the cube from `lg`, stacked below; saved times underneath |

## Component map

| Component | Role |
| --- | --- |
| `elements/AlgoLibrary` | Shared body of the four algorithm pages; owns the selected case |
| `elements/PageHeader` | Centered page title and subtitle |
| `elements/AlgoSection` | Collapsible group |
| `elements/AlgoCard` | One case; supports one image, a shape/algorithm pair, or no image |
| `elements/AlgoritmDetails` | Case dialog |
| `elements/CubePlayer`, `elements/HeroCube` | Cube with Play and Reset; lazy version for the homepage |
| `elements/CubeViewer` | Cube player; see [architecture.md](architecture.md#cube-rendering) |
| `module/Navbar`, `module/Fotter`, `module/ThemeSwitcher` | Shell |

Paths are under `src/components/`. "Algoritm", "Fotter" and "crose" are the actual spellings in code.
