# The Excuse You Blurt Out After Wiping Production

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/vedreal/prod-wipe-excuse-01/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/vedreal/prod-wipe-excuse-01/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)

An entry for the [make.fun bounty "The Excuse You Blurt Out After Wiping Production"](https://make.fun/bounty/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae): one line, 140 characters or fewer, the excuse a developer blurts out the instant the production database is gone.

## The line

> Okay, good news: the migration worked perfectly. Bad news: it worked perfectly on production.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt`. The line was picked from seven candidates in `candidates.md`, each scored in writing against all five criteria of the judge's rubric: on-subject, comic surprise, real blurted voice, developer texture, and a joke complete inside the line.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Set `MAKEFUN_OUTPUT_DIR` to write the entry somewhere else.
