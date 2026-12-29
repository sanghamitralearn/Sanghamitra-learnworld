const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const MathQuestion = require('../model/MathQuestion');
const MathChapter = require('../model/MathChapter');
const MathProgress = require('../model/MathProgress');
const { MathScore, addOrUpdateMathAttempt, EXIT_REASONS } = require('../model/MathScore');
const { notifyNewMathAttempt } = require('../utils/notify');

// Public: catalog of every grade/chapter/level combination, used by the Math hub page.
router.get('/catalog', async (req, res) => {
  try {
    const chapters = await MathChapter.find({ hidden: { $ne: true } }).sort({ grade: 1, chapterName: 1, level: 1 });
    res.json(chapters);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Question bank (warmup + diagnostic + recheck) for one grade/chapter/level.
router.get('/questions', authenticate, async (req, res) => {
  const { grade, chapter, level } = req.query;
  if (!grade || !chapter || !level) {
    return res.status(400).json({ error: 'grade, chapter and level are required' });
  }
  try {
    const questions = await MathQuestion
      .find({ grade, chapterSlug: chapter, level: Number(level) })
      .sort({ phase: 1, order: 1 });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Fields a client may set on its own attempt. Anything else in the body (e.g. _id, email) is dropped.
const ATTEMPT_FIELDS = [
  'grade', 'chapter_slug', 'chapter_name', 'level',
  'warmup_correct', 'warmup_total', 'diagnostic_correct', 'diagnostic_total', 'diagnostic_unattempted',
  'recheck_correct', 'recheck_total', 'total_score', 'warmup_time', 'diagnostic_time', 'recheck_time',
  'avg_time_per_correct', 'answers', 'started_at', 'diagnostic_started_at',
  'diagnostic_submitted_at', 'recheck_submitted_at', 'last_question_reached', 'exit_reason'
];
const pickAttemptFields = (src) => {
  const out = Object.fromEntries(Object.entries(src || {}).filter(([k]) => ATTEMPT_FIELDS.includes(k)));
  if ('exit_reason' in out && !EXIT_REASONS.includes(out.exit_reason)) delete out.exit_reason;
  return out;
};

// Save a bootcamp attempt for the signed-in user. Called as soon as the warm-up
// finishes so progress isn't lost if the user never does the diagnostic or recheck.
// The owner is always the session user; any username/email in the body is ignored.
router.post('/scores', authenticate, async (req, res) => {
  const { attempt } = req.body || {};
  if (!attempt || typeof attempt !== 'object') {
    console.error('[math/scores] rejected: missing attempt in request body');
    return res.status(400).json({ error: 'attempt is required' });
  }
  try {
    const user = await addOrUpdateMathAttempt(req.rootUser.name, req.rootUser.email, pickAttemptFields(attempt));
    const savedAttempt = user.attempts[user.attempts.length - 1];
    console.log(`[math/scores] saved attempt ${savedAttempt._id} (${attempt.chapter_slug}, level ${attempt.level})`);
    res.status(201).json({ message: 'Score saved successfully', attemptId: savedAttempt._id });
    notifyNewMathAttempt(req.rootUser.name, attempt).catch((err) => console.error('Failed to post score notification:', err.message));
  } catch (err) {
    console.error('[math/scores] failed to save score:', err.message);
    res.status(500).json({ error: 'Server error, failed to save score' });
  }
});

// Update one of the signed-in user's own attempts (diagnostic / recheck checkpoints).
router.patch('/scores/:attemptId', authenticate, async (req, res) => {
  const { updates } = req.body || {};
  if (!updates || typeof updates !== 'object') {
    return res.status(400).json({ error: 'updates are required' });
  }
  if (!mongoose.isValidObjectId(req.params.attemptId)) {
    return res.status(400).json({ error: 'Invalid attempt id' });
  }
  try {
    const userScores = await MathScore.findOne({ email: req.rootUser.email });
    if (!userScores) return res.status(404).json({ message: 'Attempt not found' });
    const attempt = userScores.attempts.id(req.params.attemptId);
    if (!attempt) return res.status(404).json({ message: 'Attempt not found' });
    const fields = pickAttemptFields(updates);
    Object.assign(attempt, fields);
    // Submitting is activity too: the admin's recent activity is ordered by this, even if autosave failed.
    attempt.last_activity_at = new Date();
    await userScores.save();
    if (fields.diagnostic_submitted_at) {
      const answered = attempt.diagnostic_total - attempt.diagnostic_unattempted;
      console.log(`[math/diagnostic] submitted attempt ${attempt._id}: ${answered}/${attempt.diagnostic_total} answered${attempt.exit_reason ? `, ${attempt.exit_reason}` : ''}`);
    } else {
      console.log(`[math/scores] updated attempt ${req.params.attemptId}`);
    }
    res.status(200).json({ message: 'Attempt updated successfully' });
  } catch (err) {
    console.error('[math/scores] failed to update score:', err.message);
    res.status(500).json({ error: 'Server error, failed to update score' });
  }
});

// The signed-in user's own past attempts, optionally filtered by grade/chapter/level.
// An `email` query parameter is ignored: students can only ever read their own scores.
router.get('/scores', authenticate, async (req, res) => {
  const { grade, chapter, level } = req.query;
  try {
    const userScores = await MathScore.findOne({ email: req.rootUser.email });
    if (!userScores) return res.status(404).json({ message: 'User not found' });

    let attempts = userScores.attempts;
    if (grade) attempts = attempts.filter((a) => a.grade === grade);
    if (chapter) attempts = attempts.filter((a) => a.chapter_slug === chapter);
    if (level) attempts = attempts.filter((a) => a.level === Number(level));

    res.status(200).json({ username: userScores.username, attempts });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------------------------------------------------------------------
// In-progress bootcamp state (resume where the student left off).
// Always keyed to the signed-in user's own email, never one from the client.
// ---------------------------------------------------------------------
function progressKey(req, source) {
  const { grade, chapter, level } = source;
  if (!grade || !chapter || !level) return null;
  return { email: req.rootUser.email, grade, chapter_slug: chapter, level: Number(level) };
}

// List every bootcamp this user has in progress (for "Resume" badges on the hub).
router.get('/progress/all', authenticate, async (req, res) => {
  try {
    const docs = await MathProgress.find({ email: req.rootUser.email }, { state: 0 });
    res.json(docs.map((d) => ({ grade: d.grade, chapter: d.chapter_slug, level: d.level, updated_at: d.updated_at })));
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/progress', authenticate, async (req, res) => {
  const key = progressKey(req, req.query);
  if (!key) return res.status(400).json({ error: 'grade, chapter and level are required' });
  try {
    const doc = await MathProgress.findOne(key);
    if (!doc) return res.status(404).json({ message: 'No saved progress' });
    res.json({ state: doc.state, updated_at: doc.updated_at });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/progress', authenticate, async (req, res) => {
  const key = progressKey(req, req.body);
  const { state } = req.body;
  if (!key || !state || typeof state !== 'object') {
    return res.status(400).json({ error: 'grade, chapter, level and state are required' });
  }
  try {
    await MathProgress.updateOne(key, { $set: { state, updated_at: new Date() } }, { upsert: true });

    // Keep the saved attempt's phase times and timing data current as the student goes, so they
    // are recorded even if the student leaves mid-phase and never submits.
    // $max: a late/out-of-order save never lowers a time or the furthest question reached.
    if (state.savedAttemptId && mongoose.isValidObjectId(state.savedAttemptId)) {
      const secs = (v) => (Number.isFinite(Number(v)) ? Math.max(0, Math.round(Number(v))) : 0);
      const t = state.phaseTime || {};
      const max = {
        'attempts.$.warmup_time': secs(t.warmup),
        'attempts.$.diagnostic_time': secs(t.diagnostic),
        'attempts.$.recheck_time': secs(t.recheck)
      };
      const set = { 'attempts.$.last_activity_at': new Date() };
      const tel = state.telemetry;
      if (tel && typeof tel === 'object') {
        max['attempts.$.last_question_reached'] = Math.min(secs(tel.lastQuestionReached), 500);
        max['attempts.$.exits'] = Math.min(secs(tel.exits), 1000);
        if (EXIT_REASONS.includes(tel.exitReason)) set['attempts.$.exit_reason'] = tel.exitReason;
        // Seconds per answered diagnostic question, in answer order (kept even if never submitted).
        const seconds = Object.entries(tel.answers || {})
          .filter(([k, v]) => k.startsWith('diagnostic|') && v && Number.isFinite(Number(v.s)))
          .sort(([, a], [, b]) => String(a.at).localeCompare(String(b.at)))
          .slice(0, 200)
          .map(([, v]) => Math.max(0, Math.round(Number(v.s) * 10) / 10));
        set['attempts.$.diagnostic_answer_seconds'] = seconds;
      }
      await MathScore.updateOne({ email: key.email, 'attempts._id': state.savedAttemptId }, { $max: max, $set: set });

      // Diagnostic start: written once, and logged once, the first time it is seen.
      const started = tel && tel.diagnosticStartedAt ? new Date(tel.diagnosticStartedAt) : null;
      if (started && !Number.isNaN(started.getTime())) {
        const first = await MathScore.updateOne(
          { email: key.email, attempts: { $elemMatch: { _id: state.savedAttemptId, diagnostic_started_at: null } } },
          { $set: { 'attempts.$.diagnostic_started_at': started } }
        );
        if (first.modifiedCount) console.log(`[math/diagnostic] started attempt ${state.savedAttemptId}`);
      }
    }
    res.json({ message: 'Progress saved' });
  } catch (err) {
    console.error('[math/progress] failed to save progress:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// A save failure seen by the student's browser (attempt create/update, autosave, a diagnostic
// started without a saved attempt). Logged with ids only — no email or name — and kept on the
// attempt when it belongs to this student, so failures can be checked per attempt.
const CLIENT_EVENTS = ['attempt_create_failed', 'attempt_update_failed', 'progress_save_failed', 'diagnostic_started_without_attempt'];
router.post('/client-log', authenticate, async (req, res) => {
  const { event, status, phase, attemptId, message } = req.body || {};
  if (!CLIENT_EVENTS.includes(event)) return res.status(400).json({ error: 'Unknown event' });
  const entry = {
    at: new Date(),
    event,
    status: Number.isInteger(status) ? status : 0,
    phase: typeof phase === 'string' ? phase.slice(0, 20) : ''
  };
  console.error(`[math/client-error] ${event} status=${entry.status} phase=${entry.phase} attempt=${mongoose.isValidObjectId(attemptId) ? attemptId : '-'} user=${req.rootUser.publicId || req.rootUser._id}${message ? ` msg=${String(message).slice(0, 120).replace(/\S+@\S+/g, '[email]')}` : ''}`);
  try {
    if (mongoose.isValidObjectId(attemptId)) {
      await MathScore.updateOne(
        { email: req.rootUser.email, 'attempts._id': attemptId },
        { $push: { 'attempts.$.client_errors': { $each: [entry], $slice: -20 } } }
      );
    }
    res.status(204).end();
  } catch (err) {
    console.error('[math/client-log] failed:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/progress', authenticate, async (req, res) => {
  const key = progressKey(req, req.query);
  if (!key) return res.status(400).json({ error: 'grade, chapter and level are required' });
  try {
    await MathProgress.deleteOne(key);
    res.json({ message: 'Progress cleared' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
