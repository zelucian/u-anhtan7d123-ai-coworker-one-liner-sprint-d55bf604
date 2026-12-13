# AI Coworker One-Liner Sprint

[![Bounty](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![Rank](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/zelucian/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/rank.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![Reward](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/zelucian/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/reward.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)

## The line

> My AI coworker summarized the meeting, flagged the risks, and volunteered me.

**77 characters** (gate: a single line of 1–120 UTF-8 characters, not only whitespace).

## How to run

Dependency-free Node, CommonJS style:

```sh
node main.ts
```

This writes the line plus a trailing newline to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), creating the
output directory recursively if needed. Before writing, a self-check trims
the line and verifies it is non-empty, single-line, and 1–120 characters.

## Why this line

It is built as a three-beat escalation in parallel past tense —
*summarized / flagged / volunteered* — so the first two beats sound like a
genuinely helpful meeting tool and the third quietly betrays the narrator.
"Volunteered me" is the twist: the AI coworker does not take the work, it
assigns it, which is a fresh angle compared with the familiar
hallucination, "as an AI", job-stealing, and prompt jokes. The sentence
ends on the shortest, most stressed word — "me." — so the punchline lands
cleanly on a first read, with no setup beyond a meeting everyone recognizes.

## Self-judge rounds

Judged against the published criteria, in order: on-topic single line;
funniness (wit, surprise, clean punchline); brevity/shape; freshness;
clarity on first pass.

### Round 1 — candidate pool

Eight candidates, scored overall out of 10:

| # | Candidate | Chars | Score | Note |
|---|-----------|-------|-------|------|
| A | My AI coworker summarized the meeting, highlighted the risks, and volunteered me. | 81 | 9.0 | Triad escalation, betrayal twist |
| B | My AI coworker summarized standup in seconds, then assigned me my own job back. | 79 | 8.8 | Explicit reversal, slightly explanatory |
| C | I promoted my AI coworker. Now it delegates my questions back to me, but in a nicer font. | 89 | 8.6 | Two twists, but longer two-sentence shape |
| D | I asked my AI coworker to think outside the box. It returned a bigger box with bullet points. | 93 | 8.1 | Visual, but "outside the box" is a cliché frame |
| F | My AI coworker took notes, made action items, and somehow all of them are mine. | 79 | 8.0 | Relatable, but a human coworker could do this |
| H | My AI coworker doesn't take credit. It just quietly puts its name in every file's metadata. | 91 | 7.9 | Clever, needs a beat to parse "metadata" |
| G | My AI coworker never calls in sick, but it does occasionally reboot during my presentation. | 91 | 7.8 | Specific, but the sick-day setup is familiar |
| E | My AI coworker has perfect memory, except for the one file I actually need. | 75 | 7.4 | Clean, but the memory joke is well-worn |

Winner: A, for the strongest surprise-per-character and the cleanest
final-word punchline.

### Round 2 — word-by-word repair of the winner

- "highlighted" → "flagged": four characters shorter (81 → 77), sounds
  more like real meeting software, and tightens the rhythm so the
  punchline arrives sooner.
- "the meeting" kept over "our meeting": more universal, same length.
- "the risks" kept plural: it quietly implies there is work to be done,
  which is what makes "volunteered me" land without spelling it out.
- Tested appending "for every fix" — clearer, but it moves the punchline
  off "me." and explains the joke; rejected.
- Parallel past-tense verbs (summarized / flagged / volunteered) verified:
  helpful → cautious → betrayal, each beat one step worse for the narrator.

Repaired line: 77 characters, single line, clear on first pass.

### Round 3 — pairwise check against the runner-ups

- **A vs B (standup):** B is more explicit, but "assigned me my own job
  back" explains its reversal; A's "volunteered me" is shorter, ruder,
  and funnier. A wins on funniness and shape.
- **A vs C (promoted / nicer font):** C has two twists, but needs two
  sentences and 89 characters; the delegation joke is also a familiar
  manager gag. A wins on brevity and freshness.
- **A vs F (action items are mine):** same meeting territory, but F is
  passive ("all of them are mine") while A is an active betrayal
  ("volunteered me"). A wins on surprise.

**Verdict:** ship A. One full round found no remaining material weakness:
on-topic, single line, 77/120 characters, fresh angle, and the punchline
is the last word.

*Built with Muse. [?ref=182mp9cr](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604?ref=182mp9cr)*
