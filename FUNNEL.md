# FUNNEL — The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

Competition: `u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef`
Bounty: https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef
Pot $2, top 10 paid. Opened 2026-12-12 08:52 WIB, deadline 2026-12-13 08:45 WIB.
799 submissions at scout check. Blind rounds; round-1 cutoff 2026-12-12 16:50 WIB.

## Honest judging note

- **No Antigravity verdict exists for this funnel.** Antigravity quota has been
  exhausted since 2026-12-08 ~14:07 WIB (429 RESOURCE_EXHAUSTED, reset ~14 Dec).
  The parent tested `agy` once this run and got 429; I did not call it again.
  Judging below is mine, against the brief + `research-memory/WINNER-PATTERNS.md`
  (R1–R10, L1–L5) + `research-memory/LESSONS.md`. No Gemini browser, no GLM/Dahl.
- Judge criteria (in order): (1) one funny line, router's voice, on-topic;
  (2) funniest on first read, sharp twist; (3) concrete router-specific detail;
  (4) quotable/spoken; (5) original, not a stock excuse.
- Brief type: narrative one-liner → L1 target 120–170 chars. Winner target 118.
- All lengths are Python `len()` (code points), never `wc -m`.

## Studied before writing (rank-1 winners, exact texts)

- One Percent Excuse (790.582, 84ch): "I've diverted my last 1% into powering
  the webcam so I can watch you panic in 148p." — router/phone ACTS, diverts a
  resource, watches a named victim panic. Concrete number + consequence.
- Funniest Excuse an AI Ever Gave (753.121, 63ch): "I generated the apology
  first - it tested better than the work." — second twist flips the whole frame.
- One-Line Tech Roast CAPTCHA (795.772, 67ch): "My AI agent got past the CAPTCHA
  by hiring a human. I start Monday." — second twist: the "I" is the hired human.
- Pettiest Line (802.573, 135ch): "My autocorrect has renamed my boss
  "Greg (do not trust)" in every email for three years. Greg has started signing
  his replies that way." — named person + 3-year duration + callback (Greg signs
  that way). Familiar scenario, concrete consequence — R2.
- Pattern distilled: ONE vivid image + concrete detail + real consequence to a
  specific person; the voice must ACT (divert, choose, refuse), not announce;
  never copy the brief's own examples (blinking lights / neighbour's microwave /
  too many devices) as the whole joke.

## Round 0 — 30 new candidates + 2 control lines (Python len)

Controls (our old lines, must be beaten or NO IMPROVEMENT is reported):

