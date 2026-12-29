# Timing data: why do attempts go unfinished?

We collect this data so the team can find out why some attempts stop early. Possible causes are
restarts, rapid guessing, connection problems, or a 24-question diagnostic being too long for a
younger child on a phone. **The diagnostic length has not changed.** This data only feeds a later
review. It never changes a score or an attempt's status.

> Legal note: this is behavioural data about children. See docs/PRIVACY.md; the DPDP review
> should cover whether and how long it may be kept.

## What is recorded on each maths attempt

| Field | Meaning |
|---|---|
| `started_at` | When the warm-up began. |
| `diagnostic_started_at` | When the first diagnostic question appeared. Logged on the server the first time it is seen. |
| `diagnostic_submitted_at`, `recheck_submitted_at` | When each phase was submitted. |
| `answers[].time_elapsed`, `answers[].answered_at` | Seconds from a question appearing to the student's first answer, and the time of that answer. This now covers every phase, not just timed Level 4 diagnostics. |
| `diagnostic_answer_seconds` | Seconds per answered diagnostic question, saved by autosave **during** the diagnostic, so it exists even if the diagnostic is never submitted. |
| `last_question_reached` | The furthest diagnostic question shown (1-based). It never goes down. |
| `exit_reason` | Why the student last left mid-attempt: `tab_hidden`, `page_closed`, `navigated_away`, `timeout` (Level 4 timer), `restarted` (pressed "Start over"). It is cleared when the student comes back to the tab or submits the diagnostic. |
| `exits` | How many times the student left mid-attempt (approximate). |
| `last_activity_at` | The last autosave or submission received from the student's browser (server time). The admin's recent activity is ordered by it. |
| `client_errors[]` | Save failures seen by the browser: `attempt_create_failed`, `attempt_update_failed`, `progress_save_failed`, `diagnostic_started_without_attempt` (the warm-up save had failed). Each has an HTTP status (0 = network error). |

Server logs: `[math/diagnostic] started …`, `[math/diagnostic] submitted … x/24 answered`, and
`[math/client-error] …`. These contain attempt IDs and the student's opaque publicId only, never
an email or name.

## Autosave and resume

This already existed and is unchanged. The in-progress state (answers, question order, timers,
and now the timing data) is saved to the server after every answer, every 15 seconds, and when
the tab is hidden or closed. A student who comes back on any device continues from the same
question. "Start over" is the only way to discard it, and it now marks the old attempt as
`restarted`.

## Very fast answering

An answer given in **under 3 seconds** is "very fast". An attempt is flagged as **possible
guessing** when at least 3 of its diagnostic answers, and at least a quarter of them, are very fast
(`GUESS_RULE` in `shared/attemptMetrics.js`). The admin page shows a ⚡ chip in the attempt
history, a count in the Progress card, and a ⚡ beside each very fast answer in the question review.
This is a prompt to look closer, not a verdict.

## Reviewing the data

```
cd Server
node scripts/timingReport.js --since 2026-12-01
```

This prints one row per grade and level: completion %, partial/abandoned counts, quick restarts
(the same level started again within 10 minutes), median seconds per question, % very fast
answers, the median question reached when students left, median diagnostic minutes, exit reasons,
and save errors. It prints aggregates only.

Questions it should help answer, for example for Grade 5:
- Do students leave at a consistent point (e.g. around question 10–12)? That suggests length.
- Are exits mostly `tab_hidden`/`page_closed` with no save errors (leaving), or are there
  `client_errors` (connection)?
- Are quick restarts common after a weak warm-up?
- Do very fast answers cluster late in the diagnostic (fatigue or guessing)?
