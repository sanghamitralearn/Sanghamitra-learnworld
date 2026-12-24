// Converts the Grade 9 v4 JSON question banks into seed scripts in the same
// shape as the existing seed/mathSeedG9Ch*L*.js files.
//
// Usage: node seed/tools/convertG9Json.js <folder with chNN-...-level-N.json files>
// Each JSON file needs a cluster map entry in seed/tools/g9Clusters.js and its
// chapter needs an entry in CHAPTERS below.
//
// Other grades reuse this converter with their own config (chapters, cluster map,
// misconception catalog): see convertG4Json.js.
const fs = require('fs');
const path = require('path');
const CLUSTERS = require('./g9Clusters');

const CHAPTERS = {
  'ch01-real-numbers-indices-surds': {
    num: 1, slug: 'ch-1-real-numbers-indices-surds', name: 'Real Numbers, Indices and Surds', file: 'RealNumbersIndicesSurds',
    topics: 'Number sets and rational numbers, decimal expansions, irrational numbers and the real line, laws of indices, and surds',
    short: 'real numbers, indices and surds', l4Minutes: 30
  },
  'ch02-polynomials-identities-factorising': {
    num: 2, slug: 'ch-2-polynomials-identities-factorising', name: 'Polynomials, Identities and Factorising', file: 'PolynomialsIdentitiesFactorising',
    topics: 'Polynomial basics and substitution, collecting and expanding, factorising, the standard identities, and the remainder and factor theorems',
    short: 'polynomials, identities and factorising', l4Minutes: 25
  },
  'ch03-algebraic-fractions-rearranging-formulae': {
    num: 3, slug: 'ch-3-algebraic-fractions-rearranging-formulae', name: 'Algebraic Fractions and Rearranging Formulae', file: 'AlgebraicFractionsRearrangingFormulae',
    topics: 'Simplifying, multiplying, dividing, adding and subtracting algebraic fractions, completing the square, and changing the subject of a formula',
    short: 'algebraic fractions and rearranging formulae', l4Minutes: 40
  },
  'ch04-accuracy-percentages-growth': {
    num: 4, slug: 'ch-4-accuracy-percentages-growth', name: 'Accuracy, Percentages and Growth', file: 'AccuracyPercentagesGrowth',
    topics: 'Rounding and estimation, standard form, bounds, percentage change, reverse percentages, and interest, growth and decay',
    short: 'accuracy, percentages and growth', l4Minutes: 25
  },
  'ch05-ratio-rate-proportion': {
    num: 5, slug: 'ch-5-ratio-rate-proportion', name: 'Ratio, Rate and Proportion', file: 'RatioRateProportion',
    topics: 'Ratio and sharing, rates and exchange, speed and density, time, and direct and inverse proportion',
    short: 'ratio, rate and proportion', l4Minutes: 18
  },
  'ch06-equations-inequalities': {
    num: 6, slug: 'ch-6-equations-inequalities', name: 'Equations and Inequalities', file: 'EquationsInequalities',
    topics: 'Linear and fractional equations, simultaneous equations, quadratic equations, and inequalities',
    short: 'equations and inequalities', l4Minutes: 35
  },
  'ch07-sequences-functions': {
    num: 7, slug: 'ch-7-sequences-functions', name: 'Sequences and Functions', file: 'SequencesFunctions',
    topics: 'Term-to-term rules, the nth term of linear, quadratic, cubic and exponential sequences, function notation, domain and range, and inverse and composite functions',
    short: 'sequences and functions', l4Minutes: 20
  },
  'ch08-straight-lines': {
    num: 8, slug: 'ch-8-straight-lines', name: 'Straight Lines', file: 'StraightLines',
    topics: 'Coordinates, graphs of linear equations, gradient, the equation of a straight line, parallel and perpendicular lines, and length, midpoint and perpendicular bisector',
    short: 'straight lines', l4Minutes: 25
  },
  'ch09-graphs-of-curves': {
    num: 9, slug: 'ch-9-graphs-of-curves', name: 'Graphs of Curves', file: 'GraphsOfCurves',
    topics: 'Quadratic, cubic, reciprocal and exponential graphs, solving equations graphically, sketching curves, and regions defined by inequalities',
    short: 'graphs of curves', l4Minutes: 25
  },
  'ch10-rates-of-change': {
    num: 10, slug: 'ch-10-rates-of-change', name: 'Rates of Change', file: 'RatesOfChange',
    topics: 'Distance-time, conversion and speed-time graphs, acceleration, distance as the area under a speed-time graph, the gradient of a curve, derivatives and stationary points',
    short: 'rates of change', l4Minutes: 25
  },
  'ch11-euclid-reasoning-proof': {
    num: 11, slug: 'ch-11-euclid-reasoning-proof', name: 'Euclid, Reasoning and Proof', file: 'EuclidReasoningProof',
    topics: "Euclid's definitions, postulates and common notions, the fifth postulate and its equivalents, statements, quantifiers, converse and contrapositive, verifying and counterexamples, inductive and deductive reasoning, checking a short proof",
    short: 'euclid, reasoning and proof', l4Minutes: 45
  },
  'ch12-lines-angles': {
    num: 12, slug: 'ch-12-lines-angles', name: 'Lines and Angles', file: 'LinesAngles',
    topics: 'Terms and classification, angle pairs at a point and on a line, transversal relations, converses and parallelism tests, triangle angle sum and exterior angle, angle chases with reasons',
    short: 'lines and angles', l4Minutes: 35
  }
};

