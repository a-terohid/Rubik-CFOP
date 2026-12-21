# Content data

All learning content is static JSON in `src/data/`. There is no schema or validation step, and types in `src/types/algorithm.ts` cover the shape of algorithm data but not its values.

## Algorithm libraries

Used by `cross.json`, `F2L.json`, `OLL.json` and `PLL.json`:

```text
data[]                section
  title               accordion heading, also shown in the modal
  algos[]             case
    name              card and modal title
    img               single image path (Cross, F2L, PLL)
    imgages.shape     image of the case (OLL)
    imgages.forAlgo   image of the orientation used by the algorithm (OLL)
    algo.toMake[]     tokens that create the case from a solved cube
    algo.toComplete[] tokens that solve the case
```

`imgages` is misspelled in both data and components. Renaming it requires changing both together. If both `img` and `imgages` are missing, the card shows a short text instead and the dialog shows only the cube.

Section order is display order. The section number comes from the array index.

## Algorithm tokens

One move per array item: `["R", "U2", "R'"]`. Use a straight apostrophe for inverse moves.

- Faces: `R L U D F B`; wide: `Rw`, `Uw` and so on; slice: `M`, `S`; rotations: lowercase `x`, `y`.
- Repeats use separate tokens: `["(", "R", "U", ")", "* 3"]`. The multiplier must directly follow `)`.
- Grouping is supported only in `toComplete`. The modal does not expand `toMake`, and no current `toMake` uses groups.

## Images

Files live in `public/imgs/` and are referenced from the site root:

- `/imgs/Cross/<name>.png`
- `/imgs/F2l/<section>/<name>.png` (lowercase `l`)
- `/imgs/OLL/<section>/<case>/{shape,forAlgo}.png`
- `/imgs/PLL/<section>/<name>.png`

**Do not use commas in image paths.** `next start` returned 404 for them. Existing files use ` - ` where the case or section name has a comma.

Match spelling and letter case exactly. macOS often ignores case differences that fail on a case-sensitive server.

## Moves

`movementData.json` has a `MOVES_DATA` array with `symbol`, `name`, `description`, `axis`, `type`, `category` and `move`. The page groups by `type`; `category` is unused. `move` is passed to the cube, while `symbol` is displayed. They differ only for rotations: `X` is displayed and `x` is played.

## Fingering

`fingering.json` has a `data` array of token arrays. Tokens are displayed exactly as written.

## Adding a case

1. Add the image and check that its path matches.
2. Add the case to the right section.
3. Open it, confirm the starting position matches the image, and press Play to confirm it solves.

When these notes were written, all algorithm pairs were simulated with the `cubing` library. After `toMake` then `toComplete`, each reached its stage goal: cross solved, first two layers solved, last layer oriented, or cube solved up to a last-layer turn. The simulation did not compare images or names with positions, and no such test exists in the repository.