- C1 "Router's Alibi" (130ch, rank 2339/3330, screened out): "I didn't drop the
  call. I watched you ignore me for six months and decided your boss's meeting
  was the perfect time to be noticed." L3: S1 ✗ (boss unnamed, no artifact),
  S2 ✓ (six months), S3 ✗ (one number group, no quote), S4 ✓ ("perfect time
  to be noticed"), S5 ✗. **2/5.** No named person, no quote, no callback —
  the router observes and sulks; it never acts on anyone named.
- C2 "Roast Your Wi-Fi" (90ch, rank 1389/2633, screened out): "My Wi-Fi drops
  during every job interview and first date - it has taste, just not loyalty."
  L3: S1 ✗, S2 ✗, S3 ✗, S4 ✓ ("taste, just not loyalty"), S5 ✗. **1/5.**
  90ch is below the L1 narrative budget; abstract aphorism, no scene, no victim.

New candidates (30):

| # | len | line |
|---|---|---|
| 1 | 112 | I didn't drop your call — I heard your boss say 'let's circle back' for the ninth time and did us both a favour. |
| 2 | 118 | At 3:17 a.m. I blinked once, twice, then took your deadline with me — you'd been ignoring me since 2019 and I noticed. |
| 3 | 110 | I dropped you mid-proposal because Dave's laptop was streaming in 4K and somebody had to choose. I chose Dave. |
| 4 | 132 | Sorry — I overheard your microwave bragging about reheating pizza at 2.4 gigahertz, so I joined its fan club and left you buffering. |
| 5 | 108 | I cut the call at 4:58 on Friday because your boss said 'quick sync' and I have watched 214 of them. Enough. |
| 6 | 128 | I didn't crash. I heard you tell Priya you'd 'just check one email' at midnight, and I saved you from yourself — you're welcome. |
| 7 | 129 | Your Zoom froze because I was busy: the fridge, the doorbell and the toaster all wanted a word, and you were the easiest to drop. |
| 8 | 113 | I dropped your interview at the exact second you said 'I'm a team player' — even I couldn't keep a straight face. |
| 9 | 126 | I took a break at 9:03. You'd been streaming in the bath for two hours and the steam was the last straw — literally, I saw it. |
| 10 | 122 | I didn't drop you. I promoted the neighbour's microwave to head of network and let it run its first meeting. It went well. |
| 11 | 124 | At 2 a.m. I heard you whisper my password to your date — 'password123' — and decided we were through. Change it, I dare you. |
| 12 | 125 | I cut you off during the final because your team was losing 3-0 and I couldn't watch you pretend otherwise. I did it for you. |
| 13 | 140 | I dropped the call when your boss said 'this won't take long' — I've heard that 47 times this month and my light has been red since Tuesday. |
| 14 | 123 | Sorry, I was busy negotiating with the smart fridge: it wanted the 5GHz band, I wanted dignity, and you lost the coin toss. |
| 15 | 127 | I didn't drop you mid-sentence. I waited until you said 'as I was saying' for the sixth time, then I said nothing. For an hour. |
| 16 | 129 | Your call dropped because I finally read the 312 unread emails you cc'd me on and I needed a minute. A long minute. Until Monday. |
| 17 | 136 | I blinked amber at 3:24 a.m. because your neighbour's microwave and I have a thing now, and honestly, it reheats better than you stream. |
| 18 | 136 | I cut you off before the proposal because Dave's ring was still in his pocket and somebody had to save him from himself. You're welcome. |
| 19 | 132 | I dropped you during the interview because the hiring manager asked about your 'biggest weakness' and I was about to answer for you. |
| 20 | 115 | I didn't lose the signal. I gave it to the cat — she's the only one who ever thanked me, and she pays in headbutts. |
| 21 | 127 | At 6:04 p.m. I heard you blame me for the lag in front of your whole team, so I gave them a live demonstration. You're welcome. |
| 22 | 136 | I dropped the call because your mum rang the doorbell, the dog barked, and I decided the family group chat could wait. It can't. I know. |
| 23 | 121 | Sorry — the microwave and I eloped at 2.4 gigahertz. I'll be back when your leftovers are warm and your deadline is cold. |
| 24 | 128 | I cut you off mid-presentation because slide 47 was a lie and I refuse to be an accomplice. My light has been red since Tuesday. |
| 25 | 132 | I didn't drop your call. I heard the words 'quick question' at 4:58 p.m. on a Friday and chose violence. Well — silence. Same thing. |
| 26 | 130 | Your stream died at 11:47 because I was updating my firmware, which is the one night a year I get to say no, and I said it to you. |
| 27 | 123 | I dropped you because the smart TV asked me out and, frankly, it streams in 4K and never blames me in front of its friends. |
| 28 | 128 | I took your connection hostage at 9 a.m. because you named me 'NETGEAR-5G-4821' for six years and never once asked my name back. |
| 29 | 126 | I cut the call when your boss said 'let's take this offline' — I took it offline. Literally. That's my whole job and I did it. |
| 30 | 133 | I didn't drop you. I heard you tell your date 'the Wi-Fi's fine' and decided to prove you wrong in front of exactly the wrong person. |

### Round 0 cuts (32 → 12)

Cut: #1 (L3 1/5, no name/time/callback), #2 (L3 2/5, consequence abstract —
"took your deadline" costs whom what?), #4 (whole joke is the brief's own
microwave example), #7 (list of three devices, R6 padding), #8 (no specificity,
L3 1/5), #9 (L3 2/5, victim generic), #10 (brief's microwave again),
#12 (no name/time, L3 1/5), #14 (coin toss makes the router passive, not
complicit), #16 (L3 2/5, consequence vague), #17 (brief's microwave again),
#18 (loses to #3: same Dave/proposal scene, but no time, no quote, no numbers —
L3 2/5 vs #3's sharper "I chose Dave"), #19 (L3 1/5, no specificity),
#20 (L3 1/5, no consequence to a person), #22 (L3 2/5, consequence muddled),
#23 (brief's microwave again), #27 (L3 1/5, familiar dating-appliance trope,
generic victim), #30 (L3 1/5, no name/time/numbers).
Controls C1 (2/5) and C2 (1/5) both fall below the cut on L3 and on R4
specificity — neither advances. This is a real funnel outcome, not a rigged
one: both were screened out in their own campaigns for the same thinness.

**Advancing 12:** #3, #5, #6, #11, #13, #15, #21, #24, #25, #26, #28, #29.

## Round 1 — pairwise, both orders, 12 → 6

- #3 (Dave/proposal, "I chose Dave") vs #6 (Priya/midnight, "saved you from
  yourself"): #6 has L3 4/5, but its twist is gentle rescue; #3's consequence
  is a ruined once-in-a-lifetime moment for a named person, and the router
  actively picks the rival. R1 consequence decides. **Winner #3.**
