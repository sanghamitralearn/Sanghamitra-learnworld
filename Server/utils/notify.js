const Notification = require('../model/notificationSchema');
const { accuracyForAttempt, accuracyForAssessment, attemptStatus } = require('./scoreStats');

async function notifyNewMathAttempt(username, attempt) {
    const grade = String(attempt.grade || '').replace('grade-', 'Grade ');
    const where = `${attempt.chapter_name} — ${grade}, Level ${attempt.level}`;
    // An attempt is first saved when the warm-up ends, before any diagnostic answer: don't
    // announce that as a score.
    if (attemptStatus(attempt) !== 'completed') {
        await Notification.create({
            title: 'Maths attempt started',
            message: `${username} finished the warm-up (${attempt.warmup_correct}/${attempt.warmup_total}) in ${where}. No diagnostic score yet.`,
            type: 'info',
            createdBy: 'system'
        });
        return;
    }
    const accuracy = Math.round(accuracyForAttempt(attempt));
    await Notification.create({
        title: 'New Maths score submitted',
        message: `${username} scored ${accuracy}% (${attempt.total_score} pts) in ${where}.`,
        type: 'info',
        createdBy: 'system'
    });
}

async function notifyNewVocabAssessment(username, assessment) {
    const accuracy = Math.round(accuracyForAssessment(assessment));
    await Notification.create({
        title: 'New English score submitted',
        message: `${username} scored ${accuracy}% (${assessment.total_score} pts) in a Vocabulary assessment.`,
        type: 'info',
        createdBy: 'system'
    });
}

module.exports = { notifyNewMathAttempt, notifyNewVocabAssessment };
