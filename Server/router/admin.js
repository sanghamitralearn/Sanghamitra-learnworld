const express = require('express');
const router = express.Router();
const { MathScore } = require('../model/MathScore');
const MathQuestion = require('../model/MathQuestion');
const MathChapter = require('../model/MathChapter');
const { VocabScore } = require('../model/vocabScoreSchema');
const Notification = require('../model/notificationSchema');
const AuditLog = require('../model/AuditLog');
const PatternReview = require('../model/PatternReview');
const User = require('../model/userSchema');
const { FAMILIES } = require('../model/ExamQuestion');
const { scoresFor } = require('../model/ExamScore');
const requireAdmin = require('../middleware/requireAdmin');
const { accuracyForAttempt, accuracyForAssessment, attemptStatus } = require('../utils/scoreStats');
const { COURSE_LABELS, examPercent, mathReviewRows, examQuestionsByItem, annotateExamAnswer } = require('../utils/attemptReview');
const { isStudentId, publicIdsFor, userByPublicId, redactDoc } = require('../utils/privacy');
const { audit } = require('../utils/audit');
const { demoMathDocs, demoMathDoc, demoEmailFor } = require('../demo/demoData');

// Mounted in routes.js behind authenticate + requireStaff, which sets req.demo.
//
// Privacy rules for every response from this router:
// - students are identified by `studentId` (an opaque UUID), never by email;
// - only a masked email (`emailMasked`) is sent, except from the audited reveal endpoint;
// - in demo mode (req.demo) only fictional students are returned.

// ---- Data sources: real (redacted) or fictional ----

async function mathDocs(req, { withAnswers = false } = {}) {
    if (req.demo) return demoMathDocs({ withAnswers });
    const docs = await MathScore.find({}).select(withAnswers ? '' : '-attempts.answers').lean();
    const ids = await publicIdsFor(docs.map((d) => d.email));
    return docs.map((d) => redactDoc(d, ids));
}

// `select` is a Mongoose projection; inclusion lists must name `username email` themselves.
async function vocabDocs(req, select) {
    if (req.demo) return [];
    const docs = await VocabScore.find({}).select(select).lean();
    const ids = await publicIdsFor(docs.map((d) => d.email));
    return docs.map((d) => redactDoc(d, ids));
}

// Every student's competitive-exam attempts across all courses, oldest first, one row per student.
// `email` limits it to one student; answers (the bulk of each document) are only loaded when asked for.
async function allExamScores({ email, withAnswers = false } = {}) {
    const filter = email ? { email } : {};
    const perFamily = await Promise.all(FAMILIES.map((f) => {
        const query = scoresFor(f).find(filter);
        if (!withAnswers) query.select('-attempts.answers');
        return query.lean();
    }));
    const byEmail = new Map();
    perFamily.forEach((docs, i) => {
        const family = FAMILIES[i];
        docs.forEach((doc) => {
            if (!byEmail.has(doc.email)) byEmail.set(doc.email, { username: doc.username, email: doc.email, attempts: [] });
            const row = byEmail.get(doc.email);
            (doc.attempts || []).forEach((a) => {
                row.attempts.push({ ...a, family: a.family || family, course: COURSE_LABELS[a.family || family], percent: examPercent(a) });
            });
        });
    });
    const rows = [...byEmail.values()];
    rows.forEach((r) => r.attempts.sort((a, b) => new Date(a.date) - new Date(b.date)));
    const ids = await publicIdsFor(rows.map((r) => r.email));
    return rows.map((r) => redactDoc(r, ids));
}

async function examRows(req, opts) {
    return req.demo ? [] : allExamScores(opts);
}

// The account behind :studentId, or a response already sent (400/404).
async function resolveStudent(req, res) {
    const { studentId } = req.params;
    if (!isStudentId(studentId)) {
        res.status(400).json({ error: 'Invalid student id' });
        return null;
    }
    if (req.demo) return { publicId: studentId, demo: true };
    const user = await userByPublicId(studentId);
    if (!user) {
        res.status(404).json({ message: 'Student not found' });
        return null;
    }
    return user;
}

// ---- Lists ----

