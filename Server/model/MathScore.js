// model/MathScore.js
const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  item_id: { type: String, required: true },
  phase: { type: String, required: true },
  cluster: { type: String, required: true },
  chosen_index: { type: Number, required: true },   // position in the student's shuffled options
  option_index: { type: Number, default: -1 },      // position in the question's own options[]; -1 = none / not recorded
  is_correct: { type: Boolean, required: true },
  misconception_id: { type: String, default: '' },  // set when the chosen option is wrong and tags a known error pattern
  skipped: { type: Boolean, default: false },
  time_elapsed: { type: Number, default: 0 },       // seconds from the question appearing to the (first) answer
  answered_at: { type: Date, default: null },
  points_awarded: { type: Number, default: 0 }
}, { _id: false });

// A failure the student's browser hit while saving this attempt (no personal data).
const clientErrorSchema = new mongoose.Schema({
  at: { type: Date, default: Date.now },
  event: { type: String, default: '' },     // attempt_create_failed | attempt_update_failed | progress_save_failed | diagnostic_started_without_attempt
  status: { type: Number, default: 0 },     // HTTP status, 0 = network error
  phase: { type: String, default: '' }
}, { _id: false });

const EXIT_REASONS = ['', 'tab_hidden', 'page_closed', 'navigated_away', 'timeout', 'restarted'];

const attemptSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  grade: { type: String, required: true },
  chapter_slug: { type: String, required: true },
  chapter_name: { type: String, required: true },
  level: { type: Number, required: true },
  warmup_correct: { type: Number, default: 0 },
  warmup_total: { type: Number, default: 0 },
  diagnostic_correct: { type: Number, default: 0 },
  diagnostic_total: { type: Number, default: 0 },
  diagnostic_unattempted: { type: Number, default: 0 },
  recheck_correct: { type: Number, default: 0 },
  recheck_total: { type: Number, default: 0 },
  total_score: { type: Number, default: 0 },
  // Seconds the student actively spent in each phase (tab visible).
  warmup_time: { type: Number, default: 0 },
  diagnostic_time: { type: Number, default: 0 },
  recheck_time: { type: Number, default: 0 },
  avg_time_per_correct: { type: Number, default: 0 },
  answers: { type: [answerSchema], default: [] },
  // Timing data (docs/TIMING.md): collected to understand unfinished attempts. Not used for scoring.
  started_at: { type: Date, default: null },              // warm-up began
  diagnostic_started_at: { type: Date, default: null },
  diagnostic_submitted_at: { type: Date, default: null },
  recheck_submitted_at: { type: Date, default: null },
  last_activity_at: { type: Date, default: null },        // last autosave or submission (server time)
  last_question_reached: { type: Number, default: 0 },    // highest diagnostic question shown (1-based)
  diagnostic_answer_seconds: { type: [Number], default: undefined }, // per answered diagnostic question, kept even if never submitted
  exit_reason: { type: String, enum: EXIT_REASONS, default: '' },
  exits: { type: Number, default: 0 },
  client_errors: { type: [clientErrorSchema], default: undefined }
});

const mathScoreSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  attempts: { type: [attemptSchema], default: [] }
});
// One document per student. Every dashboard load, attempt save and in-test autosave filters by email.
mathScoreSchema.index({ email: 1 }, { unique: true });

const MathScore = mongoose.model('MathScore', mathScoreSchema, 'math_scores');

async function addOrUpdateMathAttempt(username, email, attempt) {
  let user = await MathScore.findOne({ email });
  if (user) {
    user.attempts.push(attempt);
    await user.save();
  } else {
    user = new MathScore({ username, email, attempts: [attempt] });
    await user.save();
  }
  return user;
}

module.exports = { MathScore, addOrUpdateMathAttempt, EXIT_REASONS };