const LEVELS = { 1: 'Core Fluency', 2: 'Advanced Core', 3: 'Synthesis', 4: 'Speed & Strategy' };

// "Ch2\(1\)" is a broken "Ch21" in the source text.
const fixText = (s) => (s || '').replace(/Ch(\d)\\\((\d)\\\)/g, 'Ch$1$2');
const sentence = (s) => {
  s = s.trim();
  if (!s) return '';
  s = s[0].toUpperCase() + s.slice(1);
  return /[.!?]$/.test(s) ? s : s + '.';
};

// Correct-option feedback ends "(bw: X. fw: Y.)" or just "(bw: X.)" (Ch7+): split that off into backward/forward.
function splitLinks(text) {
  const m = text.match(/\s*\(bw: ([\s\S]*?)\.(?: fw: ([\s\S]*?)\.)?\)\s*$/);
  if (!m) return { text, backward: '', forward: '' };
  return { text: text.slice(0, m.index).trim(), backward: sentence(m[1]), forward: m[2] ? sentence(m[2]) : '' };
}

// ---- Misconception tags for wrong options (see g9Misconceptions.js) ----
const MISCONCEPTIONS = require('./g9Misconceptions');
const tagStats = new Map();

// Everything that differs between grades. Grade 9 is the default.
const GRADE9 = {
  grade: 9, prefix: 'G9', tool: 'seed/tools/convertG9Json.js',
  chapters: CHAPTERS, clusters: CLUSTERS, misconceptions: MISCONCEPTIONS
};

