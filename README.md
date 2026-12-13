# Your Fridge Light Saw Everything at 3 A.M.

[![make.fun · u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/aangerk/fridge-light-20261213/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/aangerk/fridge-light-20261213/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

One line spoken by the fridge light at 3 a.m. about the leftover being
eaten, in at most 160 characters. See the bounty:
https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d

## The entry (134 characters)

> 3 a.m. and I'm lit on Dad's cold lasagna — "just checking the expiry," you mumble. At breakfast Grandma takes the fall; I never blink.

## Why this line

- **Fridge-light voice, first thing:** "I'm lit" puts the speaker inside
  the fridge — the light itself, awake at 3 a.m., watching the door open.
- **A concrete leftover:** Dad's cold lasagna, not a generic snack — the
  ownership makes the theft legible in four words.
- **An excuse you can hear:** "just checking the expiry," mumbled mid-bite
  with the door still open — nobody checks an expiry date with a fork
  already in the lasagna.
- **Blame with a name on it:** at breakfast Grandma takes the fall — a
  real person absorbs the crime, which is exactly how it goes in every
  kitchen.
- **The turn lands last:** "I never blink" reframes the whole night —
  the light isn't just lighting the scene, it's the only witness that
  never sleeps, and it knows Grandma is innocent.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is a single line of
1–160 characters carrying the fridge-light voice, the leftover, the
excuse, the breakfast blame, and the closing turn.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 134 characters (136 bytes UTF-8), inside the 1–160
  character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
