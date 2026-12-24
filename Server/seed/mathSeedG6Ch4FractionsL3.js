// Fractions — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-fractions-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch4FractionsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-4-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Fractions and mixed numbers",
  "C2": "Equivalent fractions and lowest form",
  "C3": "Comparing and ordering",
  "C4": "Adding and subtracting",
  "C5": "Multiplying and dividing proper fractions",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Marks every \\(\\frac{1}{7}\\) from \\(0\\). Write the 20th mark as a mixed number.",
    "options": [
      {
        "text": "\\(6\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(6\\frac{2}{7}\\). Swapped the whole number and the remainder: \\(7 × 2 = 14\\) and \\(20 − 14 = 6\\), so there are \\(2\\) wholes and \\(6\\) sevenths, but this wrote \\(6\\) wholes and \\(2\\) sevenths.",
        "misconceptionId": "G6-MIXED:w1-A"
      },
      {
        "text": "\\(2\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{5}{7}\\). Counted the mark at \\(0\\) as the first mark, so took \\(19\\) sevenths instead of \\(20\\): \\(\\frac{19}{7} = 2\\frac{5}{7}\\). The 20th mark is \\(\\frac{20}{7} = 2\\frac{6}{7}\\).",
        "misconceptionId": "G6-FRACLINE:w1-B"
      },
      {
        "text": "\\(2\\frac{6}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 2 = 14\\) and \\(20 − 14 = 6\\), so \\(\\frac{20}{7} = 2\\frac{6}{7}\\)."
      },
      {
        "text": "\\(3\\frac{1}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{7}\\). Rounded the wholes up to \\(3\\), which is \\(3 × 7 = 21\\) sevenths, and wrote the \\(1\\) seventh it overshoots by. But \\(20\\) sevenths is \\(2\\) wholes and \\(6\\) sevenths: \\(\\frac{20}{7} = 2\\frac{6}{7}\\).",
        "misconceptionId": "G6-FRACWHOLE:w1-D"
      }
    ],
    "retryHint": "Find how many whole turns of \\(7\\) marks fit in \\(20\\) marks, and how many marks are left over.",
    "backward": "Changing an improper fraction to a mixed number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MIXED:w1-A",
        "description": "Chose \\(6\\frac{2}{7}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Swapped the whole number and the remainder: \\(7 × 2 = 14\\) and \\(20 − 14 = 6\\), so there are \\(2\\) wholes and \\(6\\) sevenths, but this wrote \\(6\\) wholes and \\(2\\) sevenths.",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      },
      {
        "misconceptionId": "G6-FRACLINE:w1-B",
        "description": "Chose \\(2\\frac{5}{7}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the mark at \\(0\\) as the first mark, so took \\(19\\) sevenths instead of \\(20\\): \\(\\frac{19}{7} = 2\\frac{5}{7}\\).",
        "remediation": "The 20th mark is \\(\\frac{20}{7} = 2\\frac{6}{7}\\)."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:w1-D",
        "description": "Chose \\(3\\frac{1}{7}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Rounded the wholes up to \\(3\\), which is \\(3 × 7 = 21\\) sevenths, and wrote the \\(1\\) seventh it overshoots by.",
        "remediation": "But \\(20\\) sevenths is \\(2\\) wholes and \\(6\\) sevenths: \\(\\frac{20}{7} = 2\\frac{6}{7}\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(\\frac{1}{4} + \\frac{1}{2} = \\frac{2}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{2}{6}\\). Added the tops, \\(1 + 1 = 2\\), and the bottoms, \\(4 + 2 = 6\\), which ignores the size of the parts. In quarters \\(\\frac{1}{2} = \\frac{2}{4}\\), so \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\).",
        "misconceptionId": "G6-UNEQUAL:w2-A"
      },
      {
        "text": "\\(\\frac{1}{4} + \\frac{1}{2} = \\frac{2}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{2}{4}\\). Added the tops, \\(1 + 1 = 2\\), and kept the bottom \\(4\\) without changing \\(\\frac{1}{2}\\). First write \\(\\frac{1}{2}\\) as \\(\\frac{2}{4}\\), then \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-B"
      },
      {
        "text": "\\(\\frac{1}{4} + \\frac{1}{2} = \\frac{2}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{2}{8}\\). Changed both bottoms to \\(8\\) but left both tops as \\(1\\), so \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8}\\). Quarters are simpler: \\(\\frac{1}{2} = \\frac{2}{4}\\), so \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\).",
        "misconceptionId": "G6-OTHER:w2-C"
      },
      {
        "text": "\\(\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{2} = \\frac{2}{4}\\), so \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\)."
      }
    ],
    "retryHint": "Write \\(\\frac{1}{2}\\) as quarters, then compare each statement with it.",
    "backward": "Ch3 lowest common multiple gives the common denominator; this has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNEQUAL:w2-A",
        "description": "Chose \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{2}{6}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Added the tops, \\(1 + 1 = 2\\), and the bottoms, \\(4 + 2 = 6\\), which ignores the size of the parts.",
        "remediation": "In quarters \\(\\frac{1}{2} = \\frac{2}{4}\\), so \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-B",
        "description": "Chose \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{2}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the tops, \\(1 + 1 = 2\\), and kept the bottom \\(4\\) without changing \\(\\frac{1}{2}\\).",
        "remediation": "First write \\(\\frac{1}{2}\\) as \\(\\frac{2}{4}\\), then \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w2-C",
        "description": "Chose \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{2}{8}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Changed both bottoms to \\(8\\) but left both tops as \\(1\\), so \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8}\\).",
        "remediation": "Quarters are simpler: \\(\\frac{1}{2} = \\frac{2}{4}\\), so \\(\\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which of these is NOT in lowest form?",
    "options": [
      {
        "text": "\\(\\frac{4}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) and \\(12\\) share the factor \\(4\\): \\(4 ÷ 4 = 1\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{4}{12} = \\frac{1}{3}\\)."
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Thought a small top over a big bottom must reduce, but \\(3\\) and \\(10\\) share only the factor \\(1\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\). Divided the top by \\(2\\) \\((4 ÷ 2 = 2)\\) and could not divide the \\(9\\), and took that as proof it reduces; a reduction needs one number that divides both, and \\(4\\) and \\(9\\) share only \\(1\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\). Thought numbers that are \\(1\\) apart can be cancelled, but \\(7\\) and \\(8\\) share only the factor \\(1\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Write down the factors of each top and each bottom, then compare the lists.",
    "backward": "Factors of two-digit numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w3-B",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Thought a small top over a big bottom must reduce, but \\(3\\) and \\(10\\) share only the factor \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w3-C",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the top by \\(2\\) \\((4 ÷ 2 = 2)\\) and could not divide the \\(9\\), and took that as proof it reduces; a reduction needs one number that divides both, and \\(4\\) and \\(9\\) share only \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w3-D",
        "description": "Chose \\(\\frac{7}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Thought numbers that are \\(1\\) apart can be cancelled, but \\(7\\) and \\(8\\) share only the factor \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "What is \\(\\frac{1}{2}\\) of \\(\\frac{1}{4}\\)?",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Added the two fractions: \\(\\frac{1}{2} + \\frac{1}{4} = \\frac{2}{4} + \\frac{1}{4} = \\frac{3}{4}\\), but \"of\" asks for a part of \\(\\frac{1}{4}\\), which must be smaller than \\(\\frac{1}{4}\\).",
        "misconceptionId": "G6-WRONGQ:w4-A"
      },
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(1 × 1 = 1\\) on top and \\(2 × 4 = 8\\) below, so \\(\\frac{1}{2}\\) of \\(\\frac{1}{4} = \\frac{1}{8}\\)."
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\). Added the bottoms: \\(2 + 4 = 6\\) and kept \\(1\\) on top, but a part of \\(\\frac{1}{4}\\) uses the bottoms \\(2 × 4\\), not \\(2 + 4\\).",
        "misconceptionId": "G6-FRACBOTTOMS:w4-C"
      },
      {
        "text": "\\(\\frac{2}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{8}\\). Added the tops, \\(1 + 1 = 2\\), but multiplied the bottoms, \\(2 × 4 = 8\\). Both are multiplied: \\(1 × 1 = 1\\), so \\(\\frac{1}{8}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:w4-D"
      }
    ],
    "retryHint": "Half of a quantity is found by splitting it into \\(2\\) equal parts; picture splitting one quarter into \\(2\\) equal parts and name the new piece.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:w4-A",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Wrong Value Reported — Added the two fractions: \\(\\frac{1}{2} + \\frac{1}{4} = \\frac{2}{4} + \\frac{1}{4} = \\frac{3}{4}\\), but \"of\" asks for a part of \\(\\frac{1}{4}\\), which must be smaller than \\(\\frac{1}{4}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:w4-C",
        "description": "Chose \\(\\frac{1}{6}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the bottoms: \\(2 + 4 = 6\\) and kept \\(1\\) on top, but a part of \\(\\frac{1}{4}\\) uses the bottoms \\(2 × 4\\), not \\(2 + 4\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:w4-D",
        "description": "Chose \\(\\frac{2}{8}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops, \\(1 + 1 = 2\\), but multiplied the bottoms, \\(2 × 4 = 8\\).",
        "remediation": "Both are multiplied: \\(1 × 1 = 1\\), so \\(\\frac{1}{8}\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which is smaller, \\(\\frac{3}{11}\\) or \\(\\frac{1}{3}\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Took the bigger bottom, \\(11 &gt; 3\\), as the bigger fraction, so \\(\\frac{3}{11}\\) looked larger; over \\(33\\), \\(\\frac{3}{11} = \\frac{9}{33}\\) and \\(\\frac{1}{3} = \\frac{11}{33}\\), so \\(\\frac{3}{11}\\) is smaller.",
        "misconceptionId": "G6-COMPARE:w5-A"
      },
      {
        "text": "\\(\\frac{4}{14}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{14}\\). Added the tops and the bottoms across, \\(3 + 1 = 4\\) and \\(11 + 3 = 14\\), which does not pick either fraction; \\(\\frac{3}{11} = \\frac{9}{33} &lt; \\frac{1}{3} = \\frac{11}{33}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:w5-B"
      },
      {
        "text": "\\(\\frac{3}{11}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(33\\): \\(\\frac{3}{11} = \\frac{9}{33}\\) and \\(\\frac{1}{3} = \\frac{11}{33}\\), and \\(\\frac{9}{33} &lt; \\frac{11}{33}\\), so \\(\\frac{3}{11}\\) is smaller."
      },
      {
        "text": "\\(\\frac{3}{14}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{14}\\). Added the bottoms, \\(11 + 3 = 14\\), and kept the top \\(3\\), which does not compare anything; \\(\\frac{3}{11} = \\frac{9}{33} &lt; \\frac{1}{3} = \\frac{11}{33}\\).",
        "misconceptionId": "G6-COMPARE:w5-D"
      }
    ],
    "retryHint": "Find a number that both bottoms divide into, then rewrite each fraction over it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:w5-A",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Values Not Actually Compared — Took the bigger bottom, \\(11 &gt; 3\\), as the bigger fraction, so \\(\\frac{3}{11}\\) looked larger; over \\(33\\), \\(\\frac{3}{11} = \\frac{9}{33}\\) and \\(\\frac{1}{3} = \\frac{11}{33}\\), so \\(\\frac{3}{11}\\) is smaller.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:w5-B",
        "description": "Chose \\(\\frac{4}{14}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms across, \\(3 + 1 = 4\\) and \\(11 + 3 = 14\\), which does not pick either fraction; \\(\\frac{3}{11} = \\frac{9}{33} &lt; \\frac{1}{3} = \\frac{11}{33}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-D",
        "description": "Chose \\(\\frac{3}{14}\\)",
        "rootCause": "Values Not Actually Compared — Added the bottoms, \\(11 + 3 = 14\\), and kept the top \\(3\\), which does not compare anything; \\(\\frac{3}{11} = \\frac{9}{33} &lt; \\frac{1}{3} = \\frac{11}{33}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Which pair can be cancelled first in \\(\\frac{5}{6} × \\frac{7}{10}\\)?",
    "options": [
      {
        "text": "\\(6\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(10\\). Paired the two denominators because both are even, but cancelling pairs a top with the bottom of the other fraction; only \\(5\\) and \\(10\\) share a factor.",
        "misconceptionId": "G6-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(5\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(7\\). Paired the two numerators, which share no factor except \\(1\\), because \\(5\\) and \\(7\\) are both prime.",
        "misconceptionId": "G6-FRACPART:w6-B"
      },
      {
        "text": "\\(7\\) and \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) and \\(10\\). Paired the top and bottom of the same fraction, but \\(7\\) and \\(10\\) share no factor except \\(1\\), and \\(\\frac{7}{10}\\) is already in lowest form.",
        "misconceptionId": "G6-FRACLOWEST:w6-C"
      },
      {
        "text": "\\(5\\) and \\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) and \\(10\\) share the factor \\(5\\): \\(5 ÷ 5 = 1\\) and \\(10 ÷ 5 = 2\\), so \\(\\frac{5}{6} × \\frac{7}{10}\\) becomes \\(\\frac{1}{6} × \\frac{7}{2}\\)."
      }
    ],
    "retryHint": "List the factors of each top and each bottom, then look for a top and a bottom from different fractions that share one.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w6-A",
        "description": "Chose \\(6\\) and \\(10\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Paired the two denominators because both are even, but cancelling pairs a top with the bottom of the other fraction; only \\(5\\) and \\(10\\) share a factor.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FRACPART:w6-B",
        "description": "Chose \\(5\\) and \\(7\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Paired the two numerators, which share no factor except \\(1\\), because \\(5\\) and \\(7\\) are both prime.",
        "remediation": "To find 3/5 of 30, divide by the bottom (30 ÷ 5 = 6) and multiply by the top (6 × 3 = 18). To find the whole from a part, find one share first."
      },
      {
        "misconceptionId": "G6-FRACLOWEST:w6-C",
        "description": "Chose \\(7\\) and \\(10\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Paired the top and bottom of the same fraction, but \\(7\\) and \\(10\\) share no factor except \\(1\\), and \\(\\frac{7}{10}\\) is already in lowest form.",
        "remediation": "Divide the top and the bottom by their highest common factor; check that the only number dividing both is 1."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Is \\(\\frac{3}{8}\\) between \\(\\frac{1}{3}\\) and \\(\\frac{1}{2}\\)?",
    "options": [
      {
        "text": "Yes, it is between them",
        "correct": true,
        "feedback": "Correct. Over \\(24\\): \\(\\frac{1}{3} = \\frac{8}{24}\\), \\(\\frac{3}{8} = \\frac{9}{24}\\) and \\(\\frac{1}{2} = \\frac{12}{24}\\), and \\(8 &lt; 9 &lt; 12\\), so \\(\\frac{3}{8}\\) is between them."
      },
      {
        "text": "No, it is more than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose No, it is more than \\(\\frac{1}{2}\\). Compared only the tops and took \\(3 &gt; 1\\) to mean \\(\\frac{3}{8}\\) is big; over \\(24\\), \\(\\frac{3}{8} = \\frac{9}{24}\\) and \\(\\frac{1}{2} = \\frac{12}{24}\\), so \\(\\frac{3}{8} &lt; \\frac{1}{2}\\).",
        "misconceptionId": "G6-INCOMPLETE:w7-B"
      },
      {
        "text": "No, it is less than \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose No, it is less than \\(\\frac{1}{3}\\). Compared only the bottoms and took \\(8 &gt; 3\\) to mean \\(\\frac{3}{8}\\) is tiny; over \\(24\\), \\(\\frac{3}{8} = \\frac{9}{24}\\) and \\(\\frac{1}{3} = \\frac{8}{24}\\), so \\(\\frac{3}{8} &gt; \\frac{1}{3}\\).",
        "misconceptionId": "G6-INCOMPLETE:w7-C"
      },
      {
        "text": "No, they cannot be compared",
        "correct": false,
        "feedback": "Chose No, they cannot be compared. Stopped because the bottoms \\(3\\), \\(8\\) and \\(2\\) differ; over \\(24\\) they are \\(\\frac{8}{24}\\), \\(\\frac{9}{24}\\) and \\(\\frac{12}{24}\\), and \\(8 &lt; 9 &lt; 12\\).",
        "misconceptionId": "G6-FRACBOTTOMS:w7-D"
      }
    ],
    "retryHint": "Rewrite all three fractions over one common denominator, then line up the tops.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w7-B",
        "description": "Chose No, it is more than \\(\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared only the tops and took \\(3 &gt; 1\\) to mean \\(\\frac{3}{8}\\) is big; over \\(24\\), \\(\\frac{3}{8} = \\frac{9}{24}\\) and \\(\\frac{1}{2} = \\frac{12}{24}\\), so \\(\\frac{3}{8} &lt; \\frac{1}{2}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w7-C",
        "description": "Chose No, it is less than \\(\\frac{1}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared only the bottoms and took \\(8 &gt; 3\\) to mean \\(\\frac{3}{8}\\) is tiny; over \\(24\\), \\(\\frac{3}{8} = \\frac{9}{24}\\) and \\(\\frac{1}{3} = \\frac{8}{24}\\), so \\(\\frac{3}{8} &gt; \\frac{1}{3}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:w7-D",
        "description": "Chose No, they cannot be compared",
        "rootCause": "Denominators Added Like Numerators — Stopped because the bottoms \\(3\\), \\(8\\) and \\(2\\) differ; over \\(24\\) they are \\(\\frac{8}{24}\\), \\(\\frac{9}{24}\\) and \\(\\frac{12}{24}\\), and \\(8 &lt; 9 &lt; 12\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which expression equals \\(2\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{2} + \\frac{1}{6} × 3\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2} + \\frac{1}{6} × 3\\). Worked left to right, \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 3 = 2\\), but multiplication comes first: \\(\\frac{1}{6} × 3 = \\frac{1}{2}\\), so the value is \\(\\frac{1}{2} + \\frac{1}{2} = 1\\).",
        "misconceptionId": "G6-OPORDER:w8-A"
      },
      {
        "text": "\\((\\frac{1}{2} + \\frac{1}{6}) × 3\\)",
        "correct": true,
        "feedback": "Correct. The bracket first: \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}\\), then \\(\\frac{2}{3} × 3 = 2\\)."
      },
      {
        "text": "\\(\\frac{1}{2} × \\frac{1}{6} × 3\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2} × \\frac{1}{6} × 3\\). Multiplied all three numbers, \\(\\frac{1}{2} × \\frac{1}{6} × 3 = \\frac{1}{4}\\), so the plus sign never did anything; the bracket gives \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 3 = 2\\).",
        "misconceptionId": "G6-OPORDER:w8-C"
      },
      {
        "text": "\\((\\frac{1}{2} + \\frac{1}{6}) ÷ 3\\)",
        "correct": false,
        "feedback": "Chose \\((\\frac{1}{2} + \\frac{1}{6}) ÷ 3\\). Divided the bracket by \\(3\\) instead of multiplying: \\((\\frac{1}{2} + \\frac{1}{6}) ÷ 3 = \\frac{2}{9}\\), but \\((\\frac{1}{2} + \\frac{1}{6}) × 3 = 2\\).",
        "misconceptionId": "G6-OPSWAP:w8-D"
      }
    ],
    "retryHint": "Work out each expression separately and compare the two results.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPORDER:w8-A",
        "description": "Chose \\(\\frac{1}{2} + \\frac{1}{6} × 3\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Worked left to right, \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 3 = 2\\), but multiplication comes first: \\(\\frac{1}{6} × 3 = \\frac{1}{2}\\), so the value is \\(\\frac{1}{2} + \\frac{1}{2} = 1\\).",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G6-OPORDER:w8-C",
        "description": "Chose \\(\\frac{1}{2} × \\frac{1}{6} × 3\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Multiplied all three numbers, \\(\\frac{1}{2} × \\frac{1}{6} × 3 = \\frac{1}{4}\\), so the plus sign never did anything; the bracket gives \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 3 = 2\\).",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G6-OPSWAP:w8-D",
        "description": "Chose \\((\\frac{1}{2} + \\frac{1}{6}) ÷ 3\\)",
        "rootCause": "Wrong Operation Substituted — Divided the bracket by \\(3\\) instead of multiplying: \\((\\frac{1}{2} + \\frac{1}{6}) ÷ 3 = \\frac{2}{9}\\), but \\((\\frac{1}{2} + \\frac{1}{6}) × 3 = 2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Marks every \\(\\frac{1}{7}\\) from \\(0\\). How many marks after \\(0\\) reach \\(4\\frac{3}{7}\\)?",
    "options": [
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). Subtracted instead of added: \\(4 × 7 = 28\\) and \\(28 − 3 = 25\\). The \\(3\\) sevenths must be added on: \\(28 + 3 = 31\\).",
        "misconceptionId": "G6-WRONGOP:d1-A"
      },
      {
        "text": "\\(31\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 7 = 28\\) marks reach \\(4\\), and \\(28 + 3 = 31\\) marks reach \\(4\\frac{3}{7}\\)."
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). Multiplied \\(4 × 7 = 28\\) for the wholes and forgot the \\(3\\) sevenths. \\(28 + 3 = 31\\).",
        "misconceptionId": "G6-FRACMIX:d1-C"
      },
      {
        "text": "\\(43\\)",
        "correct": false,
        "feedback": "Chose \\(43\\). Joined the \\(4\\) and the \\(3\\) into \\(43\\), which is not a count of sevenths. \\(4 × 7 + 3 = 31\\).",
        "misconceptionId": "G6-OTHER:d1-D"
      }
    ],
    "backward": "No Stage 6 objective covers changing a mixed number to an improper fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d1-A",
        "description": "Chose \\(25\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of added: \\(4 × 7 = 28\\) and \\(28 − 3 = 25\\).",
        "remediation": "The \\(3\\) sevenths must be added on: \\(28 + 3 = 31\\)."
      },
      {
        "misconceptionId": "G6-FRACMIX:d1-C",
        "description": "Chose \\(28\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Multiplied \\(4 × 7 = 28\\) for the wholes and forgot the \\(3\\) sevenths.",
        "remediation": "\\(28 + 3 = 31\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d1-D",
        "description": "Chose \\(43\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Joined the \\(4\\) and the \\(3\\) into \\(43\\), which is not a count of sevenths.",
        "remediation": "\\(4 × 7 + 3 = 31\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "\\(2\\frac{1}{2} + 1\\frac{3}{4}\\) as a mixed number, in lowest form",
    "options": [
      {
        "text": "\\(4\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(2 + 1 = 3\\), and \\(\\frac{1}{2} + \\frac{3}{4} = \\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4} = 1\\frac{1}{4}\\), so \\(3 + 1\\frac{1}{4} = 4\\frac{1}{4}\\)."
      },
      {
        "text": "\\(3\\frac{4}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{4}{6}\\). Added the wholes, \\(2 + 1 = 3\\), then the tops, \\(1 + 3 = 4\\), and the bottoms, \\(2 + 4 = 6\\). Different bottoms need quarters first: \\(\\frac{1}{2} + \\frac{3}{4} = \\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4}\\), so \\(4\\frac{1}{4}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d2-B"
      },
      {
        "text": "\\(3\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{4}\\). Added the wholes, \\(2 + 1 = 3\\), and the fractions, \\(\\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4} = 1\\frac{1}{4}\\), but kept only the \\(\\frac{1}{4}\\) and lost the extra whole. Add that whole: \\(3 + 1 = 4\\), so \\(4\\frac{1}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(5\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{1}{4}\\). Added the wholes, \\(2 + 1 = 3\\), and the fractions, \\(\\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4} = 1\\frac{1}{4}\\), then carried the extra whole twice: \\(3 + 1 + 1 = 5\\). Carry it once: \\(3 + 1 = 4\\), so \\(4\\frac{1}{4}\\).",
        "misconceptionId": "G6-DOUBLE:d2-D"
      }
    ],
    "backward": "Changing an improper fraction to a mixed number, from Stage 6, for the carried whole; adding mixed numbers has no Stage 6 objective, a declared extension.",
    "forward": "In Ch5 the same carrying idea is used when adding decimals.",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:d2-B",
        "description": "Chose \\(3\\frac{4}{6}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the wholes, \\(2 + 1 = 3\\), then the tops, \\(1 + 3 = 4\\), and the bottoms, \\(2 + 4 = 6\\).",
        "remediation": "Different bottoms need quarters first: \\(\\frac{1}{2} + \\frac{3}{4} = \\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4}\\), so \\(4\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-C",
        "description": "Chose \\(3\\frac{1}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the wholes, \\(2 + 1 = 3\\), and the fractions, \\(\\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4} = 1\\frac{1}{4}\\), but kept only the \\(\\frac{1}{4}\\) and lost the extra whole.",
        "remediation": "Add that whole: \\(3 + 1 = 4\\), so \\(4\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G6-DOUBLE:d2-D",
        "description": "Chose \\(5\\frac{1}{4}\\)",
        "rootCause": "Number Counted Twice or Left Out — Added the wholes, \\(2 + 1 = 3\\), and the fractions, \\(\\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4} = 1\\frac{1}{4}\\), then carried the extra whole twice: \\(3 + 1 + 1 = 5\\).",
        "remediation": "Carry it once: \\(3 + 1 = 4\\), so \\(4\\frac{1}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Write \\(\\frac{52}{12}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{26}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{26}{6}\\). Divided the top and the bottom by \\(2\\) only (\\(52 ÷ 2 = 26\\) and \\(12 ÷ 2 = 6\\)) and stopped, but \\(26\\) and \\(6\\) still share \\(2\\), so \\(\\frac{26}{6} = \\frac{13}{3}\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(\\frac{4}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{12}\\). Divided only the top by \\(13\\) \\((52 ÷ 13 = 4)\\), a factor of \\(52\\) that does not divide \\(12\\), and left the bottom as \\(12\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(\\frac{13}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{12}\\). Divided only the top by \\(4\\) \\((52 ÷ 4 = 13)\\) and left the bottom as \\(12\\). Both must be divided: \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(\\frac{13}{3}\\)",
        "correct": true,
        "feedback": "Correct. The factors of \\(52\\) are \\(1\\), \\(2\\), \\(4\\), \\(13\\), \\(26\\), \\(52\\) and of \\(12\\) are \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(6\\), \\(12\\), so the HCF is \\(4\\): \\(52 ÷ 4 = 13\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{52}{12} = \\frac{13}{3}\\)."
      }
    ],
    "backward": "No Stage 6 objective covers a lowest form such as \\(\\frac{13}{3}\\), so Ch3 supplies the HCF as the tool; declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d3-A",
        "description": "Chose \\(\\frac{26}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the top and the bottom by \\(2\\) only (\\(52 ÷ 2 = 26\\) and \\(12 ÷ 2 = 6\\)) and stopped, but \\(26\\) and \\(6\\) still share \\(2\\), so \\(\\frac{26}{6} = \\frac{13}{3}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-B",
        "description": "Chose \\(\\frac{4}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(13\\) \\((52 ÷ 13 = 4)\\), a factor of \\(52\\) that does not divide \\(12\\), and left the bottom as \\(12\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-C",
        "description": "Chose \\(\\frac{13}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(4\\) \\((52 ÷ 4 = 13)\\) and left the bottom as \\(12\\).",
        "remediation": "Both must be divided: \\(12 ÷ 4 = 3\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Work out \\(\\frac{1}{2} ÷ \\frac{4}{7}\\).",
    "options": [
      {
        "text": "\\(\\frac{7}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{2}\\). Flipped both fractions: \\(\\frac{2}{1} × \\frac{7}{4} = \\frac{14}{4} = \\frac{7}{2}\\), but only the divisor \\(\\frac{4}{7}\\) is flipped.",
        "misconceptionId": "G6-INCOMPLETE:d4-A"
      },
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{7}\\). Multiplied the two fractions without flipping the divisor: \\(\\frac{1}{2} × \\frac{4}{7} = \\frac{4}{14} = \\frac{2}{7}\\), which is a product, not a quotient.",
        "misconceptionId": "G6-MIXED:d4-B"
      },
      {
        "text": "\\(\\frac{7}{8}\\)",
        "correct": true,
        "feedback": "Correct. Flip the divisor and multiply: \\(\\frac{1}{2} ÷ \\frac{4}{7} = \\frac{1}{2} × \\frac{7}{4} = \\frac{7}{8}\\)."
      },
      {
        "text": "\\(\\frac{8}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{7}\\). Flipped the first fraction instead of the divisor: \\(\\frac{2}{1} × \\frac{4}{7} = \\frac{8}{7}\\). Only the divisor \\(\\frac{4}{7}\\) is flipped.",
        "misconceptionId": "G6-WRONGOP:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d4-A",
        "description": "Chose \\(\\frac{7}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped both fractions: \\(\\frac{2}{1} × \\frac{7}{4} = \\frac{14}{4} = \\frac{7}{2}\\), but only the divisor \\(\\frac{4}{7}\\) is flipped.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-MIXED:d4-B",
        "description": "Chose \\(\\frac{2}{7}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Multiplied the two fractions without flipping the divisor: \\(\\frac{1}{2} × \\frac{4}{7} = \\frac{4}{14} = \\frac{2}{7}\\), which is a product, not a quotient.",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      },
      {
        "misconceptionId": "G6-WRONGOP:d4-D",
        "description": "Chose \\(\\frac{8}{7}\\)",
        "rootCause": "Wrong Operation Substituted — Flipped the first fraction instead of the divisor: \\(\\frac{2}{1} × \\frac{4}{7} = \\frac{8}{7}\\).",
        "remediation": "Only the divisor \\(\\frac{4}{7}\\) is flipped."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Order from smallest to largest: \\(\\frac{3}{4}\\); \\(\\frac{4}{5}\\); \\(\\frac{9}{10}\\); \\(\\frac{7}{12}\\)",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\), \\(\\frac{4}{5}\\), \\(\\frac{7}{12}\\), \\(\\frac{9}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\), \\(\\frac{4}{5}\\), \\(\\frac{7}{12}\\), \\(\\frac{9}{10}\\). Ordered by the tops alone, \\(3 &lt; 4 &lt; 7 &lt; 9\\), and ignored the bottoms; over \\(60\\), \\(\\frac{7}{12} = \\frac{35}{60}\\) and \\(\\frac{3}{4} = \\frac{45}{60}\\), so \\(\\frac{7}{12} &lt; \\frac{3}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d5-A"
      },
      {
        "text": "\\(\\frac{3}{4}\\), \\(\\frac{4}{5}\\), \\(\\frac{9}{10}\\), \\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\), \\(\\frac{4}{5}\\), \\(\\frac{9}{10}\\), \\(\\frac{7}{12}\\). Ordered by the bottoms, \\(4 &lt; 5 &lt; 10 &lt; 12\\), as if more parts always meant a bigger fraction; over \\(60\\), \\(\\frac{7}{12} = \\frac{35}{60}\\) is the smallest.",
        "misconceptionId": "G6-COMPARE:d5-B"
      },
      {
        "text": "\\(\\frac{7}{12}\\), \\(\\frac{3}{4}\\), \\(\\frac{4}{5}\\), \\(\\frac{9}{10}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(60\\): \\(\\frac{3}{4} = \\frac{45}{60}\\), \\(\\frac{4}{5} = \\frac{48}{60}\\), \\(\\frac{9}{10} = \\frac{54}{60}\\) and \\(\\frac{7}{12} = \\frac{35}{60}\\), so \\(35 &lt; 45 &lt; 48 &lt; 54\\) gives \\(\\frac{7}{12}\\), \\(\\frac{3}{4}\\), \\(\\frac{4}{5}\\), \\(\\frac{9}{10}\\)."
      },
      {
        "text": "\\(\\frac{9}{10}\\), \\(\\frac{4}{5}\\), \\(\\frac{3}{4}\\), \\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{10}\\), \\(\\frac{4}{5}\\), \\(\\frac{3}{4}\\), \\(\\frac{7}{12}\\). Listed the largest first instead of the smallest first; over \\(60\\), \\(\\frac{9}{10} = \\frac{54}{60} &gt; \\frac{4}{5} = \\frac{48}{60} &gt; \\frac{3}{4} = \\frac{45}{60} &gt; \\frac{7}{12} = \\frac{35}{60}\\).",
        "misconceptionId": "G6-WRONGOP:d5-D"
      }
    ],
    "backward": "6Nn7 gives the common multiple \\(60\\) used as the common denominator; comparing the unrelated denominators \\(4\\), \\(5\\), \\(10\\) and \\(12\\) goes beyond 6Nn21, a declared extension.",
    "forward": "In Ch5 decimals are ordered by putting them over the same number of places, the same idea.",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d5-A",
        "description": "Chose \\(\\frac{3}{4}\\), \\(\\frac{4}{5}\\), \\(\\frac{7}{12}\\), \\(\\frac{9}{10}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the tops alone, \\(3 &lt; 4 &lt; 7 &lt; 9\\), and ignored the bottoms; over \\(60\\), \\(\\frac{7}{12} = \\frac{35}{60}\\) and \\(\\frac{3}{4} = \\frac{45}{60}\\), so \\(\\frac{7}{12} &lt; \\frac{3}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-B",
        "description": "Chose \\(\\frac{3}{4}\\), \\(\\frac{4}{5}\\), \\(\\frac{9}{10}\\), \\(\\frac{7}{12}\\)",
        "rootCause": "Values Not Actually Compared — Ordered by the bottoms, \\(4 &lt; 5 &lt; 10 &lt; 12\\), as if more parts always meant a bigger fraction; over \\(60\\), \\(\\frac{7}{12} = \\frac{35}{60}\\) is the smallest.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-WRONGOP:d5-D",
        "description": "Chose \\(\\frac{9}{10}\\), \\(\\frac{4}{5}\\), \\(\\frac{3}{4}\\), \\(\\frac{7}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Listed the largest first instead of the smallest first; over \\(60\\), \\(\\frac{9}{10} = \\frac{54}{60} &gt; \\frac{4}{5} = \\frac{48}{60} &gt; \\frac{3}{4} = \\frac{45}{60} &gt; \\frac{7}{12} = \\frac{35}{60}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Two proper fractions always add to less than \\(1\\)? Choose verdict and reason.",
    "options": [
      {
        "text": "No: \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\), which is more than \\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{3}{4} + \\frac{2}{4} = \\frac{5}{4}\\), and \\(\\frac{5}{4} &gt; 1\\) although both fractions are proper."
      },
      {
        "text": "Yes: each fraction is less than \\(1\\), so the sum is",
        "correct": false,
        "feedback": "Chose Yes: each fraction is less than \\(1\\), so the sum is. Assumed that two fractions below \\(1\\) must total below \\(1\\), but \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\), which is more than \\(1\\).",
        "misconceptionId": "G6-OTHER:d6-B"
      },
      {
        "text": "No: \\(\\frac{5}{4} + \\frac{1}{2} = \\frac{7}{4}\\), which is more than \\(1\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\frac{5}{4} + \\frac{1}{2} = \\frac{7}{4}\\), which is more than \\(1\\). Used \\(\\frac{5}{4}\\) as one of the fractions, but \\(\\frac{5}{4}\\) is improper, not proper, so it cannot be a counterexample; \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\) can, since both are proper.",
        "misconceptionId": "G6-OTHER:d6-C"
      },
      {
        "text": "Yes: \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}\\), which is less than \\(1\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}\\), which is less than \\(1\\). Tested one pair that stays below \\(1\\) and took it as proof, but \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}\\) is only one case; \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\) breaks the claim.",
        "misconceptionId": "G6-INCOMPLETE:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d6-B",
        "description": "Chose Yes: each fraction is less than \\(1\\), so the sum is",
        "rootCause": "Not Yet Grouped (Grade 6) — Assumed that two fractions below \\(1\\) must total below \\(1\\), but \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\), which is more than \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:d6-C",
        "description": "Chose No: \\(\\frac{5}{4} + \\frac{1}{2} = \\frac{7}{4}\\), which is more than \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Used \\(\\frac{5}{4}\\) as one of the fractions, but \\(\\frac{5}{4}\\) is improper, not proper, so it cannot be a counterexample; \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\) can, since both are proper.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-D",
        "description": "Chose Yes: \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}\\), which is less than \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested one pair that stays below \\(1\\) and took it as proof, but \\(\\frac{1}{4} + \\frac{1}{2} = \\frac{3}{4}\\) is only one case; \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\) breaks the claim.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Between which two whole numbers does \\(\\frac{38}{7}\\) lie?",
    "options": [
      {
        "text": "\\(6\\) and \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) and \\(7\\). Rounded the number of wholes up to \\(6\\), but \\(6\\) wholes is \\(6 × 7 = 42\\) sevenths, which is more than \\(38\\) sevenths. \\(7 × 5 = 35\\) and \\(38 − 35 = 3\\), so \\(\\frac{38}{7} = 5\\frac{3}{7}\\).",
        "misconceptionId": "G6-FRACMIX:d7-A"
      },
      {
        "text": "\\(5\\) and \\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 5 = 35\\) and \\(38 − 35 = 3\\), so \\(\\frac{38}{7} = 5\\frac{3}{7}\\), which lies between \\(5\\) and \\(6\\)."
      },
      {
        "text": "\\(3\\) and \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(3\\) and \\(4\\). Took the remainder \\(3\\) as the whole number: \\(7 × 5 = 35\\) and \\(38 − 35 = 3\\), but \\(3\\) is the number of sevenths left over, not the wholes. \\(\\frac{38}{7} = 5\\frac{3}{7}\\).",
        "misconceptionId": "G6-MIXED:d7-C"
      },
      {
        "text": "\\(7\\) and \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(7\\) and \\(8\\). Used the bottom number \\(7\\) as the whole number, but \\(7\\) only says how many parts make one whole. \\(7 × 5 = 35\\) and \\(38 − 35 = 3\\), so \\(\\frac{38}{7} = 5\\frac{3}{7}\\).",
        "misconceptionId": "G6-FRACWHOLE:d7-D"
      }
    ],
    "backward": "Ordering and placing mixed numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACMIX:d7-A",
        "description": "Chose \\(6\\) and \\(7\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Rounded the number of wholes up to \\(6\\), but \\(6\\) wholes is \\(6 × 7 = 42\\) sevenths, which is more than \\(38\\) sevenths.",
        "remediation": "\\(7 × 5 = 35\\) and \\(38 − 35 = 3\\), so \\(\\frac{38}{7} = 5\\frac{3}{7}\\)."
      },
      {
        "misconceptionId": "G6-MIXED:d7-C",
        "description": "Chose \\(3\\) and \\(4\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Took the remainder \\(3\\) as the whole number: \\(7 × 5 = 35\\) and \\(38 − 35 = 3\\), but \\(3\\) is the number of sevenths left over, not the wholes.",
        "remediation": "\\(\\frac{38}{7} = 5\\frac{3}{7}\\)."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:d7-D",
        "description": "Chose \\(7\\) and \\(8\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Used the bottom number \\(7\\) as the whole number, but \\(7\\) only says how many parts make one whole.",
        "remediation": "\\(7 × 5 = 35\\) and \\(38 − 35 = 3\\), so \\(\\frac{38}{7} = 5\\frac{3}{7}\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Work out \\(5\\frac{1}{9} − 2\\frac{1}{3}\\).",
    "options": [
      {
        "text": "\\(3\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{2}{9}\\). Subtracted the wholes, \\(5 − 2 = 3\\), then took the smaller fraction from the larger, \\(\\frac{3}{9} − \\frac{1}{9} = \\frac{2}{9}\\). But \\(\\frac{1}{9}\\) is smaller than \\(\\frac{3}{9}\\), so regroup: \\(4\\frac{10}{9} − 2\\frac{3}{9} = 2\\frac{7}{9}\\).",
        "misconceptionId": "G6-COMPARE:d8-A"
      },
      {
        "text": "\\(2\\frac{6}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{6}{9}\\). Regrouped \\(5\\frac{1}{9}\\) as \\(4\\frac{9}{9}\\) but lost the \\(\\frac{1}{9}\\), then \\(4\\frac{9}{9} − 2\\frac{3}{9} = 2\\frac{6}{9}\\). The whole turns into \\(\\frac{9}{9}\\) and the \\(\\frac{1}{9}\\) stays: \\(4\\frac{10}{9} − 2\\frac{3}{9} = 2\\frac{7}{9}\\).",
        "misconceptionId": "G6-OTHER:d8-B"
      },
      {
        "text": "\\(3\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{4}{9}\\). Subtracted the wholes, \\(5 − 2 = 3\\), and added the fractions, \\(\\frac{1}{9} + \\frac{3}{9} = \\frac{4}{9}\\), instead of subtracting. Subtracting needs regrouping: \\(4\\frac{10}{9} − 2\\frac{3}{9} = 2\\frac{7}{9}\\).",
        "misconceptionId": "G6-OPSWAP:d8-C"
      },
      {
        "text": "\\(2\\frac{7}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3} = \\frac{3}{9}\\), and \\(\\frac{1}{9}\\) is too small to take \\(\\frac{3}{9}\\) from, so regroup: \\(5\\frac{1}{9} = 4\\frac{10}{9}\\), then \\(4\\frac{10}{9} − 2\\frac{3}{9} = 2\\frac{7}{9}\\)."
      }
    ],
    "backward": "Ch3 lowest common multiple gives the common denominator; subtracting mixed numbers has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d8-A",
        "description": "Chose \\(3\\frac{2}{9}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the wholes, \\(5 − 2 = 3\\), then took the smaller fraction from the larger, \\(\\frac{3}{9} − \\frac{1}{9} = \\frac{2}{9}\\).",
        "remediation": "But \\(\\frac{1}{9}\\) is smaller than \\(\\frac{3}{9}\\), so regroup: \\(4\\frac{10}{9} − 2\\frac{3}{9} = 2\\frac{7}{9}\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d8-B",
        "description": "Chose \\(2\\frac{6}{9}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Regrouped \\(5\\frac{1}{9}\\) as \\(4\\frac{9}{9}\\) but lost the \\(\\frac{1}{9}\\), then \\(4\\frac{9}{9} − 2\\frac{3}{9} = 2\\frac{6}{9}\\).",
        "remediation": "The whole turns into \\(\\frac{9}{9}\\) and the \\(\\frac{1}{9}\\) stays: \\(4\\frac{10}{9} − 2\\frac{3}{9} = 2\\frac{7}{9}\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d8-C",
        "description": "Chose \\(3\\frac{4}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the wholes, \\(5 − 2 = 3\\), and added the fractions, \\(\\frac{1}{9} + \\frac{3}{9} = \\frac{4}{9}\\), instead of subtracting.",
        "remediation": "Subtracting needs regrouping: \\(4\\frac{10}{9} − 2\\frac{3}{9} = 2\\frac{7}{9}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Add \\(2\\) to the top and bottom of \\(\\frac{3}{4}\\) to get \\(\\frac{5}{6}\\). Equal? Why?",
    "options": [
      {
        "text": "Yes: the top and the bottom both went up by \\(2\\).",
        "correct": false,
        "feedback": "Chose Yes: the top and the bottom both went up by \\(2\\). Treated the same addition on both parts as keeping the size, but adding changes it: \\(\\frac{3}{4} = \\frac{9}{12}\\) while \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "misconceptionId": "G6-UNEQUAL:d9-A"
      },
      {
        "text": "Yes: each is \\(1\\) part short of a whole.",
        "correct": false,
        "feedback": "Chose Yes: each is \\(1\\) part short of a whole. Compared only the gap to \\(1\\), but equal gaps do not mean equal sizes, because the parts differ: \\(\\frac{3}{4} = \\frac{9}{12}\\) while \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "misconceptionId": "G6-UNEQUAL:d9-B"
      },
      {
        "text": "No: \\(2\\) should be taken away, not added.",
        "correct": false,
        "feedback": "Chose No: \\(2\\) should be taken away, not added. Subtracted \\(2\\) from the top and the bottom: \\(3 − 2 = 1\\) and \\(4 − 2 = 2\\), giving \\(\\frac{1}{2}\\), which is not \\(\\frac{3}{4}\\) either. Only multiplying both by one number keeps a fraction equal.",
        "misconceptionId": "G6-FRACQTY:d9-C"
      },
      {
        "text": "No: \\(\\frac{3}{4} = \\frac{9}{12}\\) but \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "correct": true,
        "feedback": "Correct. Writing both with bottom \\(12\\) gives \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\), which are different."
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "Later in this chapter, adding unlike fractions starts by writing equivalents with a common denominator.",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNEQUAL:d9-A",
        "description": "Chose Yes: the top and the bottom both went up by \\(2\\).",
        "rootCause": "Parts Not Checked for Equal Size — Treated the same addition on both parts as keeping the size, but adding changes it: \\(\\frac{3}{4} = \\frac{9}{12}\\) while \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G6-UNEQUAL:d9-B",
        "description": "Chose Yes: each is \\(1\\) part short of a whole.",
        "rootCause": "Parts Not Checked for Equal Size — Compared only the gap to \\(1\\), but equal gaps do not mean equal sizes, because the parts differ: \\(\\frac{3}{4} = \\frac{9}{12}\\) while \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G6-FRACQTY:d9-C",
        "description": "Chose No: \\(2\\) should be taken away, not added.",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Subtracted \\(2\\) from the top and the bottom: \\(3 − 2 = 1\\) and \\(4 − 2 = 2\\), giving \\(\\frac{1}{2}\\), which is not \\(\\frac{3}{4}\\) either.",
        "remediation": "Only multiplying both by one number keeps a fraction equal."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "\\(\\frac{3}{4}\\) ÷ ☐ = \\(\\frac{3}{4} × \\frac{8}{9}\\). What fraction is ☐?",
    "options": [
      {
        "text": "\\(\\frac{8}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{9}\\). Copied the fraction from the right side, but dividing by \\(\\frac{8}{9}\\) gives \\(\\frac{3}{4} ÷ \\frac{8}{9} = \\frac{3}{4} × \\frac{9}{8}\\), not \\(\\frac{3}{4} × \\frac{8}{9}\\).",
        "misconceptionId": "G6-OTHER:d10-A"
      },
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). Flipped the \\(\\frac{3}{4}\\) on the left, but ☐ is what is divided by, and the \\(\\frac{3}{4}\\) stays as it is.",
        "misconceptionId": "G6-FRACFLIP:d10-B"
      },
      {
        "text": "\\(\\frac{9}{8}\\)",
        "correct": true,
        "feedback": "Correct. Dividing by ☐ is multiplying by the flip of ☐, so ☐ is the flip of \\(\\frac{8}{9}\\), which is \\(\\frac{9}{8}\\). Check: \\(\\frac{3}{4} ÷ \\frac{9}{8} = \\frac{3}{4} × \\frac{8}{9}\\)."
      },
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\). Put \\(1\\) over the numerator \\(8\\) of the multiplier, but the whole fraction must be flipped. The flip of \\(\\frac{8}{9}\\) is \\(\\frac{9}{8}\\).",
        "misconceptionId": "G6-MIXED:d10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d10-A",
        "description": "Chose \\(\\frac{8}{9}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Copied the fraction from the right side, but dividing by \\(\\frac{8}{9}\\) gives \\(\\frac{3}{4} ÷ \\frac{8}{9} = \\frac{3}{4} × \\frac{9}{8}\\), not \\(\\frac{3}{4} × \\frac{8}{9}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-FRACFLIP:d10-B",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Flipped the \\(\\frac{3}{4}\\) on the left, but ☐ is what is divided by, and the \\(\\frac{3}{4}\\) stays as it is.",
        "remediation": "To divide by a fraction, keep the first fraction and multiply by the reciprocal of the divisor: 3/4 ÷ 2/3 = 3/4 × 3/2."
      },
      {
        "misconceptionId": "G6-MIXED:d10-D",
        "description": "Chose \\(\\frac{1}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Put \\(1\\) over the numerator \\(8\\) of the multiplier, but the whole fraction must be flipped.",
        "remediation": "The flip of \\(\\frac{8}{9}\\) is \\(\\frac{9}{8}\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which fraction lies between \\(\\frac{1}{3}\\) and \\(\\frac{3}{5}\\)?",
    "options": [
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(15\\): \\(\\frac{1}{3} = \\frac{5}{15}\\), \\(\\frac{2}{5} = \\frac{6}{15}\\) and \\(\\frac{3}{5} = \\frac{9}{15}\\), and \\(5 &lt; 6 &lt; 9\\), so \\(\\frac{1}{3} &lt; \\frac{2}{5} &lt; \\frac{3}{5}\\)."
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Took the bottom \\(4\\), which lies between \\(3\\) and \\(5\\), and kept the top \\(1\\); but \\(\\frac{1}{4} &lt; \\frac{1}{3}\\) because \\(3 &lt; 4\\) makes the parts smaller.",
        "misconceptionId": "G6-COMPARE:d11-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Took the top \\(2\\), which lies between \\(1\\) and \\(3\\), over the bottom \\(3\\); but \\(\\frac{2}{3} = \\frac{10}{15}\\) and \\(\\frac{3}{5} = \\frac{9}{15}\\), so \\(\\frac{2}{3} &gt; \\frac{3}{5}\\).",
        "misconceptionId": "G6-FRACCMP:d11-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Took the upper end of the range as if it lay inside it; between means above \\(\\frac{1}{3}\\) and below \\(\\frac{3}{5}\\), so \\(\\frac{3}{5}\\) itself is left out.",
        "misconceptionId": "G6-INCOMPLETE:d11-D"
      }
    ],
    "backward": "6Nn7 gives the common multiple \\(15\\) used as the common denominator; comparing the unrelated denominators \\(3\\) and \\(5\\) goes beyond 6Nn21, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d11-B",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Values Not Actually Compared — Took the bottom \\(4\\), which lies between \\(3\\) and \\(5\\), and kept the top \\(1\\); but \\(\\frac{1}{4} &lt; \\frac{1}{3}\\) because \\(3 &lt; 4\\) makes the parts smaller.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-FRACCMP:d11-C",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Fractions Compared by Tops or Bottoms Alone — Took the top \\(2\\), which lies between \\(1\\) and \\(3\\), over the bottom \\(3\\); but \\(\\frac{2}{3} = \\frac{10}{15}\\) and \\(\\frac{3}{5} = \\frac{9}{15}\\), so \\(\\frac{2}{3} &gt; \\frac{3}{5}\\).",
        "remediation": "Same bottoms: compare the tops. Different bottoms: rewrite both over a common denominator first, then compare."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-D",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the upper end of the range as if it lay inside it; between means above \\(\\frac{1}{3}\\) and below \\(\\frac{3}{5}\\), so \\(\\frac{3}{5}\\) itself is left out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which list holds every fraction with denominator \\(12\\) between \\(\\frac{1}{3}\\) and \\(\\frac{2}{3}\\)?",
    "options": [
      {
        "text": "\\(\\frac{4}{12}\\), \\(\\frac{5}{12}\\), \\(\\frac{6}{12}\\), \\(\\frac{7}{12}\\), \\(\\frac{8}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{12}\\), \\(\\frac{5}{12}\\), \\(\\frac{6}{12}\\), \\(\\frac{7}{12}\\), \\(\\frac{8}{12}\\). Converted correctly, \\(\\frac{1}{3} = \\frac{4}{12}\\) and \\(\\frac{2}{3} = \\frac{8}{12}\\), but then listed the two ends as well; \"between\" leaves out \\(\\frac{4}{12}\\) and \\(\\frac{8}{12}\\).",
        "misconceptionId": "G6-INCOMPLETE:d12-A"
      },
      {
        "text": "\\(\\frac{5}{12}\\), \\(\\frac{6}{12}\\), \\(\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3} = \\frac{4}{12}\\) and \\(\\frac{2}{3} = \\frac{8}{12}\\), so the twelfths between them are \\(\\frac{5}{12}\\), \\(\\frac{6}{12}\\), \\(\\frac{7}{12}\\)."
      },
      {
        "text": "\\(\\frac{5}{12}\\), \\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\), \\(\\frac{7}{12}\\). Left out \\(\\frac{6}{12}\\) because \\(\\frac{6}{12} = \\frac{1}{2}\\) simplifies, but \\(\\frac{6}{12}\\) is still a twelfth and lies between \\(\\frac{4}{12}\\) and \\(\\frac{8}{12}\\).",
        "misconceptionId": "G6-INCOMPLETE:d12-C"
      },
      {
        "text": "\\(\\frac{4}{12}\\), \\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{12}\\), \\(\\frac{5}{12}\\). Multiplied the tops of \\(\\frac{1}{3}\\) and \\(\\frac{2}{3}\\) by \\(3\\) instead of by \\(4\\), getting \\(\\frac{3}{12}\\) and \\(\\frac{6}{12}\\), but \\(\\frac{1}{3} = \\frac{4}{12}\\) and \\(\\frac{2}{3} = \\frac{8}{12}\\); both parts must be multiplied by \\(4\\).",
        "misconceptionId": "G6-WRONGOP:d12-D"
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "Ch5, where fractions meet another way of writing numbers.",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d12-A",
        "description": "Chose \\(\\frac{4}{12}\\), \\(\\frac{5}{12}\\), \\(\\frac{6}{12}\\), \\(\\frac{7}{12}\\), \\(\\frac{8}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Converted correctly, \\(\\frac{1}{3} = \\frac{4}{12}\\) and \\(\\frac{2}{3} = \\frac{8}{12}\\), but then listed the two ends as well; \"between\" leaves out \\(\\frac{4}{12}\\) and \\(\\frac{8}{12}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-C",
        "description": "Chose \\(\\frac{5}{12}\\), \\(\\frac{7}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\(\\frac{6}{12}\\) because \\(\\frac{6}{12} = \\frac{1}{2}\\) simplifies, but \\(\\frac{6}{12}\\) is still a twelfth and lies between \\(\\frac{4}{12}\\) and \\(\\frac{8}{12}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d12-D",
        "description": "Chose \\(\\frac{4}{12}\\), \\(\\frac{5}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the tops of \\(\\frac{1}{3}\\) and \\(\\frac{2}{3}\\) by \\(3\\) instead of by \\(4\\), getting \\(\\frac{3}{12}\\) and \\(\\frac{6}{12}\\), but \\(\\frac{1}{3} = \\frac{4}{12}\\) and \\(\\frac{2}{3} = \\frac{8}{12}\\); both parts must be multiplied by \\(4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "\\(\\frac{36}{7} = 5\\) \\(\\frac{\\square}{7}\\). What number goes in the ☐?",
    "options": [
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Subtracted the whole number from the top, \\(36 − 5 = 31\\), but each whole is \\(7\\) sevenths, not \\(1\\). \\(5 × 7 = 35\\) and \\(36 − 35 = 1\\).",
        "misconceptionId": "G6-FRACMIX:d13-A"
      },
      {
        "text": "\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(29\\). Subtracted the bottom number once, \\(36 − 7 = 29\\), but \\(5\\) wholes are \\(5 × 7 = 35\\) sevenths. \\(36 − 35 = 1\\).",
        "misconceptionId": "G6-OTHER:d13-B"
      },
      {
        "text": "\\(1\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) wholes are \\(5 × 7 = 35\\) sevenths, and \\(36 − 35 = 1\\), so the missing top number is \\(1\\)."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Subtracted the whole number and the bottom number, \\(36 − 5 − 7 = 24\\), but \\(5\\) wholes are \\(5 × 7 = 35\\) sevenths. \\(36 − 35 = 1\\).",
        "misconceptionId": "G6-OTHER:d13-D"
      }
    ],
    "backward": "Changing an improper fraction to a mixed number, from Stage 6.",
    "forward": "Ch5 shows how a fraction such as \\(\\frac{1}{2}\\) is written as a decimal.",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACMIX:d13-A",
        "description": "Chose \\(31\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Subtracted the whole number from the top, \\(36 − 5 = 31\\), but each whole is \\(7\\) sevenths, not \\(1\\).",
        "remediation": "\\(5 × 7 = 35\\) and \\(36 − 35 = 1\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d13-B",
        "description": "Chose \\(29\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the bottom number once, \\(36 − 7 = 29\\), but \\(5\\) wholes are \\(5 × 7 = 35\\) sevenths.",
        "remediation": "\\(36 − 35 = 1\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d13-D",
        "description": "Chose \\(24\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the whole number and the bottom number, \\(36 − 5 − 7 = 24\\), but \\(5\\) wholes are \\(5 × 7 = 35\\) sevenths.",
        "remediation": "\\(36 − 35 = 1\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Mix \\(1\\frac{5}{6}\\) litres + \\(2\\frac{1}{3}\\) litres of paint. How much paint is there?",
    "options": [
      {
        "text": "\\(3\\frac{6}{9}\\) litres of paint",
        "correct": false,
        "feedback": "Chose \\(3\\frac{6}{9}\\) litres of paint. Added the wholes, \\(1 + 2 = 3\\), then the tops, \\(5 + 1 = 6\\), and the bottoms, \\(6 + 3 = 9\\). Make the bottoms the same first: \\(\\frac{1}{3} = \\frac{2}{6}\\), so \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6} = 1\\frac{1}{6}\\) and \\(3 + 1\\frac{1}{6} = 4\\frac{1}{6}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d14-A"
      },
      {
        "text": "\\(4\\frac{1}{6}\\) litres of paint",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3} = \\frac{2}{6}\\), so \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6} = 1\\frac{1}{6}\\), and \\(1 + 2 = 3\\), so \\(3 + 1\\frac{1}{6} = 4\\frac{1}{6}\\) litres of paint."
      },
      {
        "text": "\\(4\\frac{7}{6}\\) litres of paint",
        "correct": false,
        "feedback": "Chose \\(4\\frac{7}{6}\\) litres of paint. Added the wholes, \\(1 + 2 = 3\\), and the fractions, \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}\\), then wrote \\(4\\) in front of \\(\\frac{7}{6}\\), counting a whole twice. \\(\\frac{7}{6} = 1\\frac{1}{6}\\), so the total is \\(3 + 1\\frac{1}{6} = 4\\frac{1}{6}\\).",
        "misconceptionId": "G6-COUNT:d14-C"
      },
      {
        "text": "\\(3\\frac{1}{6}\\) litres of paint",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{6}\\) litres of paint. Added the wholes, \\(1 + 2 = 3\\), and the fractions, \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6} = 1\\frac{1}{6}\\), but kept only the \\(\\frac{1}{6}\\) and lost the extra whole. Add that whole: \\(3 + 1 = 4\\), so \\(4\\frac{1}{6}\\).",
        "misconceptionId": "G6-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Changing an improper fraction to a mixed number, from Stage 6, for the carried whole; adding mixed numbers has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:d14-A",
        "description": "Chose \\(3\\frac{6}{9}\\) litres of paint",
        "rootCause": "Denominators Added Like Numerators — Added the wholes, \\(1 + 2 = 3\\), then the tops, \\(5 + 1 = 6\\), and the bottoms, \\(6 + 3 = 9\\).",
        "remediation": "Make the bottoms the same first: \\(\\frac{1}{3} = \\frac{2}{6}\\), so \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6} = 1\\frac{1}{6}\\) and \\(3 + 1\\frac{1}{6} = 4\\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d14-C",
        "description": "Chose \\(4\\frac{7}{6}\\) litres of paint",
        "rootCause": "Counting Off-By-One — Added the wholes, \\(1 + 2 = 3\\), and the fractions, \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}\\), then wrote \\(4\\) in front of \\(\\frac{7}{6}\\), counting a whole twice.",
        "remediation": "\\(\\frac{7}{6} = 1\\frac{1}{6}\\), so the total is \\(3 + 1\\frac{1}{6} = 4\\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d14-D",
        "description": "Chose \\(3\\frac{1}{6}\\) litres of paint",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the wholes, \\(1 + 2 = 3\\), and the fractions, \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6} = 1\\frac{1}{6}\\), but kept only the \\(\\frac{1}{6}\\) and lost the extra whole.",
        "remediation": "Add that whole: \\(3 + 1 = 4\\), so \\(4\\frac{1}{6}\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which is NOT equal to the others?",
    "options": [
      {
        "text": "\\(\\frac{16}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{4} = 1\\frac{1}{4} = \\frac{15}{12}\\), but \\(\\frac{16}{12} = \\frac{4}{3}\\) because \\(16 ÷ 4 = 4\\) and \\(12 ÷ 4 = 3\\)."
      },
      {
        "text": "\\(1\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{4}\\). Picked the only mixed number as different, but \\(1 × 4 + 1 = 5\\), so \\(1\\frac{1}{4} = \\frac{5}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d15-B"
      },
      {
        "text": "\\(\\frac{15}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{12}\\). Treated the top \\(15\\) as too big to match, but \\(15 ÷ 3 = 5\\) and \\(12 ÷ 3 = 4\\), so \\(\\frac{15}{12} = \\frac{5}{4}\\).",
        "misconceptionId": "G6-OTHER:d15-C"
      },
      {
        "text": "\\(\\frac{5}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{4}\\). Picked the only fraction in lowest form, but \\(15 ÷ 3 = 5\\) and \\(12 ÷ 3 = 4\\) give \\(\\frac{15}{12} = \\frac{5}{4}\\), and \\(1 × 4 + 1 = 5\\) gives \\(1\\frac{1}{4} = \\frac{5}{4}\\), so it matches both.",
        "misconceptionId": "G6-INCOMPLETE:d15-D"
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d15-B",
        "description": "Chose \\(1\\frac{1}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the only mixed number as different, but \\(1 × 4 + 1 = 5\\), so \\(1\\frac{1}{4} = \\frac{5}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:d15-C",
        "description": "Chose \\(\\frac{15}{12}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Treated the top \\(15\\) as too big to match, but \\(15 ÷ 3 = 5\\) and \\(12 ÷ 3 = 4\\), so \\(\\frac{15}{12} = \\frac{5}{4}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d15-D",
        "description": "Chose \\(\\frac{5}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the only fraction in lowest form, but \\(15 ÷ 3 = 5\\) and \\(12 ÷ 3 = 4\\) give \\(\\frac{15}{12} = \\frac{5}{4}\\), and \\(1 × 4 + 1 = 5\\) gives \\(1\\frac{1}{4} = \\frac{5}{4}\\), so it matches both.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Write \\(7 × \\frac{3}{8}\\) as a mixed number.",
    "options": [
      {
        "text": "\\(2\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{3}{8}\\). Multiplied \\(7 × 3 = 21\\) and saw that \\(21\\) holds \\(2\\) eights with \\(5\\) left over, but wrote the old numerator \\(3\\) as the left over instead of \\(5\\). \\(21 = 2 × 8 + 5\\).",
        "misconceptionId": "G6-FRACWHOLE:d16-A"
      },
      {
        "text": "\\(7\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(7\\frac{3}{8}\\). Joined the \\(7\\) to the fraction as if adding: \\(7 + \\frac{3}{8} = 7\\frac{3}{8}\\), but the question multiplies, and \\(7 × \\frac{3}{8} = \\frac{21}{8}\\).",
        "misconceptionId": "G6-WRONGOP:d16-B"
      },
      {
        "text": "\\(5\\frac{2}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{2}{8}\\). Swapped the quotient and the remainder of \\(21 ÷ 8\\): the whole part is \\(2\\) and the left over is \\(5\\), so the mixed number is \\(2\\frac{5}{8}\\), not \\(5\\frac{2}{8}\\).",
        "misconceptionId": "G6-MIXED:d16-C"
      },
      {
        "text": "\\(2\\frac{5}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × \\frac{3}{8} = \\frac{21}{8}\\), and \\(\\frac{21}{8} = 2\\frac{5}{8}\\) because \\(21 = 2 × 8 + 5\\)."
      }
    ],
    "backward": "Changing an improper fraction to a mixed number, from Stage 6, for the final conversion; multiplying and dividing fractions has no Stage 6 objective, a declared extension.",
    "forward": "In Chapter 6 a fraction of a quantity is used as a ratio and as a percentage of that quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACWHOLE:d16-A",
        "description": "Chose \\(2\\frac{3}{8}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Multiplied \\(7 × 3 = 21\\) and saw that \\(21\\) holds \\(2\\) eights with \\(5\\) left over, but wrote the old numerator \\(3\\) as the left over instead of \\(5\\).",
        "remediation": "\\(21 = 2 × 8 + 5\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d16-B",
        "description": "Chose \\(7\\frac{3}{8}\\)",
        "rootCause": "Wrong Operation Substituted — Joined the \\(7\\) to the fraction as if adding: \\(7 + \\frac{3}{8} = 7\\frac{3}{8}\\), but the question multiplies, and \\(7 × \\frac{3}{8} = \\frac{21}{8}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-MIXED:d16-C",
        "description": "Chose \\(5\\frac{2}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Swapped the quotient and the remainder of \\(21 ÷ 8\\): the whole part is \\(2\\) and the left over is \\(5\\), so the mixed number is \\(2\\frac{5}{8}\\), not \\(5\\frac{2}{8}\\).",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(\\frac{5}{8} &gt; \\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(24\\): \\(\\frac{5}{8} = \\frac{15}{24}\\) and \\(\\frac{7}{12} = \\frac{14}{24}\\), and \\(\\frac{15}{24} &gt; \\frac{14}{24}\\), so \\(\\frac{5}{8} &gt; \\frac{7}{12}\\)."
      },
      {
        "text": "\\(\\frac{5}{9} &gt; \\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{9} &gt; \\frac{3}{5}\\). Took the bigger tops and bottoms, \\(5 &gt; 3\\) and \\(9 &gt; 5\\), as the bigger fraction; over \\(45\\), \\(\\frac{5}{9} = \\frac{25}{45}\\) and \\(\\frac{3}{5} = \\frac{27}{45}\\), so \\(\\frac{5}{9} &lt; \\frac{3}{5}\\).",
        "misconceptionId": "G6-COMPARE:d17-B"
      },
      {
        "text": "\\(\\frac{7}{10} &lt; \\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10} &lt; \\frac{2}{3}\\). Took the smaller bottom as the larger fraction, so \\(\\frac{2}{3}\\) looked bigger; over \\(30\\), \\(\\frac{7}{10} = \\frac{21}{30}\\) and \\(\\frac{2}{3} = \\frac{20}{30}\\), so \\(\\frac{7}{10} &gt; \\frac{2}{3}\\).",
        "misconceptionId": "G6-COMPARE:d17-C"
      },
      {
        "text": "\\(\\frac{4}{6}\\) ≠ \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\) ≠ \\(\\frac{2}{3}\\). Saw different tops and bottoms and judged the fractions unequal; but \\(4 ÷ 2 = 2\\) and \\(6 ÷ 2 = 3\\), so \\(\\frac{4}{6} = \\frac{2}{3}\\).",
        "misconceptionId": "G6-OTHER:d17-D"
      }
    ],
    "backward": "6Nn7 gives the common multiple \\(24\\) used as the common denominator; comparing the unrelated denominators \\(8\\) and \\(12\\) goes beyond 6Nn21, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d17-B",
        "description": "Chose \\(\\frac{5}{9} &gt; \\frac{3}{5}\\)",
        "rootCause": "Values Not Actually Compared — Took the bigger tops and bottoms, \\(5 &gt; 3\\) and \\(9 &gt; 5\\), as the bigger fraction; over \\(45\\), \\(\\frac{5}{9} = \\frac{25}{45}\\) and \\(\\frac{3}{5} = \\frac{27}{45}\\), so \\(\\frac{5}{9} &lt; \\frac{3}{5}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:d17-C",
        "description": "Chose \\(\\frac{7}{10} &lt; \\frac{2}{3}\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller bottom as the larger fraction, so \\(\\frac{2}{3}\\) looked bigger; over \\(30\\), \\(\\frac{7}{10} = \\frac{21}{30}\\) and \\(\\frac{2}{3} = \\frac{20}{30}\\), so \\(\\frac{7}{10} &gt; \\frac{2}{3}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-OTHER:d17-D",
        "description": "Chose \\(\\frac{4}{6}\\) ≠ \\(\\frac{2}{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Saw different tops and bottoms and judged the fractions unequal; but \\(4 ÷ 2 = 2\\) and \\(6 ÷ 2 = 3\\), so \\(\\frac{4}{6} = \\frac{2}{3}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which verdict, with correction, fits this claim: \\(\\frac{2}{3} = \\frac{8}{12}\\) and \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{8}\\)?",
    "options": [
      {
        "text": "Both are true",
        "correct": false,
        "feedback": "Chose Both are true. Added the tops and the bottoms in the second claim, \\(1 + 1 = 2\\) and \\(2 + 6 = 8\\), which gives \\(\\frac{2}{8}\\); but \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{3}{6} + \\frac{1}{6} = \\frac{2}{3}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d18-A"
      },
      {
        "text": "Only the second is true; the first should be \\(\\frac{2}{3} = \\frac{8}{9}\\)",
        "correct": false,
        "feedback": "Chose Only the second is true; the first should be \\(\\frac{2}{3} = \\frac{8}{9}\\). Added \\(6\\) to the top and the bottom of \\(\\frac{2}{3}\\) to get \\(\\frac{8}{9}\\) and also added across in the second claim; but equivalent fractions come from multiplying, \\(\\frac{2}{3} = \\frac{8}{12}\\).",
        "misconceptionId": "G6-EQUIV:d18-B"
      },
      {
        "text": "Only the first is true; the second should be \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{6}\\)",
        "correct": false,
        "feedback": "Chose Only the first is true; the second should be \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{6}\\). Changed \\(\\frac{1}{2}\\) into sixths but left its top as \\(1\\), so \\(\\frac{1}{6} + \\frac{1}{6} = \\frac{2}{6}\\); but \\(\\frac{1}{2} = \\frac{3}{6}\\), so \\(\\frac{3}{6} + \\frac{1}{6} = \\frac{4}{6} = \\frac{2}{3}\\).",
        "misconceptionId": "G6-INCOMPLETE:d18-C"
      },
      {
        "text": "Only the first is true; the second should be \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{2}{3} = \\frac{8}{12}\\) is true (multiply top and bottom by \\(4\\)), and \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{3}{6} + \\frac{1}{6} = \\frac{4}{6} = \\frac{2}{3}\\), so the second is false."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:d18-A",
        "description": "Chose Both are true",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms in the second claim, \\(1 + 1 = 2\\) and \\(2 + 6 = 8\\), which gives \\(\\frac{2}{8}\\); but \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{3}{6} + \\frac{1}{6} = \\frac{2}{3}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-EQUIV:d18-B",
        "description": "Chose Only the second is true; the first should be \\(\\frac{2}{3} = \\frac{8}{9}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(6\\) to the top and the bottom of \\(\\frac{2}{3}\\) to get \\(\\frac{8}{9}\\) and also added across in the second claim; but equivalent fractions come from multiplying, \\(\\frac{2}{3} = \\frac{8}{12}\\).",
        "remediation": "An equivalent fraction multiplies (or divides) the top and the bottom by the same number: 2/5 = 4/10. Adding to both changes the amount."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d18-C",
        "description": "Chose Only the first is true; the second should be \\(\\frac{1}{2} + \\frac{1}{6} = \\frac{2}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed \\(\\frac{1}{2}\\) into sixths but left its top as \\(1\\), so \\(\\frac{1}{6} + \\frac{1}{6} = \\frac{2}{6}\\); but \\(\\frac{1}{2} = \\frac{3}{6}\\), so \\(\\frac{3}{6} + \\frac{1}{6} = \\frac{4}{6} = \\frac{2}{3}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Marks every \\(\\frac{1}{7}\\) from \\(0\\). How many steps of \\(\\frac{1}{7}\\) from \\(3\\) to \\(4\\frac{6}{7}\\)?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Subtracted the whole numbers, \\(4 − 3 = 1\\), and counted \\(1 × 7 = 7\\) steps, but the \\(6\\) sevenths left over are steps too. \\(4\\frac{6}{7} − 3 = 1\\frac{6}{7}\\), which is \\(13\\) steps.",
        "misconceptionId": "G6-FRACLINE:d19-A"
      },
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 7 + 6 = 34\\) and \\(3 × 7 = 21\\), so \\(34 − 21 = 13\\) steps."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Joined the \\(1\\) whole and the \\(6\\) sevenths of \\(1\\frac{6}{7}\\) into \\(16\\), which is not a count of sevenths. \\(4\\frac{6}{7} − 3 = 1\\frac{6}{7}\\) and \\(1 × 7 + 6 = 13\\).",
        "misconceptionId": "G6-OTHER:d19-C"
      },
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Counted all the marks from \\(0\\) to \\(4\\frac{6}{7}\\), \\(4 × 7 + 6 = 34\\), and ignored that the count starts at \\(3\\). \\(3 × 7 = 21\\) and \\(34 − 21 = 13\\).",
        "misconceptionId": "G6-FRACLINE:d19-D"
      }
    ],
    "backward": "No Stage 6 objective covers changing a mixed number to an improper fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACLINE:d19-A",
        "description": "Chose \\(7\\)",
        "rootCause": "Number Line Steps Miscounted — Subtracted the whole numbers, \\(4 − 3 = 1\\), and counted \\(1 × 7 = 7\\) steps, but the \\(6\\) sevenths left over are steps too.",
        "remediation": "\\(4\\frac{6}{7} − 3 = 1\\frac{6}{7}\\), which is \\(13\\) steps."
      },
      {
        "misconceptionId": "G6-OTHER:d19-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Joined the \\(1\\) whole and the \\(6\\) sevenths of \\(1\\frac{6}{7}\\) into \\(16\\), which is not a count of sevenths.",
        "remediation": "\\(4\\frac{6}{7} − 3 = 1\\frac{6}{7}\\) and \\(1 × 7 + 6 = 13\\)."
      },
      {
        "misconceptionId": "G6-FRACLINE:d19-D",
        "description": "Chose \\(34\\)",
        "rootCause": "Number Line Steps Miscounted — Counted all the marks from \\(0\\) to \\(4\\frac{6}{7}\\), \\(4 × 7 + 6 = 34\\), and ignored that the count starts at \\(3\\).",
        "remediation": "\\(3 × 7 = 21\\) and \\(34 − 21 = 13\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "\\(5\\frac{1}{12} − 2\\frac{1}{3}\\), as a mixed number in lowest form",
    "options": [
      {
        "text": "\\(3\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{4}\\). Subtracted the wholes, \\(5 − 2 = 3\\), then took the smaller fraction from the larger, \\(\\frac{4}{12} − \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}\\). But \\(\\frac{1}{12}\\) is smaller than \\(\\frac{4}{12}\\), so regroup: \\(4\\frac{13}{12} − 2\\frac{4}{12} = 2\\frac{9}{12} = 2\\frac{3}{4}\\).",
        "misconceptionId": "G6-COMPARE:d20-A"
      },
      {
        "text": "\\(2\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{9}{12}\\). Regrouped and subtracted correctly, \\(4\\frac{13}{12} − 2\\frac{4}{12} = 2\\frac{9}{12}\\), but stopped before reducing. Dividing top and bottom of \\(\\frac{9}{12}\\) by \\(3\\) gives \\(\\frac{9}{12} = \\frac{3}{4}\\), so \\(2\\frac{3}{4}\\).",
        "misconceptionId": "G6-FRACLOWEST:d20-B"
      },
      {
        "text": "\\(2\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3} = \\frac{4}{12}\\) and \\(\\frac{1}{12}\\) is too small to take \\(\\frac{4}{12}\\) from, so regroup: \\(5\\frac{1}{12} = 4\\frac{13}{12}\\), then \\(4\\frac{13}{12} − 2\\frac{4}{12} = 2\\frac{9}{12} = 2\\frac{3}{4}\\)."
      },
      {
        "text": "\\(2\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{2}{3}\\). Regrouped \\(5\\frac{1}{12}\\) as \\(4\\frac{12}{12}\\) but lost the \\(\\frac{1}{12}\\), then \\(4\\frac{12}{12} − 2\\frac{4}{12} = 2\\frac{8}{12} = 2\\frac{2}{3}\\). The whole turns into \\(\\frac{12}{12}\\) and the \\(\\frac{1}{12}\\) stays: \\(4\\frac{13}{12} − 2\\frac{4}{12} = 2\\frac{9}{12} = 2\\frac{3}{4}\\).",
        "misconceptionId": "G6-OTHER:d20-D"
      }
    ],
    "backward": "Ch3 lowest common multiple gives the common denominator; subtracting mixed numbers has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d20-A",
        "description": "Chose \\(3\\frac{1}{4}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the wholes, \\(5 − 2 = 3\\), then took the smaller fraction from the larger, \\(\\frac{4}{12} − \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}\\).",
        "remediation": "But \\(\\frac{1}{12}\\) is smaller than \\(\\frac{4}{12}\\), so regroup: \\(4\\frac{13}{12} − 2\\frac{4}{12} = 2\\frac{9}{12} = 2\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-FRACLOWEST:d20-B",
        "description": "Chose \\(2\\frac{9}{12}\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Regrouped and subtracted correctly, \\(4\\frac{13}{12} − 2\\frac{4}{12} = 2\\frac{9}{12}\\), but stopped before reducing.",
        "remediation": "Dividing top and bottom of \\(\\frac{9}{12}\\) by \\(3\\) gives \\(\\frac{9}{12} = \\frac{3}{4}\\), so \\(2\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d20-D",
        "description": "Chose \\(2\\frac{2}{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Regrouped \\(5\\frac{1}{12}\\) as \\(4\\frac{12}{12}\\) but lost the \\(\\frac{1}{12}\\), then \\(4\\frac{12}{12} − 2\\frac{4}{12} = 2\\frac{8}{12} = 2\\frac{2}{3}\\).",
        "remediation": "The whole turns into \\(\\frac{12}{12}\\) and the \\(\\frac{1}{12}\\) stays: \\(4\\frac{13}{12} − 2\\frac{4}{12} = 2\\frac{9}{12} = 2\\frac{3}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which of these is in lowest form?",
    "options": [
      {
        "text": "\\(\\frac{20}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{20}{12}\\). Tried only \\(3\\) as a common factor, found that \\(3\\) does not divide \\(20\\), and stopped; but \\(4\\) divides both: \\(20 ÷ 4 = 5\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{20}{12} = \\frac{5}{3}\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-A"
      },
      {
        "text": "\\(\\frac{25}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(25 = 5 × 5\\) and \\(12 = 2 × 2 × 3\\) have no prime factor in common, so nothing reduces it."
      },
      {
        "text": "\\(\\frac{21}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{21}{12}\\). Tried only \\(2\\) as a common factor, found that \\(21\\) is odd, and stopped; but \\(3\\) divides both: \\(21 ÷ 3 = 7\\) and \\(12 ÷ 3 = 4\\), so \\(\\frac{21}{12} = \\frac{7}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-C"
      },
      {
        "text": "\\(\\frac{30}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{30}{12}\\). Tried only \\(4\\) as a common factor, found that \\(4\\) does not divide \\(30\\), and stopped; but \\(6\\) divides both: \\(30 ÷ 6 = 5\\) and \\(12 ÷ 6 = 2\\), so \\(\\frac{30}{12} = \\frac{5}{2}\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-D"
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d21-A",
        "description": "Chose \\(\\frac{20}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried only \\(3\\) as a common factor, found that \\(3\\) does not divide \\(20\\), and stopped; but \\(4\\) divides both: \\(20 ÷ 4 = 5\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{20}{12} = \\frac{5}{3}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d21-C",
        "description": "Chose \\(\\frac{21}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried only \\(2\\) as a common factor, found that \\(21\\) is odd, and stopped; but \\(3\\) divides both: \\(21 ÷ 3 = 7\\) and \\(12 ÷ 3 = 4\\), so \\(\\frac{21}{12} = \\frac{7}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d21-D",
        "description": "Chose \\(\\frac{30}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried only \\(4\\) as a common factor, found that \\(4\\) does not divide \\(30\\), and stopped; but \\(6\\) divides both: \\(30 ÷ 6 = 5\\) and \\(12 ÷ 6 = 2\\), so \\(\\frac{30}{12} = \\frac{5}{2}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Write \\(\\frac{5}{6} ÷ \\frac{4}{9}\\) as a mixed number in lowest form.",
    "options": [
      {
        "text": "\\(1\\frac{7}{8}\\)",
        "correct": true,
        "feedback": "Correct. Flip the divisor and cancel \\(3\\): \\(\\frac{5}{6} ÷ \\frac{4}{9} = \\frac{5}{6} × \\frac{9}{4} = \\frac{5}{2} × \\frac{3}{4} = \\frac{15}{8} = 1\\frac{7}{8}\\)."
      },
      {
        "text": "\\(7\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(7\\frac{1}{8}\\). Changed \\(\\frac{15}{8}\\) into a mixed number with the quotient and the remainder swapped, since \\(15 = 1 × 8 + 7\\) gives \\(1\\frac{7}{8}\\), not \\(7\\frac{1}{8}\\). Here \\(\\frac{5}{6} ÷ \\frac{4}{9} = \\frac{5}{6} × \\frac{9}{4} = \\frac{15}{8}\\).",
        "misconceptionId": "G6-MIXED:d22-B"
      },
      {
        "text": "\\(1\\frac{21}{24}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{21}{24}\\). Multiplied the tops and the bottoms without cancelling: \\(5 × 9 = 45\\) and \\(6 × 4 = 24\\), so \\(\\frac{45}{24} = 1\\frac{21}{24}\\), which is not in lowest form. Dividing \\(21\\) and \\(24\\) by \\(3\\) gives \\(1\\frac{7}{8}\\).",
        "misconceptionId": "G6-INCOMPLETE:d22-C"
      },
      {
        "text": "\\(7\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(7\\frac{1}{2}\\). Multiplied the tops, \\(5 × 9 = 45\\), but kept the \\(6\\) as the bottom: \\(\\frac{45}{6} = 7\\frac{1}{2}\\), forgetting to multiply the bottoms by \\(4\\).",
        "misconceptionId": "G6-INCOMPLETE:d22-D"
      }
    ],
    "backward": "Changing an improper fraction to a mixed number, from Stage 6, for the final conversion; multiplying and dividing fractions has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MIXED:d22-B",
        "description": "Chose \\(7\\frac{1}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Changed \\(\\frac{15}{8}\\) into a mixed number with the quotient and the remainder swapped, since \\(15 = 1 × 8 + 7\\) gives \\(1\\frac{7}{8}\\), not \\(7\\frac{1}{8}\\).",
        "remediation": "Here \\(\\frac{5}{6} ÷ \\frac{4}{9} = \\frac{5}{6} × \\frac{9}{4} = \\frac{15}{8}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d22-C",
        "description": "Chose \\(1\\frac{21}{24}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the tops and the bottoms without cancelling: \\(5 × 9 = 45\\) and \\(6 × 4 = 24\\), so \\(\\frac{45}{24} = 1\\frac{21}{24}\\), which is not in lowest form.",
        "remediation": "Dividing \\(21\\) and \\(24\\) by \\(3\\) gives \\(1\\frac{7}{8}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d22-D",
        "description": "Chose \\(7\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the tops, \\(5 × 9 = 45\\), but kept the \\(6\\) as the bottom: \\(\\frac{45}{6} = 7\\frac{1}{2}\\), forgetting to multiply the bottoms by \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Order from smallest to largest: \\(3\\frac{2}{5}\\); \\(3\\frac{3}{8}\\); \\(2\\frac{7}{8}\\)",
    "options": [
      {
        "text": "\\(3\\frac{3}{8}\\), \\(3\\frac{2}{5}\\), \\(2\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{8}\\), \\(3\\frac{2}{5}\\), \\(2\\frac{7}{8}\\). Ordered by the fractional parts alone, \\(\\frac{3}{8} &lt; \\frac{2}{5} &lt; \\frac{7}{8}\\), and ignored the wholes; but \\(2\\frac{7}{8} &lt; 3\\) because its whole is \\(2\\).",
        "misconceptionId": "G6-INCOMPLETE:d23-A"
      },
      {
        "text": "\\(2\\frac{7}{8}\\), \\(3\\frac{2}{5}\\), \\(3\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{7}{8}\\), \\(3\\frac{2}{5}\\), \\(3\\frac{3}{8}\\). Put the wholes in order but compared the two fractions with whole \\(3\\) by their tops, \\(2 &lt; 3\\); over \\(40\\), \\(\\frac{2}{5} = \\frac{16}{40}\\) and \\(\\frac{3}{8} = \\frac{15}{40}\\), so \\(3\\frac{3}{8} &lt; 3\\frac{2}{5}\\).",
        "misconceptionId": "G6-COMPARE:d23-B"
      },
      {
        "text": "\\(2\\frac{7}{8}\\), \\(3\\frac{3}{8}\\), \\(3\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. The whole \\(2\\) is smallest; for the two with whole \\(3\\), over \\(40\\), \\(\\frac{2}{5} = \\frac{16}{40}\\) and \\(\\frac{3}{8} = \\frac{15}{40}\\), so \\(3\\frac{3}{8} &lt; 3\\frac{2}{5}\\)."
      },
      {
        "text": "\\(3\\frac{2}{5}\\), \\(3\\frac{3}{8}\\), \\(2\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{2}{5}\\), \\(3\\frac{3}{8}\\), \\(2\\frac{7}{8}\\). Listed the largest first instead of the smallest first; the order \\(3\\frac{2}{5} &gt; 3\\frac{3}{8} &gt; 2\\frac{7}{8}\\) runs from largest to smallest.",
        "misconceptionId": "G6-WRONGOP:d23-D"
      }
    ],
    "backward": "6Nn24 covers ordering mixed numbers; comparing the unrelated fractional parts \\(\\frac{2}{5}\\) and \\(\\frac{3}{8}\\) goes beyond Stage 6, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d23-A",
        "description": "Chose \\(3\\frac{3}{8}\\), \\(3\\frac{2}{5}\\), \\(2\\frac{7}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the fractional parts alone, \\(\\frac{3}{8} &lt; \\frac{2}{5} &lt; \\frac{7}{8}\\), and ignored the wholes; but \\(2\\frac{7}{8} &lt; 3\\) because its whole is \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COMPARE:d23-B",
        "description": "Chose \\(2\\frac{7}{8}\\), \\(3\\frac{2}{5}\\), \\(3\\frac{3}{8}\\)",
        "rootCause": "Values Not Actually Compared — Put the wholes in order but compared the two fractions with whole \\(3\\) by their tops, \\(2 &lt; 3\\); over \\(40\\), \\(\\frac{2}{5} = \\frac{16}{40}\\) and \\(\\frac{3}{8} = \\frac{15}{40}\\), so \\(3\\frac{3}{8} &lt; 3\\frac{2}{5}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-WRONGOP:d23-D",
        "description": "Chose \\(3\\frac{2}{5}\\), \\(3\\frac{3}{8}\\), \\(2\\frac{7}{8}\\)",
        "rootCause": "Wrong Operation Substituted — Listed the largest first instead of the smallest first; the order \\(3\\frac{2}{5} &gt; 3\\frac{3}{8} &gt; 2\\frac{7}{8}\\) runs from largest to smallest.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is the easiest way to work out \\(\\frac{3}{8} × 16 + \\frac{5}{8} × 16\\)?",
    "options": [
      {
        "text": "Add \\(\\frac{3}{8} + \\frac{5}{8} = \\frac{8}{16}\\) first, then \\(\\frac{8}{16} × 16 = 8\\)",
        "correct": false,
        "feedback": "Chose Add \\(\\frac{3}{8} + \\frac{5}{8} = \\frac{8}{16}\\) first, then \\(\\frac{8}{16} × 16 = 8\\). Added the tops and the bottoms, \\(3 + 5 = 8\\) and \\(8 + 8 = 16\\), which gave \\(\\frac{8}{16}\\); but like fractions keep their denominator: \\(\\frac{3}{8} + \\frac{5}{8} = \\frac{8}{8} = 1\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d24-A"
      },
      {
        "text": "Add \\(\\frac{3}{8} + \\frac{5}{8} = 1\\) first, then \\(1 + 16 = 17\\)",
        "correct": false,
        "feedback": "Chose Add \\(\\frac{3}{8} + \\frac{5}{8} = 1\\) first, then \\(1 + 16 = 17\\). Added \\(1\\) and \\(16\\) instead of multiplying, \\(1 + 16 = 17\\), but the common factor \\(16\\) multiplies the sum: \\(1 × 16 = 16\\).",
        "misconceptionId": "G6-OPSWAP:d24-B"
      },
      {
        "text": "Multiply \\(\\frac{5}{8} × 16 = 10\\), then add \\(\\frac{3}{8}\\): \\(10\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose Multiply \\(\\frac{5}{8} × 16 = 10\\), then add \\(\\frac{3}{8}\\): \\(10\\frac{3}{8}\\). Multiplied only the second term by \\(16\\), \\(\\frac{5}{8} × 16 = 10\\), and added \\(\\frac{3}{8}\\) unchanged; but both terms are times \\(16\\): \\(\\frac{3}{8} × 16 = 6\\), and \\(6 + 10 = 16\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-C"
      },
      {
        "text": "Add \\(\\frac{3}{8} + \\frac{5}{8} = 1\\) first, then \\(1 × 16 = 16\\)",
        "correct": true,
        "feedback": "Correct. \\(16\\) is a common factor: \\(\\frac{3}{8} + \\frac{5}{8} = \\frac{8}{8} = 1\\), then \\(1 × 16 = 16\\)."
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:d24-A",
        "description": "Chose Add \\(\\frac{3}{8} + \\frac{5}{8} = \\frac{8}{16}\\) first, then \\(\\frac{8}{16} × 16 = 8\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms, \\(3 + 5 = 8\\) and \\(8 + 8 = 16\\), which gave \\(\\frac{8}{16}\\); but like fractions keep their denominator: \\(\\frac{3}{8} + \\frac{5}{8} = \\frac{8}{8} = 1\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-OPSWAP:d24-B",
        "description": "Chose Add \\(\\frac{3}{8} + \\frac{5}{8} = 1\\) first, then \\(1 + 16 = 17\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\) and \\(16\\) instead of multiplying, \\(1 + 16 = 17\\), but the common factor \\(16\\) multiplies the sum: \\(1 × 16 = 16\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d24-C",
        "description": "Chose Multiply \\(\\frac{5}{8} × 16 = 10\\), then add \\(\\frac{3}{8}\\): \\(10\\frac{3}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the second term by \\(16\\), \\(\\frac{5}{8} × 16 = 10\\), and added \\(\\frac{3}{8}\\) unchanged; but both terms are times \\(16\\): \\(\\frac{3}{8} × 16 = 6\\), and \\(6 + 10 = 16\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Marks every \\(\\frac{1}{5}\\) from \\(0\\). How many steps of \\(\\frac{1}{5}\\) from \\(1\\frac{2}{5}\\) to \\(5\\frac{1}{5}\\)?",
    "options": [
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Added the two mark counts, \\(5 × 5 + 1 = 26\\) and \\(1 × 5 + 2 = 7\\), so \\(26 + 7 = 33\\), instead of finding the gap between them. \\(26 − 7 = 19\\).",
        "misconceptionId": "G6-FRACLINE:r1-A"
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). Counted all the marks from \\(0\\) to \\(5\\frac{1}{5}\\), \\(5 × 5 + 1 = 26\\), and ignored that the count starts at \\(1\\frac{2}{5}\\). \\(26 − 7 = 19\\).",
        "misconceptionId": "G6-FRACLINE:r1-B"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Subtracted the smaller fraction part from the larger and got \\(5\\frac{1}{5} − 1\\frac{2}{5} = 4\\frac{1}{5}\\), which is \\(4 × 5 + 1 = 21\\) steps. But \\(\\frac{1}{5}\\) is smaller than \\(\\frac{2}{5}\\), so a whole must be broken: \\(26 − 7 = 19\\).",
        "misconceptionId": "G6-FRACLINE:r1-C"
      },
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 5 + 1 = 26\\) and \\(1 × 5 + 2 = 7\\), so \\(26 − 7 = 19\\) steps."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting marks on a described line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACLINE:r1-A",
        "description": "Chose \\(33\\)",
        "rootCause": "Number Line Steps Miscounted — Added the two mark counts, \\(5 × 5 + 1 = 26\\) and \\(1 × 5 + 2 = 7\\), so \\(26 + 7 = 33\\), instead of finding the gap between them.",
        "remediation": "\\(26 − 7 = 19\\)."
      },
      {
        "misconceptionId": "G6-FRACLINE:r1-B",
        "description": "Chose \\(26\\)",
        "rootCause": "Number Line Steps Miscounted — Counted all the marks from \\(0\\) to \\(5\\frac{1}{5}\\), \\(5 × 5 + 1 = 26\\), and ignored that the count starts at \\(1\\frac{2}{5}\\).",
        "remediation": "\\(26 − 7 = 19\\)."
      },
      {
        "misconceptionId": "G6-FRACLINE:r1-C",
        "description": "Chose \\(21\\)",
        "rootCause": "Number Line Steps Miscounted — Subtracted the smaller fraction part from the larger and got \\(5\\frac{1}{5} − 1\\frac{2}{5} = 4\\frac{1}{5}\\), which is \\(4 × 5 + 1 = 21\\) steps.",
        "remediation": "But \\(\\frac{1}{5}\\) is smaller than \\(\\frac{2}{5}\\), so a whole must be broken: \\(26 − 7 = 19\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "\\(6\\frac{1}{12} − 2\\frac{1}{4}\\), as a mixed number in lowest form",
    "options": [
      {
        "text": "\\(4\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{1}{3}\\). Subtracted the wholes, \\(6 − 2 = 4\\), then added the fractions instead of subtracting: \\(\\frac{1}{12} + \\frac{3}{12} = \\frac{4}{12} = \\frac{1}{3}\\). But \\(\\frac{1}{12}\\) is smaller than \\(\\frac{3}{12}\\), so regroup: \\(5\\frac{13}{12} − 2\\frac{3}{12} = 3\\frac{10}{12} = 3\\frac{5}{6}\\).",
        "misconceptionId": "G6-OPSWAP:r2-A"
      },
      {
        "text": "\\(3\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{4} = \\frac{3}{12}\\) and \\(\\frac{1}{12}\\) is too small to take \\(\\frac{3}{12}\\) from, so regroup: \\(6\\frac{1}{12} = 5\\frac{13}{12}\\), then \\(5\\frac{13}{12} − 2\\frac{3}{12} = 3\\frac{10}{12} = 3\\frac{5}{6}\\)."
      },
      {
        "text": "\\(3\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{5}{12}\\). Regrouped and subtracted correctly, \\(5\\frac{13}{12} − 2\\frac{3}{12} = 3\\frac{10}{12}\\), but divided only the top by \\(2\\). Top and bottom both need dividing: \\(\\frac{10}{12} = \\frac{5}{6}\\), so \\(3\\frac{5}{6}\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-C"
      },
      {
        "text": "\\(3\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{4}\\). Wrote \\(\\frac{1}{4}\\) as \\(\\frac{4}{12}\\), using the old bottom \\(4\\) as the new top, then regrouped and subtracted: \\(5\\frac{13}{12} − 2\\frac{4}{12} = 3\\frac{9}{12} = 3\\frac{3}{4}\\). Multiplying top and bottom of \\(\\frac{1}{4}\\) by \\(3\\) gives \\(\\frac{3}{12}\\), so \\(5\\frac{13}{12} − 2\\frac{3}{12} = 3\\frac{10}{12} = 3\\frac{5}{6}\\).",
        "misconceptionId": "G6-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting mixed numbers with regrouping.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPSWAP:r2-A",
        "description": "Chose \\(4\\frac{1}{3}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the wholes, \\(6 − 2 = 4\\), then added the fractions instead of subtracting: \\(\\frac{1}{12} + \\frac{3}{12} = \\frac{4}{12} = \\frac{1}{3}\\).",
        "remediation": "But \\(\\frac{1}{12}\\) is smaller than \\(\\frac{3}{12}\\), so regroup: \\(5\\frac{13}{12} − 2\\frac{3}{12} = 3\\frac{10}{12} = 3\\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r2-C",
        "description": "Chose \\(3\\frac{5}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Regrouped and subtracted correctly, \\(5\\frac{13}{12} − 2\\frac{3}{12} = 3\\frac{10}{12}\\), but divided only the top by \\(2\\).",
        "remediation": "Top and bottom both need dividing: \\(\\frac{10}{12} = \\frac{5}{6}\\), so \\(3\\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r2-D",
        "description": "Chose \\(3\\frac{3}{4}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote \\(\\frac{1}{4}\\) as \\(\\frac{4}{12}\\), using the old bottom \\(4\\) as the new top, then regrouped and subtracted: \\(5\\frac{13}{12} − 2\\frac{4}{12} = 3\\frac{9}{12} = 3\\frac{3}{4}\\).",
        "remediation": "Multiplying top and bottom of \\(\\frac{1}{4}\\) by \\(3\\) gives \\(\\frac{3}{12}\\), so \\(5\\frac{13}{12} − 2\\frac{3}{12} = 3\\frac{10}{12} = 3\\frac{5}{6}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which of these is NOT in lowest form?",
    "options": [
      {
        "text": "\\(\\frac{13}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{9}\\). Assumed \\(13\\) is a multiple of \\(3\\) because \\(12\\) is, but \\(13 = 3 × 4 + 1\\) leaves remainder \\(1\\), so \\(3\\) does not divide \\(13\\).",
        "misconceptionId": "G6-MIXED:r3-A"
      },
      {
        "text": "\\(\\frac{17}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{10}\\). Assumed the even bottom shares the factor \\(2\\) with the top, but \\(17\\) is odd, so \\(2\\) does not divide \\(17\\) and the only common factor is \\(1\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(\\frac{21}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(21\\) and \\(12\\) share the factor \\(3\\): \\(21 ÷ 3 = 7\\) and \\(12 ÷ 3 = 4\\), so \\(\\frac{21}{12} = \\frac{7}{4}\\)."
      },
      {
        "text": "\\(\\frac{21}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{21}{10}\\). Saw that \\(21\\) is a multiple of \\(3\\) and assumed \\(10\\) must be too, but \\(3\\) does not divide \\(10\\) (\\(3 × 3 = 9\\) and \\(3 × 4 = 12\\)).",
        "misconceptionId": "G6-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a common factor of a fraction's top and bottom.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MIXED:r3-A",
        "description": "Chose \\(\\frac{13}{9}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Assumed \\(13\\) is a multiple of \\(3\\) because \\(12\\) is, but \\(13 = 3 × 4 + 1\\) leaves remainder \\(1\\), so \\(3\\) does not divide \\(13\\).",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-B",
        "description": "Chose \\(\\frac{17}{10}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Assumed the even bottom shares the factor \\(2\\) with the top, but \\(17\\) is odd, so \\(2\\) does not divide \\(17\\) and the only common factor is \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:r3-D",
        "description": "Chose \\(\\frac{21}{10}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Saw that \\(21\\) is a multiple of \\(3\\) and assumed \\(10\\) must be too, but \\(3\\) does not divide \\(10\\) (\\(3 × 3 = 9\\) and \\(3 × 4 = 12\\)).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Write \\(\\frac{7}{8} ÷ \\frac{5}{12}\\) as a mixed number in lowest form.",
    "options": [
      {
        "text": "\\(2\\frac{1}{10}\\)",
        "correct": true,
        "feedback": "Correct. Flip the divisor and cancel \\(4\\): \\(\\frac{7}{8} ÷ \\frac{5}{12} = \\frac{7}{8} × \\frac{12}{5} = \\frac{7}{2} × \\frac{3}{5} = \\frac{21}{10} = 2\\frac{1}{10}\\)."
      },
      {
        "text": "\\(1\\frac{2}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{2}{10}\\). Changed \\(\\frac{21}{10}\\) into a mixed number with the quotient and the remainder swapped, since \\(21 = 2 × 10 + 1\\) gives \\(2\\frac{1}{10}\\), not \\(1\\frac{2}{10}\\). Here \\(\\frac{7}{8} ÷ \\frac{5}{12} = \\frac{7}{8} × \\frac{12}{5} = \\frac{21}{10}\\).",
        "misconceptionId": "G6-MIXED:r4-B"
      },
      {
        "text": "\\(2\\frac{2}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{2}{20}\\). Cancelled only a factor of \\(2\\) from the \\(8\\) and the \\(12\\): \\(\\frac{7}{8} × \\frac{12}{5} = \\frac{7}{4} × \\frac{6}{5} = \\frac{42}{20} = 2\\frac{2}{20}\\), but \\(\\frac{2}{20}\\) still has the factor \\(2\\), so the lowest form is \\(2\\frac{1}{10}\\).",
        "misconceptionId": "G6-INCOMPLETE:r4-C"
      },
      {
        "text": "\\(2\\frac{26}{35}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{26}{35}\\). Flipped both fractions: \\(\\frac{8}{7} × \\frac{12}{5} = \\frac{96}{35} = 2\\frac{26}{35}\\), but only the divisor \\(\\frac{5}{12}\\) is flipped.",
        "misconceptionId": "G6-INCOMPLETE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for \\(\\frac{5}{6} ÷ \\frac{4}{9}\\) as a mixed number in lowest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MIXED:r4-B",
        "description": "Chose \\(1\\frac{2}{10}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Changed \\(\\frac{21}{10}\\) into a mixed number with the quotient and the remainder swapped, since \\(21 = 2 × 10 + 1\\) gives \\(2\\frac{1}{10}\\), not \\(1\\frac{2}{10}\\).",
        "remediation": "Here \\(\\frac{7}{8} ÷ \\frac{5}{12} = \\frac{7}{8} × \\frac{12}{5} = \\frac{21}{10}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r4-C",
        "description": "Chose \\(2\\frac{2}{20}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cancelled only a factor of \\(2\\) from the \\(8\\) and the \\(12\\): \\(\\frac{7}{8} × \\frac{12}{5} = \\frac{7}{4} × \\frac{6}{5} = \\frac{42}{20} = 2\\frac{2}{20}\\), but \\(\\frac{2}{20}\\) still has the factor \\(2\\), so the lowest form is \\(2\\frac{1}{10}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r4-D",
        "description": "Chose \\(2\\frac{26}{35}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped both fractions: \\(\\frac{8}{7} × \\frac{12}{5} = \\frac{96}{35} = 2\\frac{26}{35}\\), but only the divisor \\(\\frac{5}{12}\\) is flipped.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Order from largest to smallest: \\(4\\frac{5}{12}\\); \\(3\\frac{5}{6}\\); \\(4\\frac{2}{3}\\)",
    "options": [
      {
        "text": "\\(4\\frac{2}{3}\\), \\(4\\frac{5}{12}\\), \\(3\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. The whole \\(3\\) is smallest; for the two with whole \\(4\\), over \\(12\\), \\(\\frac{2}{3} = \\frac{8}{12}\\) and \\(\\frac{5}{12} &lt; \\frac{8}{12}\\), so \\(4\\frac{2}{3} &gt; 4\\frac{5}{12}\\)."
      },
      {
        "text": "\\(4\\frac{2}{3}\\), \\(3\\frac{5}{6}\\), \\(4\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{2}{3}\\), \\(3\\frac{5}{6}\\), \\(4\\frac{5}{12}\\). Changed each mixed number to a fraction by adding the whole to the top, \\(\\frac{6}{3}\\), \\(\\frac{8}{6}\\) and \\(\\frac{9}{12}\\), which loses the wholes; really \\(4\\frac{2}{3} = \\frac{14}{3}\\), \\(3\\frac{5}{6} = \\frac{23}{6}\\) and \\(4\\frac{5}{12} = \\frac{53}{12}\\).",
        "misconceptionId": "G6-OTHER:r5-B"
      },
      {
        "text": "\\(4\\frac{5}{12}\\), \\(4\\frac{2}{3}\\), \\(3\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{5}{12}\\), \\(4\\frac{2}{3}\\), \\(3\\frac{5}{6}\\). Put the wholes in order but took the bigger bottom, \\(12 &gt; 3\\), as the bigger fraction; over \\(12\\), \\(\\frac{2}{3} = \\frac{8}{12}\\) and \\(\\frac{5}{12} &lt; \\frac{8}{12}\\), so \\(4\\frac{2}{3} &gt; 4\\frac{5}{12}\\).",
        "misconceptionId": "G6-COMPARE:r5-C"
      },
      {
        "text": "\\(3\\frac{5}{6}\\), \\(4\\frac{2}{3}\\), \\(4\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{5}{6}\\), \\(4\\frac{2}{3}\\), \\(4\\frac{5}{12}\\). Ordered by the fractional parts alone, \\(\\frac{5}{6} &gt; \\frac{2}{3} &gt; \\frac{5}{12}\\), and ignored the wholes; but \\(3\\frac{5}{6} &lt; 4\\) because its whole is \\(3\\).",
        "misconceptionId": "G6-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering mixed numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r5-B",
        "description": "Chose \\(4\\frac{2}{3}\\), \\(3\\frac{5}{6}\\), \\(4\\frac{5}{12}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Changed each mixed number to a fraction by adding the whole to the top, \\(\\frac{6}{3}\\), \\(\\frac{8}{6}\\) and \\(\\frac{9}{12}\\), which loses the wholes; really \\(4\\frac{2}{3} = \\frac{14}{3}\\), \\(3\\frac{5}{6} = \\frac{23}{6}\\) and \\(4\\frac{5}{12} = \\frac{53}{12}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-COMPARE:r5-C",
        "description": "Chose \\(4\\frac{5}{12}\\), \\(4\\frac{2}{3}\\), \\(3\\frac{5}{6}\\)",
        "rootCause": "Values Not Actually Compared — Put the wholes in order but took the bigger bottom, \\(12 &gt; 3\\), as the bigger fraction; over \\(12\\), \\(\\frac{2}{3} = \\frac{8}{12}\\) and \\(\\frac{5}{12} &lt; \\frac{8}{12}\\), so \\(4\\frac{2}{3} &gt; 4\\frac{5}{12}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-D",
        "description": "Chose \\(3\\frac{5}{6}\\), \\(4\\frac{2}{3}\\), \\(4\\frac{5}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the fractional parts alone, \\(\\frac{5}{6} &gt; \\frac{2}{3} &gt; \\frac{5}{12}\\), and ignored the wholes; but \\(3\\frac{5}{6} &lt; 4\\) because its whole is \\(3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is the easiest way to work out \\(5 × \\frac{3}{10} + 5 × \\frac{7}{10}\\)?",
    "options": [
      {
        "text": "Write \\(\\frac{15}{50} + \\frac{35}{50} = \\frac{50}{50} = 1\\)",
        "correct": false,
        "feedback": "Chose Write \\(\\frac{15}{50} + \\frac{35}{50} = \\frac{50}{50} = 1\\). Multiplied the \\(5\\) into both the top and the bottom of each fraction, which leaves \\(\\frac{3}{10}\\) and \\(\\frac{7}{10}\\) unchanged: \\(\\frac{15}{50} = \\frac{3}{10}\\), so the sum is \\(1\\), not \\(5 × 1\\).",
        "misconceptionId": "G6-FRACMULT:r6-A"
      },
      {
        "text": "Add \\(\\frac{3}{10} + \\frac{7}{10} = 1\\) first, then \\(5 × 1 = 5\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) is a common factor: \\(\\frac{3}{10} + \\frac{7}{10} = \\frac{10}{10} = 1\\), then \\(5 × 1 = 5\\)."
      },
      {
        "text": "Multiply \\(\\frac{3}{10} × \\frac{7}{10} = \\frac{21}{100}\\), then \\(5 × \\frac{21}{100} = \\frac{21}{20}\\)",
        "correct": false,
        "feedback": "Chose Multiply \\(\\frac{3}{10} × \\frac{7}{10} = \\frac{21}{100}\\), then \\(5 × \\frac{21}{100} = \\frac{21}{20}\\). Multiplied the two fractions together, \\(\\frac{3}{10} × \\frac{7}{10} = \\frac{21}{100}\\), though a sum is wanted; with \\(5\\) as a common factor, \\(\\frac{3}{10} + \\frac{7}{10} = 1\\) and \\(5 × 1 = 5\\).",
        "misconceptionId": "G6-FRACLOWEST:r6-C"
      },
      {
        "text": "Add \\(\\frac{3}{10} + \\frac{7}{10} = \\frac{10}{20}\\) first, then \\(5 × \\frac{10}{20} = \\frac{5}{2}\\)",
        "correct": false,
        "feedback": "Chose Add \\(\\frac{3}{10} + \\frac{7}{10} = \\frac{10}{20}\\) first, then \\(5 × \\frac{10}{20} = \\frac{5}{2}\\). Added the tops and the bottoms, \\(3 + 7 = 10\\) and \\(10 + 10 = 20\\), but tenths add as tenths: \\(\\frac{3}{10} + \\frac{7}{10} = \\frac{10}{10} = 1\\), and \\(5 × 1 = 5\\).",
        "misconceptionId": "G6-FRACBOTTOMS:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking out a common factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACMULT:r6-A",
        "description": "Chose Write \\(\\frac{15}{50} + \\frac{35}{50} = \\frac{50}{50} = 1\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Multiplied the \\(5\\) into both the top and the bottom of each fraction, which leaves \\(\\frac{3}{10}\\) and \\(\\frac{7}{10}\\) unchanged: \\(\\frac{15}{50} = \\frac{3}{10}\\), so the sum is \\(1\\), not \\(5 × 1\\).",
        "remediation": "Multiply top by top and bottom by bottom, cancelling a top with a bottom first. Multiplying by a proper fraction makes a number smaller."
      },
      {
        "misconceptionId": "G6-FRACLOWEST:r6-C",
        "description": "Chose Multiply \\(\\frac{3}{10} × \\frac{7}{10} = \\frac{21}{100}\\), then \\(5 × \\frac{21}{100} = \\frac{21}{20}\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Multiplied the two fractions together, \\(\\frac{3}{10} × \\frac{7}{10} = \\frac{21}{100}\\), though a sum is wanted; with \\(5\\) as a common factor, \\(\\frac{3}{10} + \\frac{7}{10} = 1\\) and \\(5 × 1 = 5\\).",
        "remediation": "Divide the top and the bottom by their highest common factor; check that the only number dividing both is 1."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:r6-D",
        "description": "Chose Add \\(\\frac{3}{10} + \\frac{7}{10} = \\frac{10}{20}\\) first, then \\(5 × \\frac{10}{20} = \\frac{5}{2}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms, \\(3 + 7 = 10\\) and \\(10 + 10 = 20\\), but tenths add as tenths: \\(\\frac{3}{10} + \\frac{7}{10} = \\frac{10}{10} = 1\\), and \\(5 × 1 = 5\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Marks every \\(\\frac{1}{5}\\) from \\(0\\). The 17th mark lies between which whole numbers?",
    "options": [
      {
        "text": "\\(4\\) and \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(4\\) and \\(5\\). Rounded the number of wholes up to \\(4\\), but \\(4\\) wholes is \\(4 × 5 = 20\\) fifths, which is more than \\(17\\). \\(3 × 5 = 15\\) and \\(17 − 15 = 2\\), so \\(\\frac{17}{5} = 3\\frac{2}{5}\\).",
        "misconceptionId": "G6-FRACMIX:r7-A"
      },
      {
        "text": "\\(5\\) and \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(5\\) and \\(6\\). Used the bottom number \\(5\\) as the whole number, but \\(5\\) only says how many marks make one whole. \\(3 × 5 = 15\\) and \\(17 − 15 = 2\\), so \\(\\frac{17}{5} = 3\\frac{2}{5}\\).",
        "misconceptionId": "G6-FRACLINE:r7-B"
      },
      {
        "text": "\\(3\\) and \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 5 = 15\\) and \\(17 − 15 = 2\\), so \\(\\frac{17}{5} = 3\\frac{2}{5}\\), which lies between \\(3\\) and \\(4\\)."
      },
      {
        "text": "\\(2\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) and \\(3\\). Took the remainder \\(2\\) as the whole number: \\(3 × 5 = 15\\) and \\(17 − 15 = 2\\), but \\(2\\) is the number of fifths left over, not the wholes. \\(\\frac{17}{5} = 3\\frac{2}{5}\\).",
        "misconceptionId": "G6-MIXED:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing a number on a described line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACMIX:r7-A",
        "description": "Chose \\(4\\) and \\(5\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Rounded the number of wholes up to \\(4\\), but \\(4\\) wholes is \\(4 × 5 = 20\\) fifths, which is more than \\(17\\).",
        "remediation": "\\(3 × 5 = 15\\) and \\(17 − 15 = 2\\), so \\(\\frac{17}{5} = 3\\frac{2}{5}\\)."
      },
      {
        "misconceptionId": "G6-FRACLINE:r7-B",
        "description": "Chose \\(5\\) and \\(6\\)",
        "rootCause": "Number Line Steps Miscounted — Used the bottom number \\(5\\) as the whole number, but \\(5\\) only says how many marks make one whole.",
        "remediation": "\\(3 × 5 = 15\\) and \\(17 − 15 = 2\\), so \\(\\frac{17}{5} = 3\\frac{2}{5}\\)."
      },
      {
        "misconceptionId": "G6-MIXED:r7-D",
        "description": "Chose \\(2\\) and \\(3\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Took the remainder \\(2\\) as the whole number: \\(3 × 5 = 15\\) and \\(17 − 15 = 2\\), but \\(2\\) is the number of fifths left over, not the wholes.",
        "remediation": "\\(\\frac{17}{5} = 3\\frac{2}{5}\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Estimate \\(8\\frac{7}{8} + 7\\frac{1}{9}\\) to the nearest whole number.",
    "options": [
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Rounded both numbers up, \\(8\\frac{7}{8}\\) to \\(9\\) and \\(7\\frac{1}{9}\\) to \\(8\\), then added \\(9 + 8 = 17\\). But \\(7\\frac{1}{9}\\) is only a little over \\(7\\), so it rounds down to \\(7\\): \\(9 + 7 = 16\\).",
        "misconceptionId": "G6-EQUIV:r8-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Rounded to \\(9\\) and \\(7\\) but subtracted, \\(9 − 7 = 2\\), though the sign is +. Adding the rounded numbers gives \\(9 + 7 = 16\\).",
        "misconceptionId": "G6-FRACOPS:r8-B"
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Rounded to \\(9\\) and \\(7\\) but multiplied, \\(9 × 7 = 63\\), though the sign is +. Adding the rounded numbers gives \\(9 + 7 = 16\\).",
        "misconceptionId": "G6-FRACOPS:r8-C"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\frac{7}{8}\\) is close to \\(9\\) and \\(7\\frac{1}{9}\\) is close to \\(7\\), so the sum is about \\(9 + 7 = 16\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for estimating a sum of mixed numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EQUIV:r8-A",
        "description": "Chose \\(17\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Rounded both numbers up, \\(8\\frac{7}{8}\\) to \\(9\\) and \\(7\\frac{1}{9}\\) to \\(8\\), then added \\(9 + 8 = 17\\).",
        "remediation": "But \\(7\\frac{1}{9}\\) is only a little over \\(7\\), so it rounds down to \\(7\\): \\(9 + 7 = 16\\)."
      },
      {
        "misconceptionId": "G6-FRACOPS:r8-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Operation on the Numerators — Rounded to \\(9\\) and \\(7\\) but subtracted, \\(9 − 7 = 2\\), though the sign is +.",
        "remediation": "Adding the rounded numbers gives \\(9 + 7 = 16\\)."
      },
      {
        "misconceptionId": "G6-FRACOPS:r8-C",
        "description": "Chose \\(63\\)",
        "rootCause": "Wrong Operation on the Numerators — Rounded to \\(9\\) and \\(7\\) but multiplied, \\(9 × 7 = 63\\), though the sign is +.",
        "remediation": "Adding the rounded numbers gives \\(9 + 7 = 16\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which of these is NOT equal to the others?",
    "options": [
      {
        "text": "\\(\\frac{3}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3} = \\frac{2}{6} = \\frac{3}{9}\\), but \\(\\frac{3}{12} = \\frac{1}{4}\\) because \\(3 ÷ 3 = 1\\) and \\(12 ÷ 3 = 4\\)."
      },
      {
        "text": "\\(\\frac{2}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{6}\\). Reduced it by dividing only the top by \\(2\\) \\((2 ÷ 2 = 1)\\), getting \\(\\frac{1}{6}\\), so thought it differed; but dividing both gives \\(2 ÷ 2 = 1\\) and \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(\\frac{3}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{9}\\). Reduced it by dividing only the bottom by \\(3\\) \\((9 ÷ 3 = 3)\\), getting \\(\\frac{3}{3}\\), so thought it differed; but dividing both gives \\(3 ÷ 3 = 1\\) and \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-C"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Picked the fraction with the smallest numbers, but \\(2 ÷ 2 = 1\\) and \\(6 ÷ 2 = 3\\) give \\(\\frac{2}{6} = \\frac{1}{3}\\), and \\(\\frac{3}{9} = \\frac{1}{3}\\) too.",
        "misconceptionId": "G6-FRACCMP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the fraction that is not equivalent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r9-B",
        "description": "Chose \\(\\frac{2}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Reduced it by dividing only the top by \\(2\\) \\((2 ÷ 2 = 1)\\), getting \\(\\frac{1}{6}\\), so thought it differed; but dividing both gives \\(2 ÷ 2 = 1\\) and \\(6 ÷ 2 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r9-C",
        "description": "Chose \\(\\frac{3}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Reduced it by dividing only the bottom by \\(3\\) \\((9 ÷ 3 = 3)\\), getting \\(\\frac{3}{3}\\), so thought it differed; but dividing both gives \\(3 ÷ 3 = 1\\) and \\(9 ÷ 3 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FRACCMP:r9-D",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Fractions Compared by Tops or Bottoms Alone — Picked the fraction with the smallest numbers, but \\(2 ÷ 2 = 1\\) and \\(6 ÷ 2 = 3\\) give \\(\\frac{2}{6} = \\frac{1}{3}\\), and \\(\\frac{3}{9} = \\frac{1}{3}\\) too.",
        "remediation": "Same bottoms: compare the tops. Different bottoms: rewrite both over a common denominator first, then compare."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Work out \\(\\frac{3}{5} × \\frac{1}{6}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{1}{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{30}\\). Divided the \\(3\\) on top by \\(3\\) but left the \\(6\\) below as it was: \\(\\frac{3}{5} × \\frac{1}{6} = \\frac{1}{5} × \\frac{1}{6} = \\frac{1}{30}\\). The \\(6\\) must be divided by \\(3\\) as well.",
        "misconceptionId": "G6-EQUIV:r10-A"
      },
      {
        "text": "\\(\\frac{4}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{11}\\). Added the tops and the bottoms: \\(3 + 1 = 4\\) on top and \\(5 + 6 = 11\\) below, which is not a product.",
        "misconceptionId": "G6-FRACBOTTOMS:r10-B"
      },
      {
        "text": "\\(\\frac{1}{10}\\)",
        "correct": true,
        "feedback": "Correct. Cancel the \\(3\\) with the \\(6\\): \\(\\frac{3}{5} × \\frac{1}{6} = \\frac{1}{5} × \\frac{1}{2} = \\frac{1}{10}\\)."
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Multiplied the tops, \\(3 × 1 = 3\\), but kept the first bottom \\(5\\) instead of multiplying \\(5 × 6 = 30\\). Then \\(\\frac{3}{30} = \\frac{1}{10}\\).",
        "misconceptionId": "G6-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for \\(\\frac{3}{4} × \\frac{5}{6}\\) in lowest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EQUIV:r10-A",
        "description": "Chose \\(\\frac{1}{30}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided the \\(3\\) on top by \\(3\\) but left the \\(6\\) below as it was: \\(\\frac{3}{5} × \\frac{1}{6} = \\frac{1}{5} × \\frac{1}{6} = \\frac{1}{30}\\).",
        "remediation": "The \\(6\\) must be divided by \\(3\\) as well."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:r10-B",
        "description": "Chose \\(\\frac{4}{11}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms: \\(3 + 1 = 4\\) on top and \\(5 + 6 = 11\\) below, which is not a product.",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-OPSWAP:r10-D",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the tops, \\(3 × 1 = 3\\), but kept the first bottom \\(5\\) instead of multiplying \\(5 × 6 = 30\\).",
        "remediation": "Then \\(\\frac{3}{30} = \\frac{1}{10}\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which statement is false?",
    "options": [
      {
        "text": "\\(\\frac{3}{4} &gt; \\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4} &gt; \\frac{5}{7}\\). Took the bigger bottom, \\(7 &gt; 4\\), as the bigger fraction and judged the statement false; over \\(28\\), \\(\\frac{3}{4} = \\frac{21}{28}\\) and \\(\\frac{5}{7} = \\frac{20}{28}\\), so it is true.",
        "misconceptionId": "G6-COMPARE:r11-A"
      },
      {
        "text": "\\(\\frac{4}{7} &lt; \\frac{5}{9}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(63\\): \\(\\frac{4}{7} = \\frac{36}{63}\\) and \\(\\frac{5}{9} = \\frac{35}{63}\\), so \\(\\frac{4}{7}\\) is the larger and the statement is false."
      },
      {
        "text": "\\(\\frac{5}{11}\\) ≠ \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{11}\\) ≠ \\(\\frac{1}{2}\\). Rounded \\(\\frac{5}{11}\\) to about a half and judged the fractions equal; over \\(22\\), \\(\\frac{5}{11} = \\frac{10}{22}\\) and \\(\\frac{1}{2} = \\frac{11}{22}\\), so they are different.",
        "misconceptionId": "G6-ROUND:r11-C"
      },
      {
        "text": "\\(\\frac{2}{5} = \\frac{6}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5} = \\frac{6}{15}\\). Compared the gaps between top and bottom, \\(6 − 2 = 4\\) but \\(15 − 5 = 10\\), and judged the fractions unequal; but \\(2 × 3 = 6\\) and \\(5 × 3 = 15\\), so \\(\\frac{2}{5} = \\frac{6}{15}\\).",
        "misconceptionId": "G6-COMPARE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging statements that compare fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r11-A",
        "description": "Chose \\(\\frac{3}{4} &gt; \\frac{5}{7}\\)",
        "rootCause": "Values Not Actually Compared — Took the bigger bottom, \\(7 &gt; 4\\), as the bigger fraction and judged the statement false; over \\(28\\), \\(\\frac{3}{4} = \\frac{21}{28}\\) and \\(\\frac{5}{7} = \\frac{20}{28}\\), so it is true.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-ROUND:r11-C",
        "description": "Chose \\(\\frac{5}{11}\\) ≠ \\(\\frac{1}{2}\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(\\frac{5}{11}\\) to about a half and judged the fractions equal; over \\(22\\), \\(\\frac{5}{11} = \\frac{10}{22}\\) and \\(\\frac{1}{2} = \\frac{11}{22}\\), so they are different.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-COMPARE:r11-D",
        "description": "Chose \\(\\frac{2}{5} = \\frac{6}{15}\\)",
        "rootCause": "Values Not Actually Compared — Compared the gaps between top and bottom, \\(6 − 2 = 4\\) but \\(15 − 5 = 10\\), and judged the fractions unequal; but \\(2 × 3 = 6\\) and \\(5 × 3 = 15\\), so \\(\\frac{2}{5} = \\frac{6}{15}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which verdict, with correction, fits this claim: \\(\\frac{3}{5} = \\frac{9}{15}\\) and \\(\\frac{1}{4} + \\frac{1}{8} = \\frac{2}{12}\\)?",
    "options": [
      {
        "text": "Both are true",
        "correct": false,
        "feedback": "Chose Both are true. Added the tops and the bottoms in the second claim, \\(1 + 1 = 2\\) and \\(4 + 8 = 12\\), which gives \\(\\frac{2}{12}\\); but \\(\\frac{1}{4} + \\frac{1}{8} = \\frac{2}{8} + \\frac{1}{8} = \\frac{3}{8}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:r12-A"
      },
      {
        "text": "Both are false; the first should be \\(\\frac{3}{5} = \\frac{9}{5}\\)",
        "correct": false,
        "feedback": "Chose Both are false; the first should be \\(\\frac{3}{5} = \\frac{9}{5}\\). Multiplied only the top of \\(\\frac{3}{5}\\) by \\(3\\), getting \\(\\frac{9}{5}\\), but both parts must be multiplied: \\(\\frac{3}{5} = \\frac{9}{15}\\), so the first claim is true.",
        "misconceptionId": "G6-INCOMPLETE:r12-B"
      },
      {
        "text": "Only the first is true; the second should be \\(\\frac{1}{4} + \\frac{1}{8} = \\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose Only the first is true; the second should be \\(\\frac{1}{4} + \\frac{1}{8} = \\frac{3}{4}\\). Changed \\(\\frac{1}{4}\\) into \\(\\frac{2}{8}\\) and added the tops, \\(2 + 1 = 3\\), but wrote the unscaled denominator \\(4\\) instead of \\(8\\): \\(\\frac{2}{8} + \\frac{1}{8} = \\frac{3}{8}\\).",
        "misconceptionId": "G6-WRONGOP:r12-C"
      },
      {
        "text": "Only the first is true; the second should be \\(\\frac{1}{4} + \\frac{1}{8} = \\frac{3}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{5} = \\frac{9}{15}\\) is true (multiply top and bottom by \\(3\\)), and \\(\\frac{1}{4} + \\frac{1}{8} = \\frac{2}{8} + \\frac{1}{8} = \\frac{3}{8}\\), so the second is false."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging two claims and correcting the false one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:r12-A",
        "description": "Chose Both are true",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms in the second claim, \\(1 + 1 = 2\\) and \\(4 + 8 = 12\\), which gives \\(\\frac{2}{12}\\); but \\(\\frac{1}{4} + \\frac{1}{8} = \\frac{2}{8} + \\frac{1}{8} = \\frac{3}{8}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r12-B",
        "description": "Chose Both are false; the first should be \\(\\frac{3}{5} = \\frac{9}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the top of \\(\\frac{3}{5}\\) by \\(3\\), getting \\(\\frac{9}{5}\\), but both parts must be multiplied: \\(\\frac{3}{5} = \\frac{9}{15}\\), so the first claim is true.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r12-C",
        "description": "Chose Only the first is true; the second should be \\(\\frac{1}{4} + \\frac{1}{8} = \\frac{3}{4}\\)",
        "rootCause": "Wrong Operation Substituted — Changed \\(\\frac{1}{4}\\) into \\(\\frac{2}{8}\\) and added the tops, \\(2 + 1 = 3\\), but wrote the unscaled denominator \\(4\\) instead of \\(8\\): \\(\\frac{2}{8} + \\frac{1}{8} = \\frac{3}{8}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  }
];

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
  title: "Fractions — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Fractions and mixed numbers, equivalent fractions and lowest form, comparing and ordering, adding and subtracting, multiplying and dividing proper fractions, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an answer to the fraction it came from, finding every fraction that fits a condition, judging whether a statement holds for any such number, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter a fraction is written like 3/4, a mixed number like 2 1/3 and a blank like ☐. Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
  timedSeconds: 0
}];

async function run() {
  await mongoose.connect(process.env.DATABASE);
  const filter = { grade: GRADE, chapterSlug: CHAPTER_SLUG, level: LEVEL };
  await MathChapter.deleteMany(filter);
  await MathQuestion.deleteMany(filter);
  await MathChapter.insertMany(chapterDocs);
  const inserted = await MathQuestion.insertMany(allQuestions);
  console.log(`Seeded ${CHAPTER_NAME} L${LEVEL}: ${inserted.length} questions (${warmupItems.length} warm-up, ${diagnosticItems.length} diagnostic, ${recheckItems.length} recheck)`);
  await mongoose.disconnect();
}

if (require.main === module) {
  run().catch(err => { console.error('Seed failed:', err); process.exit(1); });
}

module.exports = { chapterDocs, allQuestions };