// Sentences, without splitting inside \( … \) maths.
function sentences(text) {
  const out = [];
  let buf = '';
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    if (text.startsWith('\\(', i)) depth += 1;
    if (text.startsWith('\\)', i)) depth = Math.max(0, depth - 1);
    buf += text[i];
    if (!depth && /[.!?]/.test(text[i]) && /\s/.test(text[i + 1] || '') && /[A-Z"“(₹\\0-9]/.test((text.slice(i + 1).trimStart()[0]) || '')) {
      out.push(buf.trim());
      buf = '';
    }
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}

// Author feedback "Chose X, <what went wrong>. <how to fix it>." -> { why, fix }.
function splitWrongFeedback(feedback, optionText) {
  const parts = sentences(feedback);
  let first = parts[0] || '';
  let rest = parts.slice(1);
  const chose = `Chose ${optionText}`;
  let why;
  if (first.startsWith(chose)) {
    const clause = first.slice(chose.length).replace(/^[\s,;:—–-]+/, '').replace(/^\((.*)\)\.?$/, '$1');
    if (clause && clause !== '.') why = clause;
    else { why = rest[0] || ''; rest = rest.slice(1); }
  } else if (/^Chose\b/.test(first)) {
    // Option text differs slightly from the feedback: drop "Chose …" up to the first comma.
    const m = first.match(/^Chose [^,]*,\s*(.+)$/);
    if (m) why = m[1];
    else { why = rest[0] || first; rest = rest.slice(1); }
  } else {
    why = first;
  }
  why = why
    .replace(/^which is /i, 'It is ')
    .replace(/^which are /i, 'They are ')
    .replace(/^which /i, 'It ')
    .replace(/^(by|but|so|and) /i, '')
    .trim();
  why = sentence(why);
  return { why, fix: rest.join(' ').trim() };
}

function tagWrongOption(item, label, optionText, feedback, catalog = MISCONCEPTIONS) {
  const { why, fix } = splitWrongFeedback(feedback, optionText);
  // Match on plain text: "\(5\)" -> "5", so patterns like /moves the \d+ across/ work.
  const plain = (s) => s.replace(/\\\(|\\\)/g, '');
  const find = (list, text) => list.find((m) => m.match.some((re) => re.test(plain(text))));
  // `late` entries are tried only when no other entry matches the clause or the whole feedback,
  // so adding one never re-tags an option that was already grouped.
  const early = catalog.filter((m) => !m.late), late = catalog.filter((m) => m.late);
  const entry = find(early, why) || find(early, feedback) || find(late, why) || find(late, feedback) || catalog.FALLBACK;
  tagStats.set(entry.id, (tagStats.get(entry.id) || 0) + 1);
  const misconceptionId = `${entry.id}:${item.itemId}-${label}`;
  return {
    misconceptionId,
    misconception: {
      misconceptionId,
      description: `Chose ${optionText}`,
      // "Short Label — explanation": the admin page shows the label as the mistake type and the
      // author's explanation as the "why" (see utils/attemptReview.js).
      rootCause: `${entry.label} — ${why}`,
      remediation: fix || entry.fix
    }
  };
}

// The app draws a white halo behind every diagram label (MathBootcamp.css). On light text written
// over a dark bar that halo swells the strokes until the digits run together, so turn it off there.
function isLightFill(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) return false;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.85;
}
function noHaloOnLightText(svg) {
  return svg.replace(/<text\b([^>]*)>/g, (tag, attrs) => {
    const m = attrs.match(/\bfill="(#[0-9a-f]{3,6}|white)"/i);
    if (!m || /\bstyle=/.test(attrs) || !(m[1].toLowerCase() === 'white' || isLightFill(m[1]))) return tag;
    return `<text${attrs} style="stroke:none">`;
  });
}

function diagramHtml(svg) {
  const clean = noHaloOnLightText(svg.replace(/<!--[\s\S]*?-->\s*/g, '')).replace('<svg ', '<svg style="max-width:100%;height:auto" ');
  return `<div class="mb-diagram" style="margin:14px 0;">${clean}</div>`;
}

