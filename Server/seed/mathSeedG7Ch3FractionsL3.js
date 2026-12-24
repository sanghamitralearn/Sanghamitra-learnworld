// Fractions — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-fractions-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch3FractionsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-3-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Equivalent fractions, mixed numbers and rational numbers",
  "C2": "Comparing and ordering fractions",
  "C3": "Recurring decimals and fractions",
  "C4": "Adding and subtracting fractions and mixed numbers",
  "C5": "Multiplying fractions",
  "C6": "Dividing fractions, laws and order"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Which pair of fractions is equal?",
    "options": [
      {
        "text": "\\(\\frac{7}{8}\\) and \\(\\frac{12}{13}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\) and \\(\\frac{12}{13}\\). Added \\(5\\) to the top and bottom of \\(\\frac{7}{8}\\) to get \\(\\frac{12}{13}\\), but adding changes the value. Equal pairs come from multiplying both by the same number.",
        "misconceptionId": "G7-EQUIV:w1-A"
      },
      {
        "text": "\\(\\frac{7}{8}\\) and \\(\\frac{21}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\) and \\(\\frac{21}{8}\\). Multiplied only the numerator by \\(3\\) \\((7 × 3 = 21)\\) and left the denominator \\(8\\), so the second fraction is \\(3\\) times too big. The denominator needs × \\(3\\) too: \\(24\\).",
        "misconceptionId": "G7-INCOMPLETE:w1-B"
      },
      {
        "text": "\\(\\frac{7}{8}\\) and \\(\\frac{21}{24}\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 3 = 21\\) and \\(8 × 3 = 24\\), so \\(\\frac{7}{8} = \\frac{21}{24}\\)."
      },
      {
        "text": "\\(\\frac{7}{8}\\) and \\(\\frac{7}{24}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\) and \\(\\frac{7}{24}\\). Multiplied only the denominator by \\(3\\) \\((8 × 3 = 24)\\) and left the numerator \\(7\\), so the second fraction is \\(3\\) times too small. The numerator needs × \\(3\\) too: \\(21\\).",
        "misconceptionId": "G7-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Find what the top is multiplied by, then see whether the bottom is multiplied by the same number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EQUIV:w1-A",
        "description": "Chose \\(\\frac{7}{8}\\) and \\(\\frac{12}{13}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(5\\) to the top and bottom of \\(\\frac{7}{8}\\) to get \\(\\frac{12}{13}\\), but adding changes the value.",
        "remediation": "Equal pairs come from multiplying both by the same number."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w1-B",
        "description": "Chose \\(\\frac{7}{8}\\) and \\(\\frac{21}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the numerator by \\(3\\) \\((7 × 3 = 21)\\) and left the denominator \\(8\\), so the second fraction is \\(3\\) times too big.",
        "remediation": "The denominator needs × \\(3\\) too: \\(24\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w1-D",
        "description": "Chose \\(\\frac{7}{8}\\) and \\(\\frac{7}{24}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the denominator by \\(3\\) \\((8 × 3 = 24)\\) and left the numerator \\(7\\), so the second fraction is \\(3\\) times too small.",
        "remediation": "The numerator needs × \\(3\\) too: \\(21\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find \\(\\frac{2}{3} + \\frac{3}{4}\\).",
    "options": [
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7}\\). Added the tops and the bottoms, \\(2 + 3 = 5\\) and \\(3 + 4 = 7\\). Unlike denominators need a common one first: \\(\\frac{8}{12} + \\frac{9}{12} = \\frac{17}{12} = 1\\frac{5}{12}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:w2-A"
      },
      {
        "text": "\\(1\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{7}{12}\\). Added \\(\\frac{8}{12} + \\frac{9}{12} = \\frac{17}{12}\\) correctly but wrote it as \\(1\\) and the units digit of \\(17\\), \\(7\\). The remainder is \\(17 − 12 = 5\\), so \\(\\frac{17}{12} = 1\\frac{5}{12}\\).",
        "misconceptionId": "G7-MIXED:w2-B"
      },
      {
        "text": "\\(\\frac{11}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{12}\\). Rewrote \\(\\frac{2}{3}\\) as \\(\\frac{8}{12}\\) but left \\(\\frac{3}{4}\\) as \\(3\\) over \\(12\\), so \\(8 + 3 = 11\\). \\(\\frac{3}{4} = \\frac{9}{12}\\), so \\(\\frac{8}{12} + \\frac{9}{12} = \\frac{17}{12} = 1\\frac{5}{12}\\).",
        "misconceptionId": "G7-FRACWHOLE:w2-C"
      },
      {
        "text": "\\(1\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{2}{3} = \\frac{8}{12}\\) and \\(\\frac{3}{4} = \\frac{9}{12}\\), so \\(\\frac{8}{12} + \\frac{9}{12} = \\frac{17}{12} = 1\\frac{5}{12}\\)."
      }
    ],
    "retryHint": "Rewrite both fractions over \\(12\\), add the tops, then check whether the total is more than one whole.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACBOTTOMS:w2-A",
        "description": "Chose \\(\\frac{5}{7}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms, \\(2 + 3 = 5\\) and \\(3 + 4 = 7\\).",
        "remediation": "Unlike denominators need a common one first: \\(\\frac{8}{12} + \\frac{9}{12} = \\frac{17}{12} = 1\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-MIXED:w2-B",
        "description": "Chose \\(1\\frac{7}{12}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Added \\(\\frac{8}{12} + \\frac{9}{12} = \\frac{17}{12}\\) correctly but wrote it as \\(1\\) and the units digit of \\(17\\), \\(7\\).",
        "remediation": "The remainder is \\(17 − 12 = 5\\), so \\(\\frac{17}{12} = 1\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-FRACWHOLE:w2-C",
        "description": "Chose \\(\\frac{11}{12}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Rewrote \\(\\frac{2}{3}\\) as \\(\\frac{8}{12}\\) but left \\(\\frac{3}{4}\\) as \\(3\\) over \\(12\\), so \\(8 + 3 = 11\\).",
        "remediation": "\\(\\frac{3}{4} = \\frac{9}{12}\\), so \\(\\frac{8}{12} + \\frac{9}{12} = \\frac{17}{12} = 1\\frac{5}{12}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which list is in order, smallest first?",
    "options": [
      {
        "text": "\\(\\frac{2}{5}\\); \\(\\frac{4}{9}\\); \\(\\frac{3}{4}\\); \\(\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(180\\): \\(\\frac{2}{5} = \\frac{72}{180}\\), \\(\\frac{4}{9} = \\frac{80}{180}\\), \\(\\frac{3}{4} = \\frac{135}{180}\\) and \\(\\frac{5}{6} = \\frac{150}{180}\\), and \\(72 &lt; 80 &lt; 135 &lt; 150\\), so the order is \\(\\frac{2}{5}\\); \\(\\frac{4}{9}\\); \\(\\frac{3}{4}\\); \\(\\frac{5}{6}\\)."
      },
      {
        "text": "\\(\\frac{3}{4}\\); \\(\\frac{2}{5}\\); \\(\\frac{5}{6}\\); \\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\); \\(\\frac{2}{5}\\); \\(\\frac{5}{6}\\); \\(\\frac{4}{9}\\). Ordered by the denominators \\(4\\), \\(5\\), \\(6\\), \\(9\\), so the larger denominator meant the larger fraction; but \\(\\frac{4}{9} = \\frac{80}{180}\\) and \\(\\frac{3}{4} = \\frac{135}{180}\\), so \\(\\frac{4}{9} &lt; \\frac{3}{4}\\).",
        "misconceptionId": "G7-COMPARE:w3-B"
      },
      {
        "text": "\\(\\frac{5}{6}\\); \\(\\frac{3}{4}\\); \\(\\frac{4}{9}\\); \\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\); \\(\\frac{3}{4}\\); \\(\\frac{4}{9}\\); \\(\\frac{2}{5}\\). Found the right order \\(\\frac{2}{5}\\), \\(\\frac{4}{9}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{6}\\) but wrote it from largest to smallest; the question asks for smallest first, and \\(\\frac{2}{5} &lt; \\frac{5}{6}\\).",
        "misconceptionId": "G7-WRONGQ:w3-C"
      },
      {
        "text": "\\(\\frac{2}{5}\\); \\(\\frac{3}{4}\\); \\(\\frac{4}{9}\\); \\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\); \\(\\frac{3}{4}\\); \\(\\frac{4}{9}\\); \\(\\frac{5}{6}\\). Ordered by the numerators \\(2\\), \\(3\\), \\(4\\), \\(5\\) alone and ignored the denominators; but \\(\\frac{3}{4} = \\frac{135}{180}\\) and \\(\\frac{4}{9} = \\frac{80}{180}\\), so \\(\\frac{4}{9} &lt; \\frac{3}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:w3-D"
      }
    ],
    "retryHint": "Rewrite all four fractions over the same denominator, then order their numerators.",
    "backward": "Comparing and ordering fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w3-B",
        "description": "Chose \\(\\frac{3}{4}\\); \\(\\frac{2}{5}\\); \\(\\frac{5}{6}\\); \\(\\frac{4}{9}\\)",
        "rootCause": "Values Not Actually Compared — Ordered by the denominators \\(4\\), \\(5\\), \\(6\\), \\(9\\), so the larger denominator meant the larger fraction; but \\(\\frac{4}{9} = \\frac{80}{180}\\) and \\(\\frac{3}{4} = \\frac{135}{180}\\), so \\(\\frac{4}{9} &lt; \\frac{3}{4}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-WRONGQ:w3-C",
        "description": "Chose \\(\\frac{5}{6}\\); \\(\\frac{3}{4}\\); \\(\\frac{4}{9}\\); \\(\\frac{2}{5}\\)",
        "rootCause": "Wrong Value Reported — Found the right order \\(\\frac{2}{5}\\), \\(\\frac{4}{9}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{6}\\) but wrote it from largest to smallest; the question asks for smallest first, and \\(\\frac{2}{5} &lt; \\frac{5}{6}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-D",
        "description": "Chose \\(\\frac{2}{5}\\); \\(\\frac{3}{4}\\); \\(\\frac{4}{9}\\); \\(\\frac{5}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the numerators \\(2\\), \\(3\\), \\(4\\), \\(5\\) alone and ignored the denominators; but \\(\\frac{3}{4} = \\frac{135}{180}\\) and \\(\\frac{4}{9} = \\frac{80}{180}\\), so \\(\\frac{4}{9} &lt; \\frac{3}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "\\(1\\frac{3}{7} × 5\\) = ☐. Answer as a mixed number.",
    "options": [
      {
        "text": "\\(5\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{3}{7}\\). Multiplied only the whole part, \\(1 × 5 = 5\\), and left \\(\\frac{3}{7}\\) unchanged. The fraction is multiplied too: \\(5 × \\frac{3}{7} = \\frac{15}{7} = 2\\frac{1}{7}\\), so \\(5 + 2\\frac{1}{7} = 7\\frac{1}{7}\\).",
        "misconceptionId": "G7-INCOMPLETE:w4-A"
      },
      {
        "text": "\\(7\\frac{1}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\frac{3}{7} = \\frac{10}{7}\\), and \\(\\frac{10}{7} × 5 = \\frac{50}{7} = 7\\frac{1}{7}\\)."
      },
      {
        "text": "\\(2\\frac{1}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{7}\\). Left out the whole part and multiplied only the fraction, \\(5 × \\frac{3}{7} = \\frac{15}{7} = 2\\frac{1}{7}\\). The whole part counts too: \\(1 × 5 = 5\\), and \\(5 + 2\\frac{1}{7} = 7\\frac{1}{7}\\).",
        "misconceptionId": "G7-INCOMPLETE:w4-C"
      },
      {
        "text": "\\(2\\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{6}{7}\\). Changed \\(1\\frac{3}{7}\\) into \\(\\frac{4}{7}\\) by adding the whole \\(1\\) to the numerator \\(3\\), so \\(5 × \\frac{4}{7} = \\frac{20}{7} = 2\\frac{6}{7}\\). One whole is \\(\\frac{7}{7}\\), so \\(1\\frac{3}{7} = \\frac{10}{7}\\).",
        "misconceptionId": "G7-FRACMIX:w4-D"
      }
    ],
    "retryHint": "Write \\(1\\frac{3}{7}\\) as a number of sevenths first, then multiply.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w4-A",
        "description": "Chose \\(5\\frac{3}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the whole part, \\(1 × 5 = 5\\), and left \\(\\frac{3}{7}\\) unchanged.",
        "remediation": "The fraction is multiplied too: \\(5 × \\frac{3}{7} = \\frac{15}{7} = 2\\frac{1}{7}\\), so \\(5 + 2\\frac{1}{7} = 7\\frac{1}{7}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w4-C",
        "description": "Chose \\(2\\frac{1}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the whole part and multiplied only the fraction, \\(5 × \\frac{3}{7} = \\frac{15}{7} = 2\\frac{1}{7}\\).",
        "remediation": "The whole part counts too: \\(1 × 5 = 5\\), and \\(5 + 2\\frac{1}{7} = 7\\frac{1}{7}\\)."
      },
      {
        "misconceptionId": "G7-FRACMIX:w4-D",
        "description": "Chose \\(2\\frac{6}{7}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Changed \\(1\\frac{3}{7}\\) into \\(\\frac{4}{7}\\) by adding the whole \\(1\\) to the numerator \\(3\\), so \\(5 × \\frac{4}{7} = \\frac{20}{7} = 2\\frac{6}{7}\\).",
        "remediation": "One whole is \\(\\frac{7}{7}\\), so \\(1\\frac{3}{7} = \\frac{10}{7}\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Write \\(\\frac{15}{9}\\) in simplest form.",
    "options": [
      {
        "text": "\\(\\frac{15}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{3}\\). Divided only the denominator \\(9\\) by \\(3\\) and left \\(15\\) alone. Both parts need the same division: \\(15 ÷ 3 = 5\\) and \\(9 ÷ 3 = 3\\), giving \\(\\frac{5}{3}\\).",
        "misconceptionId": "G7-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(\\frac{5}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{9}\\). Divided only the numerator \\(15\\) by \\(3\\) and left \\(9\\) alone. The denominator must change too: \\(15 ÷ 3 = 5\\) and \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G7-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(\\frac{5}{3}\\)",
        "correct": true,
        "feedback": "Correct. The largest number that goes into \\(15\\) and \\(9\\) is \\(3\\): \\(15 ÷ 3 = 5\\) and \\(9 ÷ 3 = 3\\), so \\(\\frac{15}{9} = \\frac{5}{3}\\)."
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Divided \\(15\\) and \\(9\\) by \\(3\\) to get \\(5\\) and \\(3\\), then wrote the \\(3\\) on top. The numerator was \\(15\\), so its \\(5\\) stays on top: \\(\\frac{5}{3}\\).",
        "misconceptionId": "G7-FRACQTY:w5-D"
      }
    ],
    "retryHint": "Find the biggest number that divides both \\(15\\) and \\(9\\), then divide the top and the bottom by it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w5-A",
        "description": "Chose \\(\\frac{15}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the denominator \\(9\\) by \\(3\\) and left \\(15\\) alone.",
        "remediation": "Both parts need the same division: \\(15 ÷ 3 = 5\\) and \\(9 ÷ 3 = 3\\), giving \\(\\frac{5}{3}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w5-B",
        "description": "Chose \\(\\frac{5}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the numerator \\(15\\) by \\(3\\) and left \\(9\\) alone.",
        "remediation": "The denominator must change too: \\(15 ÷ 3 = 5\\) and \\(9 ÷ 3 = 3\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:w5-D",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided \\(15\\) and \\(9\\) by \\(3\\) to get \\(5\\) and \\(3\\), then wrote the \\(3\\) on top.",
        "remediation": "The numerator was \\(15\\), so its \\(5\\) stays on top: \\(\\frac{5}{3}\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Which has the same value as \\(\\frac{5}{6} ÷ \\frac{1}{9}\\)?",
    "options": [
      {
        "text": "\\(\\frac{5}{6} × \\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6} × \\frac{1}{9}\\). Multiplied by \\(\\frac{1}{9}\\) instead of by \\(9\\): \\(\\frac{5}{6} × \\frac{1}{9} = \\frac{5}{54}\\), much smaller than \\(\\frac{5}{6} ÷ \\frac{1}{9} = \\frac{15}{2}\\).",
        "misconceptionId": "G7-WRONGOP:w6-A"
      },
      {
        "text": "\\(\\frac{6}{5} × 9\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{5} × 9\\). Turned \\(\\frac{5}{6}\\) upside down and multiplied by \\(9\\): \\(\\frac{6}{5} × 9 = \\frac{54}{5}\\). Only the divisor is flipped: \\(\\frac{5}{6} × 9 = \\frac{15}{2}\\).",
        "misconceptionId": "G7-FRACFLIP:w6-B"
      },
      {
        "text": "\\(\\frac{6}{5} × \\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{5} × \\frac{1}{9}\\). Turned \\(\\frac{5}{6}\\) upside down and multiplied by \\(\\frac{1}{9}\\): \\(\\frac{6}{5} × \\frac{1}{9} = \\frac{6}{45} = \\frac{2}{15}\\). The dividend stays: \\(\\frac{5}{6} × 9 = \\frac{15}{2}\\).",
        "misconceptionId": "G7-FRACFLIP:w6-C"
      },
      {
        "text": "\\(\\frac{5}{6} × 9\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(\\frac{1}{9}\\) is multiplying by \\(9\\): \\(\\frac{5}{6} × 9 = \\frac{45}{6} = \\frac{15}{2}\\), which is the value of \\(\\frac{5}{6} ÷ \\frac{1}{9}\\)."
      }
    ],
    "retryHint": "Work out \\(\\frac{5}{6} ÷ \\frac{1}{9}\\) first, then work out each expression and match the value.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w6-A",
        "description": "Chose \\(\\frac{5}{6} × \\frac{1}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied by \\(\\frac{1}{9}\\) instead of by \\(9\\): \\(\\frac{5}{6} × \\frac{1}{9} = \\frac{5}{54}\\), much smaller than \\(\\frac{5}{6} ÷ \\frac{1}{9} = \\frac{15}{2}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-FRACFLIP:w6-B",
        "description": "Chose \\(\\frac{6}{5} × 9\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{5}{6}\\) upside down and multiplied by \\(9\\): \\(\\frac{6}{5} × 9 = \\frac{54}{5}\\).",
        "remediation": "Only the divisor is flipped: \\(\\frac{5}{6} × 9 = \\frac{15}{2}\\)."
      },
      {
        "misconceptionId": "G7-FRACFLIP:w6-C",
        "description": "Chose \\(\\frac{6}{5} × \\frac{1}{9}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{5}{6}\\) upside down and multiplied by \\(\\frac{1}{9}\\): \\(\\frac{6}{5} × \\frac{1}{9} = \\frac{6}{45} = \\frac{2}{15}\\).",
        "remediation": "The dividend stays: \\(\\frac{5}{6} × 9 = \\frac{15}{2}\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "\\(\\frac{2}{11} = 0.1818\\)… (\\(18\\) repeating). Which fraction equals \\(0.3636\\)… (\\(36\\) repeating)?",
    "options": [
      {
        "text": "\\(\\frac{4}{11}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.3636\\)… is twice \\(0.1818\\)…, so double the numerator only: \\(2 × \\frac{2}{11} = \\frac{4}{11}\\). Check: \\(40 ÷ 11 = 3\\) remainder \\(7\\) and \\(70 ÷ 11 = 6\\) remainder \\(4\\), so \\(\\frac{4}{11} = 0.3636\\)…."
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Matched \\(0.3636\\)… to the nearest familiar fraction, \\(\\frac{1}{3} = 0.333\\)…. But \\(1 ÷ 3 = 0.333\\)…, which is below \\(0.3636\\)….",
        "misconceptionId": "G7-RECUR:w7-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Rounded \\(0.3636\\)… to one place as \\(0.4\\) and wrote \\(\\frac{4}{10} = \\frac{2}{5}\\). But \\(2 ÷ 5 = 0.4\\) exactly, which is not \\(0.3636\\)….",
        "misconceptionId": "G7-ROUND:w7-C"
      },
      {
        "text": "\\(\\frac{3}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{11}\\). Took the first digit, \\(3\\), over \\(11\\). But \\(3 ÷ 11 = 0.2727\\)…, not \\(0.3636\\)….",
        "misconceptionId": "G7-RECUR:w7-D"
      }
    ],
    "retryHint": "Compare the two decimals: how many times as big is \\(0.3636\\)… as \\(0.1818\\)…?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:w7-B",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Matched \\(0.3636\\)… to the nearest familiar fraction, \\(\\frac{1}{3} = 0.333\\)….",
        "remediation": "But \\(1 ÷ 3 = 0.333\\)…, which is below \\(0.3636\\)…."
      },
      {
        "misconceptionId": "G7-ROUND:w7-C",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.3636\\)… to one place as \\(0.4\\) and wrote \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "remediation": "But \\(2 ÷ 5 = 0.4\\) exactly, which is not \\(0.3636\\)…."
      },
      {
        "misconceptionId": "G7-RECUR:w7-D",
        "description": "Chose \\(\\frac{3}{11}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Took the first digit, \\(3\\), over \\(11\\).",
        "remediation": "But \\(3 ÷ 11 = 0.2727\\)…, not \\(0.3636\\)…."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Which is greater than \\(5\\)?",
    "options": [
      {
        "text": "\\(5 × \\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(5 × \\frac{7}{8}\\). Multiplied \\(5\\) by \\(\\frac{7}{8}\\) and expected a bigger number: \\(5 × \\frac{7}{8} = \\frac{35}{8} = 4\\frac{3}{8}\\), which is less than \\(5\\).",
        "misconceptionId": "G7-COMPARE:w8-A"
      },
      {
        "text": "\\(5 ÷ \\frac{7}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{7}{8}\\) is less than \\(1\\), so it fits into \\(5\\) more than \\(5\\) times: \\(5 ÷ \\frac{7}{8} = 5 × \\frac{8}{7} = \\frac{40}{7} = 5\\frac{5}{7}\\)."
      },
      {
        "text": "\\(5 ÷ \\frac{9}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(5 ÷ \\frac{9}{8}\\). Divided \\(5\\) by \\(\\frac{9}{8}\\) expecting a bigger number, but \\(\\frac{9}{8}\\) is more than \\(1\\): \\(5 ÷ \\frac{9}{8} = 5 × \\frac{8}{9} = \\frac{40}{9} = 4\\frac{4}{9}\\), which is less than \\(5\\).",
        "misconceptionId": "G7-COMPARE:w8-C"
      },
      {
        "text": "\\(5 − \\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(5 − \\frac{7}{8}\\). Subtracted \\(\\frac{7}{8}\\) from \\(5\\) and expected more: \\(5 − \\frac{7}{8} = \\frac{33}{8} = 4\\frac{1}{8}\\), which is less than \\(5\\).",
        "misconceptionId": "G7-OTHER:w8-D"
      }
    ],
    "retryHint": "Compare each divisor or multiplier with \\(1\\) before working anything out.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w8-A",
        "description": "Chose \\(5 × \\frac{7}{8}\\)",
        "rootCause": "Values Not Actually Compared — Multiplied \\(5\\) by \\(\\frac{7}{8}\\) and expected a bigger number: \\(5 × \\frac{7}{8} = \\frac{35}{8} = 4\\frac{3}{8}\\), which is less than \\(5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:w8-C",
        "description": "Chose \\(5 ÷ \\frac{9}{8}\\)",
        "rootCause": "Values Not Actually Compared — Divided \\(5\\) by \\(\\frac{9}{8}\\) expecting a bigger number, but \\(\\frac{9}{8}\\) is more than \\(1\\): \\(5 ÷ \\frac{9}{8} = 5 × \\frac{8}{9} = \\frac{40}{9} = 4\\frac{4}{9}\\), which is less than \\(5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-OTHER:w8-D",
        "description": "Chose \\(5 − \\frac{7}{8}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Subtracted \\(\\frac{7}{8}\\) from \\(5\\) and expected more: \\(5 − \\frac{7}{8} = \\frac{33}{8} = 4\\frac{1}{8}\\), which is less than \\(5\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Write \\(−\\frac{19}{8}\\) as a mixed number and place it between two integers.",
    "options": [
      {
        "text": "\\(−2\\) \\(\\frac{3}{8}\\), between \\(−2\\) and \\(−1\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\) \\(\\frac{3}{8}\\), between \\(−2\\) and \\(−1\\). Divided \\(19\\) by \\(8\\) to get \\(−2\\) \\(\\frac{3}{8}\\) correctly, then took \\(−2\\) as the lower end and the next integer toward zero as the upper end. A negative mixed number is further from zero than its whole part, so the ends are \\(−3\\) and \\(−2\\).",
        "misconceptionId": "G7-NEGNUM:d1-A"
      },
      {
        "text": "\\(−2\\) \\(\\frac{3}{8}\\), between \\(−3\\) and \\(−2\\)",
        "correct": true,
        "feedback": "Correct. \\(19 ÷ 8 = 2\\) remainder \\(3\\), so \\(−2\\) \\(\\frac{3}{8}\\), which is past \\(−2\\) towards \\(−3\\): between \\(−3\\) and \\(−2\\)."
      },
      {
        "text": "\\(−3\\) \\(\\frac{2}{8}\\), between \\(−4\\) and \\(−3\\)",
        "correct": false,
        "feedback": "Chose \\(−3\\) \\(\\frac{2}{8}\\), between \\(−4\\) and \\(−3\\). Divided \\(19\\) by \\(8\\) to get quotient \\(2\\) and remainder \\(3\\), then swapped them, writing \\(3\\) as the whole part and \\(2\\) as the numerator. The whole part is the quotient \\(2\\), so \\(−2\\) \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-MIXED:d1-C"
      },
      {
        "text": "\\(2\\frac{3}{8}\\), between \\(2\\) and \\(3\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{3}{8}\\), between \\(2\\) and \\(3\\). Divided \\(19\\) by \\(8\\) to get \\(2\\frac{3}{8}\\) and placed it correctly for a positive number, but dropped the minus sign. The number is negative, so it lies between \\(−3\\) and \\(−2\\).",
        "misconceptionId": "G7-NEGNUM:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers placing negative fractions on a number line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NEGNUM:d1-A",
        "description": "Chose \\(−2\\) \\(\\frac{3}{8}\\), between \\(−2\\) and \\(−1\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Divided \\(19\\) by \\(8\\) to get \\(−2\\) \\(\\frac{3}{8}\\) correctly, then took \\(−2\\) as the lower end and the next integer toward zero as the upper end.",
        "remediation": "A negative mixed number is further from zero than its whole part, so the ends are \\(−3\\) and \\(−2\\)."
      },
      {
        "misconceptionId": "G7-MIXED:d1-C",
        "description": "Chose \\(−3\\) \\(\\frac{2}{8}\\), between \\(−4\\) and \\(−3\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(19\\) by \\(8\\) to get quotient \\(2\\) and remainder \\(3\\), then swapped them, writing \\(3\\) as the whole part and \\(2\\) as the numerator.",
        "remediation": "The whole part is the quotient \\(2\\), so \\(−2\\) \\(\\frac{3}{8}\\)."
      },
      {
        "misconceptionId": "G7-NEGNUM:d1-D",
        "description": "Chose \\(2\\frac{3}{8}\\), between \\(2\\) and \\(3\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Divided \\(19\\) by \\(8\\) to get \\(2\\frac{3}{8}\\) and placed it correctly for a positive number, but dropped the minus sign.",
        "remediation": "The number is negative, so it lies between \\(−3\\) and \\(−2\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find ☐ − \\(\\frac{1}{4}\\) if ☐ + \\(\\frac{3}{4} = 2\\frac{1}{6}\\).",
    "options": [
      {
        "text": "\\(1\\frac{1}{6}\\)",
        "correct": true,
        "feedback": "Correct. ☐ = \\(2\\frac{1}{6} − \\frac{3}{4} = 2\\frac{2}{12} − \\frac{9}{12} = 1\\frac{14}{12} − \\frac{9}{12} = 1\\frac{5}{12}\\). Then ☐ − \\(\\frac{1}{4} = 1\\frac{5}{12} − \\frac{3}{12} = 1\\frac{2}{12} = 1\\frac{1}{6}\\)."
      },
      {
        "text": "\\(2\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{2}{3}\\). Added \\(2\\frac{1}{6} + \\frac{3}{4} = 2\\frac{11}{12}\\) to find ☐, then \\(2\\frac{11}{12} − \\frac{1}{4} = 2\\frac{2}{3}\\). Working back from a sum means subtracting: ☐ = \\(2\\frac{1}{6} − \\frac{3}{4} = 1\\frac{5}{12}\\).",
        "misconceptionId": "G7-WORKBACK:d2-B"
      },
      {
        "text": "\\(1\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{5}{12}\\). Found ☐ = \\(2\\frac{1}{6} − \\frac{3}{4} = 1\\frac{5}{12}\\) correctly but stopped there, although the question asks for ☐ − \\(\\frac{1}{4}\\). \\(1\\frac{5}{12} − \\frac{3}{12} = 1\\frac{2}{12} = 1\\frac{1}{6}\\).",
        "misconceptionId": "G7-WRONGQ:d2-C"
      },
      {
        "text": "\\(2\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{6}\\). Borrowed \\(1\\) so that \\(\\frac{2}{12}\\) became \\(\\frac{14}{12}\\) and \\(\\frac{14}{12} − \\frac{9}{12} = \\frac{5}{12}\\), but kept the whole \\(2\\), so ☐ = \\(2\\frac{5}{12}\\) and \\(2\\frac{5}{12} − \\frac{3}{12} = 2\\frac{2}{12} = 2\\frac{1}{6}\\). After borrowing the whole is \\(1\\), so ☐ = \\(1\\frac{5}{12}\\).",
        "misconceptionId": "G7-FRACPART:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers subtracting mixed numbers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:d2-B",
        "description": "Chose \\(2\\frac{2}{3}\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Added \\(2\\frac{1}{6} + \\frac{3}{4} = 2\\frac{11}{12}\\) to find ☐, then \\(2\\frac{11}{12} − \\frac{1}{4} = 2\\frac{2}{3}\\).",
        "remediation": "Working back from a sum means subtracting: ☐ = \\(2\\frac{1}{6} − \\frac{3}{4} = 1\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-WRONGQ:d2-C",
        "description": "Chose \\(1\\frac{5}{12}\\)",
        "rootCause": "Wrong Value Reported — Found ☐ = \\(2\\frac{1}{6} − \\frac{3}{4} = 1\\frac{5}{12}\\) correctly but stopped there, although the question asks for ☐ − \\(\\frac{1}{4}\\).",
        "remediation": "\\(1\\frac{5}{12} − \\frac{3}{12} = 1\\frac{2}{12} = 1\\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G7-FRACPART:d2-D",
        "description": "Chose \\(2\\frac{1}{6}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Borrowed \\(1\\) so that \\(\\frac{2}{12}\\) became \\(\\frac{14}{12}\\) and \\(\\frac{14}{12} − \\frac{9}{12} = \\frac{5}{12}\\), but kept the whole \\(2\\), so ☐ = \\(2\\frac{5}{12}\\) and \\(2\\frac{5}{12} − \\frac{3}{12} = 2\\frac{2}{12} = 2\\frac{1}{6}\\).",
        "remediation": "After borrowing the whole is \\(1\\), so ☐ = \\(1\\frac{5}{12}\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Smallest to largest: \\(−\\frac{3}{4}\\); \\(0.5\\); \\(−0.7\\); \\(\\frac{5}{8}\\)",
    "options": [
      {
        "text": "\\(−0.7\\); \\(−\\frac{3}{4}\\); \\(0.5\\); \\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(−0.7\\); \\(−\\frac{3}{4}\\); \\(0.5\\); \\(\\frac{5}{8}\\). Ordered the negatives by their sizes alone, so the one with the smaller size went first; but \\(−0.75 &lt; −0.7\\), so \\(−\\frac{3}{4}\\) is the smaller.",
        "misconceptionId": "G7-UNEQUAL:d3-A"
      },
      {
        "text": "\\(0.5\\); \\(\\frac{5}{8}\\); \\(−0.7\\); \\(−\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\); \\(\\frac{5}{8}\\); \\(−0.7\\); \\(−\\frac{3}{4}\\). Ignored the minus signs and ordered \\(0.5\\), \\(0.625\\), \\(0.7\\), \\(0.75\\) from the smallest; but every negative number is less than every positive number.",
        "misconceptionId": "G7-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(\\frac{5}{8}\\); \\(0.5\\); \\(−0.7\\); \\(−\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\); \\(0.5\\); \\(−0.7\\); \\(−\\frac{3}{4}\\). Ordered the values from largest to smallest; the question asks for smallest first, and \\(−\\frac{3}{4} = −0.75\\) is the smallest, so it goes first.",
        "misconceptionId": "G7-WRONGQ:d3-C"
      },
      {
        "text": "\\(−\\frac{3}{4}\\); \\(−0.7\\); \\(0.5\\); \\(\\frac{5}{8}\\)",
        "correct": true,
        "feedback": "Correct. As decimals \\(−\\frac{3}{4} = −0.75\\) and \\(\\frac{5}{8} = 0.625\\), so the values are \\(−0.75\\), \\(0.5\\), \\(−0.7\\) and \\(0.625\\), and \\(−0.75 &lt; −0.7 &lt; 0.5 &lt; 0.625\\), giving \\(−\\frac{3}{4}\\); \\(−0.7\\); \\(0.5\\); \\(\\frac{5}{8}\\)."
      }
    ],
    "backward": "No Stage 7 source covers ordering fractions with a negative; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNEQUAL:d3-A",
        "description": "Chose \\(−0.7\\); \\(−\\frac{3}{4}\\); \\(0.5\\); \\(\\frac{5}{8}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Ordered the negatives by their sizes alone, so the one with the smaller size went first; but \\(−0.75 &lt; −0.7\\), so \\(−\\frac{3}{4}\\) is the smaller.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d3-B",
        "description": "Chose \\(0.5\\); \\(\\frac{5}{8}\\); \\(−0.7\\); \\(−\\frac{3}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the minus signs and ordered \\(0.5\\), \\(0.625\\), \\(0.7\\), \\(0.75\\) from the smallest; but every negative number is less than every positive number.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:d3-C",
        "description": "Chose \\(\\frac{5}{8}\\); \\(0.5\\); \\(−0.7\\); \\(−\\frac{3}{4}\\)",
        "rootCause": "Wrong Value Reported — Ordered the values from largest to smallest; the question asks for smallest first, and \\(−\\frac{3}{4} = −0.75\\) is the smallest, so it goes first.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "A \\(56\\) kg sack loses \\(\\frac{3}{7}\\), then \\(\\frac{1}{4}\\) of the rest. How much is left?",
    "options": [
      {
        "text": "\\(32\\) kg",
        "correct": false,
        "feedback": "Chose \\(32\\) kg. Found the mass left after the first loss, \\(56 − 24 = 32\\), and stopped. The sack then loses \\(\\frac{1}{4}\\) of those \\(32\\) kg, which is \\(8\\) kg, so \\(32 − 8 = 24\\) kg are left.",
        "misconceptionId": "G7-MULTISTEP:d4-A"
      },
      {
        "text": "\\(18\\) kg",
        "correct": false,
        "feedback": "Chose \\(18\\) kg. Took the second loss, \\(\\frac{1}{4}\\), of the whole \\(56\\) kg: \\(56 ÷ 4 = 14\\), and \\(32 − 14 = 18\\). The second \\(\\frac{1}{4}\\) is of the rest, \\(32\\) kg, so it is \\(8\\) kg and \\(32 − 8 = 24\\) kg are left.",
        "misconceptionId": "G7-OTHER:d4-B"
      },
      {
        "text": "\\(24\\) kg",
        "correct": true,
        "feedback": "Correct. One seventh of \\(56\\) is \\(8\\), so \\(\\frac{3}{7}\\) is \\(24\\) kg lost and \\(32\\) kg remain. Then \\(\\frac{1}{4}\\) of \\(32\\) is \\(8\\) kg, and \\(32 − 8 = 24\\) kg are left."
      },
      {
        "text": "\\(8\\) kg",
        "correct": false,
        "feedback": "Chose \\(8\\) kg. Found the second loss, \\(\\frac{1}{4}\\) of \\(32 = 8\\) kg, and gave it as the mass left. That is the mass lost second, so \\(32 − 8 = 24\\) kg are left.",
        "misconceptionId": "G7-OTHER:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:d4-A",
        "description": "Chose \\(32\\) kg",
        "rootCause": "Multi-Step Problem Stopped Early — Found the mass left after the first loss, \\(56 − 24 = 32\\), and stopped.",
        "remediation": "The sack then loses \\(\\frac{1}{4}\\) of those \\(32\\) kg, which is \\(8\\) kg, so \\(32 − 8 = 24\\) kg are left."
      },
      {
        "misconceptionId": "G7-OTHER:d4-B",
        "description": "Chose \\(18\\) kg",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the second loss, \\(\\frac{1}{4}\\), of the whole \\(56\\) kg: \\(56 ÷ 4 = 14\\), and \\(32 − 14 = 18\\).",
        "remediation": "The second \\(\\frac{1}{4}\\) is of the rest, \\(32\\) kg, so it is \\(8\\) kg and \\(32 − 8 = 24\\) kg are left."
      },
      {
        "misconceptionId": "G7-OTHER:d4-D",
        "description": "Chose \\(8\\) kg",
        "rootCause": "Not Yet Grouped (Grade 7) — Found the second loss, \\(\\frac{1}{4}\\) of \\(32 = 8\\) kg, and gave it as the mass left.",
        "remediation": "That is the mass lost second, so \\(32 − 8 = 24\\) kg are left."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "What is the 20th digit after the point in \\(\\frac{5}{11}\\)?",
    "options": [
      {
        "text": "digit \\(4\\)",
        "correct": false,
        "feedback": "Chose digit \\(4\\). Found \\(\\frac{5}{11} = 0.4545\\)… but matched the even place \\(20\\) to the first digit of the block \\(45\\). The block starts at the odd places \\(1\\), \\(3\\), \\(5\\), …, so the even places hold its second digit, \\(5\\).",
        "misconceptionId": "G7-RECUR:d5-A"
      },
      {
        "text": "digit \\(1\\)",
        "correct": false,
        "feedback": "Chose digit \\(1\\). Divided \\(20 ÷ 11 = 1\\) remainder \\(9\\) and took the quotient \\(1\\) as the digit. The place number divided by \\(11\\) says nothing about the digits, which repeat in blocks of two.",
        "misconceptionId": "G7-MIXED:d5-B"
      },
      {
        "text": "digit \\(5\\)",
        "correct": true,
        "feedback": "Correct. \\(50 ÷ 11 = 4\\) remainder \\(6\\) and \\(60 ÷ 11 = 5\\) remainder \\(5\\), so \\(\\frac{5}{11} = 0.4545\\)… (\\(45\\) repeating). The block has \\(2\\) digits and \\(20 = 10 × 2\\), so the 20th digit ends the tenth block: \\(5\\)."
      },
      {
        "text": "digit \\(9\\)",
        "correct": false,
        "feedback": "Chose digit \\(9\\). Divided \\(20 ÷ 11 = 1\\) remainder \\(9\\) and took the remainder \\(9\\) as the digit. The remainder of the place number has nothing to do with the digits, which come from \\(5 ÷ 11\\).",
        "misconceptionId": "G7-MIXED:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:d5-A",
        "description": "Chose digit \\(4\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Found \\(\\frac{5}{11} = 0.4545\\)… but matched the even place \\(20\\) to the first digit of the block \\(45\\).",
        "remediation": "The block starts at the odd places \\(1\\), \\(3\\), \\(5\\), …, so the even places hold its second digit, \\(5\\)."
      },
      {
        "misconceptionId": "G7-MIXED:d5-B",
        "description": "Chose digit \\(1\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(20 ÷ 11 = 1\\) remainder \\(9\\) and took the quotient \\(1\\) as the digit.",
        "remediation": "The place number divided by \\(11\\) says nothing about the digits, which repeat in blocks of two."
      },
      {
        "misconceptionId": "G7-MIXED:d5-D",
        "description": "Chose digit \\(9\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(20 ÷ 11 = 1\\) remainder \\(9\\) and took the remainder \\(9\\) as the digit.",
        "remediation": "The remainder of the place number has nothing to do with the digits, which come from \\(5 ÷ 11\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Which is always true when \\(9\\) is divided by a fraction between \\(0\\) and \\(1\\)?",
    "options": [
      {
        "text": "It is always more than \\(9\\); for \\(\\frac{1}{3}\\) it is \\(27\\)",
        "correct": true,
        "feedback": "Correct. A fraction below \\(1\\) fits into \\(9\\) more than \\(9\\) times: \\(9 ÷ \\frac{1}{3} = 9 × 3 = 27\\), and \\(9 ÷ \\frac{3}{4} = 9 × \\frac{4}{3} = 12\\), both more than \\(9\\)."
      },
      {
        "text": "It is always less than \\(9\\); for \\(\\frac{1}{3}\\) it is \\(3\\)",
        "correct": false,
        "feedback": "Chose It is always less than \\(9\\); for \\(\\frac{1}{3}\\) it is \\(3\\). Multiplied \\(9\\) by \\(\\frac{1}{3}\\) instead of dividing: \\(9 × \\frac{1}{3} = 3\\), and generalised that division makes a number smaller. \\(9 ÷ \\frac{1}{3} = 9 × 3 = 27\\), which is more than \\(9\\).",
        "misconceptionId": "G7-FRACQTY:d6-B"
      },
      {
        "text": "It is more than \\(9\\) only for fractions below \\(\\frac{1}{2}\\); for \\(\\frac{1}{4}\\) it is \\(36\\)",
        "correct": false,
        "feedback": "Chose It is more than \\(9\\) only for fractions below \\(\\frac{1}{2}\\); for \\(\\frac{1}{4}\\) it is \\(36\\). Tested \\(9 ÷ \\frac{1}{4} = 9 × 4 = 36\\) and took the small fraction as the reason. The claim fails for \\(\\frac{3}{4}\\), which is above \\(\\frac{1}{2}\\): \\(9 ÷ \\frac{3}{4} = 9 × \\frac{4}{3} = 12\\), still more than \\(9\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-C"
      },
      {
        "text": "It depends: for \\(\\frac{3}{4}\\) it is \\(6\\frac{3}{4}\\), but for \\(\\frac{1}{3}\\) it is \\(27\\)",
        "correct": false,
        "feedback": "Chose It depends: for \\(\\frac{3}{4}\\) it is \\(6\\frac{3}{4}\\), but for \\(\\frac{1}{3}\\) it is \\(27\\). Multiplied \\(9\\) by \\(\\frac{3}{4}\\) instead of dividing: \\(9 × \\frac{3}{4} = \\frac{27}{4} = 6\\frac{3}{4}\\), while \\(9 ÷ \\frac{1}{3} = 27\\) was done correctly. Dividing by \\(\\frac{3}{4}\\) gives \\(9 × \\frac{4}{3} = 12\\), which is also more than \\(9\\).",
        "misconceptionId": "G7-FRACQTY:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACQTY:d6-B",
        "description": "Chose It is always less than \\(9\\); for \\(\\frac{1}{3}\\) it is \\(3\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(9\\) by \\(\\frac{1}{3}\\) instead of dividing: \\(9 × \\frac{1}{3} = 3\\), and generalised that division makes a number smaller.",
        "remediation": "\\(9 ÷ \\frac{1}{3} = 9 × 3 = 27\\), which is more than \\(9\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-C",
        "description": "Chose It is more than \\(9\\) only for fractions below \\(\\frac{1}{2}\\); for \\(\\frac{1}{4}\\) it is \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested \\(9 ÷ \\frac{1}{4} = 9 × 4 = 36\\) and took the small fraction as the reason.",
        "remediation": "The claim fails for \\(\\frac{3}{4}\\), which is above \\(\\frac{1}{2}\\): \\(9 ÷ \\frac{3}{4} = 9 × \\frac{4}{3} = 12\\), still more than \\(9\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:d6-D",
        "description": "Chose It depends: for \\(\\frac{3}{4}\\) it is \\(6\\frac{3}{4}\\), but for \\(\\frac{1}{3}\\) it is \\(27\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(9\\) by \\(\\frac{3}{4}\\) instead of dividing: \\(9 × \\frac{3}{4} = \\frac{27}{4} = 6\\frac{3}{4}\\), while \\(9 ÷ \\frac{1}{3} = 27\\) was done correctly.",
        "remediation": "Dividing by \\(\\frac{3}{4}\\) gives \\(9 × \\frac{4}{3} = 12\\), which is also more than \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "How many fractions with denominator \\(16\\) lie strictly between \\(\\frac{1}{8}\\) and \\(\\frac{5}{8}\\)?",
    "options": [
      {
        "text": "\\(9\\) fractions",
        "correct": false,
        "feedback": "Chose \\(9\\) fractions. Counted every numerator from \\(2\\) to \\(10\\), including both end values \\(\\frac{2}{16}\\) and \\(\\frac{10}{16}\\), though strictly between leaves them out. The numerators \\(3\\) to \\(9\\) give \\(7\\).",
        "misconceptionId": "G7-COUNT:d7-A"
      },
      {
        "text": "\\(7\\) fractions",
        "correct": true,
        "feedback": "Correct. In sixteenths \\(\\frac{1}{8} = \\frac{2}{16}\\) and \\(\\frac{5}{8} = \\frac{10}{16}\\), so the numerators \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\), \\(8\\), \\(9\\) give \\(7\\) fractions."
      },
      {
        "text": "\\(8\\) fractions",
        "correct": false,
        "feedback": "Chose \\(8\\) fractions. Subtracted the numerators, \\(10 − 2 = 8\\), which counts the gaps rather than the numerators strictly between them. The numerators \\(3\\) to \\(9\\) give \\(7\\).",
        "misconceptionId": "G7-WRONGQ:d7-C"
      },
      {
        "text": "\\(3\\) fractions",
        "correct": false,
        "feedback": "Chose \\(3\\) fractions. Counted only the eighths strictly between \\(\\frac{1}{8}\\) and \\(\\frac{5}{8}\\) (\\(\\frac{2}{8}\\), \\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\)) and ignored the denominator \\(16\\). In sixteenths the count is \\(7\\).",
        "misconceptionId": "G7-INCOMPLETE:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers finding fractions between two fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d7-A",
        "description": "Chose \\(9\\) fractions",
        "rootCause": "Counting Off-By-One — Counted every numerator from \\(2\\) to \\(10\\), including both end values \\(\\frac{2}{16}\\) and \\(\\frac{10}{16}\\), though strictly between leaves them out.",
        "remediation": "The numerators \\(3\\) to \\(9\\) give \\(7\\)."
      },
      {
        "misconceptionId": "G7-WRONGQ:d7-C",
        "description": "Chose \\(8\\) fractions",
        "rootCause": "Wrong Value Reported — Subtracted the numerators, \\(10 − 2 = 8\\), which counts the gaps rather than the numerators strictly between them.",
        "remediation": "The numerators \\(3\\) to \\(9\\) give \\(7\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d7-D",
        "description": "Chose \\(3\\) fractions",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the eighths strictly between \\(\\frac{1}{8}\\) and \\(\\frac{5}{8}\\) (\\(\\frac{2}{8}\\), \\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\)) and ignored the denominator \\(16\\).",
        "remediation": "In sixteenths the count is \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find \\(5\\frac{1}{6} − 2\\frac{3}{4} + \\frac{1}{2}\\).",
    "options": [
      {
        "text": "\\(4\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{1}{12}\\). Subtracted the wholes, \\(5 − 2 = 3\\), and the fractions the other way round, \\(\\frac{9}{12} − \\frac{2}{12} = \\frac{7}{12}\\), taking the smaller from the larger: \\(3\\frac{7}{12}\\). Then \\(3\\frac{7}{12} + \\frac{6}{12} = 4\\frac{1}{12}\\). \\(\\frac{2}{12}\\) is less than \\(\\frac{9}{12}\\), so borrow: \\(4\\frac{14}{12} − 2\\frac{9}{12} = 2\\frac{5}{12}\\), and \\(2\\frac{5}{12} + \\frac{6}{12} = 2\\frac{11}{12}\\).",
        "misconceptionId": "G7-COMPARE:d8-A"
      },
      {
        "text": "\\(3\\frac{11}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{11}{12}\\). Borrowed \\(1\\) to make \\(5\\frac{2}{12}\\) into \\(5\\frac{14}{12}\\) but left the whole as \\(5\\), so the subtraction gave \\(3\\frac{5}{12}\\), and \\(3\\frac{5}{12} + \\frac{6}{12} = 3\\frac{11}{12}\\). After borrowing the whole is \\(4\\), so \\(4 − 2 = 2\\) and the result is \\(2\\frac{5}{12} + \\frac{6}{12} = 2\\frac{11}{12}\\).",
        "misconceptionId": "G7-FRACPART:d8-B"
      },
      {
        "text": "\\(1\\frac{11}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{11}{12}\\). Added \\(\\frac{1}{2}\\) to \\(2\\frac{3}{4}\\) first and took the total from \\(5\\frac{1}{6}\\), \\(5\\frac{2}{12} − 3\\frac{3}{12} = 1\\frac{11}{12}\\). The plus sign belongs to the \\(\\frac{1}{2}\\) only, so work left to right: \\(5\\frac{1}{6} − 2\\frac{3}{4} = 2\\frac{5}{12}\\), then \\(2\\frac{5}{12} + \\frac{1}{2} = 2\\frac{11}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:d8-C"
      },
      {
        "text": "\\(2\\frac{11}{12}\\)",
        "correct": true,
        "feedback": "Correct. Left to right: \\(5\\frac{1}{6} = 5\\frac{2}{12}\\) and \\(2\\frac{3}{4} = 2\\frac{9}{12}\\). \\(\\frac{2}{12}\\) is less than \\(\\frac{9}{12}\\), so borrow: \\(4\\frac{14}{12} − 2\\frac{9}{12} = 2\\frac{5}{12}\\). Then \\(2\\frac{5}{12} + \\frac{6}{12} = 2\\frac{11}{12}\\)."
      }
    ],
    "backward": "No Stage 7 source covers subtracting mixed numbers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d8-A",
        "description": "Chose \\(4\\frac{1}{12}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the wholes, \\(5 − 2 = 3\\), and the fractions the other way round, \\(\\frac{9}{12} − \\frac{2}{12} = \\frac{7}{12}\\), taking the smaller from the larger: \\(3\\frac{7}{12}\\).",
        "remediation": "Then \\(3\\frac{7}{12} + \\frac{6}{12} = 4\\frac{1}{12}\\). \\(\\frac{2}{12}\\) is less than \\(\\frac{9}{12}\\), so borrow: \\(4\\frac{14}{12} − 2\\frac{9}{12} = 2\\frac{5}{12}\\), and \\(2\\frac{5}{12} + \\frac{6}{12} = 2\\frac{11}{12}\\)."
      },
      {
        "misconceptionId": "G7-FRACPART:d8-B",
        "description": "Chose \\(3\\frac{11}{12}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Borrowed \\(1\\) to make \\(5\\frac{2}{12}\\) into \\(5\\frac{14}{12}\\) but left the whole as \\(5\\), so the subtraction gave \\(3\\frac{5}{12}\\), and \\(3\\frac{5}{12} + \\frac{6}{12} = 3\\frac{11}{12}\\).",
        "remediation": "After borrowing the whole is \\(4\\), so \\(4 − 2 = 2\\) and the result is \\(2\\frac{5}{12} + \\frac{6}{12} = 2\\frac{11}{12}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d8-C",
        "description": "Chose \\(1\\frac{11}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(\\frac{1}{2}\\) to \\(2\\frac{3}{4}\\) first and took the total from \\(5\\frac{1}{6}\\), \\(5\\frac{2}{12} − 3\\frac{3}{12} = 1\\frac{11}{12}\\).",
        "remediation": "The plus sign belongs to the \\(\\frac{1}{2}\\) only, so work left to right: \\(5\\frac{1}{6} − 2\\frac{3}{4} = 2\\frac{5}{12}\\), then \\(2\\frac{5}{12} + \\frac{1}{2} = 2\\frac{11}{12}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "How many of \\(\\frac{2}{3}\\); \\(\\frac{2}{5}\\); \\(\\frac{3}{5}\\); \\(\\frac{3}{7}\\); \\(\\frac{5}{8}\\) lie strictly between \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\)?",
    "options": [
      {
        "text": "\\(2\\) of them",
        "correct": false,
        "feedback": "Chose \\(2\\) of them. Checked only the upper bound and counted \\(\\frac{2}{5}\\) and \\(\\frac{3}{7}\\) because each is less than \\(\\frac{3}{5}\\); but \\(\\frac{2}{5}\\) equals the lower bound itself, so only \\(\\frac{3}{7}\\) is strictly between.",
        "misconceptionId": "G7-INCOMPLETE:d9-A"
      },
      {
        "text": "\\(3\\) of them",
        "correct": false,
        "feedback": "Chose \\(3\\) of them. Counted the two end values \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\) as well as \\(\\frac{3}{7}\\), because \"between\" was read as including the ends; but strictly between excludes them, so only \\(\\frac{3}{7}\\) counts.",
        "misconceptionId": "G7-INCOMPLETE:d9-B"
      },
      {
        "text": "\\(4\\) of them",
        "correct": false,
        "feedback": "Chose \\(4\\) of them. Checked only the lower bound and counted \\(\\frac{3}{5}\\), \\(\\frac{3}{7}\\), \\(\\frac{5}{8}\\) and \\(\\frac{2}{3}\\) because each is more than \\(\\frac{2}{5}\\); but \\(\\frac{3}{5}\\) equals the upper bound itself, \\(\\frac{5}{8} &gt; \\frac{3}{5}\\) and \\(\\frac{2}{3} &gt; \\frac{3}{5}\\), so only \\(\\frac{3}{7}\\) counts.",
        "misconceptionId": "G7-INCOMPLETE:d9-C"
      },
      {
        "text": "\\(1\\) of them",
        "correct": true,
        "feedback": "Correct. Over \\(35\\), \\(\\frac{14}{35} &lt; \\frac{15}{35} &lt; \\frac{21}{35}\\) gives \\(\\frac{2}{5} &lt; \\frac{3}{7} &lt; \\frac{3}{5}\\), so \\(\\frac{3}{7}\\) is inside; \\(\\frac{5}{8} = \\frac{25}{40}\\) and \\(\\frac{3}{5} = \\frac{24}{40}\\), so \\(\\frac{5}{8} &gt; \\frac{3}{5}\\), and \\(\\frac{2}{3} = \\frac{10}{15}\\) and \\(\\frac{3}{5} = \\frac{9}{15}\\), so \\(\\frac{2}{3} &gt; \\frac{3}{5}\\); the ends \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\) are not strictly between."
      }
    ],
    "backward": "No Stage 7 source covers counting the fractions that lie between two bounds; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d9-A",
        "description": "Chose \\(2\\) of them",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the upper bound and counted \\(\\frac{2}{5}\\) and \\(\\frac{3}{7}\\) because each is less than \\(\\frac{3}{5}\\); but \\(\\frac{2}{5}\\) equals the lower bound itself, so only \\(\\frac{3}{7}\\) is strictly between.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-B",
        "description": "Chose \\(3\\) of them",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the two end values \\(\\frac{2}{5}\\) and \\(\\frac{3}{5}\\) as well as \\(\\frac{3}{7}\\), because \"between\" was read as including the ends; but strictly between excludes them, so only \\(\\frac{3}{7}\\) counts.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-C",
        "description": "Chose \\(4\\) of them",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the lower bound and counted \\(\\frac{3}{5}\\), \\(\\frac{3}{7}\\), \\(\\frac{5}{8}\\) and \\(\\frac{2}{3}\\) because each is more than \\(\\frac{2}{5}\\); but \\(\\frac{3}{5}\\) equals the upper bound itself, \\(\\frac{5}{8} &gt; \\frac{3}{5}\\) and \\(\\frac{2}{3} &gt; \\frac{3}{5}\\), so only \\(\\frac{3}{7}\\) counts.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "\\(\\frac{3}{7}\\) × ☐ = \\(6\\). Find \\(4\\frac{1}{7}\\) × that number.",
    "options": [
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Found the box, \\(6 ÷ \\frac{3}{7} = 14\\), then rounded \\(4\\frac{1}{7}\\) up to \\(5\\) and got \\(14 × 5 = 70\\). The mixed number is just over \\(4\\), and \\(14 × 4\\frac{1}{7} = 58\\).",
        "misconceptionId": "G7-ROUND:d10-A"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Found the box, \\(6 ÷ \\frac{3}{7} = 14\\), but multiplied by the whole part only, \\(14 × 4 = 56\\). The \\(\\frac{1}{7}\\) adds \\(14 × \\frac{1}{7} = 2\\), so \\(56 + 2 = 58\\).",
        "misconceptionId": "G7-INCOMPLETE:d10-B"
      },
      {
        "text": "\\(58\\)",
        "correct": true,
        "feedback": "Correct. The box is \\(6 ÷ \\frac{3}{7} = 6 × \\frac{7}{3} = 14\\), and \\(14 × 4\\frac{1}{7} = 14 × \\frac{29}{7} = 58\\)."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Changed \\(4\\frac{1}{7}\\) into \\(\\frac{5}{7}\\) by adding the whole \\(4\\) to the numerator \\(1\\), so \\(14 × \\frac{5}{7} = 10\\). Four wholes are \\(\\frac{28}{7}\\), so \\(4\\frac{1}{7} = \\frac{29}{7}\\) and \\(14 × \\frac{29}{7} = 58\\).",
        "misconceptionId": "G7-OTHER:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers integer × mixed number; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d10-A",
        "description": "Chose \\(70\\)",
        "rootCause": "Rounding or Significant Figures Error — Found the box, \\(6 ÷ \\frac{3}{7} = 14\\), then rounded \\(4\\frac{1}{7}\\) up to \\(5\\) and got \\(14 × 5 = 70\\).",
        "remediation": "The mixed number is just over \\(4\\), and \\(14 × 4\\frac{1}{7} = 58\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d10-B",
        "description": "Chose \\(56\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the box, \\(6 ÷ \\frac{3}{7} = 14\\), but multiplied by the whole part only, \\(14 × 4 = 56\\).",
        "remediation": "The \\(\\frac{1}{7}\\) adds \\(14 × \\frac{1}{7} = 2\\), so \\(56 + 2 = 58\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d10-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Changed \\(4\\frac{1}{7}\\) into \\(\\frac{5}{7}\\) by adding the whole \\(4\\) to the numerator \\(1\\), so \\(14 × \\frac{5}{7} = 10\\).",
        "remediation": "Four wholes are \\(\\frac{28}{7}\\), so \\(4\\frac{1}{7} = \\frac{29}{7}\\) and \\(14 × \\frac{29}{7} = 58\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which list holds only recurring decimals?",
    "options": [
      {
        "text": "\\(\\frac{5}{6}\\); \\(\\frac{4}{11}\\); \\(\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{6}\\) \\((6 = 2 × 3)\\), \\(\\frac{4}{11}\\) and \\(\\frac{7}{12}\\) \\((12 = 2 × 2 × 3)\\) are in simplest form with a prime factor \\(3\\) or \\(11\\) in the denominator, so all three recur. The others hold \\(\\frac{9}{12} = \\frac{3}{4} = 0.75\\), \\(\\frac{3}{8} = 0.375\\) or \\(\\frac{6}{10} = \\frac{3}{5} = 0.6\\), which end."
      },
      {
        "text": "\\(\\frac{5}{6}\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{12}\\). Divided \\(3 ÷ 8 = 0.375\\) and took a three-digit decimal to be endless. But \\(30 ÷ 8 = 3\\) remainder \\(6\\), \\(60 ÷ 8 = 7\\) remainder \\(4\\), \\(40 ÷ 8 = 5\\) remainder \\(0\\), so \\(\\frac{3}{8}\\) ends.",
        "misconceptionId": "G7-MIXED:d11-B"
      },
      {
        "text": "\\(\\frac{5}{6}\\); \\(\\frac{4}{11}\\); \\(\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\); \\(\\frac{4}{11}\\); \\(\\frac{9}{12}\\). Tested \\(\\frac{9}{12}\\) by its denominator \\(12\\) without simplifying, so counted it recurring. But \\(\\frac{9}{12} = \\frac{3}{4}\\) and \\(3 ÷ 4 = 0.75\\) ends.",
        "misconceptionId": "G7-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(\\frac{4}{11}\\); \\(\\frac{7}{12}\\); \\(\\frac{6}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{11}\\); \\(\\frac{7}{12}\\); \\(\\frac{6}{10}\\). Looked for the factor \\(3\\) in the numerator \\(6\\) instead of simplifying \\(\\frac{6}{10}\\) to \\(\\frac{3}{5}\\). But \\(3 ÷ 5 = 0.6\\) ends.",
        "misconceptionId": "G7-WRONGOP:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:d11-B",
        "description": "Chose \\(\\frac{5}{6}\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{12}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(3 ÷ 8 = 0.375\\) and took a three-digit decimal to be endless.",
        "remediation": "But \\(30 ÷ 8 = 3\\) remainder \\(6\\), \\(60 ÷ 8 = 7\\) remainder \\(4\\), \\(40 ÷ 8 = 5\\) remainder \\(0\\), so \\(\\frac{3}{8}\\) ends."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-C",
        "description": "Chose \\(\\frac{5}{6}\\); \\(\\frac{4}{11}\\); \\(\\frac{9}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested \\(\\frac{9}{12}\\) by its denominator \\(12\\) without simplifying, so counted it recurring.",
        "remediation": "But \\(\\frac{9}{12} = \\frac{3}{4}\\) and \\(3 ÷ 4 = 0.75\\) ends."
      },
      {
        "misconceptionId": "G7-WRONGOP:d11-D",
        "description": "Chose \\(\\frac{4}{11}\\); \\(\\frac{7}{12}\\); \\(\\frac{6}{10}\\)",
        "rootCause": "Wrong Operation Substituted — Looked for the factor \\(3\\) in the numerator \\(6\\) instead of simplifying \\(\\frac{6}{10}\\) to \\(\\frac{3}{5}\\).",
        "remediation": "But \\(3 ÷ 5 = 0.6\\) ends."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "How much more or less than \\(10\\) is \\(10 ÷ \\frac{5}{6}\\)?",
    "options": [
      {
        "text": "\\(1\\frac{2}{3}\\) less",
        "correct": false,
        "feedback": "Chose \\(1\\frac{2}{3}\\) less. Multiplied \\(10\\) by \\(\\frac{5}{6}\\) instead of dividing: \\(10 × \\frac{5}{6} = \\frac{50}{6} = \\frac{25}{3} = 8\\frac{1}{3}\\), and \\(10 − \\frac{25}{3} = \\frac{5}{3} = 1\\frac{2}{3}\\) less. Dividing by \\(\\frac{5}{6}\\) gives \\(10 × \\frac{6}{5} = 12\\), which is \\(2\\) more.",
        "misconceptionId": "G7-FRACQTY:d12-A"
      },
      {
        "text": "\\(2\\) more",
        "correct": true,
        "feedback": "Correct. \\(10 ÷ \\frac{5}{6} = 10 × \\frac{6}{5} = \\frac{60}{5} = 12\\), and \\(12 − 10 = 2\\), so it is \\(2\\) more than \\(10\\)."
      },
      {
        "text": "\\(50\\) more",
        "correct": false,
        "feedback": "Chose \\(50\\) more. Multiplied \\(10\\) by the denominator \\(6\\) only: \\(10 × 6 = 60\\), and \\(60 − 10 = 50\\) more. Dividing by \\(\\frac{5}{6}\\) means multiplying by \\(\\frac{6}{5}\\): \\(10 × \\frac{6}{5} = 12\\), and \\(12 − 10 = 2\\) more.",
        "misconceptionId": "G7-INCOMPLETE:d12-C"
      },
      {
        "text": "\\(2\\) less",
        "correct": false,
        "feedback": "Chose \\(2\\) less. Worked out \\(10 ÷ \\frac{5}{6} = 10 × \\frac{6}{5} = 12\\) and found \\(12 − 10 = 2\\), then wrote less because division makes smaller. \\(12\\) is above \\(10\\), so the answer is \\(2\\) more.",
        "misconceptionId": "G7-COMPARE:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACQTY:d12-A",
        "description": "Chose \\(1\\frac{2}{3}\\) less",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(10\\) by \\(\\frac{5}{6}\\) instead of dividing: \\(10 × \\frac{5}{6} = \\frac{50}{6} = \\frac{25}{3} = 8\\frac{1}{3}\\), and \\(10 − \\frac{25}{3} = \\frac{5}{3} = 1\\frac{2}{3}\\) less.",
        "remediation": "Dividing by \\(\\frac{5}{6}\\) gives \\(10 × \\frac{6}{5} = 12\\), which is \\(2\\) more."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d12-C",
        "description": "Chose \\(50\\) more",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(10\\) by the denominator \\(6\\) only: \\(10 × 6 = 60\\), and \\(60 − 10 = 50\\) more.",
        "remediation": "Dividing by \\(\\frac{5}{6}\\) means multiplying by \\(\\frac{6}{5}\\): \\(10 × \\frac{6}{5} = 12\\), and \\(12 − 10 = 2\\) more."
      },
      {
        "misconceptionId": "G7-COMPARE:d12-D",
        "description": "Chose \\(2\\) less",
        "rootCause": "Values Not Actually Compared — Worked out \\(10 ÷ \\frac{5}{6} = 10 × \\frac{6}{5} = 12\\) and found \\(12 − 10 = 2\\), then wrote less because division makes smaller.",
        "remediation": "\\(12\\) is above \\(10\\), so the answer is \\(2\\) more."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Which statement about \\(−\\frac{12}{4}\\) and \\(\\frac{7}{3}\\) is true?",
    "options": [
      {
        "text": "Both are integers, and both are rational numbers",
        "correct": false,
        "feedback": "Chose Both are integers, and both are rational numbers. Simplified \\(−\\frac{12}{4}\\) to \\(−3\\) correctly but treated \\(\\frac{7}{3}\\) as a whole number. \\(7 ÷ 3 = 2\\) remainder \\(1\\), so \\(\\frac{7}{3} = 2\\frac{1}{3}\\) is not an integer.",
        "misconceptionId": "G7-MIXED:d13-A"
      },
      {
        "text": "Neither is an integer, but both are rational numbers",
        "correct": false,
        "feedback": "Chose Neither is an integer, but both are rational numbers. Read both as fractions and so as non-integers, without dividing. \\(12 ÷ 4 = 3\\) exactly, so \\(−\\frac{12}{4} = −3\\) is an integer.",
        "misconceptionId": "G7-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(−\\frac{12}{4}\\) is an integer, but \\(\\frac{7}{3}\\) is rational and not an integer",
        "correct": true,
        "feedback": "Correct. \\(−\\frac{12}{4} = −3\\) \\((12 ÷ 4 = 3)\\), a negative whole number, so an integer; \\(\\frac{7}{3} = 2\\frac{1}{3}\\) lies between whole numbers, so it is rational but not an integer."
      },
      {
        "text": "\\(−\\frac{12}{4}\\) is rational and not an integer, but \\(\\frac{7}{3}\\) is an integer",
        "correct": false,
        "feedback": "Chose \\(−\\frac{12}{4}\\) is rational and not an integer, but \\(\\frac{7}{3}\\) is an integer. Swapped the two verdicts. \\(12 ÷ 4 = 3\\) exactly, so \\(−\\frac{12}{4} = −3\\) is an integer, while \\(7 ÷ 3 = 2\\) remainder \\(1\\), so \\(\\frac{7}{3}\\) is not.",
        "misconceptionId": "G7-MIXED:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers the hierarchy of natural numbers, integers and rational numbers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:d13-A",
        "description": "Chose Both are integers, and both are rational numbers",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Simplified \\(−\\frac{12}{4}\\) to \\(−3\\) correctly but treated \\(\\frac{7}{3}\\) as a whole number.",
        "remediation": "\\(7 ÷ 3 = 2\\) remainder \\(1\\), so \\(\\frac{7}{3} = 2\\frac{1}{3}\\) is not an integer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-B",
        "description": "Chose Neither is an integer, but both are rational numbers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read both as fractions and so as non-integers, without dividing.",
        "remediation": "\\(12 ÷ 4 = 3\\) exactly, so \\(−\\frac{12}{4} = −3\\) is an integer."
      },
      {
        "misconceptionId": "G7-MIXED:d13-D",
        "description": "Chose \\(−\\frac{12}{4}\\) is rational and not an integer, but \\(\\frac{7}{3}\\) is an integer",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Swapped the two verdicts.",
        "remediation": "\\(12 ÷ 4 = 3\\) exactly, so \\(−\\frac{12}{4} = −3\\) is an integer, while \\(7 ÷ 3 = 2\\) remainder \\(1\\), so \\(\\frac{7}{3}\\) is not."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Which step is first wrong in working out \\(6\\frac{1}{4} − 2\\frac{5}{6}\\)? Step 1: \\(6\\frac{3}{12} − 2\\frac{10}{12}\\). Step 2: \\(6\\frac{15}{12} − 2\\frac{10}{12}\\). Step 3: \\(4\\frac{5}{12}\\).",
    "options": [
      {
        "text": "the first step",
        "correct": false,
        "feedback": "Chose the first step. Checked \\(\\frac{1}{4} = \\frac{3}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\), and both are right, so step \\(1\\) is correct.",
        "misconceptionId": "G7-STEP:d14-A"
      },
      {
        "text": "the second step",
        "correct": true,
        "feedback": "Correct. \\(6\\frac{3}{12}\\) has to be written as \\(5\\frac{15}{12}\\), because borrowing \\(\\frac{12}{12}\\) takes \\(1\\) off the whole; step \\(2\\) keeps the \\(6\\). The right line is \\(5\\frac{15}{12} − 2\\frac{10}{12} = 3\\frac{5}{12}\\)."
      },
      {
        "text": "the third step",
        "correct": false,
        "feedback": "Chose the third step. Checked \\(6 − 2 = 4\\) and \\(15 − 10 = 5\\) against the line above, and they are right for that line; the working had already gone wrong in step \\(2\\).",
        "misconceptionId": "G7-FRACLINE:d14-C"
      },
      {
        "text": "no step is wrong",
        "correct": false,
        "feedback": "Chose no step is wrong. Accepted \\(4\\frac{5}{12}\\), but \\(6\\frac{1}{4} − 2\\frac{5}{6}\\) must be less than \\(6\\frac{1}{4} − 2 = 4\\frac{1}{4}\\), and \\(4\\frac{5}{12}\\) is more than \\(4\\frac{1}{4}\\). Step 2 is wrong.",
        "misconceptionId": "G7-STEP:d14-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d14-A",
        "description": "Chose the first step",
        "rootCause": "Error Location Misidentified — Checked \\(\\frac{1}{4} = \\frac{3}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\), and both are right, so step \\(1\\) is correct.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-FRACLINE:d14-C",
        "description": "Chose the third step",
        "rootCause": "Number Line Steps Miscounted — Checked \\(6 − 2 = 4\\) and \\(15 − 10 = 5\\) against the line above, and they are right for that line; the working had already gone wrong in step \\(2\\).",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      },
      {
        "misconceptionId": "G7-STEP:d14-D",
        "description": "Chose no step is wrong",
        "rootCause": "Error Location Misidentified — Accepted \\(4\\frac{5}{12}\\), but \\(6\\frac{1}{4} − 2\\frac{5}{6}\\) must be less than \\(6\\frac{1}{4} − 2 = 4\\frac{1}{4}\\), and \\(4\\frac{5}{12}\\) is more than \\(4\\frac{1}{4}\\).",
        "remediation": "Step 2 is wrong."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "How many of \\(−0.7\\); \\(−\\frac{7}{12}\\); \\(−\\frac{1}{2}\\); \\(\\frac{1}{4}\\); \\(\\frac{7}{10}\\) are \\(≥\\) \\(−\\frac{1}{2}\\)?",
    "options": [
      {
        "text": "\\(3\\) of them",
        "correct": true,
        "feedback": "Correct. \\(−0.7 &lt; −0.5\\) and \\(−\\frac{7}{12} &lt; −\\frac{6}{12}\\) with \\(−\\frac{1}{2} = −\\frac{6}{12}\\), so those two fail; \\(−\\frac{1}{2} = −0.5\\) passes because \\(≥\\) allows equal, and \\(\\frac{1}{4}\\) and \\(\\frac{7}{10}\\) are positive so they pass, giving \\(3\\)."
      },
      {
        "text": "\\(4\\) of them",
        "correct": false,
        "feedback": "Chose \\(4\\) of them. Took the larger size as the larger number and counted every value whose size is at least \\(\\frac{1}{2}\\), which includes \\(−0.7\\) and \\(−\\frac{7}{12}\\); but \\(−0.7 &lt; −0.5\\) and \\(−\\frac{7}{12} &lt; −\\frac{6}{12}\\), so they fail.",
        "misconceptionId": "G7-UNEQUAL:d15-B"
      },
      {
        "text": "\\(1\\) of them",
        "correct": false,
        "feedback": "Chose \\(1\\) of them. Tested only the negative numbers and counted just \\(−\\frac{1}{2}\\); but the positive numbers \\(\\frac{1}{4}\\) and \\(\\frac{7}{10}\\) are also \\(≥\\) \\(−\\frac{1}{2}\\), so they count too.",
        "misconceptionId": "G7-INCOMPLETE:d15-C"
      },
      {
        "text": "\\(2\\) of them",
        "correct": false,
        "feedback": "Chose \\(2\\) of them. Read \\(≥\\) as \\(&gt;\\) and left out \\(−\\frac{1}{2}\\) itself, counting only \\(\\frac{1}{4}\\) and \\(\\frac{7}{10}\\); but \\(−\\frac{1}{2} = −\\frac{1}{2}\\), and \\(≥\\) allows equal, so \\(−\\frac{1}{2}\\) counts too.",
        "misconceptionId": "G7-INCOMPLETE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing with \\(≤\\) and \\(≥\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNEQUAL:d15-B",
        "description": "Chose \\(4\\) of them",
        "rootCause": "Parts Not Checked for Equal Size — Took the larger size as the larger number and counted every value whose size is at least \\(\\frac{1}{2}\\), which includes \\(−0.7\\) and \\(−\\frac{7}{12}\\); but \\(−0.7 &lt; −0.5\\) and \\(−\\frac{7}{12} &lt; −\\frac{6}{12}\\), so they fail.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-C",
        "description": "Chose \\(1\\) of them",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested only the negative numbers and counted just \\(−\\frac{1}{2}\\); but the positive numbers \\(\\frac{1}{4}\\) and \\(\\frac{7}{10}\\) are also \\(≥\\) \\(−\\frac{1}{2}\\), so they count too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d15-D",
        "description": "Chose \\(2\\) of them",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read \\(≥\\) as \\(&gt;\\) and left out \\(−\\frac{1}{2}\\) itself, counting only \\(\\frac{1}{4}\\) and \\(\\frac{7}{10}\\); but \\(−\\frac{1}{2} = −\\frac{1}{2}\\), and \\(≥\\) allows equal, so \\(−\\frac{1}{2}\\) counts too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "By how much does \\(10 × 1\\frac{1}{7}\\) exceed \\(6 × 1\\frac{5}{7}\\)?",
    "options": [
      {
        "text": "\\(3\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{7}\\). Multiplied only the whole parts, \\(10 × 1 = 10\\) and \\(6 × 1 = 6\\), and kept \\(\\frac{1}{7}\\) and \\(\\frac{5}{7}\\) unchanged, so \\(10\\frac{1}{7} − 6\\frac{5}{7} = 3\\frac{3}{7}\\). The fractions are multiplied too: \\(10 × 1\\frac{1}{7} = 11\\frac{3}{7}\\) and \\(6 × 1\\frac{5}{7} = 10\\frac{2}{7}\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Ignored the fraction parts and subtracted the whole-part products, \\(10 × 1 = 10\\) and \\(6 × 1 = 6\\), so \\(10 − 6 = 4\\). The fractions matter: \\(11\\frac{3}{7} − 10\\frac{2}{7} = 1\\frac{1}{7}\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(21\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(21\\frac{5}{7}\\). Added the two products, \\(11\\frac{3}{7} + 10\\frac{2}{7} = 21\\frac{5}{7}\\), instead of subtracting. Exceeding needs the difference: \\(11\\frac{3}{7} − 10\\frac{2}{7} = 1\\frac{1}{7}\\).",
        "misconceptionId": "G7-OPSWAP:d16-C"
      },
      {
        "text": "\\(1\\frac{1}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(10 × 1\\frac{1}{7} = \\frac{80}{7} = 11\\frac{3}{7}\\) and \\(6 × 1\\frac{5}{7} = \\frac{72}{7} = 10\\frac{2}{7}\\), so \\(11\\frac{3}{7} − 10\\frac{2}{7} = 1\\frac{1}{7}\\)."
      }
    ],
    "backward": "No Stage 7 source covers integer × mixed number; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d16-A",
        "description": "Chose \\(3\\frac{3}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the whole parts, \\(10 × 1 = 10\\) and \\(6 × 1 = 6\\), and kept \\(\\frac{1}{7}\\) and \\(\\frac{5}{7}\\) unchanged, so \\(10\\frac{1}{7} − 6\\frac{5}{7} = 3\\frac{3}{7}\\).",
        "remediation": "The fractions are multiplied too: \\(10 × 1\\frac{1}{7} = 11\\frac{3}{7}\\) and \\(6 × 1\\frac{5}{7} = 10\\frac{2}{7}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the fraction parts and subtracted the whole-part products, \\(10 × 1 = 10\\) and \\(6 × 1 = 6\\), so \\(10 − 6 = 4\\).",
        "remediation": "The fractions matter: \\(11\\frac{3}{7} − 10\\frac{2}{7} = 1\\frac{1}{7}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d16-C",
        "description": "Chose \\(21\\frac{5}{7}\\)",
        "rootCause": "Wrong Operation Substituted — Added the two products, \\(11\\frac{3}{7} + 10\\frac{2}{7} = 21\\frac{5}{7}\\), instead of subtracting.",
        "remediation": "Exceeding needs the difference: \\(11\\frac{3}{7} − 10\\frac{2}{7} = 1\\frac{1}{7}\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which fraction gives a decimal that ends, and what is it?",
    "options": [
      {
        "text": "\\(\\frac{9}{12} = 0.75\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{9}{12} = \\frac{3}{4}\\) (divide both by \\(3\\)), and \\(4\\) has only the factor \\(2\\), so it ends: \\(30 ÷ 4 = 7\\) remainder \\(2\\) and \\(20 ÷ 4 = 5\\) remainder \\(0\\), so \\(0.75\\)."
      },
      {
        "text": "\\(\\frac{5}{12} = 0.41\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12} = 0.41\\). Divided \\(5 ÷ 12\\) and stopped after two places: \\(50 ÷ 12 = 4\\) remainder \\(2\\), \\(20 ÷ 12 = 1\\) remainder \\(8\\). The remainder \\(8\\) then returns (\\(80 ÷ 12 = 6\\) remainder \\(8\\)), so \\(\\frac{5}{12} = 0.41666\\)… and never ends.",
        "misconceptionId": "G7-MIXED:d17-B"
      },
      {
        "text": "\\(\\frac{4}{15} = 0.2666\\)… (\\(6\\) repeating)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{15} = 0.2666\\)… (\\(6\\) repeating). Divided \\(4 ÷ 15\\) correctly (\\(40 ÷ 15 = 2\\) remainder \\(10\\), \\(100 ÷ 15 = 6\\) remainder \\(10\\)) but the question asks for a decimal that ends. The remainder \\(10\\) returns every time, so the \\(6\\) repeats for ever.",
        "misconceptionId": "G7-MIXED:d17-C"
      },
      {
        "text": "\\(\\frac{3}{11} = 0.27\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{11} = 0.27\\). Divided \\(3 ÷ 11\\) and stopped after two places: \\(30 ÷ 11 = 2\\) remainder \\(8\\), \\(80 ÷ 11 = 7\\) remainder \\(3\\). The remainder \\(3\\) returns, so \\(\\frac{3}{11} = 0.2727\\)… and never ends.",
        "misconceptionId": "G7-MIXED:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:d17-B",
        "description": "Chose \\(\\frac{5}{12} = 0.41\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(5 ÷ 12\\) and stopped after two places: \\(50 ÷ 12 = 4\\) remainder \\(2\\), \\(20 ÷ 12 = 1\\) remainder \\(8\\).",
        "remediation": "The remainder \\(8\\) then returns (\\(80 ÷ 12 = 6\\) remainder \\(8\\)), so \\(\\frac{5}{12} = 0.41666\\)… and never ends."
      },
      {
        "misconceptionId": "G7-MIXED:d17-C",
        "description": "Chose \\(\\frac{4}{15} = 0.2666\\)… (\\(6\\) repeating)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(4 ÷ 15\\) correctly (\\(40 ÷ 15 = 2\\) remainder \\(10\\), \\(100 ÷ 15 = 6\\) remainder \\(10\\)) but the question asks for a decimal that ends.",
        "remediation": "The remainder \\(10\\) returns every time, so the \\(6\\) repeats for ever."
      },
      {
        "misconceptionId": "G7-MIXED:d17-D",
        "description": "Chose \\(\\frac{3}{11} = 0.27\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(3 ÷ 11\\) and stopped after two places: \\(30 ÷ 11 = 2\\) remainder \\(8\\), \\(80 ÷ 11 = 7\\) remainder \\(3\\).",
        "remediation": "The remainder \\(3\\) returns, so \\(\\frac{3}{11} = 0.2727\\)… and never ends."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(\\frac{7}{9} × 13 + \\frac{7}{9} × 5\\).",
    "options": [
      {
        "text": "\\(15\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(15\\frac{1}{9}\\). Multiplied only the first term by \\(\\frac{7}{9}\\) and left the \\(5\\) alone: \\(\\frac{7}{9} × 13 = \\frac{91}{9}\\), then \\(\\frac{91}{9} + 5 = \\frac{136}{9} = 15\\frac{1}{9}\\). Both terms have \\(\\frac{7}{9}\\): \\(\\frac{7}{9} × 18 = 14\\).",
        "misconceptionId": "G7-INCOMPLETE:d18-A"
      },
      {
        "text": "\\(18\\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(18\\frac{7}{9}\\). Added \\(\\frac{7}{9}\\) to the whole numbers instead of multiplying: \\(\\frac{7}{9} + 13 + 5 = \\frac{169}{9} = 18\\frac{7}{9}\\). The \\(\\frac{7}{9}\\) multiplies both numbers: \\(\\frac{7}{9} × 18 = 14\\).",
        "misconceptionId": "G7-WRONGQ:d18-B"
      },
      {
        "text": "\\(50\\frac{5}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(50\\frac{5}{9}\\). Read the plus sign as a times sign: \\(\\frac{7}{9} × 13 × 5 = \\frac{455}{9} = 50\\frac{5}{9}\\). The terms are added: \\(\\frac{7}{9} × 13 + \\frac{7}{9} × 5 = \\frac{7}{9} × 18 = 14\\).",
        "misconceptionId": "G7-WRONGOP:d18-C"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. Take out \\(\\frac{7}{9}\\): \\(\\frac{7}{9} × (13 + 5) = \\frac{7}{9} × 18 = \\frac{126}{9} = 14\\)."
      }
    ],
    "backward": "No Stage 7 source covers the distributive law with fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d18-A",
        "description": "Chose \\(15\\frac{1}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the first term by \\(\\frac{7}{9}\\) and left the \\(5\\) alone: \\(\\frac{7}{9} × 13 = \\frac{91}{9}\\), then \\(\\frac{91}{9} + 5 = \\frac{136}{9} = 15\\frac{1}{9}\\).",
        "remediation": "Both terms have \\(\\frac{7}{9}\\): \\(\\frac{7}{9} × 18 = 14\\)."
      },
      {
        "misconceptionId": "G7-WRONGQ:d18-B",
        "description": "Chose \\(18\\frac{7}{9}\\)",
        "rootCause": "Wrong Value Reported — Added \\(\\frac{7}{9}\\) to the whole numbers instead of multiplying: \\(\\frac{7}{9} + 13 + 5 = \\frac{169}{9} = 18\\frac{7}{9}\\).",
        "remediation": "The \\(\\frac{7}{9}\\) multiplies both numbers: \\(\\frac{7}{9} × 18 = 14\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d18-C",
        "description": "Chose \\(50\\frac{5}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Read the plus sign as a times sign: \\(\\frac{7}{9} × 13 × 5 = \\frac{455}{9} = 50\\frac{5}{9}\\).",
        "remediation": "The terms are added: \\(\\frac{7}{9} × 13 + \\frac{7}{9} × 5 = \\frac{7}{9} × 18 = 14\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Which is NOT equal to \\(2\\frac{5}{8}\\)?",
    "options": [
      {
        "text": "\\(\\frac{21}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{21}{8}\\). Multiplied the whole part by the numerator, \\(2 × 5 = 10\\), and read \\(2\\frac{5}{8}\\) as \\(\\frac{10}{8}\\), so \\(\\frac{21}{8}\\) looked different. The correct improper form is \\(2 × 8 + 5 = 21\\) over \\(8\\).",
        "misconceptionId": "G7-FRACPART:d19-A"
      },
      {
        "text": "\\(2.58\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\frac{5}{8} = \\frac{21}{8} = \\frac{42}{16} = 2.625\\) \\((5 ÷ 8 = 0.625)\\), so \\(2.58\\) is the odd one out."
      },
      {
        "text": "\\(2.625\\)",
        "correct": false,
        "feedback": "Chose \\(2.625\\). Wrote \\(\\frac{5}{8}\\) as \\(0.58\\) by placing \\(5\\) and \\(8\\) side by side, got \\(2.58\\), and judged \\(2.625\\) different. In fact \\(5 ÷ 8 = 0.625\\), so \\(2\\frac{5}{8} = 2.625\\).",
        "misconceptionId": "G7-FRACDEC:d19-C"
      },
      {
        "text": "\\(\\frac{42}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{42}{16}\\). Compared the numerators \\(42\\) and \\(21\\) only and judged them different. Dividing top and bottom of \\(\\frac{42}{16}\\) by \\(2\\) gives \\(\\frac{21}{8}\\), so \\(\\frac{42}{16}\\) is equal.",
        "misconceptionId": "G7-COMPAREFRAC:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACPART:d19-A",
        "description": "Chose \\(\\frac{21}{8}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Multiplied the whole part by the numerator, \\(2 × 5 = 10\\), and read \\(2\\frac{5}{8}\\) as \\(\\frac{10}{8}\\), so \\(\\frac{21}{8}\\) looked different.",
        "remediation": "The correct improper form is \\(2 × 8 + 5 = 21\\) over \\(8\\)."
      },
      {
        "misconceptionId": "G7-FRACDEC:d19-C",
        "description": "Chose \\(2.625\\)",
        "rootCause": "Fraction Written as a Decimal by Joining Digits — Wrote \\(\\frac{5}{8}\\) as \\(0.58\\) by placing \\(5\\) and \\(8\\) side by side, got \\(2.58\\), and judged \\(2.625\\) different.",
        "remediation": "In fact \\(5 ÷ 8 = 0.625\\), so \\(2\\frac{5}{8} = 2.625\\)."
      },
      {
        "misconceptionId": "G7-COMPAREFRAC:d19-D",
        "description": "Chose \\(\\frac{42}{16}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared the numerators \\(42\\) and \\(21\\) only and judged them different.",
        "remediation": "Dividing top and bottom of \\(\\frac{42}{16}\\) by \\(2\\) gives \\(\\frac{21}{8}\\), so \\(\\frac{42}{16}\\) is equal."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find \\(2\\frac{1}{4} − 3\\frac{5}{6}\\).",
    "options": [
      {
        "text": "\\(1\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{7}{12}\\). Subtracted the smaller number from the larger, \\(3\\frac{5}{6} − 2\\frac{1}{4} = 1\\frac{7}{12}\\), and lost the minus. \\(2\\frac{1}{4}\\) is less than \\(3\\frac{5}{6}\\), so the answer is negative: \\(−1\\) \\(\\frac{7}{12}\\).",
        "misconceptionId": "G7-COMPARE:d20-A"
      },
      {
        "text": "\\(−\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{5}{12}\\). Took the wholes as \\(2 − 3 = −1\\) and the fractions the other way round, \\(\\frac{5}{6} − \\frac{1}{4} = \\frac{7}{12}\\), then \\(−1 + \\frac{7}{12} = −\\frac{5}{12}\\). The whole difference is \\(−1\\) \\(\\frac{7}{12}\\), so both parts are negative.",
        "misconceptionId": "G7-ROUND:d20-B"
      },
      {
        "text": "\\(−1\\) \\(\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\frac{1}{4}\\) is less than \\(3\\frac{5}{6}\\), so the answer is negative: \\(3\\frac{5}{6} − 2\\frac{1}{4} = 3\\frac{10}{12} − 2\\frac{3}{12} = 1\\frac{7}{12}\\), so \\(2\\frac{1}{4} − 3\\frac{5}{6} = −1\\) \\(\\frac{7}{12}\\)."
      },
      {
        "text": "\\(−1\\) \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\) \\(\\frac{1}{3}\\). Used the denominator \\(12\\) but subtracted the tops, \\(1 − 5 = −4\\), without rewriting either fraction, so \\(−1 + (−\\frac{4}{12}) = −1\\) \\(\\frac{1}{3}\\). \\(\\frac{1}{4} = \\frac{3}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\) give \\(−\\frac{7}{12}\\) for the fractions.",
        "misconceptionId": "G7-INCOMPLETE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers subtracting mixed numbers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d20-A",
        "description": "Chose \\(1\\frac{7}{12}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the smaller number from the larger, \\(3\\frac{5}{6} − 2\\frac{1}{4} = 1\\frac{7}{12}\\), and lost the minus.",
        "remediation": "\\(2\\frac{1}{4}\\) is less than \\(3\\frac{5}{6}\\), so the answer is negative: \\(−1\\) \\(\\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d20-B",
        "description": "Chose \\(−\\frac{5}{12}\\)",
        "rootCause": "Rounding or Significant Figures Error — Took the wholes as \\(2 − 3 = −1\\) and the fractions the other way round, \\(\\frac{5}{6} − \\frac{1}{4} = \\frac{7}{12}\\), then \\(−1 + \\frac{7}{12} = −\\frac{5}{12}\\).",
        "remediation": "The whole difference is \\(−1\\) \\(\\frac{7}{12}\\), so both parts are negative."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d20-D",
        "description": "Chose \\(−1\\) \\(\\frac{1}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the denominator \\(12\\) but subtracted the tops, \\(1 − 5 = −4\\), without rewriting either fraction, so \\(−1 + (−\\frac{4}{12}) = −1\\) \\(\\frac{1}{3}\\).",
        "remediation": "\\(\\frac{1}{4} = \\frac{3}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\) give \\(−\\frac{7}{12}\\) for the fractions."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which step is first wrong when comparing \\(\\frac{3}{4}\\) and \\(\\frac{5}{6}\\)? Step 1: Common denominator \\(12\\). Step 2: \\(\\frac{3}{4} = \\frac{3}{12}\\) and \\(\\frac{5}{6} = \\frac{5}{12}\\). Step 3: \\(3 &lt; 5\\), so \\(\\frac{3}{4} &lt; \\frac{5}{6}\\).",
    "options": [
      {
        "text": "Step 1: Common denominator \\(12\\)",
        "correct": false,
        "feedback": "Chose Step 1: Common denominator \\(12\\). Multiplied \\(4 × 6 = 24\\) and expected the common denominator to be \\(24\\), so rejected \\(12\\); but \\(12 ÷ 4 = 3\\) and \\(12 ÷ 6 = 2\\), so \\(12\\) is a common denominator and Step 1 is right.",
        "misconceptionId": "G7-STEP:d21-A"
      },
      {
        "text": "Step 2: \\(\\frac{3}{4} = \\frac{3}{12}\\) and \\(\\frac{5}{6} = \\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. Step 2 scales only the denominators; the numerators must scale too, so \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\), not \\(\\frac{3}{12}\\) and \\(\\frac{5}{12}\\)."
      },
      {
        "text": "Step 3: \\(3 &lt; 5\\), so \\(\\frac{3}{4} &lt; \\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(3 &lt; 5\\), so \\(\\frac{3}{4} &lt; \\frac{5}{6}\\). Doubted that \\(3 &lt; 5\\) gives \\(\\frac{3}{4} &lt; \\frac{5}{6}\\) because fourths are bigger than sixths; but with the same denominator \\(12\\) the numerators decide, and \\(\\frac{9}{12} &lt; \\frac{10}{12}\\), so Step 3 is right.",
        "misconceptionId": "G7-STEP:d21-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Checked only the last line, \\(\\frac{3}{4} &lt; \\frac{5}{6}\\), which is true because \\(\\frac{9}{12} &lt; \\frac{10}{12}\\), and missed that \\(\\frac{3}{12} = \\frac{1}{4}\\) is not \\(\\frac{3}{4}\\); so the final answer is right but Step 2 is wrong.",
        "misconceptionId": "G7-STEP:d21-D"
      }
    ],
    "backward": "Comparing and ordering fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d21-A",
        "description": "Chose Step 1: Common denominator \\(12\\)",
        "rootCause": "Error Location Misidentified — Multiplied \\(4 × 6 = 24\\) and expected the common denominator to be \\(24\\), so rejected \\(12\\); but \\(12 ÷ 4 = 3\\) and \\(12 ÷ 6 = 2\\), so \\(12\\) is a common denominator and Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d21-C",
        "description": "Chose Step 3: \\(3 &lt; 5\\), so \\(\\frac{3}{4} &lt; \\frac{5}{6}\\)",
        "rootCause": "Error Location Misidentified — Doubted that \\(3 &lt; 5\\) gives \\(\\frac{3}{4} &lt; \\frac{5}{6}\\) because fourths are bigger than sixths; but with the same denominator \\(12\\) the numerators decide, and \\(\\frac{9}{12} &lt; \\frac{10}{12}\\), so Step 3 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d21-D",
        "description": "Chose No step is wrong",
        "rootCause": "Error Location Misidentified — Checked only the last line, \\(\\frac{3}{4} &lt; \\frac{5}{6}\\), which is true because \\(\\frac{9}{12} &lt; \\frac{10}{12}\\), and missed that \\(\\frac{3}{12} = \\frac{1}{4}\\) is not \\(\\frac{3}{4}\\); so the final answer is right but Step 2 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Which step is first wrong? Working for \\(7 × 2\\frac{1}{4}\\): Step 1: \\(2\\frac{1}{4} = \\frac{9}{4}\\) Step 2: \\(7 × \\frac{9}{4} = \\frac{63}{28}\\) Step 3: \\(\\frac{63}{28} = 2\\frac{1}{4}\\)",
    "options": [
      {
        "text": "Step 2: \\(7 × \\frac{9}{4} = \\frac{63}{28}\\)",
        "correct": true,
        "feedback": "Correct. Step 2 multiplied the \\(7\\) into the denominator too; the product is \\(7 × \\frac{9}{4} = \\frac{63}{4} = 15\\frac{3}{4}\\). Steps \\(1\\) and \\(3\\) are fine for the lines they follow."
      },
      {
        "text": "Step 1: \\(2\\frac{1}{4} = \\frac{9}{4}\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(2\\frac{1}{4} = \\frac{9}{4}\\). Doubted \\(2\\frac{1}{4} = \\frac{9}{4}\\), but \\(2 × 4 = 8\\) and \\(8 + 1 = 9\\), so \\(\\frac{9}{4}\\) is right. The slip is in Step 2, where \\(\\frac{63}{28}\\) should be \\(\\frac{63}{4}\\).",
        "misconceptionId": "G7-STEP:d22-B"
      },
      {
        "text": "Step 3: \\(\\frac{63}{28} = 2\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(\\frac{63}{28} = 2\\frac{1}{4}\\). Blamed the last line because \\(2\\frac{1}{4}\\) looks too small for \\(7\\) times a number above \\(2\\). But \\(\\frac{63}{28} = \\frac{9}{4} = 2\\frac{1}{4}\\) holds as arithmetic; the error began earlier in Step 2.",
        "misconceptionId": "G7-WRONGOP:d22-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Accepted every line because the fractions reduce neatly, but the product of \\(7\\) and \\(\\frac{9}{4}\\) cannot come back to \\(2\\frac{1}{4}\\): \\(7 × \\frac{9}{4} = \\frac{63}{4}\\).",
        "misconceptionId": "G7-WORKBACK:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers integer × mixed number; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d22-B",
        "description": "Chose Step 1: \\(2\\frac{1}{4} = \\frac{9}{4}\\)",
        "rootCause": "Error Location Misidentified — Doubted \\(2\\frac{1}{4} = \\frac{9}{4}\\), but \\(2 × 4 = 8\\) and \\(8 + 1 = 9\\), so \\(\\frac{9}{4}\\) is right.",
        "remediation": "The slip is in Step 2, where \\(\\frac{63}{28}\\) should be \\(\\frac{63}{4}\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d22-C",
        "description": "Chose Step 3: \\(\\frac{63}{28} = 2\\frac{1}{4}\\)",
        "rootCause": "Wrong Operation Substituted — Blamed the last line because \\(2\\frac{1}{4}\\) looks too small for \\(7\\) times a number above \\(2\\).",
        "remediation": "But \\(\\frac{63}{28} = \\frac{9}{4} = 2\\frac{1}{4}\\) holds as arithmetic; the error began earlier in Step 2."
      },
      {
        "misconceptionId": "G7-WORKBACK:d22-D",
        "description": "Chose No step is wrong",
        "rootCause": "Inverse Operation Not Used When Working Back — Accepted every line because the fractions reduce neatly, but the product of \\(7\\) and \\(\\frac{9}{4}\\) cannot come back to \\(2\\frac{1}{4}\\): \\(7 × \\frac{9}{4} = \\frac{63}{4}\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which step is first wrong? Converting \\(\\frac{4}{11}\\) to a decimal: Step 1: \\(40 ÷ 11 = 3\\) remainder \\(7\\), so the first digit is \\(3\\). Step 2: \\(70 ÷ 11 = 7\\) remainder \\(4\\), so the next digit is \\(7\\). Step 3: The remainder \\(4\\) is the one we began with, so the digits repeat. Step 4: So \\(\\frac{4}{11} = 0.3737\\)… (\\(37\\) repeating).",
    "options": [
      {
        "text": "Step 1: \\(40 ÷ 11 = 3\\) remainder \\(7\\), so the first digit is \\(3\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(40 ÷ 11 = 3\\) remainder \\(7\\), so the first digit is \\(3\\). Re-did \\(40 ÷ 11\\) and doubted it. But \\(3 × 11 = 33\\) and \\(40 − 33 = 7\\), so Step 1 is right and the slip comes later.",
        "misconceptionId": "G7-STEP:d23-A"
      },
      {
        "text": "Step 3: The remainder \\(4\\) is the one we began with, so the digits repeat",
        "correct": false,
        "feedback": "Chose Step 3: The remainder \\(4\\) is the one we began with, so the digits repeat. Doubted that a returning remainder shows the digits repeat. It does: remainder \\(4\\) is where the division began, since \\(\\frac{4}{11}\\) starts with \\(4\\). The slip is earlier, in the digit of Step 2.",
        "misconceptionId": "G7-MIXED:d23-B"
      },
      {
        "text": "Step 2: \\(70 ÷ 11 = 7\\) remainder \\(4\\), so the next digit is \\(7\\)",
        "correct": true,
        "feedback": "Correct. Check each line. Step 1: \\(3 × 11 = 33\\) and \\(40 − 33 = 7\\), so it is right. Step 2: \\(7 × 11 = 77\\) is more than \\(70\\), so the digit is \\(6\\), since \\(6 × 11 = 66\\) and \\(70 − 66 = 4\\). The digit \\(7\\) is wrong."
      },
      {
        "text": "Step 4: So \\(\\frac{4}{11} = 0.3737\\)… (\\(37\\) repeating)",
        "correct": false,
        "feedback": "Chose Step 4: So \\(\\frac{4}{11} = 0.3737\\)… (\\(37\\) repeating). Compared the final \\(0.3737\\)… with \\(\\frac{4}{11}\\) and blamed the last line. Step 4 follows from the digits above it; the wrong digit \\(7\\) came in Step 2.",
        "misconceptionId": "G7-COMPARE:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d23-A",
        "description": "Chose Step 1: \\(40 ÷ 11 = 3\\) remainder \\(7\\), so the first digit is \\(3\\)",
        "rootCause": "Error Location Misidentified — Re-did \\(40 ÷ 11\\) and doubted it.",
        "remediation": "But \\(3 × 11 = 33\\) and \\(40 − 33 = 7\\), so Step 1 is right and the slip comes later."
      },
      {
        "misconceptionId": "G7-MIXED:d23-B",
        "description": "Chose Step 3: The remainder \\(4\\) is the one we began with, so the digits repeat",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Doubted that a returning remainder shows the digits repeat.",
        "remediation": "It does: remainder \\(4\\) is where the division began, since \\(\\frac{4}{11}\\) starts with \\(4\\). The slip is earlier, in the digit of Step 2."
      },
      {
        "misconceptionId": "G7-COMPARE:d23-D",
        "description": "Chose Step 4: So \\(\\frac{4}{11} = 0.3737\\)… (\\(37\\) repeating)",
        "rootCause": "Values Not Actually Compared — Compared the final \\(0.3737\\)… with \\(\\frac{4}{11}\\) and blamed the last line.",
        "remediation": "Step 4 follows from the digits above it; the wrong digit \\(7\\) came in Step 2."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Is \\((\\frac{5}{6} − \\frac{1}{2}) × 9\\) equal to \\(\\frac{5}{6} − \\frac{1}{2} × 9\\)?",
    "options": [
      {
        "text": "No; the right side is \\(4\\frac{1}{2}\\), not \\(3\\)",
        "correct": false,
        "feedback": "Chose No; the right side is \\(4\\frac{1}{2}\\), not \\(3\\). Worked out \\(\\frac{1}{2} × 9 = \\frac{9}{2} = 4\\frac{1}{2}\\) and forgot to subtract it from \\(\\frac{5}{6}\\). The right side is \\(\\frac{5}{6} − \\frac{9}{2} = −\\frac{11}{3} = −3\\) \\(\\frac{2}{3}\\), which is not \\(3\\).",
        "misconceptionId": "G7-MULTISTEP:d24-A"
      },
      {
        "text": "Yes; both sides equal \\(3\\)",
        "correct": false,
        "feedback": "Chose Yes; both sides equal \\(3\\). Worked the right side left to right: \\(\\frac{5}{6} − \\frac{1}{2} = \\frac{1}{3}\\) and \\(\\frac{1}{3} × 9 = 3\\). Multiplication comes before subtraction: \\(\\frac{1}{2} × 9 = \\frac{9}{2}\\) and \\(\\frac{5}{6} − \\frac{9}{2} = −\\frac{11}{3}\\).",
        "misconceptionId": "G7-OPORDER:d24-B"
      },
      {
        "text": "Yes; both sides equal \\(−3\\) \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose Yes; both sides equal \\(−3\\) \\(\\frac{2}{3}\\). Ignored the bracket on the left: \\(\\frac{1}{2} × 9 = \\frac{9}{2}\\) and \\(\\frac{5}{6} − \\frac{9}{2} = −\\frac{11}{3} = −3\\) \\(\\frac{2}{3}\\). With the bracket, \\(\\frac{5}{6} − \\frac{1}{2} = \\frac{1}{3}\\) comes first and \\(\\frac{1}{3} × 9 = 3\\).",
        "misconceptionId": "G7-INCOMPLETE:d24-C"
      },
      {
        "text": "No; the right side is \\(−3\\) \\(\\frac{2}{3}\\), not \\(3\\)",
        "correct": true,
        "feedback": "Correct. Left side: \\(\\frac{5}{6} − \\frac{1}{2} = \\frac{1}{3}\\) and \\(\\frac{1}{3} × 9 = 3\\). Right side: multiply first, \\(\\frac{1}{2} × 9 = \\frac{9}{2}\\), then \\(\\frac{5}{6} − \\frac{9}{2} = \\frac{5}{6} − \\frac{27}{6} = −\\frac{22}{6} = −\\frac{11}{3} = −3\\) \\(\\frac{2}{3}\\)."
      }
    ],
    "backward": "No Stage 7 source covers the order of operations with fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:d24-A",
        "description": "Chose No; the right side is \\(4\\frac{1}{2}\\), not \\(3\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Worked out \\(\\frac{1}{2} × 9 = \\frac{9}{2} = 4\\frac{1}{2}\\) and forgot to subtract it from \\(\\frac{5}{6}\\).",
        "remediation": "The right side is \\(\\frac{5}{6} − \\frac{9}{2} = −\\frac{11}{3} = −3\\) \\(\\frac{2}{3}\\), which is not \\(3\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:d24-B",
        "description": "Chose Yes; both sides equal \\(3\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Worked the right side left to right: \\(\\frac{5}{6} − \\frac{1}{2} = \\frac{1}{3}\\) and \\(\\frac{1}{3} × 9 = 3\\).",
        "remediation": "Multiplication comes before subtraction: \\(\\frac{1}{2} × 9 = \\frac{9}{2}\\) and \\(\\frac{5}{6} − \\frac{9}{2} = −\\frac{11}{3}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d24-C",
        "description": "Chose Yes; both sides equal \\(−3\\) \\(\\frac{2}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the bracket on the left: \\(\\frac{1}{2} × 9 = \\frac{9}{2}\\) and \\(\\frac{5}{6} − \\frac{9}{2} = −\\frac{11}{3} = −3\\) \\(\\frac{2}{3}\\).",
        "remediation": "With the bracket, \\(\\frac{5}{6} − \\frac{1}{2} = \\frac{1}{3}\\) comes first and \\(\\frac{1}{3} × 9 = 3\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Which is NOT equal to \\(\\frac{11}{8}\\)?",
    "options": [
      {
        "text": "\\(1\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{8}\\). Divided \\(11\\) by \\(8\\) to get quotient \\(1\\) and remainder \\(3\\), then swapped them to read \\(\\frac{11}{8}\\) as \\(3\\frac{1}{8}\\), so \\(1\\frac{3}{8}\\) looked different. The quotient \\(1\\) is the whole part: \\(\\frac{11}{8} = 1\\frac{3}{8}\\).",
        "misconceptionId": "G7-MIXED:r1-A"
      },
      {
        "text": "\\(\\frac{22}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{22}{16}\\). Subtracted \\(8\\) from the top and bottom of \\(\\frac{22}{16}\\) to get \\(\\frac{14}{8}\\) and judged it different from \\(\\frac{11}{8}\\). Dividing both by \\(2\\) gives \\(\\frac{11}{8}\\), so \\(\\frac{22}{16}\\) is equal.",
        "misconceptionId": "G7-FRACQTY:r1-B"
      },
      {
        "text": "\\(1.375\\)",
        "correct": false,
        "feedback": "Chose \\(1.375\\). Wrote \\(\\frac{3}{8}\\) as \\(0.38\\) by placing \\(3\\) and \\(8\\) side by side, got \\(1.38\\), and judged \\(1.375\\) different. In fact \\(3 ÷ 8 = 0.375\\), so \\(\\frac{11}{8} = 1.375\\).",
        "misconceptionId": "G7-FRACDEC:r1-C"
      },
      {
        "text": "\\(1.38\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{11}{8} = 1\\frac{3}{8} = \\frac{22}{16} = 1.375\\) \\((3 ÷ 8 = 0.375)\\), so \\(1.38\\) is the odd one out."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which form is not equivalent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:r1-A",
        "description": "Chose \\(1\\frac{3}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(11\\) by \\(8\\) to get quotient \\(1\\) and remainder \\(3\\), then swapped them to read \\(\\frac{11}{8}\\) as \\(3\\frac{1}{8}\\), so \\(1\\frac{3}{8}\\) looked different.",
        "remediation": "The quotient \\(1\\) is the whole part: \\(\\frac{11}{8} = 1\\frac{3}{8}\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:r1-B",
        "description": "Chose \\(\\frac{22}{16}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Subtracted \\(8\\) from the top and bottom of \\(\\frac{22}{16}\\) to get \\(\\frac{14}{8}\\) and judged it different from \\(\\frac{11}{8}\\).",
        "remediation": "Dividing both by \\(2\\) gives \\(\\frac{11}{8}\\), so \\(\\frac{22}{16}\\) is equal."
      },
      {
        "misconceptionId": "G7-FRACDEC:r1-C",
        "description": "Chose \\(1.375\\)",
        "rootCause": "Fraction Written as a Decimal by Joining Digits — Wrote \\(\\frac{3}{8}\\) as \\(0.38\\) by placing \\(3\\) and \\(8\\) side by side, got \\(1.38\\), and judged \\(1.375\\) different.",
        "remediation": "In fact \\(3 ÷ 8 = 0.375\\), so \\(\\frac{11}{8} = 1.375\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "What is \\(1\\frac{1}{4} − 3\\frac{2}{3}\\)?",
    "options": [
      {
        "text": "\\(−2\\) \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−2\\) \\(\\frac{1}{4}\\). Wrote \\(\\frac{2}{3}\\) as \\(\\frac{6}{12}\\), multiplying the top by \\(3\\) instead of \\(4\\), so \\(1\\frac{3}{12} − 3\\frac{6}{12} = −2\\) \\(\\frac{3}{12} = −2\\) \\(\\frac{1}{4}\\). \\(\\frac{2}{3} = \\frac{8}{12}\\), so \\(3\\frac{8}{12} − 1\\frac{3}{12} = 2\\frac{5}{12}\\).",
        "misconceptionId": "G7-WRONGOP:r2-A"
      },
      {
        "text": "\\(−2\\) \\(\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\frac{1}{4}\\) is less than \\(3\\frac{2}{3}\\), so the answer is negative: \\(3\\frac{2}{3} − 1\\frac{1}{4} = 3\\frac{8}{12} − 1\\frac{3}{12} = 2\\frac{5}{12}\\), so \\(1\\frac{1}{4} − 3\\frac{2}{3} = −2\\) \\(\\frac{5}{12}\\)."
      },
      {
        "text": "\\(2\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{5}{12}\\). Subtracted the smaller number from the larger, \\(3\\frac{8}{12} − 1\\frac{3}{12} = 2\\frac{5}{12}\\), and lost the minus. \\(1\\frac{1}{4}\\) is less than \\(3\\frac{2}{3}\\), so the answer is \\(−2\\) \\(\\frac{5}{12}\\).",
        "misconceptionId": "G7-COMPARE:r2-C"
      },
      {
        "text": "\\(4\\frac{11}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{11}{12}\\). Added \\(1\\frac{3}{12} + 3\\frac{8}{12} = 4\\frac{11}{12}\\) instead of subtracting. The sign is minus, and \\(1\\frac{1}{4}\\) is less than \\(3\\frac{2}{3}\\).",
        "misconceptionId": "G7-OPSWAP:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting a larger mixed number from a smaller one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r2-A",
        "description": "Chose \\(−2\\) \\(\\frac{1}{4}\\)",
        "rootCause": "Wrong Operation Substituted — Wrote \\(\\frac{2}{3}\\) as \\(\\frac{6}{12}\\), multiplying the top by \\(3\\) instead of \\(4\\), so \\(1\\frac{3}{12} − 3\\frac{6}{12} = −2\\) \\(\\frac{3}{12} = −2\\) \\(\\frac{1}{4}\\).",
        "remediation": "\\(\\frac{2}{3} = \\frac{8}{12}\\), so \\(3\\frac{8}{12} − 1\\frac{3}{12} = 2\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:r2-C",
        "description": "Chose \\(2\\frac{5}{12}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the smaller number from the larger, \\(3\\frac{8}{12} − 1\\frac{3}{12} = 2\\frac{5}{12}\\), and lost the minus.",
        "remediation": "\\(1\\frac{1}{4}\\) is less than \\(3\\frac{2}{3}\\), so the answer is \\(−2\\) \\(\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r2-D",
        "description": "Chose \\(4\\frac{11}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(1\\frac{3}{12} + 3\\frac{8}{12} = 4\\frac{11}{12}\\) instead of subtracting.",
        "remediation": "The sign is minus, and \\(1\\frac{1}{4}\\) is less than \\(3\\frac{2}{3}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which step is first wrong when comparing \\(\\frac{5}{8}\\) and \\(\\frac{4}{7}\\) by cross-multiplying? Step 1: \\(5 × 7 = 35\\). Step 2: \\(8 × 4 = 32\\). Step 3: \\(35 &gt; 32\\), so \\(\\frac{5}{8} &lt; \\frac{4}{7}\\).",
    "options": [
      {
        "text": "Step 1: \\(5 × 7 = 35\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(5 × 7 = 35\\). Multiplied the numerator by its own denominator, \\(5 × 8 = 40\\), and expected that; but cross-multiplying pairs across the diagonal, \\(5 × 7 = 35\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r3-A"
      },
      {
        "text": "Step 2: \\(8 × 4 = 32\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(8 × 4 = 32\\). Expected the second product to be the denominators multiplied, \\(8 × 7 = 56\\); but cross-multiplying gives \\(8 × 4 = 32\\), so Step 2 is right.",
        "misconceptionId": "G7-STEP:r3-B"
      },
      {
        "text": "Step 3: \\(35 &gt; 32\\), so \\(\\frac{5}{8} &lt; \\frac{4}{7}\\)",
        "correct": true,
        "feedback": "Correct. Step 3 reverses the result: \\(\\frac{5}{8} = \\frac{35}{56}\\) and \\(\\frac{4}{7} = \\frac{32}{56}\\), and \\(35 &gt; 32\\), so \\(\\frac{5}{8} &gt; \\frac{4}{7}\\)."
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Believed the bigger cross-product marks the smaller fraction, so \\(35 &gt; 32\\) gave \\(\\frac{5}{8} &lt; \\frac{4}{7}\\) and every line looked right; but \\(\\frac{5}{8} = \\frac{35}{56}\\) and \\(\\frac{4}{7} = \\frac{32}{56}\\), and \\(\\frac{35}{56} &gt; \\frac{32}{56}\\), so the bigger first product means \\(\\frac{5}{8}\\) is bigger.",
        "misconceptionId": "G7-FRACLINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a comparison.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r3-A",
        "description": "Chose Step 1: \\(5 × 7 = 35\\)",
        "rootCause": "Error Location Misidentified — Multiplied the numerator by its own denominator, \\(5 × 8 = 40\\), and expected that; but cross-multiplying pairs across the diagonal, \\(5 × 7 = 35\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r3-B",
        "description": "Chose Step 2: \\(8 × 4 = 32\\)",
        "rootCause": "Error Location Misidentified — Expected the second product to be the denominators multiplied, \\(8 × 7 = 56\\); but cross-multiplying gives \\(8 × 4 = 32\\), so Step 2 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-FRACLINE:r3-D",
        "description": "Chose No step is wrong",
        "rootCause": "Number Line Steps Miscounted — Believed the bigger cross-product marks the smaller fraction, so \\(35 &gt; 32\\) gave \\(\\frac{5}{8} &lt; \\frac{4}{7}\\) and every line looked right; but \\(\\frac{5}{8} = \\frac{35}{56}\\) and \\(\\frac{4}{7} = \\frac{32}{56}\\), and \\(\\frac{35}{56} &gt; \\frac{32}{56}\\), so the bigger first product means \\(\\frac{5}{8}\\) is bigger.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Which step is first wrong? Working for \\(3 × 1\\frac{5}{7}\\): Step 1: \\(1\\frac{5}{7} = \\frac{6}{7}\\) Step 2: \\(3 × \\frac{6}{7} = \\frac{18}{7}\\) Step 3: \\(\\frac{18}{7} = 2\\frac{4}{7}\\)",
    "options": [
      {
        "text": "Step 1: \\(1\\frac{5}{7} = \\frac{6}{7}\\)",
        "correct": true,
        "feedback": "Correct. Step 1 added the whole number to the numerator; \\(1 × 7 + 5 = 12\\), so \\(1\\frac{5}{7} = \\frac{12}{7}\\), not \\(\\frac{6}{7}\\). Steps \\(2\\) and \\(3\\) are right for the \\(\\frac{6}{7}\\) they were given."
      },
      {
        "text": "Step 2: \\(3 × \\frac{6}{7} = \\frac{18}{7}\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(3 × \\frac{6}{7} = \\frac{18}{7}\\). Doubted the multiplying line, yet \\(3 × \\frac{6}{7} = \\frac{18}{7}\\) is correct for the line above it. The first wrong line is Step 1.",
        "misconceptionId": "G7-STEP:r4-B"
      },
      {
        "text": "Step 3: \\(\\frac{18}{7} = 2\\frac{4}{7}\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(\\frac{18}{7} = 2\\frac{4}{7}\\). Distrusted the change to a mixed number, yet \\(2 × 7 = 14\\) and \\(18 − 14 = 4\\), so \\(\\frac{18}{7} = 2\\frac{4}{7}\\) is correct. The slip is earlier.",
        "misconceptionId": "G7-STEP:r4-C"
      },
      {
        "text": "No step is wrong",
        "correct": false,
        "feedback": "Chose No step is wrong. Followed each line's arithmetic, which all holds, but never checked the first conversion against \\(1 × 7 + 5 = 12\\), so \\(1\\frac{5}{7} = \\frac{12}{7}\\).",
        "misconceptionId": "G7-ARITH:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying with a mixed number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r4-B",
        "description": "Chose Step 2: \\(3 × \\frac{6}{7} = \\frac{18}{7}\\)",
        "rootCause": "Error Location Misidentified — Doubted the multiplying line, yet \\(3 × \\frac{6}{7} = \\frac{18}{7}\\) is correct for the line above it.",
        "remediation": "The first wrong line is Step 1."
      },
      {
        "misconceptionId": "G7-STEP:r4-C",
        "description": "Chose Step 3: \\(\\frac{18}{7} = 2\\frac{4}{7}\\)",
        "rootCause": "Error Location Misidentified — Distrusted the change to a mixed number, yet \\(2 × 7 = 14\\) and \\(18 − 14 = 4\\), so \\(\\frac{18}{7} = 2\\frac{4}{7}\\) is correct.",
        "remediation": "The slip is earlier."
      },
      {
        "misconceptionId": "G7-ARITH:r4-D",
        "description": "Chose No step is wrong",
        "rootCause": "Computation Error — Followed each line's arithmetic, which all holds, but never checked the first conversion against \\(1 × 7 + 5 = 12\\), so \\(1\\frac{5}{7} = \\frac{12}{7}\\).",
        "remediation": "Check the arithmetic with the inverse operation or a quick estimate."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which step is first wrong? Converting \\(\\frac{5}{6}\\) to a decimal: Step 1: \\(50 ÷ 6 = 8\\) remainder \\(2\\), so the first digit is \\(8\\). Step 2: \\(20 ÷ 6 = 3\\) remainder \\(2\\), so the next digit is \\(3\\). Step 3: The remainder \\(2\\) has come back, so only the \\(3\\) repeats. Step 4: So \\(\\frac{5}{6} = 0.8383\\)… (\\(83\\) repeating).",
    "options": [
      {
        "text": "Step 4: So \\(\\frac{5}{6} = 0.8383\\)… (\\(83\\) repeating)",
        "correct": true,
        "feedback": "Correct. Steps \\(1\\) to \\(3\\) are right and give \\(0.8333\\)… with only the \\(3\\) repeating. Step 4 writes \\(0.8383\\)… (\\(83\\) repeating), which repeats the \\(8\\) as well, so Step 4 is the first wrong step."
      },
      {
        "text": "Step 1: \\(50 ÷ 6 = 8\\) remainder \\(2\\), so the first digit is \\(8\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(50 ÷ 6 = 8\\) remainder \\(2\\), so the first digit is \\(8\\). Saw a leftover of \\(2\\) after \\(6 × 8 = 48\\) and took it as a sign the division was wrong. A remainder is normal: \\(50 − 48 = 2\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r5-B"
      },
      {
        "text": "Step 3: The remainder \\(2\\) has come back, so only the \\(3\\) repeats",
        "correct": false,
        "feedback": "Chose Step 3: The remainder \\(2\\) has come back, so only the \\(3\\) repeats. Believed the whole decimal after the point repeats, the \\(8\\) as well as the \\(3\\). But the remainder \\(2\\) first appeared after the \\(8\\), so only the \\(3\\) repeats, as Step 3 says.",
        "misconceptionId": "G7-RECUR:r5-C"
      },
      {
        "text": "Step 2: \\(20 ÷ 6 = 3\\) remainder \\(2\\), so the next digit is \\(3\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(20 ÷ 6 = 3\\) remainder \\(2\\), so the next digit is \\(3\\). Rounded \\(20 ÷ 6\\) up to \\(4\\) and judged the digit \\(3\\) wrong. But \\(6 × 3 = 18\\) and \\(20 − 18 = 2\\), so Step 2 is right.",
        "misconceptionId": "G7-ROUND:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in converting a fraction to a decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r5-B",
        "description": "Chose Step 1: \\(50 ÷ 6 = 8\\) remainder \\(2\\), so the first digit is \\(8\\)",
        "rootCause": "Error Location Misidentified — Saw a leftover of \\(2\\) after \\(6 × 8 = 48\\) and took it as a sign the division was wrong.",
        "remediation": "A remainder is normal: \\(50 − 48 = 2\\), so Step 1 is right."
      },
      {
        "misconceptionId": "G7-RECUR:r5-C",
        "description": "Chose Step 3: The remainder \\(2\\) has come back, so only the \\(3\\) repeats",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Believed the whole decimal after the point repeats, the \\(8\\) as well as the \\(3\\).",
        "remediation": "But the remainder \\(2\\) first appeared after the \\(8\\), so only the \\(3\\) repeats, as Step 3 says."
      },
      {
        "misconceptionId": "G7-ROUND:r5-D",
        "description": "Chose Step 2: \\(20 ÷ 6 = 3\\) remainder \\(2\\), so the next digit is \\(3\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(20 ÷ 6\\) up to \\(4\\) and judged the digit \\(3\\) wrong.",
        "remediation": "But \\(6 × 3 = 18\\) and \\(20 − 18 = 2\\), so Step 2 is right."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Is \\(\\frac{3}{4} × 8 − \\frac{3}{4} × 2\\) equal to \\(\\frac{3}{4} × (8 − 2)\\)?",
    "options": [
      {
        "text": "Yes; both sides equal \\(6\\)",
        "correct": false,
        "feedback": "Chose Yes; both sides equal \\(6\\). Subtracted the whole numbers only, \\(8 − 2 = 6\\), and dropped the \\(\\frac{3}{4}\\) from both sides. The fraction multiplies both: \\(\\frac{3}{4} × 6 = \\frac{9}{2} = 4\\frac{1}{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-A"
      },
      {
        "text": "Yes; both sides equal \\(4\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Left side: \\(\\frac{3}{4} × 8 = 6\\) and \\(\\frac{3}{4} × 2 = \\frac{3}{2}\\), so \\(6 − \\frac{3}{2} = \\frac{9}{2}\\). Right side: \\(8 − 2 = 6\\) and \\(\\frac{3}{4} × 6 = \\frac{18}{4} = \\frac{9}{2}\\). Both are \\(4\\frac{1}{2}\\)."
      },
      {
        "text": "No; the left side is \\(4\\), not \\(4\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose No; the left side is \\(4\\), not \\(4\\frac{1}{2}\\). Multiplied only the first term by \\(\\frac{3}{4}\\): \\(\\frac{3}{4} × 8 = 6\\), then \\(6 − 2 = 4\\). Both terms carry \\(\\frac{3}{4}\\): \\(6 − \\frac{3}{4} × 2 = 6 − \\frac{3}{2} = \\frac{9}{2} = 4\\frac{1}{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-C"
      },
      {
        "text": "No; the left side is \\(7\\frac{1}{2}\\), not \\(4\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose No; the left side is \\(7\\frac{1}{2}\\), not \\(4\\frac{1}{2}\\). Added the two products instead of subtracting: \\(\\frac{3}{4} × 8 + \\frac{3}{4} × 2 = 6 + \\frac{3}{2} = \\frac{15}{2} = 7\\frac{1}{2}\\). The sign is minus: \\(6 − \\frac{3}{2} = \\frac{9}{2} = 4\\frac{1}{2}\\).",
        "misconceptionId": "G7-OPSWAP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the distributive law with fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r6-A",
        "description": "Chose Yes; both sides equal \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the whole numbers only, \\(8 − 2 = 6\\), and dropped the \\(\\frac{3}{4}\\) from both sides.",
        "remediation": "The fraction multiplies both: \\(\\frac{3}{4} × 6 = \\frac{9}{2} = 4\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-C",
        "description": "Chose No; the left side is \\(4\\), not \\(4\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the first term by \\(\\frac{3}{4}\\): \\(\\frac{3}{4} × 8 = 6\\), then \\(6 − 2 = 4\\).",
        "remediation": "Both terms carry \\(\\frac{3}{4}\\): \\(6 − \\frac{3}{4} × 2 = 6 − \\frac{3}{2} = \\frac{9}{2} = 4\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r6-D",
        "description": "Chose No; the left side is \\(7\\frac{1}{2}\\), not \\(4\\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — Added the two products instead of subtracting: \\(\\frac{3}{4} × 8 + \\frac{3}{4} × 2 = 6 + \\frac{3}{2} = \\frac{15}{2} = 7\\frac{1}{2}\\).",
        "remediation": "The sign is minus: \\(6 − \\frac{3}{2} = \\frac{9}{2} = 4\\frac{1}{2}\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Which is an integer but not a natural number?",
    "options": [
      {
        "text": "\\(\\frac{15}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{5}\\). Simplified \\(\\frac{15}{5}\\) to \\(3\\) and checked only whether it is an integer. \\(3\\) is also a natural number, so it fails the not-natural condition.",
        "misconceptionId": "G7-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(−\\frac{7}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{7}{2}\\). Checked only the not-natural condition because of the minus sign. \\(−\\frac{7}{2} = −3.5\\) is not a whole number, so it is not an integer.",
        "misconceptionId": "G7-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(−\\frac{15}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(−\\frac{15}{5} = −3\\) \\((15 ÷ 5 = 3)\\), a negative whole number, so an integer that is not natural."
      },
      {
        "text": "\\(−\\frac{13}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{13}{4}\\). Judged by the numerator \\(−13\\) being an integer, without dividing by \\(4\\). \\(13 ÷ 4 = 3.25\\), so \\(−\\frac{13}{4}\\) is not an integer.",
        "misconceptionId": "G7-INCOMPLETE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for classifying a number by the sets that contain it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r7-A",
        "description": "Chose \\(\\frac{15}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Simplified \\(\\frac{15}{5}\\) to \\(3\\) and checked only whether it is an integer.",
        "remediation": "\\(3\\) is also a natural number, so it fails the not-natural condition."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-B",
        "description": "Chose \\(−\\frac{7}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only the not-natural condition because of the minus sign.",
        "remediation": "\\(−\\frac{7}{2} = −3.5\\) is not a whole number, so it is not an integer."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-D",
        "description": "Chose \\(−\\frac{13}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Judged by the numerator \\(−13\\) being an integer, without dividing by \\(4\\).",
        "remediation": "\\(13 ÷ 4 = 3.25\\), so \\(−\\frac{13}{4}\\) is not an integer."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Which step is first wrong in working out \\(5\\frac{1}{3} − 1\\frac{3}{4}\\)? Step 1: \\(5\\frac{4}{12} − 1\\frac{6}{12}\\). Step 2: \\(4\\frac{16}{12} − 1\\frac{6}{12}\\). Step 3: \\(3\\frac{10}{12} = 3\\frac{5}{6}\\).",
    "options": [
      {
        "text": "no step is wrong",
        "correct": false,
        "feedback": "Chose no step is wrong. Accepted \\(3\\frac{5}{6}\\), but \\(3\\frac{5}{6} + 1\\frac{3}{4} = 5\\frac{7}{12}\\), not \\(5\\frac{1}{3}\\), so the answer does not check. Step 1 is wrong.",
        "misconceptionId": "G7-STEP:r8-A"
      },
      {
        "text": "the second step",
        "correct": false,
        "feedback": "Chose the second step. Checked that \\(5\\frac{4}{12} = 4\\frac{16}{12}\\) because \\(4 + \\frac{12}{12} + \\frac{4}{12}\\), and it is right; the working had already gone wrong in step \\(1\\).",
        "misconceptionId": "G7-FRACLINE:r8-B"
      },
      {
        "text": "the third step",
        "correct": false,
        "feedback": "Chose the third step. Checked \\(4 − 1 = 3\\), \\(16 − 6 = 10\\) and \\(\\frac{10}{12} = \\frac{5}{6}\\) against the line above, and they are right for that line; the working had already gone wrong in step \\(1\\).",
        "misconceptionId": "G7-FRACLINE:r8-C"
      },
      {
        "text": "the first step",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4} = \\frac{9}{12}\\), not \\(\\frac{6}{12}\\), because \\(3 × 3 = 9\\) when the bottom is multiplied by \\(3\\). The right working is \\(4\\frac{16}{12} − 1\\frac{9}{12} = 3\\frac{7}{12}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in mixed-number subtraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r8-A",
        "description": "Chose no step is wrong",
        "rootCause": "Error Location Misidentified — Accepted \\(3\\frac{5}{6}\\), but \\(3\\frac{5}{6} + 1\\frac{3}{4} = 5\\frac{7}{12}\\), not \\(5\\frac{1}{3}\\), so the answer does not check.",
        "remediation": "Step 1 is wrong."
      },
      {
        "misconceptionId": "G7-FRACLINE:r8-B",
        "description": "Chose the second step",
        "rootCause": "Number Line Steps Miscounted — Checked that \\(5\\frac{4}{12} = 4\\frac{16}{12}\\) because \\(4 + \\frac{12}{12} + \\frac{4}{12}\\), and it is right; the working had already gone wrong in step \\(1\\).",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      },
      {
        "misconceptionId": "G7-FRACLINE:r8-C",
        "description": "Chose the third step",
        "rootCause": "Number Line Steps Miscounted — Checked \\(4 − 1 = 3\\), \\(16 − 6 = 10\\) and \\(\\frac{10}{12} = \\frac{5}{6}\\) against the line above, and they are right for that line; the working had already gone wrong in step \\(1\\).",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "How many of \\(−2\\) \\(\\frac{3}{10}\\); \\(−2\\) \\(\\frac{1}{6}\\); \\(−1\\) \\(\\frac{9}{10}\\); \\(−1\\) \\(\\frac{1}{3}\\); \\(−\\frac{3}{4}\\) are \\(≥\\) \\(−\\frac{4}{3}\\)?",
    "options": [
      {
        "text": "\\(2\\) of them",
        "correct": true,
        "feedback": "Correct. \\(−\\frac{4}{3} = −1\\) \\(\\frac{1}{3}\\); \\(−2\\) \\(\\frac{3}{10}\\), \\(−2\\) \\(\\frac{1}{6}\\) and \\(−1\\) \\(\\frac{9}{10}\\) are all less than \\(−1\\) \\(\\frac{1}{3}\\), while \\(−1\\) \\(\\frac{1}{3} = −\\frac{4}{3}\\) passes because \\(≥\\) allows equal, and \\(−\\frac{3}{4} &gt; −1\\) \\(\\frac{1}{3}\\), giving \\(2\\)."
      },
      {
        "text": "\\(1\\) of them",
        "correct": false,
        "feedback": "Chose \\(1\\) of them. Treated \\(≥\\) as the strict sign \\(&gt;\\), so the end value \\(−1\\) \\(\\frac{1}{3}\\) was dropped and only \\(−\\frac{3}{4}\\) was counted; but \\(−1\\) \\(\\frac{1}{3} = −\\frac{4}{3}\\), and \\(≥\\) allows equal, so it counts too.",
        "misconceptionId": "G7-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(4\\) of them",
        "correct": false,
        "feedback": "Chose \\(4\\) of them. Read \\(≥\\) as \\(≤\\) and counted the values at or below \\(−\\frac{4}{3}\\): \\(−2\\) \\(\\frac{3}{10}\\), \\(−2\\) \\(\\frac{1}{6}\\), \\(−1\\) \\(\\frac{9}{10}\\) and \\(−1\\) \\(\\frac{1}{3}\\); but those are less than or equal to \\(−\\frac{4}{3}\\), and the question asks for greater than or equal.",
        "misconceptionId": "G7-WRONGQ:r9-C"
      },
      {
        "text": "\\(3\\) of them",
        "correct": false,
        "feedback": "Chose \\(3\\) of them. Ignored the whole parts and compared only the fractions \\(−\\frac{3}{10}\\), \\(−\\frac{1}{6}\\), \\(−\\frac{9}{10}\\), \\(−\\frac{1}{3}\\) and \\(−\\frac{3}{4}\\) with \\(−\\frac{1}{3}\\), which passes three of them; but \\(−2\\) \\(\\frac{3}{10} &lt; −1\\) \\(\\frac{1}{3}\\) and \\(−1\\) \\(\\frac{9}{10} &lt; −1\\) \\(\\frac{1}{3}\\), so the whole parts matter.",
        "misconceptionId": "G7-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the values that satisfy a \\(≥\\) condition.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r9-B",
        "description": "Chose \\(1\\) of them",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated \\(≥\\) as the strict sign \\(&gt;\\), so the end value \\(−1\\) \\(\\frac{1}{3}\\) was dropped and only \\(−\\frac{3}{4}\\) was counted; but \\(−1\\) \\(\\frac{1}{3} = −\\frac{4}{3}\\), and \\(≥\\) allows equal, so it counts too.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:r9-C",
        "description": "Chose \\(4\\) of them",
        "rootCause": "Wrong Value Reported — Read \\(≥\\) as \\(≤\\) and counted the values at or below \\(−\\frac{4}{3}\\): \\(−2\\) \\(\\frac{3}{10}\\), \\(−2\\) \\(\\frac{1}{6}\\), \\(−1\\) \\(\\frac{9}{10}\\) and \\(−1\\) \\(\\frac{1}{3}\\); but those are less than or equal to \\(−\\frac{4}{3}\\), and the question asks for greater than or equal.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r9-D",
        "description": "Chose \\(3\\) of them",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the whole parts and compared only the fractions \\(−\\frac{3}{10}\\), \\(−\\frac{1}{6}\\), \\(−\\frac{9}{10}\\), \\(−\\frac{1}{3}\\) and \\(−\\frac{3}{4}\\) with \\(−\\frac{1}{3}\\), which passes three of them; but \\(−2\\) \\(\\frac{3}{10} &lt; −1\\) \\(\\frac{1}{3}\\) and \\(−1\\) \\(\\frac{9}{10} &lt; −1\\) \\(\\frac{1}{3}\\), so the whole parts matter.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Find \\(9 × 1\\frac{3}{7} − 4 × 2\\frac{2}{7}\\).",
    "options": [
      {
        "text": "\\(2\\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{6}{7}\\). Changed each mixed number by adding its whole part to its numerator, so \\(1\\frac{3}{7}\\) and \\(2\\frac{2}{7}\\) became \\(\\frac{4}{7}\\), and \\(9 × \\frac{4}{7} − 4 × \\frac{4}{7} = \\frac{36}{7} − \\frac{16}{7} = \\frac{20}{7} = 2\\frac{6}{7}\\). Wholes are sevenths: \\(1\\frac{3}{7} = \\frac{10}{7}\\) and \\(2\\frac{2}{7} = \\frac{16}{7}\\).",
        "misconceptionId": "G7-OTHER:r10-A"
      },
      {
        "text": "\\(2\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{5}{7}\\). Left out both whole parts and multiplied only the fractions, \\(9 × \\frac{3}{7} = \\frac{27}{7}\\) and \\(4 × \\frac{2}{7} = \\frac{8}{7}\\), so \\(\\frac{27}{7} − \\frac{8}{7} = \\frac{19}{7} = 2\\frac{5}{7}\\). The wholes count: \\(\\frac{90}{7} − \\frac{64}{7} = \\frac{26}{7} = 3\\frac{5}{7}\\).",
        "misconceptionId": "G7-INCOMPLETE:r10-B"
      },
      {
        "text": "\\(3\\frac{5}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 1\\frac{3}{7} = \\frac{90}{7}\\) and \\(4 × 2\\frac{2}{7} = \\frac{64}{7}\\), so \\(\\frac{90}{7} − \\frac{64}{7} = \\frac{26}{7} = 3\\frac{5}{7}\\)."
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). Added the two products, \\(\\frac{90}{7} + \\frac{64}{7} = \\frac{154}{7} = 22\\), instead of subtracting them. The expression subtracts: \\(\\frac{90}{7} − \\frac{64}{7} = \\frac{26}{7} = 3\\frac{5}{7}\\).",
        "misconceptionId": "G7-OPSWAP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for integer × mixed number and subtracting the results.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r10-A",
        "description": "Chose \\(2\\frac{6}{7}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Changed each mixed number by adding its whole part to its numerator, so \\(1\\frac{3}{7}\\) and \\(2\\frac{2}{7}\\) became \\(\\frac{4}{7}\\), and \\(9 × \\frac{4}{7} − 4 × \\frac{4}{7} = \\frac{36}{7} − \\frac{16}{7} = \\frac{20}{7} = 2\\frac{6}{7}\\).",
        "remediation": "Wholes are sevenths: \\(1\\frac{3}{7} = \\frac{10}{7}\\) and \\(2\\frac{2}{7} = \\frac{16}{7}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r10-B",
        "description": "Chose \\(2\\frac{5}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out both whole parts and multiplied only the fractions, \\(9 × \\frac{3}{7} = \\frac{27}{7}\\) and \\(4 × \\frac{2}{7} = \\frac{8}{7}\\), so \\(\\frac{27}{7} − \\frac{8}{7} = \\frac{19}{7} = 2\\frac{5}{7}\\).",
        "remediation": "The wholes count: \\(\\frac{90}{7} − \\frac{64}{7} = \\frac{26}{7} = 3\\frac{5}{7}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r10-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Wrong Operation Substituted — Added the two products, \\(\\frac{90}{7} + \\frac{64}{7} = \\frac{154}{7} = 22\\), instead of subtracting them.",
        "remediation": "The expression subtracts: \\(\\frac{90}{7} − \\frac{64}{7} = \\frac{26}{7} = 3\\frac{5}{7}\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which decimal equals \\(\\frac{39}{12}\\)?",
    "options": [
      {
        "text": "\\(3.2525\\)… (\\(25\\) repeating)",
        "correct": false,
        "feedback": "Chose \\(3.2525\\)… (\\(25\\) repeating). Saw the factor \\(3\\) in \\(12\\), decided the decimal must recur and repeated the digits \\(25\\). But \\(\\frac{39}{12} = \\frac{13}{4}\\), and \\(10 ÷ 4 = 2\\) remainder \\(2\\) and \\(20 ÷ 4 = 5\\) remainder \\(0\\), so it ends.",
        "misconceptionId": "G7-RECUR:r11-A"
      },
      {
        "text": "\\(3.25\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{39}{12} = \\frac{13}{4}\\) (divide both by \\(3\\)), and \\(13 ÷ 4 = 3\\) remainder \\(1\\), \\(10 ÷ 4 = 2\\) remainder \\(2\\), \\(20 ÷ 4 = 5\\) remainder \\(0\\), so \\(3.25\\)."
      },
      {
        "text": "\\(3.3\\)",
        "correct": false,
        "feedback": "Chose \\(3.3\\). Divided \\(39 ÷ 12 = 3\\) remainder \\(3\\) and wrote the remainder after the point. The remainder is \\(3\\) twelfths: \\(\\frac{3}{12} = \\frac{1}{4} = 0.25\\), so the decimal is \\(3.25\\).",
        "misconceptionId": "G7-MIXED:r11-C"
      },
      {
        "text": "\\(3.75\\)",
        "correct": false,
        "feedback": "Chose \\(3.75\\). Split \\(39\\) as \\(3\\) and \\(9\\), then added \\(\\frac{9}{12} = \\frac{3}{4} = 0.75\\) to \\(3\\). But \\(3 × 12 = 36\\) and \\(39 − 36 = 3\\), so the fraction part is \\(\\frac{3}{12}\\), not \\(\\frac{9}{12}\\).",
        "misconceptionId": "G7-OTHER:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a fraction that simplifies to a terminating decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:r11-A",
        "description": "Chose \\(3.2525\\)… (\\(25\\) repeating)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Saw the factor \\(3\\) in \\(12\\), decided the decimal must recur and repeated the digits \\(25\\).",
        "remediation": "But \\(\\frac{39}{12} = \\frac{13}{4}\\), and \\(10 ÷ 4 = 2\\) remainder \\(2\\) and \\(20 ÷ 4 = 5\\) remainder \\(0\\), so it ends."
      },
      {
        "misconceptionId": "G7-MIXED:r11-C",
        "description": "Chose \\(3.3\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(39 ÷ 12 = 3\\) remainder \\(3\\) and wrote the remainder after the point.",
        "remediation": "The remainder is \\(3\\) twelfths: \\(\\frac{3}{12} = \\frac{1}{4} = 0.25\\), so the decimal is \\(3.25\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r11-D",
        "description": "Chose \\(3.75\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Split \\(39\\) as \\(3\\) and \\(9\\), then added \\(\\frac{9}{12} = \\frac{3}{4} = 0.75\\) to \\(3\\).",
        "remediation": "But \\(3 × 12 = 36\\) and \\(39 − 36 = 3\\), so the fraction part is \\(\\frac{3}{12}\\), not \\(\\frac{9}{12}\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(9 × \\frac{11}{12} + 15 × \\frac{11}{12}\\).",
    "options": [
      {
        "text": "\\(23\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(23\\frac{1}{4}\\). Multiplied only the first term by \\(\\frac{11}{12}\\) and left the \\(15\\) alone: \\(9 × \\frac{11}{12} = \\frac{99}{12} = \\frac{33}{4}\\), then \\(\\frac{33}{4} + 15 = \\frac{93}{4} = 23\\frac{1}{4}\\). Both terms have \\(\\frac{11}{12}\\): \\(24 × \\frac{11}{12} = 22\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-A"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Added \\(9\\) and \\(15\\) and left out the fraction: \\(9 + 15 = 24\\). The sum must be multiplied by \\(\\frac{11}{12}\\): \\(24 × \\frac{11}{12} = 22\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-B"
      },
      {
        "text": "\\(264\\)",
        "correct": false,
        "feedback": "Chose \\(264\\). Multiplied \\(24\\) by the numerator \\(11\\) only and forgot to divide by \\(12\\): \\(24 × 11 = 264\\). Dividing by the denominator as well: \\(24 × \\frac{11}{12} = 22\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-C"
      },
      {
        "text": "\\(22\\)",
        "correct": true,
        "feedback": "Correct. Take out \\(\\frac{11}{12}\\): \\((9 + 15) × \\frac{11}{12} = 24 × \\frac{11}{12} = \\frac{264}{12} = 22\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the distributive law with fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r12-A",
        "description": "Chose \\(23\\frac{1}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the first term by \\(\\frac{11}{12}\\) and left the \\(15\\) alone: \\(9 × \\frac{11}{12} = \\frac{99}{12} = \\frac{33}{4}\\), then \\(\\frac{33}{4} + 15 = \\frac{93}{4} = 23\\frac{1}{4}\\).",
        "remediation": "Both terms have \\(\\frac{11}{12}\\): \\(24 × \\frac{11}{12} = 22\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r12-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(9\\) and \\(15\\) and left out the fraction: \\(9 + 15 = 24\\).",
        "remediation": "The sum must be multiplied by \\(\\frac{11}{12}\\): \\(24 × \\frac{11}{12} = 22\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r12-C",
        "description": "Chose \\(264\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(24\\) by the numerator \\(11\\) only and forgot to divide by \\(12\\): \\(24 × 11 = 264\\).",
        "remediation": "Dividing by the denominator as well: \\(24 × \\frac{11}{12} = 22\\)."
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
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Equivalent fractions, mixed numbers and rational numbers, comparing and ordering, recurring decimals, adding and subtracting, multiplying, and dividing fractions with the laws and order of operations — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from an answer to the number it came from, finding every number that fits a condition, judging whether a statement holds for any such number, and finding the first wrong step in someone's working. Many join two, so write your working before you choose. It is untimed. In this chapter a fraction is written with a slash, like 3/4, a mixed number like 2 1/4, and a negative number with a minus sign, like −3/4. A recurring decimal is written like 0.333… (3 repeating). Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
