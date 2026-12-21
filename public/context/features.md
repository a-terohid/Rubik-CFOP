# Features

Everything is public. There are no user roles or accounts. Routes and composition are in [ui-structure.md](ui-structure.md).

## Algorithm libraries

Routes: `/crose` (Cross), `/F2L`, `/OLL`, `/PLL`.

| Library | Sections | Cases | Data |
| --- | --- | --- | --- |
| Cross | 1 | 12 | `src/data/cross.json` |
| F2L | 6 | 41 | `src/data/F2L.json` |
| OLL | 15 | 57 | `src/data/OLL.json` |
| PLL | 3 | 21 | `src/data/PLL.json` |

- Sections are native `<details>` elements, independent of each other and closed initially. A library with a single section (Cross) starts open.
- A card shows the case name, image, solving algorithm (`toComplete`, prominent) and setup algorithm (`toMake`, small).
- Clicking a card opens `AlgoritmDetails`, with larger images, both algorithms and an animated cube.
- The cube starts in the case, set up with `x2` plus `toMake`. **Play** runs `toComplete`; **Reset** rebuilds the starting position.
- The modal is a native `<dialog>`. It closes with its button, Escape or a backdrop click, and returns focus to the card.
- There is no search, filtering, favorites or learning progress.

Code: `src/components/template/{CrossPage,F2LPage,OLLPage,PLLPage}.tsx`, `src/components/elements/`.

## Fingering

Route: `/fingering`. A static grid of 36 short move sequences from `src/data/fingering.json`. The tiles have no action, and the data has no finger-placement information.

Code: `src/components/template/FingeringPage.tsx`.

## Movement explorer

Route: `/movement`. Lists 54 moves from `src/data/movementData.json`, grouped by `type`: 18 face, 18 wide, 9 slice and 9 rotation. Selecting one shows its name, description, axis and type, and animates it. **Repeat** replays it. Nothing is selected initially. Below `lg`, selecting a move scrolls to the detail panel above the list.

Code: `src/components/template/MovementPage.tsx`.

## Scramble timer

Route: `/scramble`. Code: `src/components/template/ScramblePage.tsx`, `src/utils/rubikScramble.ts`.

- **Scramble:** 20 random moves. Consecutive moves never share an axis. This is a random-move scramble, not a random-state one.
- **Preview:** the scrambled cube in 3D or 2D.
- **Timer:** driven by `requestAnimationFrame`. Controls are a Start/Stop toggle and Reset, or Space and R. Held keys and Ctrl, Cmd or Alt combinations are ignored, and Space goes to a control that has keyboard focus. There is no inspection countdown.
- **Stopping** saves a record but does not generate a new scramble. **Reset** discards the current time without saving.
- **Stats:** best, mean and worst over all saved records, not the averages of 5 or 12 common in speedcubing. With no records, an empty message is shown instead.
- **History:** newest first. **Clear History** asks for confirmation. A message appears if the browser blocks saving.

Records are stored under the `localStorage` key `rubik_records_v1` as an array:

| Field | Type | Meaning |
| --- | --- | --- |
| `time` | number | Milliseconds |
| `scramble` | string | Space-separated moves |
| `date` | number | Epoch milliseconds; saved but not displayed |

Records stay in that browser. Unreadable data is ignored on load. If this shape changes, handle existing saved records or change the key version.

## Home

Route: `/`. A static introduction: a playable PLL case, the four CFOP stages in order with algorithm counts, and links to the practice tools. Counts are calculated from the JSON files.

Code: `src/components/template/HomePage.tsx`.

## Theme

Every page has a Light, System and Dark switcher in the navbar. System is the default. See [architecture.md](architecture.md#theme).