function convertItems(list, phase, clusterDigits, clusterNames, diagrams, label, catalog) {
  if (clusterDigits.length !== list.length) throw new Error(`${label} ${phase}: ${list.length} items but ${clusterDigits.length} cluster digits`);
  return list.map((q, i) => {
    const cluster = 'C' + clusterDigits[i];
    if (!clusterNames[cluster]) throw new Error(`${label} ${q.id}: unknown cluster ${cluster}`);
    const fbByLabel = Object.fromEntries(q.feedback.map(f => [f.label, f.text]));
    let backward = '', forward = '';
    const misconceptions = [];
    const itemRef = { itemId: q.id.toLowerCase() };
    const options = q.options.map(o => {
      const correct = o.label === q.correct;
      let feedback = fixText(fbByLabel[o.label]);
      if (!feedback) throw new Error(`${label} ${q.id}: no feedback for option ${o.label}`);
      if (correct) ({ text: feedback, backward, forward } = splitLinks(feedback));
      const text = fixText(o.text);
      if (correct) return { text, correct, feedback };
      const tag = tagWrongOption(itemRef, o.label, text, feedback, catalog);
      misconceptions.push(tag.misconception);
      return { text, correct, feedback, misconceptionId: tag.misconceptionId };
    });
    if (options.filter(o => o.correct).length !== 1) throw new Error(`${label} ${q.id}: needs exactly one correct option`);
    let question = fixText(q.stem);
    if (q.diagram) {
      if (!diagrams[q.diagram]) throw new Error(`${label} ${q.id}: missing diagram ${q.diagram}`);
      question += diagramHtml(diagrams[q.diagram]);
    }
    const item = {
      itemId: q.id.toLowerCase(), order: i + 1, cluster, clusterName: clusterNames[cluster]
    };
    if (q.tier) item.tier = q.tier;
    Object.assign(item, { question, options });
    if (phase === 'warmup' && q.retry_hint) item.retryHint = fixText(q.retry_hint);
    item.backward = backward;
    item.forward = forward;
    item.misconceptions = misconceptions;
    return item;
  });
}

// File name -> chapter key and level. A grade config can name its files differently (parseName).
function defaultParseName(base) {
  const m = base.match(/^(ch\d\d-.+)-level-(\d)$/);
  return m ? { chapterKey: m[1], level: Number(m[2]) } : null;
}

