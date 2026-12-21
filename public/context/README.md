# Project context: Rubik CFOP

Reference notes for developers and AI coding assistants working on this repository. They describe what the code does today. If a note and the code disagree, the code wins: correct the note.

**The project in one paragraph:** a public, English-language Next.js site for learning the CFOP method of solving a 3x3 Rubik's Cube. It shows algorithm libraries (Cross, F2L, OLL, PLL) with animated cubes, a finger-trick list, a move-notation explorer, and a scramble timer, in light and dark themes. All content is bundled JSON. There is no backend, database, sign-in or application API.

## Documents

| File | Read it when you need to |
| --- | --- |
| [architecture.md](architecture.md) | Understand the layers, data flow, cube rendering and PWA setup |
| [features.md](features.md) | See what each feature does and where its code lives |
| [ui-structure.md](ui-structure.md) | Find a route, layout or component, or understand page composition |
| [design-system.md](design-system.md) | Match colors, type, spacing and component styles |
| [ui.md](ui.md) | Make an interface change or add a page |
| [content-data.md](content-data.md) | Add or edit algorithms, moves or case images |
| [rules.md](rules.md) | Check explicit rules and inferred conventions |
| [development-and-verification.md](development-and-verification.md) | Install, run, build, check, or look up configuration |
| [known-gaps.md](known-gaps.md) | Check known defects and unknowns before changing something |

There are no files for databases, authentication and permissions, or APIs because the project has none of them. Browser storage is covered in [features.md](features.md#scramble-timer).

## Keeping this current

- Update the relevant file in the same change that alters a route, JSON shape, shared component, script or visual convention.
- Remove an entry from [known-gaps.md](known-gaps.md) when it is fixed.
- Keep each fact in one file and link to it from the others.
- Anything under `public/` is served to visitors. Never add secrets, personal data or private operational details here.
- Paths in code formatting are relative to the repository root.