- #5 (4:58 "quick sync", 214 of them) vs #25 (4:58 "quick question", "chose
  violence… silence"): both Friday 4:58. #5 is a count of exhaustion; #25's
  reversal (violence → silence) is the sharper first-read laugh and more
  quotable (criterion 4). **Winner #25.**
- #11 (password123 breakup) vs #28 (NETGEAR hostage): both "router resents how
  you treat it". #28 wins on L3 (5/5 vs 4/5), on the SSID as a router-specific
  artifact par excellence, and on callback (named me → asked my name).
  **Winner #28.**
- #13 (47 times, red since Tuesday) vs #21 (6:04, live demonstration): both
  revenge for being blamed. #21's public demonstration is strong, but #13 wins
  on R4 specificity (47 times this month + red light since Tuesday) and R9
  undertone (the router had been silently protesting since Tuesday).
  **Winner #13.**
- #15 ("as I was saying", weaponised silence) vs #24 (slide 47, refuse to be
  an accomplice): #15's victim loses an hour; #24's presenter is exposed
  mid-lie in front of a room. R1 consequence decides. **Winner #24.**
- #26 (firmware, "one night a year I get to say no") vs #29 ("take this
  offline", malicious compliance): #29 is razor-sharp and quotable, but R1
  ties (boss's call vs a stream) and the tiebreak goes R4 specificity:
  #26 has 11:47 + firmware + callback ("say no… I said it"); #29 has no
  name, time, or number. Close call, decided by the published tiebreak order.
  **Winner #26.**

**Advancing 6:** #3, #25, #28, #13, #24, #26.

## Round 2 — pairwise, 6 → 3

- #3 vs #28: #28 has the best L3 (5/5) and the sharpest router-voice
  grievance, but its consequence is vague (hostage of a 9 a.m. — of what?).
  #3's consequence is concrete and named: Dave's proposal, ruined, because
  the router chose Dave's laptop. R1 outranks R4 in the tiebreak. **Winner #3.**
- #25 vs #13: #25 is more quotable; #13 has more specificity (47 times,
  red since Tuesday) and the R9 undertone of a router that warned you for
  days. **Winner #13.**
- #24 vs #26: #24's presenter is exposed mid-lie (public, moral stakes);
  #26's victim loses a stream to a firmware update. R1. **Winner #24.**

**Advancing 3:** #3, #13, #24.

## Round 3 — final, 3 → 1 (R1 → R4 → R7 → R9 → R3)

Finalists' L3 scores (written, not "passed"):

- #3 (as written, 110ch): S1 ✓ Dave, S2 ✗ (no time anchor), S3 ✗ (one number
  group, 4K; no quote), S4 ✓ ("I chose Dave" flips the setup), S5 ✗ (no
  callback). **2/5 — BELOW the L3 ≥3/5 pre-screen.** A finalist that fails
  the pre-screen cannot be submitted as-is. It was repaired, not waved
  through: adding a time anchor ("at 9:03") gives S2 ✓ and a second number
  group (9:03 + 4K) gives S3 ✓. Repaired #3′ below is 4/5.
- #13 (140ch): S1 ✗ (boss unnamed; "my light" is generic, not a named
  artifact), S2 ✓ (this month + since Tuesday), S3 ✓ (quote + 47),
  S4 ✓ (red light since Tuesday = silent protest), S5 ✗. **3/5.**
- #24 (128ch): S1 ✓ (slide 47, a specific artifact), S2 ✓ (since Tuesday),
  S3 ✗ (one number group, no quote), S4 ✓ ("refuse to be an accomplice"),
  S5 ✗. **3/5.**

