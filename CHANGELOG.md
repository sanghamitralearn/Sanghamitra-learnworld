# Changelog: reviewer feedback before the Nalanda pilot (2026-12-02)

Commits, in order: `A0` access control → `A` privacy (+ docs) → `B+D` attempt status and the shared
calculation layer → `C` timing data → `E` mistake patterns → `F` contrast. Detailed rules are in
`docs/PRIVACY.md`, `docs/METRICS.md`, `docs/TIMING.md` and `docs/ACCESSIBILITY.md`.
Tests: `cd Server && npm test` (144 tests, all fictional data).

## ⚠ Needs a human decision

1. **Legal: guardian consent and the DPDP Act.** Nothing records guardian consent for minors.
   The timing data and per-student "likely reason" profiling may count as tracking children.
   Retention periods (attempts, timing, audit log) are undecided. A lawyer needs to review
   before launch. See `docs/PRIVACY.md`.
2. **Password reset is still open (not changed, by decision).** Anyone can set a new password for
   any account, admins included, knowing only its email. This should be fixed before real data
   is collected at scale.
3. **"Needs intervention" thresholds.** They are provisional and shown on the page: under 50% of
   attempts completed, a falling trend of 15+ points, a completed-attempt average under 40%, or 2+
   critical diagnostic gaps. "Needs attention" covers any gap, under 80% completion, or an
   unfinished latest attempt. All numbers are placeholders for the teaching team.
4. **Does the recheck count towards "completed"?** It currently doesn't (assumption below).
5. **Grade 9 misconception tags need a curriculum review.** The Grade 9 bank had no tags. All
   3,060 wrong options are now tagged from the authors' own option feedback, using 38 named Grade 9
   misconceptions (`Server/seed/tools/g9Misconceptions.js`); 5.5% are "Not yet grouped". The
   matching is keyword-based, so a teacher should spot-check it. **Re-seed Grade 9** to load them
   (see below).
6. **Audit log retention:** kept forever with no IP address, per your choice. Revisit with the
   legal review.

## What changed

**A0. Access control (found during exploration, worse than reported).**
`/api/admin/*` had no server-side check at all, so anyone could download every student's scores
and email. Student endpoints also trusted an `email` sent by the browser, letting any logged-in
user read or write anyone's results. All admin routes are now behind
`authenticate + requireStaff` (401/403). Student routes use the session user only. Tests list
every admin route automatically.

**A. Privacy.** Students get an opaque random UUID (`publicId`). No email appears in any URL, API
path or log. Admin screens show masked emails (`ch*******@gmail.com`). A logged "Reveal" (any
admin) shows the full address, and print views always show it masked. The audit log records
who viewed or revealed which student and when. Admin pages and API responses send
`Referrer-Policy: no-referrer` and `no-store`. Demo mode comes two ways: a `demo` login role that
the server forces onto fictional students (read-only), and a per-tab admin switch.
**Deploy step:** run `node scripts/backfillPublicIds.js` once.

**B. Did not finish vs performed poorly.** Each attempt is completed / partial / abandoned.
Scores count answered questions only. Averages, best, first→latest and the trend line use
completed attempts, and unfinished ones are hollow points. Cells show "Not reached" and "n/a"
instead of zeros. The unfinished count and caveat sit next to the headline numbers. The latest
card compares with the previous *completed* attempt, or says "Attempt not completed".

**C. Why attempts go unfinished.** The app now records per-question seconds (every phase),
start and submit times, the furthest question reached, why the student left (tab hidden, page
closed, restarted, timeout), and browser save errors. These are saved by the existing autosave
even if the diagnostic is never submitted. Answers under 3 seconds are flagged as possible
guessing. `scripts/timingReport.js` aggregates by grade and level. Resume already existed and
is unchanged. The diagnostic length is unchanged.

**D. One calculation layer.** Every number on the student page comes from
`shared/attemptMetrics.js`. The summary sentence is generated from the same topic map it
describes. Both "chapters attempted" and "chapters with diagnostic data" are shown, labelled.
The trend claim states its window and method. The status shows the rule and the reasons it fired.

