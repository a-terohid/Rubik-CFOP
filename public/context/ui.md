# Making UI changes

Visual values are in [design-system.md](design-system.md). Structure is in [ui-structure.md](ui-structure.md).

## Add a page

1. Create a template in `src/components/template/`, using a similar page as the base.
2. Create a thin `app/<route>/page.tsx` that renders it. Add `metadata` there, as the other routes do.
3. Add the route to `items` in `src/components/module/Navbar.tsx`. Both menus update.
4. Start the template with `PageHeader`. The layout already provides page padding.
5. Update [ui-structure.md](ui-structure.md) and [features.md](features.md).

For a library page, render `AlgoLibrary` with a title, subtitle and JSON sections, as `CrossPage.tsx` does.

## Change the algorithm pages

- `AlgoLibrary`, `AlgoSection`, `AlgoCard` and `AlgoritmDetails` are shared by all four libraries, so check each one after a change.
- Handle all image forms: a single `img` (Cross, F2L, PLL), the `imgages` pair (OLL), and none (two Cross cases).

## Show a cube

Use `CubePlayer` for a case with controls, or `CubeViewer` directly, rather than creating another `TwistyPlayer`.

- Expand grouped tokens with `expandAlgorithm` before passing them.
- Display algorithms with `formatAlgorithm`, and never change their letter case: `x` and `Rw` are valid moves, but `RW` is not.
- To replay or reset, increment `playKey` or `replayKey`.
- It fills its container's width, up to 360px.

## Interaction patterns

- Use the color tokens and check both themes.
- Mark active items with `aria-pressed` or `aria-current`, and style from that attribute.
- Put `"use client"` on components that use state, effects or handlers.
- Avoid random values, dates or browser storage in the initial render. Gate such content with `useHydrated`, as the scramble page does.
- The scramble page listens for Space and R on `window`. Any text input added there must account for that.
- Open dialogs with `<dialog>` and `showModal()`, as `AlgoritmDetails` does. This handles focus, Escape and stacking.

## Responsive checks

Check below `sm`, between `sm` and `lg`, and above `lg`. Pay attention to:

- the mobile menu;
- the case dialog, which scrolls when taller than the screen;
- Movement, where the detail panel moves above the list below `lg`.