function buildSeed(jsonPath, cfg = GRADE9) {
  const base = path.basename(jsonPath, '.json');
  const parsed = (cfg.parseName || defaultParseName)(base);
  if (!parsed) throw new Error(`Unexpected file name: ${base}`);
  const m = [base, parsed.chapterKey, String(parsed.level)];
  const ch = cfg.chapters[m[1]];
  const level = parsed.level;
  const clusters = cfg.clusters[base];
  if (!ch) throw new Error(`No CHAPTERS entry for ${m[1]}`);
  if (!clusters) throw new Error(`No cluster map for ${base}`);

  const src = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const clusterNames = Object.fromEntries(src.clusterNames.map(c => [c.id, c.name]));
  const diagrams = src.diagrams || {};
  // A catalog may pick its entries per chapter (forChapter), so a new chapter's entries never
  // re-tag the options of chapters that are already seeded.
  const cat = cfg.misconceptions.forChapter ? cfg.misconceptions.forChapter(m[1]) : cfg.misconceptions;
  const warmup = convertItems(src.warmupQuestions, 'warmup', clusters.w, clusterNames, diagrams, base, cat);
  const diagnostic = convertItems(src.diagnosticQuestions, 'diagnostic', clusters.d, clusterNames, diagrams, base, cat);
  const recheck = convertItems(src.recheckBankOriginal, 'recheck', clusters.r, clusterNames, diagrams, base, cat);

  const levelName = LEVELS[level];
  const timedSeconds = level === 4 ? ch.l4Minutes * 60 : 0;
  const chapter = {
    title: `${ch.name} — ${levelName}`,
    subtitle: `Grade ${cfg.grade} · Level ${level} · ${levelName}${level === 4 ? ' · Olympiad Simulation' : ''}`,
    description: level === 4
      ? `A ${ch.l4Minutes}-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every ${ch.short} cluster.`
      : `${ch.topics} — warm-up, diagnostic, and spaced recheck for ${levelName.toLowerCase()}.`,
    gateReviewHTML: fixText(src.gateReviewHTML),
    timedSeconds
  };

  const J = (v) => JSON.stringify(v, null, 2);
  const fileName = `mathSeed${cfg.prefix}Ch${ch.num}${ch.file}L${level}.js`;
  const out = `// ${ch.name} — Grade ${cfg.grade}, Level ${level} (${levelName}).
// Warm-up, diagnostic and spaced recheck items, converted from
// ${base}.json (v4 text bank) by ${cfg.tool}.
// Run with: node seed/${fileName}
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-${cfg.grade}";
const GRADE_LABEL = "Grade ${cfg.grade}";
const CHAPTER_SLUG = ${J(ch.slug)};
const CHAPTER_NAME = ${J(ch.name)};
const LEVEL = ${level};

const CLUSTER_NAMES = ${J(clusterNames)};

const warmupItems = ${J(warmup)};

const diagnosticItems = ${J(diagnostic)};

const recheckItems = ${J(recheck)};

function buildDocs(phase, items) {
  return items.map((item) => ({ grade: GRADE, chapterSlug: CHAPTER_SLUG, chapterName: CHAPTER_NAME, level: LEVEL, phase, ...item }));
}

const allQuestions = [
  ...buildDocs('warmup', warmupItems),
  ...buildDocs('diagnostic', diagnosticItems),
  ...buildDocs('recheck', recheckItems)
];

const chapterDocs = [{
  grade: GRADE,
  gradeLabel: GRADE_LABEL,
  chapterSlug: CHAPTER_SLUG,
  chapterName: CHAPTER_NAME,
  level: LEVEL,
  title: ${J(chapter.title)},
  subtitle: ${J(chapter.subtitle)},
  description: ${J(chapter.description)},
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: ${J(chapter.gateReviewHTML)},
  timedSeconds: ${timedSeconds}
}];

async function run() {
  await mongoose.connect(process.env.DATABASE);
  const filter = { grade: GRADE, chapterSlug: CHAPTER_SLUG, level: LEVEL };
  await MathChapter.deleteMany(filter);
  await MathQuestion.deleteMany(filter);
  await MathChapter.insertMany(chapterDocs);
  const inserted = await MathQuestion.insertMany(allQuestions);
  console.log(\`Seeded \${CHAPTER_NAME} L\${LEVEL}: \${inserted.length} questions (\${warmupItems.length} warm-up, \${diagnosticItems.length} diagnostic, \${recheckItems.length} recheck)\`);
  await mongoose.disconnect();
}

if (require.main === module) {
  run().catch(err => { console.error('Seed failed:', err); process.exit(1); });
}

module.exports = { chapterDocs, allQuestions };
`;
  const outPath = path.join(__dirname, '..', fileName);
  fs.writeFileSync(outPath, out, 'utf8');
  const noLinks = [...warmup, ...diagnostic, ...recheck].filter(q => !q.backward).map(q => q.itemId);
  console.log(`${path.basename(outPath)}: ${warmup.length}w ${diagnostic.length}d ${recheck.length}r${noLinks.length ? '  (no bw/fw: ' + noLinks.join(',') + ')' : ''}`);
}

// Convert every chNN-...-level-N.json file in `dir` with the given grade config.
function convertFolder(dir, cfg = GRADE9) {
  tagStats.clear();
  const parse = cfg.parseName || defaultParseName;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json') && parse(f.slice(0, -5))).sort()) {
    buildSeed(path.join(dir, f), cfg);
  }
  const total = [...tagStats.values()].reduce((s, n) => s + n, 0);
  console.log(`\nMisconception tags on ${total} wrong options:`);
  [...tagStats.entries()].sort((a, b) => b[1] - a[1]).forEach(([id, n]) => console.log(`  ${String(n).padStart(4)}  ${id}`));
}

module.exports = { splitWrongFeedback, sentences, convertFolder };

if (require.main === module) {
  const dir = process.argv[2];
  if (!dir) { console.error('Usage: node seed/tools/convertG9Json.js <json folder>'); process.exit(1); }
  convertFolder(dir);
}
