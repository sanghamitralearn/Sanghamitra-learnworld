# How maths attempts are scored

Every number on the admin student page comes from one module,
`Front/client/src/shared/attemptMetrics.js`. The server keeps a small copy of the status and score
rules in `Server/utils/scoreStats.js` (the server is deployed separately and can't import frontend
files), and a test checks that the two copies agree (`Server/test/attemptMetrics.test.js`).

## Attempt status

An attempt is saved when the warm-up ends (8 questions). It is updated if the student submits the
diagnostic (24 questions), and again after the recheck (a variable number of questions).

| Status | Rule |
|---|---|
| **completed** | Every diagnostic question answered. |
| **partial** | The diagnostic was submitted with at least one, but not every, question answered. |
| **abandoned** | No diagnostic question answered: the diagnostic was never started, or the student left before submitting it. |

Diagnostic answered = `diagnostic_total − diagnostic_unattempted`. Older attempts saved before that
counter existed use their answer rows if they have them; otherwise they count as fully answered.

**Assumption to confirm:** the recheck does not affect status. It is only offered for some
mistakes, and not at all when the diagnostic is 90% or better. The stored data can't tell
"recheck not offered" apart from "student left before the recheck". If the team wants
"completed = recheck done too", that needs a new field saved when the recheck is offered.

## Scores

- **Score = correct ÷ answered**, across warm-up, diagnostic and recheck. Unanswered questions are
  **not** counted as wrong. A skipped recheck item still counts as wrong, because the stored
  counters don't record recheck skips.
- **Completion rate** (shown separately): completed attempts ÷ all attempts. Per attempt, the
  diagnostic shows "x of 24 answered" when not every question was answered.
- Cells show **"Not reached"** for a phase with no answers (instead of 0/24 or 0/0), "Not needed
  (≥90%)" for a recheck that wasn't required, and **"n/a"** for points on an unfinished attempt.

## Headline numbers

- **Average, best, first → latest**: completed attempts only.
- **Unfinished count and caveat** sit next to these numbers at the top of the page.
- **Latest score card**: if the latest attempt is completed, it is compared with the **previous
  completed** attempt. If it is unfinished, the card says **"Attempt not completed"**, shows how far
  the student got, and shows the last completed score.
- **Trend chart**: the line joins completed attempts. Unfinished attempts are drawn as open
  circles, scored on answered questions, and are not part of the line.
- **"Dropped / improved recently"**: the average of the last 3 completed attempts compared with the
  average of up to 5 completed attempts before them. It needs at least 6 completed attempts, and a
  change of 15 points or more is reported. The rule is shown on the page.

## Topics and gaps

- Topic scores use the **latest attempt with diagnostic answers at each chapter + level**. This
  keeps "latest attempt at each level", but an abandoned restart no longer wipes out an earlier
  diagnostic. Levels whose most recent attempt is unfinished are listed separately (the
  "unfinished" warning).
- Topics are merged by name within a chapter, and only answered questions count.
- A **gap** is a topic below the threshold (default 60%) in the **diagnostic**. The summary
  sentence, the KPI tiles and the risk map all come from the same function (`topicMap`), so
  "N of M topics below 60% across K chapters" always matches the map.
- **Chapters**: "attempted" = any attempt at all; "with diagnostic data" = what the risk map can
  show. Both numbers appear, labelled.

## Status: "Needs intervention" (provisional, needs a decision)

| Status | Any of |
|---|---|
| Needs intervention | fewer than 50% of attempts completed (3+ attempts) · scores falling 15+ points (trend rule) · average of completed attempts below 40% · 2+ critical topic gaps in the diagnostic |
| Needs attention | any diagnostic topic below the threshold · fewer than 80% of attempts completed · the latest attempt at a level is unfinished |
| On track | none of the above |

The page lists which conditions applied and links to the full rule. **The thresholds are
placeholders; the teaching team needs to decide them.**
