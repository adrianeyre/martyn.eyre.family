# Illustrations

[Back to the README](../README.md)

The five pictures on the page are small, working interfaces rather than image files. They are built
with [Stageshow](https://github.com/benjitaylor/skills), so they follow the visitor's mode and theme
and stay sharp at any size.

| Picture    | File                            | Shows                                                  |
| ---------- | ------------------------------- | ------------------------------------------------------ |
| `design`   | `Design.tsx` (the animated one) | An O-ring groove being corrected in CAD                |
| `analysis` | `Analysis.tsx`                  | Stress in a connector shell, highest at a sharp corner |
| `mould`    | `Mould.tsx`                     | A tool that moulds polymer around a cable joint        |
| `drawing`  | `Drawing.tsx`                   | The face of a round connector                          |
| `program`  | `Program.tsx`                   | A lathe program, and the shape it turns                |

They are illustrations. None shows a real product or anything from Martyn's employer, and the Terms
and Conditions on the site say so.

## The engineering in the main one

A 3.53 mm O-ring sits in a groove 3.30 mm deep. It is squeezed by `1 − 3.30 ÷ 3.53`, or 7%, which is
too little to seal. At 2.85 mm deep it is squeezed by 19%, inside the usual 15 to 30% for a joint
that does not move. The drawing is made from those numbers, to scale, and the ring widens as it is
flattened because rubber keeps its volume. Change `RING`, `TOO_DEEP` or `RIGHT` in `Design.tsx` and
the picture follows.

## How they are loaded

`Page.tsx` reserves a space of the right shape for each picture and gives it a text description, from
`figures.ts`. When the page is ready, `src/client/main.ts` loads `mount.tsx`, which draws them. The
words on the page never wait for React, and nothing moves when the pictures arrive.

Each has two designs: a wide one, and a `compact` one with larger words for phones. They switch when
the space they are given is narrower than `below` in `Design.tsx` and `look.ts`. The media queries in
`site.css` keep that space on the right side of `below` and reserve the matching height. A test fails
if they do not.

## Motion

The CAD demo loops, so it has a **Pause demo** button, and it does not play for people who ask for
reduced motion. They see `poster`, its finished picture. It also stops when it is off the screen.

## Changing one

Stageshow's own checker finds clipped text, uneven margins and jumps in the animation. With
`pnpm run preview` running here, from a copy of the Stageshow repository:

```sh
cd stageshow && npm install
node scripts/film.mjs http://localhost:4923/ --select '[data-figure=design]' --width 1440 --every 900 --count 13 --gate --out design.png
node scripts/film.mjs http://localhost:4923/ --select .roles --width 390 --still --gate --out roles.png
```

Check at both 1440 and 390 wide. Look at the pictures it saves as well as the verdict.

When last checked, all five passed at both widths. It also lists jumps inside the rolling numbers,
which are Stageshow resetting digits out of sight, and says motion was not fully judged when the
computer drops frames.

## Adding one

1. Write the component in `src/illustrations/`, starting from the closest existing one.
2. Add its name and description to `figures.ts`.
3. Add it to `figures` in `mount.tsx`.
4. Place it on the page with `<Figure name="…" />`.