**E. Mistake patterns.** About 1,700 bank labels are grouped into 22 named families (98% coverage,
original label kept). Each "Why" is labelled "from a designed wrong answer" (all current data)
or "likely reason" (any future model output). A topic needs 3+ answered questions before it can
be a gap. Each family shows whether it was cleared or still seen in the recheck, and teachers can
Confirm or Dismiss it (audited). The existing strengths are kept.

**F. Contrast.** The chapter-card captions went from 2.86:1 to 5.94:1. Text was darkened and the
card background lightened via CSS variables, with font sizes unchanged. Before, 15 of 29
text/background pairs failed WCAG AA; now all pass, checked at 360px and on a simulated dim screen.

## Assumptions

- "Completed" = every diagnostic question answered. The recheck is optional and conditional, and
  the stored data can't tell "not offered" from "left before it".
- Topic analysis uses the latest attempt *with diagnostic answers* at each level, so an abandoned
  restart doesn't erase an earlier diagnostic. The unfinished warning still lists it.
- A skipped recheck item counts as wrong (recheck skips aren't stored as counters).
- The server keeps a copy of the status and score rules (it deploys separately), and a test
  enforces that both copies agree.
- Score records with no matching login account show "No account" and can't be opened.

## Before / after: fictional student "Kiran (demo)"

Seven attempts: two completed Level 1 attempts, two Level 2 restarts 3 minutes apart that never
reached the diagnostic, a completed Level 2 attempt, a Level 3 diagnostic submitted with 9 of 24
answered, and a final Level 3 attempt left after a 2/8 warm-up. (The fixture is in
`Server/test/fixtures/fictionalStudent.js`; the numbers are asserted in `attemptMetrics.test.js`.)

| Headline | Before | After |
|---|---|---|
| Latest score | **6%** (2/32) | **Attempt not completed**: warm-up 2/8, diagnostic not submitted · last completed 66% |
| Change vs previous | "28 pts lower than previous attempt" | none (no comparison against an unfinished attempt) |
| Average | 42% (all 7) | **74%** (3 completed) |
| Best | 83% | 83% |
| First → latest | 72% → 6% | 72% → **66%** (completed only) |
| Completion | not shown | **43%** (3 of 7) · 4 unfinished, "scores may understate" |
| Level 3 partial attempt | 11/32 = 34% | 11/17 = **65%** of answered, "9 of 24 answered" |
| Trend chart | sawtooth 72·83·16·19·66·34·6 | line 72·83·66, plus 4 hollow points |
| Status | (driven by any unfinished diagnostic) | **Needs intervention**: "Only 3 of 7 attempts completed (43%)" |

A screenshot of the new page with demo data is at `docs/img/admin-student-demo.png`.

## Grade 9 misconception tags (added later the same day)

The Grade 9 JSON banks had no misconception field, but every wrong option has feedback written by
the question author ("Chose 7x³⁰, adding the coefficients and multiplying the powers. Do the
opposite: …"). `seed/tools/convertG9Json.js` now:

- splits that feedback into the **why** (what went wrong, in the author's words) and the **fix**;
- assigns one of **38 named Grade 9 misconceptions** (`seed/tools/g9Misconceptions.js`, e.g.
  "Exponent Rule Confused", "Cross Term Lost When Expanding Brackets", "Bounds Misapplied",
  "Percentage Taken of the New Amount Instead of the Original") by keyword, error clause first;
- writes `misconceptionId` on every wrong option and a `misconceptions[]` entry per question.

All 3,060 wrong options are tagged: 94.5% with a named misconception, and 167 (5.5%) as
"Not Yet Grouped (Grade 9)" for a curriculum reviewer. Each label maps to the intended family in
the consolidated taxonomy (tested). Because the matching is keyword-based, some tags will be
imperfect: teachers can Dismiss a pattern, and the curriculum team can refine a `match` list and
re-run the converter.

**To load the tags into the database** (this replaces the 24 Grade 9 chapter-levels' questions
with the same questions plus tags; student attempts are not touched), from `Server/`:

```
for %f in (seed\mathSeedG9Ch*.js) do node %f
```
(PowerShell: `Get-ChildItem seed\mathSeedG9Ch*.js | ForEach-Object { node $_.FullName }`)