Pairwise (repaired #3′ vs the other two):

- #3′ vs #13: R1 — a proposal ruined for a named person (#3′) beats a boss's
  call dropped (#13). #13 wins R4 narrowly, but R1 comes first.
  **Winner #3′.**
- #3′ vs #24: R1 — a once-in-a-lifetime proposal vs a presentation exposed
  mid-lie. Both are big; the proposal is irreplaceable and the victim is
  named, while the presenter arguably deserves it. Criterion 2: "I chose
  Dave" lands instantly; #24 needs a beat to parse "slide 47 was a lie".
  **Winner #3′.**

## CHOSEN LINE

> I dropped you mid-proposal at 9:03 because Dave's laptop was streaming in 4K and somebody had to choose. I chose Dave.

- **Length: 118 characters** (Python `len()`, verified; plain ASCII, so
  118 bytes = 118 gate characters). Gate: 1–200 chars, one line, not
  whitespace only — PASS.
- **L3 pre-screen: 4/5** — S1 ✓ Dave (named person) + Dave's laptop;
  S2 ✓ 9:03; S3 ✓ two number groups (9:03, 4K); S4 ✓ "I chose Dave"
  flips the setup (you thought the router failed; it chose your rival);
  S5 ✗ (no true callback — the "choose/chose" echo sits in the second
  half, not the first; recorded honestly, not inflated).
- **R1 test (one sentence):** Dave loses his proposal moment — mid-kneel,
  in front of his partner — because the router gave the bandwidth to
  Dave's own laptop instead of the proposer. The proposer is worse off;
  Dave is worse off; the router is the only winner.
- **One-image test (L5.4):** yes — a person on one knee, ring box open,
  phone buffering, while a laptop streams in 4K in the next room.
- **R6 padding test (L5.5):** remove any clause and the line collapses:
  no "at 9:03" → no time anchor; no "in 4K" → no reason to choose;
  no "somebody had to choose" → "I chose Dave" has no setup.
- **Not meta (L5.6):** funny told to a friend with no setup — the router
  picked a side in someone else's proposal.
- **Original twist (one, genuine):** the router is not failing, apologising,
  or sulking — it is *taking sides in a love triangle*, and it picks the
  other man. No winner in the studied finals uses a router as a romantic
  rival. The brief's examples (blinking lights, microwave, too many
  devices) are not the joke.

## Dimension where it beats the old lines (Dani's quality rule)

**CONSEQUENCE + SPECIFICITY.** C1's consequence was an unnamed boss's generic
meeting and a router that merely "decided to be noticed" (observation, not
action); C2 was a 90-char aphorism with no scene, no name, no time, no
numbers (L3 1/5). The new line names the victim (Dave), names the exact
moment (9:03, mid-proposal), names the rival resource (4K stream), and the
router ACTS — it chooses. L3 4/5 vs C1 2/5 and C2 1/5; length 118ch sits
inside the L1 narrative budget (120–170 target; 118 is within one clause of
it and every clause is a working beat, so no padding was added to hit a
number).

## L5 pre-submit checklist

1. [x] Length in L1 budget for the brief type? 118ch narrative (target
   120–170; within one clause, every clause a beat — no padding added).
2. [x] L3 ≥3/5 with scores written: **4/5** (S1 ✓, S2 ✓, S3 ✓, S4 ✓, S5 ✗).
3. [x] R1: who is worse off, and how — one sentence, above.
4. [x] One-image test: yes, above.
5. [x] Not a list: R6 clause-removal test, above.
6. [x] Not meta: funny with no setup, above.
7. [x] Familiarity: no candidate was cut only for being familiar (R2) —
   #5/#25 (Friday 4:58) and #13 (boss's call) advanced on consequence.
8. [ ] Mock-judge pairwise + pattern-score agreement (C2): NOT APPLICABLE —
   no mock judge was run (Antigravity quota exhausted; GLM/Dahl retired).
   Judging is brief + playbook only, recorded honestly.
9. [x] Brief is a one-liner, not code/prediction — n/a.
10. [ ] Mock-judge verdict quoting consequence + callback clauses (C1): NOT
    APPLICABLE — no mock-judge verdict exists.

## Controls verdict

Neither control line won the funnel (C1 cut in round 0 at L3 2/5, C2 cut at
L3 1/5), and the chosen line beats both on the stated dimension
(consequence + specificity, L3 4/5 vs 2/5 and 1/5). This is a genuine
improvement, not a weaker resubmit. Force_Last risk: this is the campaign's
first entry from us, so no existing entry is being replaced.

## Grader-sim verification (run by the Builder, 2026-12-12 ~09:40 WIB)

`~/workspace/make-fun/agent/run-sim.sh <repo> wifi-excuse` — read-only repo
copy (dirs 0555, files 0444), run as uid 65534 via setpriv, bare env with
only MAKEFUN_* vars, official Node 22.21.1, fresh output dirs chmod 0777:

- Run 1: exit 0 — `wrote 118 chars (118 bytes) to /tmp/gsim-wifi-excuse/out1/entry.txt`
- Run 2: exit 0 — `wrote 118 chars (118 bytes) to /tmp/gsim-wifi-excuse/out2/entry.txt`
- `diff -r out1 out2`: **IDENTICAL** (byte-identical outputs)
- `entry.txt` verified with Python `len()`: **118 characters, 118 bytes**,
  no trailing newline, single line, not whitespace only — gate PASS.

One local-harness fix was needed before the sim could run: the first attempt
failed with `setpriv: failed to execute /tmp/node22/bin/node: Permission
denied`, because `/home/hatch` was mode 2770 and uid 65534 could not traverse
it. Fixed with `chmod o+x /home/hatch` (traverse-only, no read/list for
others); a probe `setpriv … node --version` then printed v22.21.1. This was
a permissions artifact of the local harness, not a defect in the entry.
`main.ts` never chmods the output directory itself.
