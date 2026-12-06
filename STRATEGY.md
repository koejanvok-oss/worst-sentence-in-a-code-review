# Strategy — worst sentence in a code review

Task restated from parent assignment: one line only, the line itself with no setup or explanation, at most 280 characters, written to /output/entry.txt.

Scoring rubric used for every candidate (1-5 each, 25 max):
- Fit: reads as a single worst sentence heard in review, standing alone
- Recognition: humour lands from a familiar review moment, no explanation needed
- Specificity: names a concrete artefact (diff, PR, variable, test, commit, release)
- Spoken: sounds like real desk speech in one breath
- Freshness: avoids stock cliches about compilation, local machines, or tests being someone else's job

## Own candidates

| # | Candidate | Fit | Recognition | Specificity | Spoken | Freshness | Total |
|---|---|---|---|---|---|---|---|
| A | You fixed the flaky test by deleting the assertion, didn't you. | 5 | 5 | 5 | 5 | 4 | 24 |
| B | This is the third time I've reviewed this exact bug, it's just wearing a different variable name. | 5 | 5 | 4 | 5 | 5 | 24 |
| C | Your diff touches billing, auth, and the homepage — which one were you actually trying to fix? | 5 | 4 | 5 | 5 | 4 | 23 |
| D | This variable name is the only honest documentation in the whole pull request. | 4 | 4 | 4 | 4 | 4 | 20 |
| E | I approved your last PR without reading it, so let's not pretend this one got a closer look. | 5 | 4 | 3 | 5 | 4 | 21 |
| F | If I approve this, I'm also approving the 2 a.m. page with my name on it. | 4 | 4 | 4 | 5 | 4 | 21 |
| G | The commit message says "final fix" for the fourth time this week. | 4 | 4 | 4 | 4 | 3 | 19 |
| H | You renamed the function but left every call site lying about what it does. | 5 | 4 | 5 | 4 | 4 | 22 |

Notes:
- A accuses a concrete cheat (deleting an assertion to pass a flaky test); instantly recognisable and hard to hear.
- B turns a repeat bug into a visual gag tied to a variable name; freshest angle.
- C names three unrelated areas in one diff; strong spoken question.
- D is cutting but reads more like a compliment with a sting than the worst sentence.
- E is devastating but less specific about this change.
- F ties approval to on-call consequences; recognisable, slightly indirect.
- G is familiar but the joke is mostly in the repeated phrase.
- H is specific and cutting, a little denser to say aloud.

Provisional leader before second voice: A and B tied at 24. A edges it on specificity of the act named; B edges it on freshness. Final pick after scoring second-voice candidates and rewriting any winning angle in my own words.

## Second voice

Four extra candidates were obtained from the free second-voice model and scored on the same rubric. They are paraphrased here by angle only, not copied as entry text:

| # | Angle (paraphrase) | Fit | Recognition | Specificity | Spoken | Freshness | Total |
|---|---|---|---|---|---|---|---|
| S1 | Author force-pushes, wiping the diff under review | 5 | 5 | 5 | 4 | 5 | 24 |
| S2 | Merge keeps one side of every conflict, review restarts | 5 | 5 | 5 | 4 | 4 | 23 |
| S3 | Rename a variable to match release-notes wording | 3 | 2 | 4 | 4 | 3 | 16 |
| S4 | Release already scheduled, approval demanded first | 5 | 4 | 5 | 5 | 4 | 23 |

S1's angle is the freshest in the whole pool: a force-push invalidating review work already done. Rewritten in my own words as a tighter, more spoken line:

| # | Candidate | Fit | Recognition | Specificity | Spoken | Freshness | Total |
|---|---|---|---|---|---|---|---|
| R | I force-pushed while you were reviewing, so the diff you just read no longer exists. | 5 | 5 | 5 | 5 | 5 | 25 |

## Final pick

R (25/25) beats A and B (24/25). It names a concrete act (force-push) and artefact (diff), sounds like one casual spoken sentence, gets its laugh from recognition among anyone who has lost review comments to a force-push, and avoids the crowded test/compiler/local-machine angles. Shipping R.