// Dashboards only need per-attempt totals, so answers are left out unless ?answers=1 is passed.
router.get('/scores', async (req, res) => {
    try {
        const withAnswers = req.query.answers === '1';
        const [math, english, exams] = await Promise.all([
            mathDocs(req, { withAnswers }),
            vocabDocs(req, '-assessments.questions'),
            examRows(req, { withAnswers })
        ]);
        await audit(req, 'view_student_list', { detail: `${math.length} maths, ${exams.length} exam, ${english.length} english records${withAnswers ? ', with answers' : ''}` });
        res.status(200).json({ math, english, exams, demo: !!req.demo });
    } catch (err) {
        console.error('[admin/scores] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// Admin home: how many students have attempted each course. Counted inside MongoDB, so no
// student documents are loaded; holds no personal data, so it is not written to the audit log.
// Each exam family's attempts live in that family's own collection (addExamAttempt), and email is
// unique per collection, so a document count is a student count.
router.get('/summary', async (req, res) => {
    try {
        const counts = {};
        if (req.demo) {
            counts.maths = (await demoMathDocs()).filter((d) => (d.attempts || []).length > 0).length;
            FAMILIES.forEach((f) => { counts[f] = 0; });
        } else {
            const hasAttempts = { 'attempts.0': { $exists: true } };
            const [maths, ...exams] = await Promise.all([
                MathScore.countDocuments(hasAttempts),
                ...FAMILIES.map((f) => scoresFor(f).countDocuments(hasAttempts))
            ]);
            counts.maths = maths;
            FAMILIES.forEach((f, i) => { counts[f] = exams[i]; });
        }
        res.status(200).json({ counts, demo: !!req.demo });
    } catch (err) {
        console.error('[admin/summary] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// Maths chapters with their levels and topic (cluster) names, for the chapter / gap dashboards.
// Curriculum only, no student data, so the same in demo mode.
router.get('/math/catalog', async (req, res) => {
    try {
        const rows = await MathChapter.find({}).select('grade gradeLabel chapterSlug chapterName level clusterNames').lean();
        const byChapter = new Map();
        rows.forEach((r) => {
            const key = `${r.grade}|${r.chapterSlug}`;
            if (!byChapter.has(key)) {
                byChapter.set(key, {
                    key, grade: r.grade, gradeLabel: r.gradeLabel, chapterSlug: r.chapterSlug,
                    chapterName: r.chapterName, levels: [], topics: {}
                });
            }
            const chapter = byChapter.get(key);
            if (!chapter.levels.includes(r.level)) chapter.levels.push(r.level);
            Object.assign(chapter.topics, r.clusterNames || {});
        });
        const chapters = [...byChapter.values()];
        chapters.forEach((c) => c.levels.sort((a, b) => a - b));
        res.status(200).json({ chapters });
    } catch (err) {
        console.error('[admin/math/catalog] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// ---- One student (by opaque studentId); every view is written to the audit log ----

router.get('/students/:studentId/math', async (req, res) => {
    try {
        const student = await resolveStudent(req, res);
        if (!student) return;
        let doc;
        if (req.demo) {
            doc = await demoMathDoc(student.publicId);
        } else {
            const raw = await MathScore.findOne({ email: student.email }).lean();
            doc = raw && redactDoc(raw, new Map([[student.email, student.publicId]]));
        }
        if (!doc) return res.status(404).json({ message: 'No maths attempts for this student' });

        const attempts = doc.attempts || [];
        const levels = new Map();
        attempts.forEach((a) => {
            levels.set([a.grade, a.chapter_slug, a.level].join('|'), { grade: a.grade, chapterSlug: a.chapter_slug, level: a.level });
        });
        // Only the fields the review rows use; hint ladders, curriculum links etc. are left out.
        const questions = levels.size
            ? await MathQuestion.find({ $or: [...levels.values()] })
                .select('grade chapterSlug level phase itemId order cluster clusterName question options.text options.correct options.misconceptionId misconceptions')
                .lean()
            : [];
        attempts.forEach((attempt) => {
            const bank = questions.filter((q) => q.grade === attempt.grade && q.chapterSlug === attempt.chapter_slug && q.level === attempt.level);
            attempt.answers = mathReviewRows(attempt, bank);
        });

        await audit(req, 'view_student', { studentId: student.publicId, course: 'maths' });
        res.status(200).json({ ...doc, demo: !!req.demo });
    } catch (err) {
        console.error('[admin/students/math] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// One student's competitive-exam attempts, with each answer's question text and correct answer.
router.get('/students/:studentId/exams', async (req, res) => {
    try {
        const student = await resolveStudent(req, res);
        if (!student) return;
        if (req.demo) return res.status(404).json({ message: 'No exam attempts for this student' });
        const [row] = await allExamScores({ email: student.email, withAnswers: true });
        if (!row) return res.status(404).json({ message: 'No exam attempts for this student' });

        const idsByFamily = {};
        row.attempts.forEach((a) => (a.answers || []).forEach((ans) => {
            (idsByFamily[a.family] ||= new Set()).add(ans.item_id);
        }));
        const maps = await Promise.all(Object.entries(idsByFamily).map(([family, ids]) => examQuestionsByItem(family, [...ids])));
        const questionMap = new Map(maps.flatMap((map) => [...map]));
        row.attempts.forEach((a) => {
            (a.answers || []).forEach((ans) => annotateExamAnswer(ans, questionMap.get(ans.item_id)));
        });

        await audit(req, 'view_student', { studentId: student.publicId, course: 'exams' });
        res.status(200).json(row);
    } catch (err) {
        console.error('[admin/students/exams] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

router.get('/students/:studentId/english', async (req, res) => {
    try {
        const student = await resolveStudent(req, res);
        if (!student) return;
        if (req.demo) return res.status(404).json({ message: 'No English attempts for this student' });
        const raw = await VocabScore.findOne({ email: student.email }).lean();
        if (!raw) return res.status(404).json({ message: 'No English attempts for this student' });
        await audit(req, 'view_student', { studentId: student.publicId, course: 'english' });
        res.status(200).json(redactDoc(raw, new Map([[student.email, student.publicId]])));
    } catch (err) {
        console.error('[admin/students/english] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// The only way a full email leaves the server. Any admin may use it; every use is audited, and if
// the audit entry can't be written the email is not returned.
router.post('/students/:studentId/reveal-email', async (req, res) => {
    try {
        const student = await resolveStudent(req, res);
        if (!student) return;
        const email = req.demo ? await demoEmailFor(student.publicId) : student.email;
        if (!email) return res.status(404).json({ message: 'Student not found' });
        await audit(req, 'reveal_email', { studentId: student.publicId });
        res.status(200).json({ email });
    } catch (err) {
        console.error('[admin/reveal-email] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// ---- Teacher review of mistake patterns (confirm / dismiss) ----

const FAMILY_ID_RE = /^[a-z0-9-]{2,40}$/;

router.get('/students/:studentId/pattern-reviews', async (req, res) => {
    try {
        const student = await resolveStudent(req, res);
        if (!student) return;
        if (req.demo) return res.status(200).json({});
        const rows = await PatternReview.find({ studentId: student.publicId }).lean();
        const names = new Map((await User.find({ _id: { $in: rows.map((r) => r.by) } }).select('name').lean()).map((u) => [String(u._id), u.name]));
        res.status(200).json(Object.fromEntries(rows.map((r) => [r.familyId, { status: r.status, note: r.note, at: r.at, by: names.get(String(r.by)) || 'Unknown' }])));
    } catch (err) {
        console.error('[admin/pattern-reviews] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// status: 'confirmed' | 'dismissed' | null (clear). Not stored in demo mode.
router.put('/students/:studentId/pattern-reviews/:familyId', requireAdmin, async (req, res) => {
    try {
        if (req.demo) return res.status(409).json({ error: 'Pattern reviews are not saved in demo mode' });
        const { familyId } = req.params;
        if (!FAMILY_ID_RE.test(familyId)) return res.status(400).json({ error: 'Invalid pattern id' });
        const { status = null, note = '' } = req.body || {};
        if (status !== null && !['confirmed', 'dismissed'].includes(status)) return res.status(400).json({ error: 'Invalid status' });
        const student = await resolveStudent(req, res);
        if (!student) return;
        if (status === null) {
            await PatternReview.deleteOne({ studentId: student.publicId, familyId });
        } else {
            await PatternReview.updateOne(
                { studentId: student.publicId, familyId },
                { $set: { status, note: String(note).slice(0, 500), by: req.rootUser._id, at: new Date() } },
                { upsert: true }
            );
        }
        await audit(req, 'review_pattern', { studentId: student.publicId, course: 'maths', detail: `${familyId}: ${status || 'cleared'}` });
        res.status(200).json({ familyId, status });
    } catch (err) {
        console.error('[admin/pattern-reviews] save failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// Who viewed which student record, newest first. Real admins only.
router.get('/audit-log', requireAdmin, async (req, res) => {
    try {
        const filter = isStudentId(req.query.student) ? { studentId: req.query.student } : {};
        const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 100, 1), 500);
        const entries = await AuditLog.find(filter).sort({ at: -1 }).limit(limit).lean();
        const actors = await User.find({ _id: { $in: [...new Set(entries.map((e) => String(e.actorId)))] } }).select('name').lean();
        const names = new Map(actors.map((a) => [String(a._id), a.name]));
        res.status(200).json(entries.map(({ _id, actorId, ...e }) => ({ ...e, actor: names.get(String(actorId)) || 'Unknown' })));
    } catch (err) {
        console.error('[admin/audit-log] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// ---- Aggregates ----

function summarize(accuracies, scores) {
    const count = accuracies.length;
    if (count === 0) {
        return { count: 0, averageAccuracy: 0, averageScore: 0, passRate: 0 };
    }
    const averageAccuracy = accuracies.reduce((sum, a) => sum + a, 0) / count;
    const averageScore = scores.reduce((sum, s) => sum + s, 0) / count;
    const passRate = (accuracies.filter((a) => a >= 50).length / count) * 100;
    return {
        count,
        averageAccuracy: Number(averageAccuracy.toFixed(2)),
        averageScore: Number(averageScore.toFixed(2)),
        passRate: Number(passRate.toFixed(2))
    };
}

router.get('/exam-performance', async (req, res) => {
    try {
        const [mathRows, vocabRows, exams] = await Promise.all([
            mathDocs(req),
            vocabDocs(req, 'username email assessments.total_score assessments.questions.is_correct'),
            examRows(req)
        ]);

        const examAttempts = exams.flatMap((r) => r.attempts);
        const examByCourse = {};
        examAttempts.forEach((a) => {
            if (!examByCourse[a.course]) examByCourse[a.course] = { accuracies: [], scores: [] };
            examByCourse[a.course].accuracies.push(a.percent);
            examByCourse[a.course].scores.push(a.correct || 0);
        });

        const mathAttempts = mathRows.flatMap((doc) => doc.attempts);
        const mathAccuracies = mathAttempts.map(accuracyForAttempt);
        const mathScores = mathAttempts.map((a) => a.total_score);
        const mathByGrade = {};
        mathAttempts.forEach((attempt, idx) => {
            const grade = attempt.grade || 'unknown';
            if (!mathByGrade[grade]) mathByGrade[grade] = { accuracies: [], scores: [] };
            mathByGrade[grade].accuracies.push(mathAccuracies[idx]);
            mathByGrade[grade].scores.push(mathScores[idx]);
        });
        const mathByGradeSummary = Object.fromEntries(
            Object.entries(mathByGrade).map(([grade, data]) => [grade, summarize(data.accuracies, data.scores)])
        );

        const vocabAssessments = vocabRows.flatMap((doc) => doc.assessments);
        const vocabAccuracies = vocabAssessments.map(accuracyForAssessment);
        const vocabScores = vocabAssessments.map((a) => a.total_score);

        res.status(200).json({
            math: { ...summarize(mathAccuracies, mathScores), byGrade: mathByGradeSummary },
            english: summarize(vocabAccuracies, vocabScores),
            exams: {
                ...summarize(examAttempts.map((a) => a.percent), examAttempts.map((a) => a.correct || 0)),
                byCourse: Object.fromEntries(
                    Object.entries(examByCourse).map(([course, data]) => [course, summarize(data.accuracies, data.scores)])
                )
            }
        });
    } catch (err) {
        console.error('[admin/exam-performance] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// Fields of each attempt that the activity feed reads (the status / accuracy rules in scoreStats
// need only the counters, never the answers).
const MATH_ACTIVITY_FIELDS = ['_id', 'date', 'last_activity_at', 'chapter_name', 'level', 'warmup_correct', 'warmup_total',
    'diagnostic_correct', 'diagnostic_total', 'diagnostic_unattempted', 'recheck_correct', 'recheck_total'];
const EXAM_ACTIVITY_FIELDS = ['_id', 'date', 'exam', 'exam_label', 'section_name', 'percent', 'correct', 'total'];
const VOCAB_ACTIVITY_FIELDS = ['_id', 'date', 'questions.is_correct'];

// The newest `limit` entries of one score collection's attempt array, newest first, as
// [{ username, email, item }]. Sorting and limiting happen inside MongoDB, so only `limit` small
// rows come back instead of every student's every attempt.
// `activeAt` is the later of `date` and last_activity_at: a maths attempt's `date` is when its
// warm-up ended, which can be days before the exam is finished ($max ignores missing values).
async function latestEntries(Model, arrayField, fields, limit) {
    const project = { username: 1, email: 1 };
    fields.forEach((f) => { project[`${arrayField}.${f}`] = 1; });
    const rows = await Model.aggregate([
        { $project: project },
        { $unwind: `$${arrayField}` },
        { $addFields: { activeAt: { $max: [`$${arrayField}.date`, `$${arrayField}.last_activity_at`] } } },
        { $sort: { activeAt: -1 } },
        { $limit: limit }
    ]);
    return rows.map((r) => ({ username: r.username, email: r.email, item: r[arrayField], activeAt: r.activeAt }));
}

// { maths, english, exams } lists of { username, studentId, item, family? } for the activity feed.
async function activityEntries(req, limit) {
    if (req.demo) {
        const docs = await mathDocs(req);
        const maths = docs.flatMap((doc) => (doc.attempts || []).map((item) => ({ username: doc.username, studentId: doc.studentId, item })));
        return { maths, english: [], exams: [] };
    }
    const [maths, english, ...perFamily] = await Promise.all([
        latestEntries(MathScore, 'attempts', MATH_ACTIVITY_FIELDS, limit),
        latestEntries(VocabScore, 'assessments', VOCAB_ACTIVITY_FIELDS, limit),
        ...FAMILIES.map((f) => latestEntries(scoresFor(f), 'attempts', EXAM_ACTIVITY_FIELDS, limit)
            .then((rows) => rows.map((r) => ({ ...r, family: f }))))
    ]);
    const exams = perFamily.flat();
    const ids = await publicIdsFor([...maths, ...english, ...exams].map((r) => r.email));
    const withId = ({ email, ...r }) => ({ ...r, studentId: ids.get(email) || null });
    return { maths: maths.map(withId), english: english.map(withId), exams: exams.map(withId) };
}

router.get('/recent-activity', async (req, res) => {
    try {
        const limit = Math.min(parseInt(req.query.limit, 10) || 15, 50);
        const entries = await activityEntries(req, limit);
        const who = (row) => ({ username: row.username, studentId: row.studentId });

        const examActivity = entries.exams.map((row) => ({
            id: String(row.item._id),
            subject: 'exams',
            ...who(row),
            topic: `${row.item.exam_label || row.item.exam}${row.item.section_name ? ` — ${row.item.section_name}` : ''}`,
            percentage: examPercent(row.item),
            date: row.item.date
        }));
        const mathActivity = entries.maths.map((row) => ({
            id: String(row.item._id),
            subject: 'maths',
            ...who(row),
            topic: `${row.item.chapter_name} — Level ${row.item.level}`,
            status: attemptStatus(row.item),
            percentage: Math.round(accuracyForAttempt(row.item)),
            date: row.activeAt || row.item.date
        }));
        const vocabActivity = entries.english.map((row) => ({
            id: String(row.item._id),
            subject: 'english',
            ...who(row),
            topic: 'Vocabulary Assessment',
            percentage: Math.round(accuracyForAssessment({ questions: row.item.questions || [] })),
            date: row.item.date
        }));

        const activity = [...mathActivity, ...vocabActivity, ...examActivity]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, limit);
        res.status(200).json(activity);
    } catch (err) {
        console.error('[admin/recent-activity] failed:', err.message);
        res.status(500).json({ error: 'Server error' });
    }
});

// ---- Notifications (messages name real students, so none are shown in demo mode) ----

router.get('/notifications', async (req, res) => {
    try {
        if (req.demo) return res.status(200).json([]);
        const notifications = await Notification.find({}).sort({ createdAt: -1 });
        const withState = notifications.map((n) => ({
            _id: n._id,
            title: n.title,
            message: n.message,
            type: n.type,
            createdBy: n.createdBy === 'system' ? 'system' : 'admin',
            createdAt: n.createdAt,
            dismissed: n.dismissedBy.some((id) => id.equals(req.userID))
        }));
        res.status(200).json(withState);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.post('/notifications', requireAdmin, async (req, res) => {
    const { title, message, type } = req.body || {};
    if (!title || !message) {
        return res.status(400).json({ error: 'title and message are required' });
    }
    try {
        const notification = new Notification({
            title,
            message,
            type: type || 'info',
            createdBy: String(req.rootUser._id)
        });
        await notification.save();
        res.status(201).json(notification);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.patch('/notifications/:id/dismiss', requireAdmin, async (req, res) => {
    try {
        const notification = await Notification.findByIdAndUpdate(
            req.params.id,
            { $addToSet: { dismissedBy: req.userID } },
            { new: true }
        );
        if (!notification) return res.status(404).json({ error: 'Notification not found' });
        res.status(200).json({ message: 'Dismissed' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.delete('/notifications/:id', requireAdmin, async (req, res) => {
    try {
        const notification = await Notification.findByIdAndDelete(req.params.id);
        if (!notification) return res.status(404).json({ error: 'Notification not found' });
        res.status(200).json({ message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
