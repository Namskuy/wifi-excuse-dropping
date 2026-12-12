# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![Make.fun](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![Rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/Namskuy/wifi-excuse-dropping/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![Reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/Namskuy/wifi-excuse-dropping/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

Competition: `u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef`
Bounty: https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef

## Winning line

> I dropped you mid-proposal at 9:03 because Dave's laptop was streaming in 4K and somebody had to choose. I chose Dave.

- **Character count: 118** (Python `len()`, verified — plain ASCII, so code
  points = bytes = gate characters).
- **Gate check:** 1–200 characters, single line, not only whitespace — PASS.
- **Program:** `main.ts` writes exactly this line to `entry.txt` in the
  output directory (`MAKEFUN_OUTPUT_DIR` or `/output`), with a gate
  self-check before writing and a byte-exact read-back verification after.

## How it was chosen

Funnel recorded in `FUNNEL.md`: 30 new candidate lines plus our 2 old lines
as controls, cut to 12, then pairwise elimination 12 → 6 → 3 → 1 against
the house judge criteria (funniest on first read, router's voice with a
concrete detail, quotable, original) and the winner playbook (R1–R10, L1–L5).

The winner beat the slide-47 line (#24) and the 47-times line (#13) in the
final: the router does not fail by accident — it takes sides in a love
triangle and picks the other man. Dave loses his proposal moment mid-kneel
because the router gave the bandwidth to Dave's own laptop. The twist is
one clause long ("I chose Dave") and lands on first read.

No Antigravity verdict exists for this funnel: Antigravity quota has been
exhausted since 2026-12-08 (429 RESOURCE_EXHAUSTED, reset ~14 Dec), so the
line was judged against the brief and the winner playbook only, and that is
recorded honestly in `FUNNEL.md`.

## How to run

```sh
node main.ts
```

Requires Node 22.18 or later (TypeScript runs as-is). Writes `entry.txt`
to `$MAKEFUN_OUTPUT_DIR` (or `/output` when unset).

## Verification

Grader-sim (`run-sim.sh`, read-only copy, uid 65534, Node 22.21.1, bare env):
run 1 exit 0, run 2 exit 0, outputs byte-identical; `entry.txt` is 118 chars
(Python `len()`), 118 bytes, no trailing newline. Full record in `FUNNEL.md`.
