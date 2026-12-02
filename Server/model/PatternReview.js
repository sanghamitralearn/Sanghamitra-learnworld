// A teacher's decision about one mistake pattern (taxonomy family) for one student: confirmed
// (the teacher agrees this is a real misconception) or dismissed (not a real issue, e.g. a slip).
// Keyed by the student's opaque publicId and the family id from shared/misconceptionTaxonomy.js.
const mongoose = require('mongoose');

const patternReviewSchema = new mongoose.Schema({
    studentId: { type: String, required: true },   // publicId, never the email
    familyId: { type: String, required: true },
    status: { type: String, enum: ['confirmed', 'dismissed'], required: true },
    note: { type: String, default: '', maxlength: 500 },
    by: { type: mongoose.Schema.Types.ObjectId, required: true },
    at: { type: Date, default: Date.now }
}, { versionKey: false });

patternReviewSchema.index({ studentId: 1, familyId: 1 }, { unique: true });

module.exports = mongoose.model('PatternReview', patternReviewSchema, 'pattern_reviews');
