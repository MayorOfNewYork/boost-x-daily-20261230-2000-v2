# Boost X — Dec 30 v2

[![make.fun · boost-x-daily-20261230-2000](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261230-2000/MayorOfNewYork/boost-x-daily-20261230-2000-v2/rank.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261230-2000/MayorOfNewYork/boost-x-daily-20261230-2000-v2/reward.svg)](https://make.fun/bounty/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)

Entry for the Make.Fun Boost X daily edition of 30 December 2026
(`boost-x-daily-20261230-2000`), submitted as the v2 repository
`MayorOfNewYork/boost-x-daily-20261230-2000-v2`.

## What this does

`main.ts` verifies the four quote posts made for this edition. It reads
`POSTS.json` from the bot directory, checks that the file holds exactly
four `https://x.com/Crawvo/status/<id>` URLs, and writes a `report.json`
summarising the count and the extracted post ids.

## Layout

- `main.ts` — the verifier program (TypeScript, Node.js built-ins only).
- `POSTS.json` — the four quote-post URLs, recorded separately.
- `.makefun/owner.json` — payout wallet ownership record for Make.Fun.

## Running it

The program defaults to reading from `/bot` and writing to `/output`.
For a local check, point the environment variables at stand-in folders:

```sh
BOT_DIR=. OUTPUT_DIR=./out npx tsx main.ts
cat out/report.json
```

A successful run prints the path of the report it wrote and the number
of post ids it validated. The run fails loudly instead — with a message
naming the offending entry — if the file does not hold exactly four
distinct, well-formed Crawvo status URLs, so a missing or duplicated
quote is caught before submission rather than after.
