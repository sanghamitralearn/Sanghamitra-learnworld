// Fractions — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-fractions-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch4FractionsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-4-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 2;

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
    "question": "A bar has \\(7\\) equal parts; \\(5\\) are not shaded. Which fraction is shaded?",
    "options": [
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7}\\). Wrote the unshaded parts over \\(7\\), which names the part that is not shaded. The shaded parts are \\(7 − 5 = 2\\), so \\(\\frac{2}{7}\\).",
        "misconceptionId": "G6-FRACWHOLE:w1-A"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Subtracted \\(7 − 5 = 2\\) for the shaded parts, then wrote them over the \\(5\\) unshaded parts instead of all \\(7\\) parts. The bottom number counts every part: \\(\\frac{2}{7}\\).",
        "misconceptionId": "G6-FRACWHOLE:w1-B"
      },
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": true,
        "feedback": "Correct. The shaded parts are \\(7 − 5 = 2\\), out of \\(7\\) equal parts: \\(\\frac{2}{7}\\)."
      },
      {
        "text": "\\(\\frac{5}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2}\\). Wrote the unshaded parts over the shaded parts, \\(5\\) over \\(7 − 5 = 2\\), which compares the two groups. The bottom number counts all \\(7\\) parts: \\(\\frac{2}{7}\\).",
        "misconceptionId": "G6-FRACWHOLE:w1-D"
      }
    ],
    "retryHint": "Count the shaded parts, and count all the equal parts.",
    "backward": "No Stage 6 objective covers naming the parts of a fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACWHOLE:w1-A",
        "description": "Chose \\(\\frac{5}{7}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the unshaded parts over \\(7\\), which names the part that is not shaded.",
        "remediation": "The shaded parts are \\(7 − 5 = 2\\), so \\(\\frac{2}{7}\\)."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:w1-B",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Subtracted \\(7 − 5 = 2\\) for the shaded parts, then wrote them over the \\(5\\) unshaded parts instead of all \\(7\\) parts.",
        "remediation": "The bottom number counts every part: \\(\\frac{2}{7}\\)."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:w1-D",
        "description": "Chose \\(\\frac{5}{2}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the unshaded parts over the shaded parts, \\(5\\) over \\(7 − 5 = 2\\), which compares the two groups.",
        "remediation": "The bottom number counts all \\(7\\) parts: \\(\\frac{2}{7}\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "☐ + \\(\\frac{1}{9} = \\frac{5}{9}\\). What is ☐?",
    "options": [
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": true,
        "feedback": "Correct. ☐ is what is left when \\(\\frac{1}{9}\\) is taken from \\(\\frac{5}{9}\\): \\(\\frac{5}{9} − \\frac{1}{9} = \\frac{4}{9}\\), and \\(\\frac{4}{9} + \\frac{1}{9} = \\frac{5}{9}\\)."
      },
      {
        "text": "\\(\\frac{4}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{8}\\). Subtracted \\(1\\) from the top and from the bottom, \\(5 − 1 = 4\\) and \\(9 − 1 = 8\\). The parts stay ninths, so only the top changes: \\(\\frac{4}{9}\\).",
        "misconceptionId": "G6-FRACQTY:w2-B"
      },
      {
        "text": "\\(\\frac{6}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{9}\\). Added \\(\\frac{1}{9}\\) to \\(\\frac{5}{9}\\), \\(5 + 1 = 6\\), instead of finding what must be added. Take \\(1\\) away from \\(5\\): \\(5 − 1 = 4\\), so ☐ = \\(\\frac{4}{9}\\).",
        "misconceptionId": "G6-WRONGOP:w2-C"
      },
      {
        "text": "\\(\\frac{4}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{18}\\). Subtracted the tops, \\(5 − 1 = 4\\), but added the bottoms, \\(9 + 9 = 18\\). The bottom stays \\(9\\) because the parts are ninths: \\(\\frac{4}{9}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:w2-D"
      }
    ],
    "retryHint": "Ask yourself: \\(1\\) ninth plus how many ninths makes \\(5\\) ninths?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACQTY:w2-B",
        "description": "Chose \\(\\frac{4}{8}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Subtracted \\(1\\) from the top and from the bottom, \\(5 − 1 = 4\\) and \\(9 − 1 = 8\\).",
        "remediation": "The parts stay ninths, so only the top changes: \\(\\frac{4}{9}\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w2-C",
        "description": "Chose \\(\\frac{6}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(\\frac{1}{9}\\) to \\(\\frac{5}{9}\\), \\(5 + 1 = 6\\), instead of finding what must be added.",
        "remediation": "Take \\(1\\) away from \\(5\\): \\(5 − 1 = 4\\), so ☐ = \\(\\frac{4}{9}\\)."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:w2-D",
        "description": "Chose \\(\\frac{4}{18}\\)",
        "rootCause": "Denominators Added Like Numerators — Subtracted the tops, \\(5 − 1 = 4\\), but added the bottoms, \\(9 + 9 = 18\\).",
        "remediation": "The bottom stays \\(9\\) because the parts are ninths: \\(\\frac{4}{9}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "How many twelfths equal \\(\\frac{1}{4}\\)?",
    "options": [
      {
        "text": "\\(1\\) twelfth",
        "correct": false,
        "feedback": "Chose \\(1\\) twelfth. Kept the top \\(1\\) and changed only the bottom to \\(12\\), but the top must be multiplied too: \\(4 × 3 = 12\\), so \\(1 × 3 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(9\\) twelfths",
        "correct": false,
        "feedback": "Chose \\(9\\) twelfths. Added to the top the \\(8\\) that the bottom grew by \\((12 − 4 = 8)\\): \\(1 + 8 = 9\\). Multiply instead: \\(1 × 3 = 3\\).",
        "misconceptionId": "G6-WRONGOP:w3-B"
      },
      {
        "text": "\\(4\\) twelfths",
        "correct": false,
        "feedback": "Chose \\(4\\) twelfths. Took the \\(4\\) from the bottom of \\(\\frac{1}{4}\\) as the new top, but the top starts as \\(1\\) and is multiplied by \\(3\\): \\(1 × 3 = 3\\).",
        "misconceptionId": "G6-OTHER:w3-C"
      },
      {
        "text": "\\(3\\) twelfths",
        "correct": true,
        "feedback": "Correct. \\(4 × 3 = 12\\), so multiply the top by \\(3\\) as well: \\(1 × 3 = 3\\), so \\(\\frac{1}{4} = \\frac{3}{12}\\)."
      }
    ],
    "retryHint": "Find what number the \\(4\\) is multiplied by to reach \\(12\\), then do the same to the \\(1\\).",
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w3-A",
        "description": "Chose \\(1\\) twelfth",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Kept the top \\(1\\) and changed only the bottom to \\(12\\), but the top must be multiplied too: \\(4 × 3 = 12\\), so \\(1 × 3 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:w3-B",
        "description": "Chose \\(9\\) twelfths",
        "rootCause": "Wrong Operation Substituted — Added to the top the \\(8\\) that the bottom grew by \\((12 − 4 = 8)\\): \\(1 + 8 = 9\\).",
        "remediation": "Multiply instead: \\(1 × 3 = 3\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w3-C",
        "description": "Chose \\(4\\) twelfths",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the \\(4\\) from the bottom of \\(\\frac{1}{4}\\) as the new top, but the top starts as \\(1\\) and is multiplied by \\(3\\): \\(1 × 3 = 3\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "\\(40\\) marbles are packed into \\(8\\) equal bags. How many marbles in \\(3\\) bags?",
    "options": [
      {
        "text": "\\(5\\) marbles",
        "correct": false,
        "feedback": "Chose \\(5\\) marbles. Divided the \\(40\\) marbles by the \\(8\\) bags and stopped: \\(40 ÷ 8 = 5\\) marbles is one bag, not \\(3\\) bags. \\(5 × 3 = 15\\).",
        "misconceptionId": "G6-OTHER:w4-A"
      },
      {
        "text": "\\(15\\) marbles",
        "correct": true,
        "feedback": "Correct. \\(40 ÷ 8 = 5\\) marbles in one bag, so \\(3\\) bags hold \\(5 × 3 = 15\\) marbles."
      },
      {
        "text": "\\(20\\) marbles",
        "correct": false,
        "feedback": "Chose \\(20\\) marbles. Took \\(4\\) bags, one bag too many: \\(5 × 4 = 20\\) marbles, but the question asks about \\(3\\) bags. \\(5 × 3 = 15\\).",
        "misconceptionId": "G6-WRONGQ:w4-C"
      },
      {
        "text": "\\(24\\) marbles",
        "correct": false,
        "feedback": "Chose \\(24\\) marbles. Multiplied the \\(8\\) bags by the \\(3\\) bags: \\(8 × 3 = 24\\), which ignores the \\(40\\) marbles altogether. One bag holds \\(40 ÷ 8 = 5\\), so \\(3\\) bags hold \\(15\\).",
        "misconceptionId": "G6-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "Think about what one bag holds, and how many bags the question asks about.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w4-A",
        "description": "Chose \\(5\\) marbles",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided the \\(40\\) marbles by the \\(8\\) bags and stopped: \\(40 ÷ 8 = 5\\) marbles is one bag, not \\(3\\) bags.",
        "remediation": "\\(5 × 3 = 15\\)."
      },
      {
        "misconceptionId": "G6-WRONGQ:w4-C",
        "description": "Chose \\(20\\) marbles",
        "rootCause": "Wrong Value Reported — Took \\(4\\) bags, one bag too many: \\(5 × 4 = 20\\) marbles, but the question asks about \\(3\\) bags.",
        "remediation": "\\(5 × 3 = 15\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w4-D",
        "description": "Chose \\(24\\) marbles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(8\\) bags by the \\(3\\) bags: \\(8 × 3 = 24\\), which ignores the \\(40\\) marbles altogether.",
        "remediation": "One bag holds \\(40 ÷ 8 = 5\\), so \\(3\\) bags hold \\(15\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "On a line cut in elevenths, which is further right: \\(\\frac{8}{11}\\) or \\(\\frac{5}{11}\\)?",
    "options": [
      {
        "text": "\\(\\frac{13}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{11}\\). Added the tops, \\(8 + 5 = 13\\), instead of comparing them; the one further right has the bigger top, \\(\\frac{8}{11}\\).",
        "misconceptionId": "G6-WRONGOP:w5-A"
      },
      {
        "text": "\\(\\frac{5}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{11}\\). Picked the fraction with the smaller top, which sits nearer \\(0\\); the bigger top, \\(8\\), sits further right.",
        "misconceptionId": "G6-COMPARE:w5-B"
      },
      {
        "text": "\\(\\frac{3}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{11}\\). Subtracted the tops, \\(8 − 5 = 3\\), to find the gap between them instead of naming the one further right.",
        "misconceptionId": "G6-WRONGOP:w5-C"
      },
      {
        "text": "\\(\\frac{8}{11}\\)",
        "correct": true,
        "feedback": "Correct. Both are counted in elevenths from \\(0\\), and \\(8\\) steps go further than \\(5\\) steps: \\(8 &gt; 5\\)."
      }
    ],
    "retryHint": "Count the steps from \\(0\\) to each fraction; the bigger count lands further right.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w5-A",
        "description": "Chose \\(\\frac{13}{11}\\)",
        "rootCause": "Wrong Operation Substituted — Added the tops, \\(8 + 5 = 13\\), instead of comparing them; the one further right has the bigger top, \\(\\frac{8}{11}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-B",
        "description": "Chose \\(\\frac{5}{11}\\)",
        "rootCause": "Values Not Actually Compared — Picked the fraction with the smaller top, which sits nearer \\(0\\); the bigger top, \\(8\\), sits further right.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-WRONGOP:w5-C",
        "description": "Chose \\(\\frac{3}{11}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the tops, \\(8 − 5 = 3\\), to find the gap between them instead of naming the one further right.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Which list names every mark between \\(0\\) and \\(1\\) on a line cut in sixths?",
    "options": [
      {
        "text": "\\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{3}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{3}{6}\\). Counted marks up to \\(\\frac{3}{6}\\), the halfway mark, and stopped there, so \\(\\frac{4}{6}\\) and \\(\\frac{5}{6}\\) are missing.",
        "misconceptionId": "G6-FRACLINE:w6-A"
      },
      {
        "text": "\\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{4}{6}\\), \\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{4}{6}\\), \\(\\frac{5}{6}\\). Left out \\(\\frac{3}{6}\\) because \\(\\frac{3}{6} = \\frac{1}{2}\\) looks like a different fraction, but it is still a mark on the line.",
        "misconceptionId": "G6-FRACLINE:w6-B"
      },
      {
        "text": "\\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{3}{6}\\), \\(\\frac{4}{6}\\), \\(\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. The marks are \\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{3}{6}\\), \\(\\frac{4}{6}\\), \\(\\frac{5}{6}\\), and \\(\\frac{6}{6} = 1\\) is the end."
      },
      {
        "text": "\\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{3}{6}\\), \\(\\frac{4}{6}\\), \\(\\frac{5}{6}\\), \\(\\frac{6}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{3}{6}\\), \\(\\frac{4}{6}\\), \\(\\frac{5}{6}\\), \\(\\frac{6}{6}\\). Counted on to \\(\\frac{6}{6}\\), but \\(\\frac{6}{6} = 1\\) is the end of the line, not a mark between \\(0\\) and \\(1\\).",
        "misconceptionId": "G6-FRACLINE:w6-D"
      }
    ],
    "retryHint": "Count the equal parts between \\(0\\) and the end of the line.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACLINE:w6-A",
        "description": "Chose \\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{3}{6}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted marks up to \\(\\frac{3}{6}\\), the halfway mark, and stopped there, so \\(\\frac{4}{6}\\) and \\(\\frac{5}{6}\\) are missing.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      },
      {
        "misconceptionId": "G6-FRACLINE:w6-B",
        "description": "Chose \\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{4}{6}\\), \\(\\frac{5}{6}\\)",
        "rootCause": "Number Line Steps Miscounted — Left out \\(\\frac{3}{6}\\) because \\(\\frac{3}{6} = \\frac{1}{2}\\) looks like a different fraction, but it is still a mark on the line.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      },
      {
        "misconceptionId": "G6-FRACLINE:w6-D",
        "description": "Chose \\(\\frac{1}{6}\\), \\(\\frac{2}{6}\\), \\(\\frac{3}{6}\\), \\(\\frac{4}{6}\\), \\(\\frac{5}{6}\\), \\(\\frac{6}{6}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted on to \\(\\frac{6}{6}\\), but \\(\\frac{6}{6} = 1\\) is the end of the line, not a mark between \\(0\\) and \\(1\\).",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which number divides both \\(14\\) and \\(20\\)?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(14 ÷ 2 = 7\\) and \\(20 ÷ 2 = 10\\), and both come out whole."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Tested \\(7\\) on the \\(14\\) only \\((14 ÷ 7 = 2)\\) and stopped, but \\(7\\) does not divide \\(20\\).",
        "misconceptionId": "G6-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Tested \\(4\\) on the \\(20\\) only \\((20 ÷ 4 = 5)\\) and stopped, but \\(14 ÷ 4\\) does not come out whole.",
        "misconceptionId": "G6-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Tested \\(10\\) on the \\(20\\) only \\((20 ÷ 10 = 2)\\) and stopped, but \\(10\\) does not divide \\(14\\).",
        "misconceptionId": "G6-INCOMPLETE:w7-D"
      }
    ],
    "retryHint": "Test \\(14\\) and \\(20\\) one number at a time.",
    "backward": "Factors of two-digit numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w7-B",
        "description": "Chose \\(7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested \\(7\\) on the \\(14\\) only \\((14 ÷ 7 = 2)\\) and stopped, but \\(7\\) does not divide \\(20\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w7-C",
        "description": "Chose \\(4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested \\(4\\) on the \\(20\\) only \\((20 ÷ 4 = 5)\\) and stopped, but \\(14 ÷ 4\\) does not come out whole.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w7-D",
        "description": "Chose \\(10\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested \\(10\\) on the \\(20\\) only \\((20 ÷ 10 = 2)\\) and stopped, but \\(10\\) does not divide \\(14\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "What is \\(\\frac{2}{10} + \\frac{2}{10} + \\frac{2}{10}\\)?",
    "options": [
      {
        "text": "\\(\\frac{6}{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{30}\\). Added the tops and the bottoms: \\(2 + 2 + 2 = 6\\) and \\(10 + 10 + 10 = 30\\), but the size of each part stays tenths. Only the tops are added: \\(\\frac{6}{10}\\).",
        "misconceptionId": "G6-UNEQUAL:w8-A"
      },
      {
        "text": "\\(\\frac{6}{10}\\)",
        "correct": true,
        "feedback": "Correct. The parts are all tenths, so add the tops only: \\(2 + 2 + 2 = 6\\), giving \\(\\frac{6}{10}\\)."
      },
      {
        "text": "\\(\\frac{2}{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{30}\\). Added the bottoms, \\(10 + 10 + 10 = 30\\), and kept one top, but there are \\(3\\) copies of \\(2\\) tenths. Only the tops are added: \\(\\frac{6}{10}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:w8-C"
      },
      {
        "text": "\\(\\frac{4}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{10}\\). Counted two copies of \\(\\frac{2}{10}\\) instead of three: \\(\\frac{2}{10} + \\frac{2}{10} = \\frac{4}{10}\\), so one copy is missing. \\(\\frac{2}{10} + \\frac{2}{10} + \\frac{2}{10} = \\frac{6}{10}\\).",
        "misconceptionId": "G6-WRONGOP:w8-D"
      }
    ],
    "retryHint": "Count how many copies of the fraction there are; the size of each part stays the same, so only the number of parts changes.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNEQUAL:w8-A",
        "description": "Chose \\(\\frac{6}{30}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Added the tops and the bottoms: \\(2 + 2 + 2 = 6\\) and \\(10 + 10 + 10 = 30\\), but the size of each part stays tenths.",
        "remediation": "Only the tops are added: \\(\\frac{6}{10}\\)."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:w8-C",
        "description": "Chose \\(\\frac{2}{30}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the bottoms, \\(10 + 10 + 10 = 30\\), and kept one top, but there are \\(3\\) copies of \\(2\\) tenths.",
        "remediation": "Only the tops are added: \\(\\frac{6}{10}\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w8-D",
        "description": "Chose \\(\\frac{4}{10}\\)",
        "rootCause": "Wrong Operation Substituted — Counted two copies of \\(\\frac{2}{10}\\) instead of three: \\(\\frac{2}{10} + \\frac{2}{10} = \\frac{4}{10}\\), so one copy is missing.",
        "remediation": "\\(\\frac{2}{10} + \\frac{2}{10} + \\frac{2}{10} = \\frac{6}{10}\\)."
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
    "question": "Write \\(\\frac{17}{7}\\) as a mixed number (a whole number and a fraction).",
    "options": [
      {
        "text": "\\(3\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{2}{7}\\). Swapped the whole number and the remainder: \\(7 × 2 = 14\\) and \\(17 − 14 = 3\\), so there are \\(2\\) wholes and \\(3\\) sevenths, but this wrote \\(3\\) wholes and \\(2\\) sevenths.",
        "misconceptionId": "G6-MIXED:d1-A"
      },
      {
        "text": "\\(3\\frac{4}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{4}{7}\\). Rounded the wholes up to \\(3\\), since \\(3 × 7 = 21\\) is more than \\(17\\), and wrote the \\(4\\) sevenths it overshoots by: \\(21 − 17 = 4\\). But \\(3\\) wholes is already more than \\(\\frac{17}{7}\\).",
        "misconceptionId": "G6-FRACWHOLE:d1-B"
      },
      {
        "text": "\\(2\\frac{3}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 2 = 14\\) and \\(17 − 14 = 3\\), so \\(\\frac{17}{7} = 2\\frac{3}{7}\\)."
      },
      {
        "text": "\\(2\\frac{7}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{7}{3}\\). Wrote the fraction part upside down: \\(7 × 2 = 14\\) and \\(17 − 14 = 3\\) sevenths are left, which is \\(\\frac{3}{7}\\), not \\(\\frac{7}{3}\\).",
        "misconceptionId": "G6-FRACFLIP:d1-D"
      }
    ],
    "backward": "Changing an improper fraction to a mixed number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MIXED:d1-A",
        "description": "Chose \\(3\\frac{2}{7}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Swapped the whole number and the remainder: \\(7 × 2 = 14\\) and \\(17 − 14 = 3\\), so there are \\(2\\) wholes and \\(3\\) sevenths, but this wrote \\(3\\) wholes and \\(2\\) sevenths.",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:d1-B",
        "description": "Chose \\(3\\frac{4}{7}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Rounded the wholes up to \\(3\\), since \\(3 × 7 = 21\\) is more than \\(17\\), and wrote the \\(4\\) sevenths it overshoots by: \\(21 − 17 = 4\\).",
        "remediation": "But \\(3\\) wholes is already more than \\(\\frac{17}{7}\\)."
      },
      {
        "misconceptionId": "G6-FRACFLIP:d1-D",
        "description": "Chose \\(2\\frac{7}{3}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Wrote the fraction part upside down: \\(7 × 2 = 14\\) and \\(17 − 14 = 3\\) sevenths are left, which is \\(\\frac{3}{7}\\), not \\(\\frac{7}{3}\\).",
        "remediation": "To divide by a fraction, keep the first fraction and multiply by the reciprocal of the divisor: 3/4 ÷ 2/3 = 3/4 × 3/2."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Work out \\(\\frac{1}{2} + \\frac{1}{3}\\).",
    "options": [
      {
        "text": "\\(\\frac{2}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{6}\\). Changed both bottoms to \\(6\\) but left both tops as \\(1\\), so \\(\\frac{1}{6} + \\frac{1}{6} = \\frac{2}{6}\\). The tops change too: \\(\\frac{1}{2} = \\frac{3}{6}\\) and \\(\\frac{1}{3} = \\frac{2}{6}\\), so the sum is \\(\\frac{5}{6}\\).",
        "misconceptionId": "G6-OTHER:d2-A"
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(6\\) (Ch3): \\(\\frac{1}{2} = \\frac{3}{6}\\) and \\(\\frac{1}{3} = \\frac{2}{6}\\), so \\(\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}\\)."
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Added the tops, \\(1 + 1 = 2\\), and the bottoms, \\(2 + 3 = 5\\), which ignores the size of the parts. In sixths \\(\\frac{1}{2} = \\frac{3}{6}\\) and \\(\\frac{1}{3} = \\frac{2}{6}\\), so \\(\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}\\).",
        "misconceptionId": "G6-UNEQUAL:d2-C"
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\). Multiplied the fractions, \\(\\frac{1}{2} × \\frac{1}{3} = \\frac{1}{6}\\), instead of adding. Adding in sixths gives \\(\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}\\).",
        "misconceptionId": "G6-OPSWAP:d2-D"
      }
    ],
    "backward": "Ch3 lowest common multiple gives the common denominator; adding unlike fractions has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d2-A",
        "description": "Chose \\(\\frac{2}{6}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Changed both bottoms to \\(6\\) but left both tops as \\(1\\), so \\(\\frac{1}{6} + \\frac{1}{6} = \\frac{2}{6}\\).",
        "remediation": "The tops change too: \\(\\frac{1}{2} = \\frac{3}{6}\\) and \\(\\frac{1}{3} = \\frac{2}{6}\\), so the sum is \\(\\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G6-UNEQUAL:d2-C",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Added the tops, \\(1 + 1 = 2\\), and the bottoms, \\(2 + 3 = 5\\), which ignores the size of the parts.",
        "remediation": "In sixths \\(\\frac{1}{2} = \\frac{3}{6}\\) and \\(\\frac{1}{3} = \\frac{2}{6}\\), so \\(\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d2-D",
        "description": "Chose \\(\\frac{1}{6}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the fractions, \\(\\frac{1}{2} × \\frac{1}{3} = \\frac{1}{6}\\), instead of adding.",
        "remediation": "Adding in sixths gives \\(\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which of these fractions is in lowest form?",
    "options": [
      {
        "text": "\\(\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\). Tried only \\(2\\) as a common factor, found that \\(9\\) is odd, and stopped; but \\(3\\) divides both: \\(9 ÷ 3 = 3\\) and \\(12 ÷ 3 = 4\\), so \\(\\frac{9}{12} = \\frac{3}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(\\frac{8}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{10}\\). Checked only whether \\(8\\) divides \\(10\\), which it does not, and stopped; but \\(2\\) divides both: \\(8 ÷ 2 = 4\\) and \\(10 ÷ 2 = 5\\), so \\(\\frac{8}{10} = \\frac{4}{5}\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(\\frac{6}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{10}\\). Tried only \\(3\\) as a common factor, found that \\(3\\) does not divide \\(10\\), and stopped; but \\(2\\) divides both: \\(6 ÷ 2 = 3\\) and \\(10 ÷ 2 = 5\\), so \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(\\frac{11}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(11\\) is only divisible by \\(1\\) and \\(11\\), and \\(11\\) does not divide \\(12\\), so no number above \\(1\\) divides both."
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d3-A",
        "description": "Chose \\(\\frac{9}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried only \\(2\\) as a common factor, found that \\(9\\) is odd, and stopped; but \\(3\\) divides both: \\(9 ÷ 3 = 3\\) and \\(12 ÷ 3 = 4\\), so \\(\\frac{9}{12} = \\frac{3}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-B",
        "description": "Chose \\(\\frac{8}{10}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only whether \\(8\\) divides \\(10\\), which it does not, and stopped; but \\(2\\) divides both: \\(8 ÷ 2 = 4\\) and \\(10 ÷ 2 = 5\\), so \\(\\frac{8}{10} = \\frac{4}{5}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-C",
        "description": "Chose \\(\\frac{6}{10}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tried only \\(3\\) as a common factor, found that \\(3\\) does not divide \\(10\\), and stopped; but \\(2\\) divides both: \\(6 ÷ 2 = 3\\) and \\(10 ÷ 2 = 5\\), so \\(\\frac{6}{10} = \\frac{3}{5}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Work out \\(\\frac{3}{5} × \\frac{1}{2}\\).",
    "options": [
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 1 = 3\\) on top and \\(5 × 2 = 10\\) below, so \\(\\frac{3}{5} × \\frac{1}{2} = \\frac{3}{10}\\)."
      },
      {
        "text": "\\(\\frac{4}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{7}\\). Added the tops and the bottoms: \\(3 + 1 = 4\\) on top and \\(5 + 2 = 7\\) below, which is not a product. Multiplying uses \\(3 × 1\\) on top and \\(5 × 2\\) below.",
        "misconceptionId": "G6-FRACBOTTOMS:d4-B"
      },
      {
        "text": "\\(\\frac{6}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{5}\\). Turned the \\(\\frac{1}{2}\\) upside down and multiplied: \\(\\frac{3}{5} × \\frac{2}{1} = \\frac{6}{5}\\), which is dividing by \\(\\frac{1}{2}\\). For a product, \\(\\frac{3}{5} × \\frac{1}{2} = \\frac{3}{10}\\).",
        "misconceptionId": "G6-FRACFLIP:d4-C"
      },
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{7}\\). Multiplied the tops, \\(3 × 1 = 3\\), but added the bottoms, \\(5 + 2 = 7\\). Both must be multiplied: \\(5 × 2 = 10\\), so \\(\\frac{3}{10}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:d4-B",
        "description": "Chose \\(\\frac{4}{7}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms: \\(3 + 1 = 4\\) on top and \\(5 + 2 = 7\\) below, which is not a product.",
        "remediation": "Multiplying uses \\(3 × 1\\) on top and \\(5 × 2\\) below."
      },
      {
        "misconceptionId": "G6-FRACFLIP:d4-C",
        "description": "Chose \\(\\frac{6}{5}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned the \\(\\frac{1}{2}\\) upside down and multiplied: \\(\\frac{3}{5} × \\frac{2}{1} = \\frac{6}{5}\\), which is dividing by \\(\\frac{1}{2}\\).",
        "remediation": "For a product, \\(\\frac{3}{5} × \\frac{1}{2} = \\frac{3}{10}\\)."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d4-D",
        "description": "Chose \\(\\frac{3}{7}\\)",
        "rootCause": "Denominators Added Like Numerators — Multiplied the tops, \\(3 × 1 = 3\\), but added the bottoms, \\(5 + 2 = 7\\).",
        "remediation": "Both must be multiplied: \\(5 × 2 = 10\\), so \\(\\frac{3}{10}\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which is larger, \\(\\frac{3}{4}\\) or \\(\\frac{5}{6}\\)?",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\) is larger",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\) is larger. Took quarters as the bigger parts because \\(4 &lt; 6\\) and ignored how many parts each fraction has; over \\(12\\), \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\), so \\(\\frac{5}{6}\\) is larger.",
        "misconceptionId": "G6-INCOMPLETE:d5-A"
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Counted the parts missing from a whole, one in each (\\(4 − 3 = 1\\) and \\(6 − 5 = 1\\)), and called them equal, but sixths are smaller parts than quarters: \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "misconceptionId": "G6-COMPARE:d5-B"
      },
      {
        "text": "\\(\\frac{5}{6}\\) is larger",
        "correct": true,
        "feedback": "Correct. Over \\(12\\): \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\), and \\(\\frac{10}{12} &gt; \\frac{9}{12}\\), so \\(\\frac{5}{6}\\) is larger."
      },
      {
        "text": "They cannot be compared",
        "correct": false,
        "feedback": "Chose They cannot be compared. Stopped because the bottoms \\(4\\) and \\(6\\) differ, but both can be rewritten over \\(12\\): \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d5-D"
      }
    ],
    "backward": "6Nn7 gives the common multiple \\(12\\) used as the common denominator; comparing the unrelated denominators \\(4\\) and \\(6\\) goes beyond 6Nn21, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d5-A",
        "description": "Chose \\(\\frac{3}{4}\\) is larger",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took quarters as the bigger parts because \\(4 &lt; 6\\) and ignored how many parts each fraction has; over \\(12\\), \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\), so \\(\\frac{5}{6}\\) is larger.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-B",
        "description": "Chose They are equal",
        "rootCause": "Values Not Actually Compared — Counted the parts missing from a whole, one in each (\\(4 − 3 = 1\\) and \\(6 − 5 = 1\\)), and called them equal, but sixths are smaller parts than quarters: \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d5-D",
        "description": "Chose They cannot be compared",
        "rootCause": "Denominators Added Like Numerators — Stopped because the bottoms \\(4\\) and \\(6\\) differ, but both can be rewritten over \\(12\\): \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is the easiest correct way to work out \\(\\frac{7}{12} × 8\\)?",
    "options": [
      {
        "text": "Multiply \\(7\\) and \\(12\\) by \\(8\\): \\(\\frac{56}{96}\\)",
        "correct": false,
        "feedback": "Chose Multiply \\(7\\) and \\(12\\) by \\(8\\): \\(\\frac{56}{96}\\). Multiplied the whole number into both the numerator and the denominator, which leaves the value unchanged: \\(\\frac{56}{96} = \\frac{7}{12}\\), not \\(\\frac{14}{3}\\).",
        "misconceptionId": "G6-FRACMULT:d6-A"
      },
      {
        "text": "Divide \\(8\\) by \\(12\\), then add \\(7\\): \\(\\frac{23}{3}\\)",
        "correct": false,
        "feedback": "Chose Divide \\(8\\) by \\(12\\), then add \\(7\\): \\(\\frac{23}{3}\\). Divided \\(8\\) by \\(12\\) to get \\(\\frac{2}{3}\\), then added \\(7\\) instead of multiplying by \\(7\\): \\(\\frac{2}{3} + 7 = \\frac{23}{3}\\), but \\(8 ÷ 12 × 7 = \\frac{14}{3}\\).",
        "misconceptionId": "G6-OPSWAP:d6-B"
      },
      {
        "text": "Cancel \\(4\\) from \\(12\\) only: \\(\\frac{7}{3} × 8 = \\frac{56}{3}\\)",
        "correct": false,
        "feedback": "Chose Cancel \\(4\\) from \\(12\\) only: \\(\\frac{7}{3} × 8 = \\frac{56}{3}\\). Cancelled the \\(4\\) from the \\(12\\) but left the \\(8\\) as it was, which makes the answer \\(4\\) times too big; cancelling \\(4\\) from both gives \\(\\frac{7}{3} × 2 = \\frac{14}{3}\\).",
        "misconceptionId": "G6-WRONGOP:d6-C"
      },
      {
        "text": "Cancel \\(4\\) from \\(12\\) and \\(8\\): \\(\\frac{7}{3} × 2 = \\frac{14}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(12\\) and \\(8\\) share the factor \\(4\\), so cancel it first: \\(\\frac{7}{3} × 2 = \\frac{14}{3}\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACMULT:d6-A",
        "description": "Chose Multiply \\(7\\) and \\(12\\) by \\(8\\): \\(\\frac{56}{96}\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Multiplied the whole number into both the numerator and the denominator, which leaves the value unchanged: \\(\\frac{56}{96} = \\frac{7}{12}\\), not \\(\\frac{14}{3}\\).",
        "remediation": "Multiply top by top and bottom by bottom, cancelling a top with a bottom first. Multiplying by a proper fraction makes a number smaller."
      },
      {
        "misconceptionId": "G6-OPSWAP:d6-B",
        "description": "Chose Divide \\(8\\) by \\(12\\), then add \\(7\\): \\(\\frac{23}{3}\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(8\\) by \\(12\\) to get \\(\\frac{2}{3}\\), then added \\(7\\) instead of multiplying by \\(7\\): \\(\\frac{2}{3} + 7 = \\frac{23}{3}\\), but \\(8 ÷ 12 × 7 = \\frac{14}{3}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d6-C",
        "description": "Chose Cancel \\(4\\) from \\(12\\) only: \\(\\frac{7}{3} × 8 = \\frac{56}{3}\\)",
        "rootCause": "Wrong Operation Substituted — Cancelled the \\(4\\) from the \\(12\\) but left the \\(8\\) as it was, which makes the answer \\(4\\) times too big; cancelling \\(4\\) from both gives \\(\\frac{7}{3} × 2 = \\frac{14}{3}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Write \\(4\\frac{1}{7}\\) as an improper fraction (top bigger than bottom).",
    "options": [
      {
        "text": "\\(\\frac{29}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 7 = 28\\) sevenths in the wholes, and \\(28 + 1 = 29\\), so \\(\\frac{29}{7}\\)."
      },
      {
        "text": "\\(\\frac{28}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{28}{7}\\). Multiplied \\(4 × 7 = 28\\) for the wholes and forgot to add the \\(1\\) seventh. \\(28 + 1 = 29\\).",
        "misconceptionId": "G6-FRACMIX:d7-B"
      },
      {
        "text": "\\(\\frac{41}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{41}{7}\\). Joined the \\(4\\) and the \\(1\\) into \\(41\\) on top, which is not a count of sevenths. \\(4 × 7 + 1 = 29\\).",
        "misconceptionId": "G6-OTHER:d7-C"
      },
      {
        "text": "\\(\\frac{11}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{7}\\). Multiplied the whole number by the top, \\(4 × 1 = 4\\), then added the bottom, \\(4 + 7 = 11\\), which mixes up the roles. \\(4 × 7 + 1 = 29\\).",
        "misconceptionId": "G6-FRACMIX:d7-D"
      }
    ],
    "backward": "No Stage 6 objective covers changing a mixed number to an improper fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACMIX:d7-B",
        "description": "Chose \\(\\frac{28}{7}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Multiplied \\(4 × 7 = 28\\) for the wholes and forgot to add the \\(1\\) seventh.",
        "remediation": "\\(28 + 1 = 29\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d7-C",
        "description": "Chose \\(\\frac{41}{7}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Joined the \\(4\\) and the \\(1\\) into \\(41\\) on top, which is not a count of sevenths.",
        "remediation": "\\(4 × 7 + 1 = 29\\)."
      },
      {
        "misconceptionId": "G6-FRACMIX:d7-D",
        "description": "Chose \\(\\frac{11}{7}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Multiplied the whole number by the top, \\(4 × 1 = 4\\), then added the bottom, \\(4 + 7 = 11\\), which mixes up the roles.",
        "remediation": "\\(4 × 7 + 1 = 29\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Work out \\(\\frac{8}{9} − \\frac{2}{3}\\).",
    "options": [
      {
        "text": "\\(\\frac{6}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{6}\\). Subtracted the tops, \\(8 − 2 = 6\\), and the bottoms, \\(9 − 3 = 6\\), which ignores the size of the parts. In ninths \\(\\frac{2}{3} = \\frac{6}{9}\\), so \\(\\frac{8}{9} − \\frac{6}{9} = \\frac{2}{9}\\).",
        "misconceptionId": "G6-UNEQUAL:d8-A"
      },
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(9\\) (Ch3): \\(\\frac{2}{3} = \\frac{6}{9}\\), so \\(\\frac{8}{9} − \\frac{2}{3} = \\frac{8}{9} − \\frac{6}{9} = \\frac{2}{9}\\)."
      },
      {
        "text": "\\(\\frac{6}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{9}\\). Changed only the bottom of \\(\\frac{2}{3}\\) to \\(9\\) and kept the top \\(2\\), so \\(\\frac{8}{9} − \\frac{2}{9} = \\frac{6}{9}\\). The top changes too: \\(\\frac{2}{3} = \\frac{6}{9}\\), so \\(\\frac{8}{9} − \\frac{6}{9} = \\frac{2}{9}\\).",
        "misconceptionId": "G6-INCOMPLETE:d8-C"
      },
      {
        "text": "\\(\\frac{2}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{18}\\). Changed \\(\\frac{2}{3}\\) to \\(\\frac{6}{9}\\) and subtracted the tops, \\(8 − 6 = 2\\), then added the bottoms, \\(9 + 9 = 18\\). Both fractions are ninths, so the bottom stays \\(9\\): \\(\\frac{2}{9}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d8-D"
      }
    ],
    "backward": "Ch3 lowest common multiple gives the common denominator; subtracting unlike fractions has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNEQUAL:d8-A",
        "description": "Chose \\(\\frac{6}{6}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Subtracted the tops, \\(8 − 2 = 6\\), and the bottoms, \\(9 − 3 = 6\\), which ignores the size of the parts.",
        "remediation": "In ninths \\(\\frac{2}{3} = \\frac{6}{9}\\), so \\(\\frac{8}{9} − \\frac{6}{9} = \\frac{2}{9}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d8-C",
        "description": "Chose \\(\\frac{6}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed only the bottom of \\(\\frac{2}{3}\\) to \\(9\\) and kept the top \\(2\\), so \\(\\frac{8}{9} − \\frac{2}{9} = \\frac{6}{9}\\).",
        "remediation": "The top changes too: \\(\\frac{2}{3} = \\frac{6}{9}\\), so \\(\\frac{8}{9} − \\frac{6}{9} = \\frac{2}{9}\\)."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d8-D",
        "description": "Chose \\(\\frac{2}{18}\\)",
        "rootCause": "Denominators Added Like Numerators — Changed \\(\\frac{2}{3}\\) to \\(\\frac{6}{9}\\) and subtracted the tops, \\(8 − 6 = 2\\), then added the bottoms, \\(9 + 9 = 18\\).",
        "remediation": "Both fractions are ninths, so the bottom stays \\(9\\): \\(\\frac{2}{9}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which fraction equals the fractional part of \\(3\\frac{2}{3}\\)?",
    "options": [
      {
        "text": "\\(\\frac{8}{12}\\)",
        "correct": true,
        "feedback": "Correct. The fractional part is \\(\\frac{2}{3}\\). Multiply the top and the bottom by \\(4\\): \\(2 × 4 = 8\\) and \\(3 × 4 = 12\\), so \\(\\frac{2}{3} = \\frac{8}{12}\\)."
      },
      {
        "text": "\\(\\frac{11}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{3}\\). Changed the whole mixed number into thirds \\((3 × 3 + 2 = 11)\\), but the question asks only for the part \\(\\frac{2}{3}\\), which is not \\(\\frac{11}{3}\\).",
        "misconceptionId": "G6-WRONGQ:d9-B"
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Added the whole number \\(3\\) to the top and the bottom of \\(\\frac{2}{3}\\): \\(2 + 3 = 5\\) and \\(3 + 3 = 6\\). Adding changes the size; multiply both by \\(4\\) instead: \\(2 × 4 = 8\\) and \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-EQUIV:d9-C"
      },
      {
        "text": "\\(\\frac{2}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{12}\\). Changed only the bottom of \\(\\frac{2}{3}\\) to \\(12\\) and kept the top \\(2\\), but the top must be multiplied too: \\(2 × 4 = 8\\).",
        "misconceptionId": "G6-INCOMPLETE:d9-D"
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d9-B",
        "description": "Chose \\(\\frac{11}{3}\\)",
        "rootCause": "Wrong Value Reported — Changed the whole mixed number into thirds \\((3 × 3 + 2 = 11)\\), but the question asks only for the part \\(\\frac{2}{3}\\), which is not \\(\\frac{11}{3}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-EQUIV:d9-C",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added the whole number \\(3\\) to the top and the bottom of \\(\\frac{2}{3}\\): \\(2 + 3 = 5\\) and \\(3 + 3 = 6\\).",
        "remediation": "Adding changes the size; multiply both by \\(4\\) instead: \\(2 × 4 = 8\\) and \\(3 × 4 = 12\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d9-D",
        "description": "Chose \\(\\frac{2}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed only the bottom of \\(\\frac{2}{3}\\) to \\(12\\) and kept the top \\(2\\), but the top must be multiplied too: \\(2 × 4 = 8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Work out \\(3 × \\frac{9}{10}\\).",
    "options": [
      {
        "text": "\\(\\frac{9}{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{30}\\). Multiplied the \\(3\\) into the bottom only: \\(10 × 3 = 30\\) and kept \\(9\\) on top, but that makes \\(\\frac{9}{10}\\) smaller instead of \\(3\\) times bigger. \\(3 × \\frac{9}{10} = \\frac{27}{10}\\).",
        "misconceptionId": "G6-INCOMPLETE:d10-A"
      },
      {
        "text": "\\(\\frac{27}{10}\\)",
        "correct": true,
        "feedback": "Correct. The \\(3\\) multiplies the top only: \\(3 × 9 = 27\\), so \\(3 × \\frac{9}{10} = \\frac{27}{10}\\)."
      },
      {
        "text": "\\(\\frac{27}{30}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{27}{30}\\). Multiplied the \\(3\\) into both the top and the bottom: \\(3 × 9 = 27\\) and \\(10 × 3 = 30\\), but \\(\\frac{27}{30} = \\frac{9}{10}\\), which is the starting fraction again. Only the top is multiplied: \\(\\frac{27}{10}\\).",
        "misconceptionId": "G6-FRACMULT:d10-C"
      },
      {
        "text": "\\(\\frac{30}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{30}{9}\\). Turned \\(\\frac{9}{10}\\) upside down and multiplied: \\(3 × \\frac{10}{9} = \\frac{30}{9}\\), which is dividing by \\(\\frac{9}{10}\\). For a product, \\(3 × \\frac{9}{10} = \\frac{27}{10}\\).",
        "misconceptionId": "G6-FRACFLIP:d10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d10-A",
        "description": "Chose \\(\\frac{9}{30}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(3\\) into the bottom only: \\(10 × 3 = 30\\) and kept \\(9\\) on top, but that makes \\(\\frac{9}{10}\\) smaller instead of \\(3\\) times bigger.",
        "remediation": "\\(3 × \\frac{9}{10} = \\frac{27}{10}\\)."
      },
      {
        "misconceptionId": "G6-FRACMULT:d10-C",
        "description": "Chose \\(\\frac{27}{30}\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Multiplied the \\(3\\) into both the top and the bottom: \\(3 × 9 = 27\\) and \\(10 × 3 = 30\\), but \\(\\frac{27}{30} = \\frac{9}{10}\\), which is the starting fraction again.",
        "remediation": "Only the top is multiplied: \\(\\frac{27}{10}\\)."
      },
      {
        "misconceptionId": "G6-FRACFLIP:d10-D",
        "description": "Chose \\(\\frac{30}{9}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{9}{10}\\) upside down and multiplied: \\(3 × \\frac{10}{9} = \\frac{30}{9}\\), which is dividing by \\(\\frac{9}{10}\\).",
        "remediation": "For a product, \\(3 × \\frac{9}{10} = \\frac{27}{10}\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which fraction lies between \\(\\frac{1}{2}\\) and \\(\\frac{3}{4}\\)?",
    "options": [
      {
        "text": "\\(\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\). Rewrote \\(\\frac{1}{2}\\) and \\(\\frac{3}{4}\\) as \\(\\frac{4}{8}\\) and \\(\\frac{6}{8}\\), then took the top \\(7\\) from outside the range \\(4\\) to \\(6\\); \\(\\frac{7}{8} &gt; \\frac{3}{4}\\).",
        "misconceptionId": "G6-FRACCMP:d11-A"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Used the top \\(2\\), which lies between \\(1\\) and \\(3\\), and ignored the bottoms; \\(\\frac{2}{5} &lt; \\frac{1}{2}\\) because \\(2 × 2 = 4 &lt; 5\\).",
        "misconceptionId": "G6-INCOMPLETE:d11-B"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Used the bottom \\(3\\), which lies between \\(2\\) and \\(4\\), and ignored the tops; but \\(\\frac{1}{3} &lt; \\frac{1}{2}\\), so it falls below the range.",
        "misconceptionId": "G6-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(20\\): \\(\\frac{1}{2} = \\frac{10}{20}\\), \\(\\frac{3}{5} = \\frac{12}{20}\\) and \\(\\frac{3}{4} = \\frac{15}{20}\\), and \\(10 &lt; 12 &lt; 15\\), so \\(\\frac{1}{2} &lt; \\frac{3}{5} &lt; \\frac{3}{4}\\)."
      }
    ],
    "backward": "6Nn7 gives the common multiple \\(20\\) used as the common denominator; comparing the unrelated denominators \\(2\\), \\(4\\) and \\(5\\) goes beyond 6Nn21, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACCMP:d11-A",
        "description": "Chose \\(\\frac{7}{8}\\)",
        "rootCause": "Fractions Compared by Tops or Bottoms Alone — Rewrote \\(\\frac{1}{2}\\) and \\(\\frac{3}{4}\\) as \\(\\frac{4}{8}\\) and \\(\\frac{6}{8}\\), then took the top \\(7\\) from outside the range \\(4\\) to \\(6\\); \\(\\frac{7}{8} &gt; \\frac{3}{4}\\).",
        "remediation": "Same bottoms: compare the tops. Different bottoms: rewrite both over a common denominator first, then compare."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-B",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the top \\(2\\), which lies between \\(1\\) and \\(3\\), and ignored the bottoms; \\(\\frac{2}{5} &lt; \\frac{1}{2}\\) because \\(2 × 2 = 4 &lt; 5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-C",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the bottom \\(3\\), which lies between \\(2\\) and \\(4\\), and ignored the tops; but \\(\\frac{1}{3} &lt; \\frac{1}{2}\\), so it falls below the range.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Work out \\(\\frac{1}{2} + \\frac{1}{3} × \\frac{3}{4}\\).",
    "options": [
      {
        "text": "equals \\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose equals \\(\\frac{5}{8}\\). Added \\(\\frac{1}{2} + \\frac{1}{3}\\) first, working left to right: \\(\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}\\), then \\(\\frac{5}{6} × \\frac{3}{4} = \\frac{5}{8}\\), but multiplication comes before addition.",
        "misconceptionId": "G6-OPORDER:d12-A"
      },
      {
        "text": "equals \\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose equals \\(\\frac{3}{10}\\). Added the tops and the bottoms, taking \\(\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}\\), then multiplied: \\(\\frac{2}{5} × \\frac{3}{4} = \\frac{3}{10}\\); but unlike fractions need a common denominator, and × comes first.",
        "misconceptionId": "G6-FRACBOTTOMS:d12-B"
      },
      {
        "text": "equals \\(\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. Multiply first: \\(\\frac{1}{3} × \\frac{3}{4} = \\frac{1}{4}\\), then add: \\(\\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}\\)."
      },
      {
        "text": "equals \\(\\frac{17}{18}\\)",
        "correct": false,
        "feedback": "Chose equals \\(\\frac{17}{18}\\). Flipped the \\(\\frac{3}{4}\\) before multiplying, so \\(\\frac{1}{3} × \\frac{4}{3} = \\frac{4}{9}\\), then added: \\(\\frac{1}{2} + \\frac{4}{9} = \\frac{17}{18}\\); but \\(\\frac{1}{3} × \\frac{3}{4} = \\frac{1}{4}\\) and \\(\\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}\\).",
        "misconceptionId": "G6-FRACFLIP:d12-D"
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPORDER:d12-A",
        "description": "Chose equals \\(\\frac{5}{8}\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Added \\(\\frac{1}{2} + \\frac{1}{3}\\) first, working left to right: \\(\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}\\), then \\(\\frac{5}{6} × \\frac{3}{4} = \\frac{5}{8}\\), but multiplication comes before addition.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d12-B",
        "description": "Chose equals \\(\\frac{3}{10}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms, taking \\(\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}\\), then multiplied: \\(\\frac{2}{5} × \\frac{3}{4} = \\frac{3}{10}\\); but unlike fractions need a common denominator, and × comes first.",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-FRACFLIP:d12-D",
        "description": "Chose equals \\(\\frac{17}{18}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Flipped the \\(\\frac{3}{4}\\) before multiplying, so \\(\\frac{1}{3} × \\frac{4}{3} = \\frac{4}{9}\\), then added: \\(\\frac{1}{2} + \\frac{4}{9} = \\frac{17}{18}\\); but \\(\\frac{1}{3} × \\frac{3}{4} = \\frac{1}{4}\\) and \\(\\frac{1}{2} + \\frac{1}{4} = \\frac{3}{4}\\).",
        "remediation": "To divide by a fraction, keep the first fraction and multiply by the reciprocal of the divisor: 3/4 ÷ 2/3 = 3/4 × 3/2."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Marks every \\(\\frac{1}{7}\\) from \\(0\\) to \\(3\\). Which number is \\(5\\) marks after \\(1\\)?",
    "options": [
      {
        "text": "\\(1\\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{6}{7}\\). Counted the mark at \\(1\\) as well as the \\(5\\) marks after it, so took \\(6\\) sevenths: \\(1 + \\frac{6}{7} = 1\\frac{6}{7}\\). The mark at \\(1\\) is the start, so \\(5\\) marks is \\(\\frac{5}{7}\\).",
        "misconceptionId": "G6-FRACLINE:d13-A"
      },
      {
        "text": "\\(5\\frac{1}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{1}{7}\\). Wrote the \\(5\\) marks as the whole number and the \\(1\\) as the sevenths, which swaps the two numbers. \\(5\\) marks after \\(1\\) is \\(5\\) sevenths on from \\(1\\): \\(1 + \\frac{5}{7} = 1\\frac{5}{7}\\).",
        "misconceptionId": "G6-FRACLINE:d13-B"
      },
      {
        "text": "\\(1\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{5}{12}\\). Added \\(7 + 5 = 12\\) for the bottom number, but each mark is \\(\\frac{1}{7}\\), so the bottom stays \\(7\\). Five marks make \\(\\frac{5}{7}\\), and \\(1 + \\frac{5}{7} = 1\\frac{5}{7}\\).",
        "misconceptionId": "G6-FRACLINE:d13-C"
      },
      {
        "text": "\\(1\\frac{5}{7}\\)",
        "correct": true,
        "feedback": "Correct. Each mark is \\(\\frac{1}{7}\\), so \\(5\\) marks is \\(\\frac{5}{7}\\), and \\(1 + \\frac{5}{7} = 1\\frac{5}{7}\\)."
      }
    ],
    "backward": "Ordering and placing mixed numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACLINE:d13-A",
        "description": "Chose \\(1\\frac{6}{7}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the mark at \\(1\\) as well as the \\(5\\) marks after it, so took \\(6\\) sevenths: \\(1 + \\frac{6}{7} = 1\\frac{6}{7}\\).",
        "remediation": "The mark at \\(1\\) is the start, so \\(5\\) marks is \\(\\frac{5}{7}\\)."
      },
      {
        "misconceptionId": "G6-FRACLINE:d13-B",
        "description": "Chose \\(5\\frac{1}{7}\\)",
        "rootCause": "Number Line Steps Miscounted — Wrote the \\(5\\) marks as the whole number and the \\(1\\) as the sevenths, which swaps the two numbers.",
        "remediation": "\\(5\\) marks after \\(1\\) is \\(5\\) sevenths on from \\(1\\): \\(1 + \\frac{5}{7} = 1\\frac{5}{7}\\)."
      },
      {
        "misconceptionId": "G6-FRACLINE:d13-C",
        "description": "Chose \\(1\\frac{5}{12}\\)",
        "rootCause": "Number Line Steps Miscounted — Added \\(7 + 5 = 12\\) for the bottom number, but each mark is \\(\\frac{1}{7}\\), so the bottom stays \\(7\\).",
        "remediation": "Five marks make \\(\\frac{5}{7}\\), and \\(1 + \\frac{5}{7} = 1\\frac{5}{7}\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Estimate \\(1\\frac{7}{8} + 2\\frac{1}{9}\\) to the nearest whole number.",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Rounded both numbers up, \\(1\\frac{7}{8}\\) to \\(2\\) and \\(2\\frac{1}{9}\\) to \\(3\\), then added \\(2 + 3 = 5\\). But \\(2\\frac{1}{9}\\) is only a little over \\(2\\), so it rounds down to \\(2\\): \\(2 + 2 = 4\\).",
        "misconceptionId": "G6-EQUIV:d14-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Dropped both fractions and added the wholes, \\(1 + 2 = 3\\). But \\(1\\frac{7}{8}\\) is almost \\(2\\), so it rounds up: \\(2 + 2 = 4\\).",
        "misconceptionId": "G6-ROUND:d14-B"
      },
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\frac{7}{8}\\) is close to \\(2\\) and \\(2\\frac{1}{9}\\) is close to \\(2\\), so the sum is about \\(2 + 2 = 4\\)."
      },
      {
        "text": "\\(1\\)",
        "correct": false,
        "feedback": "Chose \\(1\\). Added only the fractions, \\(\\frac{7}{8} + \\frac{1}{9}\\), and rounded that to \\(1\\), ignoring the whole numbers. Round each mixed number first: \\(1\\frac{7}{8}\\) is about \\(2\\) and \\(2\\frac{1}{9}\\) is about \\(2\\), so \\(2 + 2 = 4\\).",
        "misconceptionId": "G6-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Ordering and placing mixed numbers, from Stage 6, for the whole-number estimate; estimating a sum or difference has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EQUIV:d14-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Rounded both numbers up, \\(1\\frac{7}{8}\\) to \\(2\\) and \\(2\\frac{1}{9}\\) to \\(3\\), then added \\(2 + 3 = 5\\).",
        "remediation": "But \\(2\\frac{1}{9}\\) is only a little over \\(2\\), so it rounds down to \\(2\\): \\(2 + 2 = 4\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d14-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Rounding or Significant Figures Error — Dropped both fractions and added the wholes, \\(1 + 2 = 3\\).",
        "remediation": "But \\(1\\frac{7}{8}\\) is almost \\(2\\), so it rounds up: \\(2 + 2 = 4\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d14-D",
        "description": "Chose \\(1\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the fractions, \\(\\frac{7}{8} + \\frac{1}{9}\\), and rounded that to \\(1\\), ignoring the whole numbers.",
        "remediation": "Round each mixed number first: \\(1\\frac{7}{8}\\) is about \\(2\\) and \\(2\\frac{1}{9}\\) is about \\(2\\), so \\(2 + 2 = 4\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which of these is NOT equal to the others?",
    "options": [
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. Writing each with bottom \\(12\\) gives \\(\\frac{2}{3} = \\frac{8}{12}\\) and \\(\\frac{4}{6} = \\frac{8}{12}\\), but \\(\\frac{7}{12}\\) is a different fraction."
      },
      {
        "text": "\\(\\frac{4}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\). Added \\(2\\) to the top and the bottom of \\(\\frac{2}{3}\\) to check it, which gives \\(\\frac{4}{5}\\), so thought \\(\\frac{4}{6}\\) did not match; but multiplying both by \\(2\\) gives \\(2 × 2 = 4\\) and \\(3 × 2 = 6\\).",
        "misconceptionId": "G6-EQUIV:d15-B"
      },
      {
        "text": "\\(\\frac{8}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{12}\\). Took the biggest numbers as the odd ones out, but \\(8 ÷ 4 = 2\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{8}{12} = \\frac{2}{3}\\).",
        "misconceptionId": "G6-OTHER:d15-C"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Picked the only fraction already in lowest form, yet \\(\\frac{4}{6}\\) and \\(\\frac{8}{12}\\) both reduce to it: \\(4 ÷ 2 = 2\\) and \\(6 ÷ 2 = 3\\), and \\(8 ÷ 4 = 2\\) and \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:d15-D"
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EQUIV:d15-B",
        "description": "Chose \\(\\frac{4}{6}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(2\\) to the top and the bottom of \\(\\frac{2}{3}\\) to check it, which gives \\(\\frac{4}{5}\\), so thought \\(\\frac{4}{6}\\) did not match; but multiplying both by \\(2\\) gives \\(2 × 2 = 4\\) and \\(3 × 2 = 6\\).",
        "remediation": "An equivalent fraction multiplies (or divides) the top and the bottom by the same number: 2/5 = 4/10. Adding to both changes the amount."
      },
      {
        "misconceptionId": "G6-OTHER:d15-C",
        "description": "Chose \\(\\frac{8}{12}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the biggest numbers as the odd ones out, but \\(8 ÷ 4 = 2\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{8}{12} = \\frac{2}{3}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d15-D",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the only fraction already in lowest form, yet \\(\\frac{4}{6}\\) and \\(\\frac{8}{12}\\) both reduce to it: \\(4 ÷ 2 = 2\\) and \\(6 ÷ 2 = 3\\), and \\(8 ÷ 4 = 2\\) and \\(12 ÷ 4 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Work out \\(\\frac{3}{4} × \\frac{5}{6}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{15}{24}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{24}\\). Multiplied the tops and the bottoms: \\(3 × 5 = 15\\) and \\(4 × 6 = 24\\), but stopped before simplifying. \\(\\frac{15}{24} = \\frac{5}{8}\\) once both are divided by \\(3\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d16-A"
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": true,
        "feedback": "Correct. The \\(3\\) on top and the \\(6\\) below share the factor \\(3\\), so \\(\\frac{3}{4} × \\frac{5}{6} = \\frac{1}{4} × \\frac{5}{2} = \\frac{5}{8}\\)."
      },
      {
        "text": "\\(\\frac{9}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{10}\\). Turned \\(\\frac{5}{6}\\) upside down and multiplied: \\(\\frac{3}{4} × \\frac{6}{5} = \\frac{18}{20} = \\frac{9}{10}\\), which is dividing by \\(\\frac{5}{6}\\), not multiplying.",
        "misconceptionId": "G6-FRACFLIP:d16-C"
      },
      {
        "text": "\\(\\frac{5}{24}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{24}\\). Divided only the top by \\(3\\): \\(15 ÷ 3 = 5\\), but left the \\(24\\) below as it was. The bottom must be divided by \\(3\\) as well: \\(24 ÷ 3 = 8\\), giving \\(\\frac{5}{8}\\).",
        "misconceptionId": "G6-EQUIV:d16-D"
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6, for the order of multiplying; cancelling a common factor before multiplying goes beyond Stage 6, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:d16-A",
        "description": "Chose \\(\\frac{15}{24}\\)",
        "rootCause": "Denominators Added Like Numerators — Multiplied the tops and the bottoms: \\(3 × 5 = 15\\) and \\(4 × 6 = 24\\), but stopped before simplifying.",
        "remediation": "\\(\\frac{15}{24} = \\frac{5}{8}\\) once both are divided by \\(3\\)."
      },
      {
        "misconceptionId": "G6-FRACFLIP:d16-C",
        "description": "Chose \\(\\frac{9}{10}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{5}{6}\\) upside down and multiplied: \\(\\frac{3}{4} × \\frac{6}{5} = \\frac{18}{20} = \\frac{9}{10}\\), which is dividing by \\(\\frac{5}{6}\\), not multiplying.",
        "remediation": "To divide by a fraction, keep the first fraction and multiply by the reciprocal of the divisor: 3/4 ÷ 2/3 = 3/4 × 3/2."
      },
      {
        "misconceptionId": "G6-EQUIV:d16-D",
        "description": "Chose \\(\\frac{5}{24}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided only the top by \\(3\\): \\(15 ÷ 3 = 5\\), but left the \\(24\\) below as it was.",
        "remediation": "The bottom must be divided by \\(3\\) as well: \\(24 ÷ 3 = 8\\), giving \\(\\frac{5}{8}\\)."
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
        "text": "\\(\\frac{3}{4} &lt; \\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4} &lt; \\frac{2}{3}\\). Took the smaller bottom as the larger fraction, so \\(\\frac{2}{3}\\) looked bigger; over \\(12\\), \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{2}{3} = \\frac{8}{12}\\), so \\(\\frac{3}{4} &gt; \\frac{2}{3}\\).",
        "misconceptionId": "G6-COMPARE:d17-A"
      },
      {
        "text": "\\(\\frac{3}{8} &gt; \\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8} &gt; \\frac{2}{5}\\). Compared the tops only, \\(3 &gt; 2\\), and ignored the bottoms; over \\(40\\), \\(\\frac{3}{8} = \\frac{15}{40}\\) and \\(\\frac{2}{5} = \\frac{16}{40}\\), so \\(\\frac{3}{8} &lt; \\frac{2}{5}\\).",
        "misconceptionId": "G6-INCOMPLETE:d17-B"
      },
      {
        "text": "\\(\\frac{5}{7} = \\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7} = \\frac{7}{9}\\). Counted the parts missing from a whole, \\(2\\) in each (\\(7 − 5 = 2\\) and \\(9 − 7 = 2\\)), and called them equal; over \\(63\\), \\(\\frac{5}{7} = \\frac{45}{63}\\) and \\(\\frac{7}{9} = \\frac{49}{63}\\).",
        "misconceptionId": "G6-COUNT:d17-C"
      },
      {
        "text": "\\(\\frac{5}{11} &gt; \\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(55\\): \\(\\frac{5}{11} = \\frac{25}{55}\\) and \\(\\frac{2}{5} = \\frac{22}{55}\\), so \\(\\frac{5}{11} &gt; \\frac{2}{5}\\)."
      }
    ],
    "backward": "6Nn7 gives the common multiple \\(55\\) used as the common denominator; comparing the unrelated denominators \\(5\\) and \\(11\\) goes beyond 6Nn21, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d17-A",
        "description": "Chose \\(\\frac{3}{4} &lt; \\frac{2}{3}\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller bottom as the larger fraction, so \\(\\frac{2}{3}\\) looked bigger; over \\(12\\), \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{2}{3} = \\frac{8}{12}\\), so \\(\\frac{3}{4} &gt; \\frac{2}{3}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d17-B",
        "description": "Chose \\(\\frac{3}{8} &gt; \\frac{2}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the tops only, \\(3 &gt; 2\\), and ignored the bottoms; over \\(40\\), \\(\\frac{3}{8} = \\frac{15}{40}\\) and \\(\\frac{2}{5} = \\frac{16}{40}\\), so \\(\\frac{3}{8} &lt; \\frac{2}{5}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COUNT:d17-C",
        "description": "Chose \\(\\frac{5}{7} = \\frac{7}{9}\\)",
        "rootCause": "Counting Off-By-One — Counted the parts missing from a whole, \\(2\\) in each (\\(7 − 5 = 2\\) and \\(9 − 7 = 2\\)), and called them equal; over \\(63\\), \\(\\frac{5}{7} = \\frac{45}{63}\\) and \\(\\frac{7}{9} = \\frac{49}{63}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is the claim \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{2}{7}\\) true? Choose the best reply.",
    "options": [
      {
        "text": "True: \\(1 + 1 = 2\\) and \\(3 + 4 = 7\\)",
        "correct": false,
        "feedback": "Chose True: \\(1 + 1 = 2\\) and \\(3 + 4 = 7\\). Added the tops and the bottoms separately, which ignores the size of the parts: \\(\\frac{1}{3} = \\frac{4}{12}\\) and \\(\\frac{1}{4} = \\frac{3}{12}\\), so \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}\\).",
        "misconceptionId": "G6-UNEQUAL:d18-A"
      },
      {
        "text": "False: \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. With denominator \\(12\\): \\(\\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}\\), so the claim \\(\\frac{2}{7}\\) is false."
      },
      {
        "text": "False: \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{2}{12}\\)",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{2}{12}\\). Changed both denominators to \\(12\\) but added the original tops, \\(1 + 1 = 2\\), without scaling them; the tops become \\(4\\) and \\(3\\), so \\(\\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}\\).",
        "misconceptionId": "G6-INCOMPLETE:d18-C"
      },
      {
        "text": "False: \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{1}{12}\\). Subtracted instead of adding: \\(\\frac{1}{3} − \\frac{1}{4} = \\frac{4}{12} − \\frac{3}{12} = \\frac{1}{12}\\), but the sign is +, so \\(\\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}\\).",
        "misconceptionId": "G6-OPSWAP:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNEQUAL:d18-A",
        "description": "Chose True: \\(1 + 1 = 2\\) and \\(3 + 4 = 7\\)",
        "rootCause": "Parts Not Checked for Equal Size — Added the tops and the bottoms separately, which ignores the size of the parts: \\(\\frac{1}{3} = \\frac{4}{12}\\) and \\(\\frac{1}{4} = \\frac{3}{12}\\), so \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12}\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d18-C",
        "description": "Chose False: \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{2}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed both denominators to \\(12\\) but added the original tops, \\(1 + 1 = 2\\), without scaling them; the tops become \\(4\\) and \\(3\\), so \\(\\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OPSWAP:d18-D",
        "description": "Chose False: \\(\\frac{1}{3} + \\frac{1}{4} = \\frac{1}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of adding: \\(\\frac{1}{3} − \\frac{1}{4} = \\frac{4}{12} − \\frac{3}{12} = \\frac{1}{12}\\), but the sign is +, so \\(\\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Write \\(5\\) wholes and \\(\\frac{4}{7}\\) as an improper fraction.",
    "options": [
      {
        "text": "\\(\\frac{39}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 7 = 35\\) sevenths in the wholes, and \\(35 + 4 = 39\\), so \\(\\frac{39}{7}\\)."
      },
      {
        "text": "\\(\\frac{9}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{7}\\). Added the \\(5\\) wholes to the top, \\(5 + 4 = 9\\), which ignores that each whole is \\(7\\) sevenths. \\(5 × 7 = 35\\) and \\(35 + 4 = 39\\).",
        "misconceptionId": "G6-INCOMPLETE:d19-B"
      },
      {
        "text": "\\(\\frac{35}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{35}{7}\\). Multiplied \\(5 × 7 = 35\\) for the wholes and forgot to add the \\(4\\) sevenths. \\(35 + 4 = 39\\).",
        "misconceptionId": "G6-FRACMIX:d19-C"
      },
      {
        "text": "\\(\\frac{54}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{54}{7}\\). Joined the \\(5\\) and the \\(4\\) into \\(54\\) on top, which is not a count of sevenths. \\(5 × 7 + 4 = 39\\).",
        "misconceptionId": "G6-OTHER:d19-D"
      }
    ],
    "backward": "No Stage 6 objective covers changing a mixed number to an improper fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d19-B",
        "description": "Chose \\(\\frac{9}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the \\(5\\) wholes to the top, \\(5 + 4 = 9\\), which ignores that each whole is \\(7\\) sevenths.",
        "remediation": "\\(5 × 7 = 35\\) and \\(35 + 4 = 39\\)."
      },
      {
        "misconceptionId": "G6-FRACMIX:d19-C",
        "description": "Chose \\(\\frac{35}{7}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Multiplied \\(5 × 7 = 35\\) for the wholes and forgot to add the \\(4\\) sevenths.",
        "remediation": "\\(35 + 4 = 39\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d19-D",
        "description": "Chose \\(\\frac{54}{7}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Joined the \\(5\\) and the \\(4\\) into \\(54\\) on top, which is not a count of sevenths.",
        "remediation": "\\(5 × 7 + 4 = 39\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Work out \\(\\frac{5}{12} − \\frac{1}{6}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{4}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{6}\\). Subtracted the tops, \\(5 − 1 = 4\\), and the bottoms, \\(12 − 6 = 6\\), which ignores the size of the parts. In twelfths \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(\\frac{5}{12} − \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\).",
        "misconceptionId": "G6-UNEQUAL:d20-A"
      },
      {
        "text": "\\(\\frac{3}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\). Worked out \\(\\frac{5}{12} − \\frac{2}{12} = \\frac{3}{12}\\) correctly but did not reduce it. Dividing top and bottom by \\(3\\) gives \\(\\frac{3}{12} = \\frac{1}{4}\\).",
        "misconceptionId": "G6-FRACLOWEST:d20-B"
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. The common denominator is \\(12\\) (Ch3): \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(\\frac{5}{12} − \\frac{2}{12} = \\frac{3}{12}\\), and dividing top and bottom by \\(3\\) gives \\(\\frac{3}{12} = \\frac{1}{4}\\)."
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Changed \\(\\frac{1}{6}\\) to \\(\\frac{1}{12}\\) by changing only the bottom, so \\(\\frac{5}{12} − \\frac{1}{12} = \\frac{4}{12} = \\frac{1}{3}\\). The top changes too: \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(\\frac{5}{12} − \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Reducing a fraction to simplest form, from Stage 6, for \\(\\frac{3}{12} = \\frac{1}{4}\\); subtracting unlike fractions has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNEQUAL:d20-A",
        "description": "Chose \\(\\frac{4}{6}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Subtracted the tops, \\(5 − 1 = 4\\), and the bottoms, \\(12 − 6 = 6\\), which ignores the size of the parts.",
        "remediation": "In twelfths \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(\\frac{5}{12} − \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G6-FRACLOWEST:d20-B",
        "description": "Chose \\(\\frac{3}{12}\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Worked out \\(\\frac{5}{12} − \\frac{2}{12} = \\frac{3}{12}\\) correctly but did not reduce it.",
        "remediation": "Dividing top and bottom by \\(3\\) gives \\(\\frac{3}{12} = \\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-D",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed \\(\\frac{1}{6}\\) to \\(\\frac{1}{12}\\) by changing only the bottom, so \\(\\frac{5}{12} − \\frac{1}{12} = \\frac{4}{12} = \\frac{1}{3}\\).",
        "remediation": "The top changes too: \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(\\frac{5}{12} − \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Write \\(\\frac{28}{12}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{14}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{6}\\). Divided the top and the bottom by \\(2\\) only (\\(28 ÷ 2 = 14\\) and \\(12 ÷ 2 = 6\\)) and stopped, but \\(14\\) and \\(6\\) still share \\(2\\), so \\(\\frac{14}{6} = \\frac{7}{3}\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-A"
      },
      {
        "text": "\\(\\frac{28}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{28}{3}\\). Divided only the bottom by \\(4\\) \\((12 ÷ 4 = 3)\\) and left the top as \\(28\\). Both must be divided: \\(28 ÷ 4 = 7\\).",
        "misconceptionId": "G6-EQUIV:d21-B"
      },
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\). Divided only the top by \\(4\\) \\((28 ÷ 4 = 7)\\) and left the bottom as \\(12\\). Both must be divided: \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-C"
      },
      {
        "text": "\\(\\frac{7}{3}\\)",
        "correct": true,
        "feedback": "Correct. The HCF of \\(28\\) and \\(12\\) is \\(4\\): \\(28 ÷ 4 = 7\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{28}{12} = \\frac{7}{3}\\)."
      }
    ],
    "backward": "No Stage 6 objective covers a lowest form such as \\(\\frac{7}{3}\\), so Ch3 supplies the HCF as the tool; declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d21-A",
        "description": "Chose \\(\\frac{14}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the top and the bottom by \\(2\\) only (\\(28 ÷ 2 = 14\\) and \\(12 ÷ 2 = 6\\)) and stopped, but \\(14\\) and \\(6\\) still share \\(2\\), so \\(\\frac{14}{6} = \\frac{7}{3}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-EQUIV:d21-B",
        "description": "Chose \\(\\frac{28}{3}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided only the bottom by \\(4\\) \\((12 ÷ 4 = 3)\\) and left the top as \\(28\\).",
        "remediation": "Both must be divided: \\(28 ÷ 4 = 7\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d21-C",
        "description": "Chose \\(\\frac{7}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(4\\) \\((28 ÷ 4 = 7)\\) and left the bottom as \\(12\\).",
        "remediation": "Both must be divided: \\(12 ÷ 4 = 3\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Work out \\(\\frac{9}{10} × \\frac{5}{12}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Cancelled the \\(5\\) with the \\(10\\) and wrote the \\(10\\) as \\(1\\), losing the \\(2\\) that is left: \\(\\frac{9}{1} × \\frac{1}{12} = \\frac{9}{12} = \\frac{3}{4}\\). Cancelling \\(5\\) with \\(10\\) leaves \\(1\\) on top and \\(2\\) below.",
        "misconceptionId": "G6-FRACMULT:d22-A"
      },
      {
        "text": "\\(\\frac{9}{24}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{24}\\). Cancelled the \\(5\\) with the \\(10\\) only: \\(\\frac{9}{10} × \\frac{5}{12} = \\frac{9}{2} × \\frac{1}{12} = \\frac{9}{24}\\), but \\(9\\) and \\(24\\) still share the factor \\(3\\), so \\(\\frac{9}{24} = \\frac{3}{8}\\).",
        "misconceptionId": "G6-INCOMPLETE:d22-B"
      },
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": true,
        "feedback": "Correct. Cancel \\(5\\) with \\(10\\) and \\(9\\) with \\(12\\): \\(\\frac{9}{10} × \\frac{5}{12} = \\frac{3}{2} × \\frac{1}{4} = \\frac{3}{8}\\)."
      },
      {
        "text": "\\(\\frac{7}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{11}\\). Added the tops and the bottoms: \\(9 + 5 = 14\\) and \\(10 + 12 = 22\\), so \\(\\frac{14}{22} = \\frac{7}{11}\\), which is not a product.",
        "misconceptionId": "G6-FRACBOTTOMS:d22-D"
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6, for the order of multiplying; cancelling a common factor before multiplying goes beyond Stage 6, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACMULT:d22-A",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Cancelled the \\(5\\) with the \\(10\\) and wrote the \\(10\\) as \\(1\\), losing the \\(2\\) that is left: \\(\\frac{9}{1} × \\frac{1}{12} = \\frac{9}{12} = \\frac{3}{4}\\).",
        "remediation": "Cancelling \\(5\\) with \\(10\\) leaves \\(1\\) on top and \\(2\\) below."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d22-B",
        "description": "Chose \\(\\frac{9}{24}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cancelled the \\(5\\) with the \\(10\\) only: \\(\\frac{9}{10} × \\frac{5}{12} = \\frac{9}{2} × \\frac{1}{12} = \\frac{9}{24}\\), but \\(9\\) and \\(24\\) still share the factor \\(3\\), so \\(\\frac{9}{24} = \\frac{3}{8}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d22-D",
        "description": "Chose \\(\\frac{7}{11}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms: \\(9 + 5 = 14\\) and \\(10 + 12 = 22\\), so \\(\\frac{14}{22} = \\frac{7}{11}\\), which is not a product.",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Order from smallest to largest: \\(\\frac{3}{4}\\); \\(\\frac{6}{7}\\); \\(\\frac{5}{8}\\)",
    "options": [
      {
        "text": "\\(\\frac{5}{8}\\), \\(\\frac{3}{4}\\), \\(\\frac{6}{7}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(56\\): \\(\\frac{3}{4} = \\frac{42}{56}\\), \\(\\frac{6}{7} = \\frac{48}{56}\\) and \\(\\frac{5}{8} = \\frac{35}{56}\\), so \\(\\frac{35}{56} &lt; \\frac{42}{56} &lt; \\frac{48}{56}\\) gives \\(\\frac{5}{8}\\), \\(\\frac{3}{4}\\), \\(\\frac{6}{7}\\)."
      },
      {
        "text": "\\(\\frac{3}{4}\\), \\(\\frac{5}{8}\\), \\(\\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\), \\(\\frac{5}{8}\\), \\(\\frac{6}{7}\\). Ordered by the tops alone, \\(3 &lt; 5 &lt; 6\\), and ignored the bottoms; over \\(56\\), \\(\\frac{5}{8} = \\frac{35}{56}\\) and \\(\\frac{3}{4} = \\frac{42}{56}\\), so \\(\\frac{5}{8} &lt; \\frac{3}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(\\frac{3}{4}\\), \\(\\frac{6}{7}\\), \\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\), \\(\\frac{6}{7}\\), \\(\\frac{5}{8}\\). Ordered by the bottoms, \\(4 &lt; 7 &lt; 8\\), as if more parts always meant a bigger fraction; over \\(56\\), \\(\\frac{5}{8} = \\frac{35}{56}\\) is the smallest of \\(\\frac{42}{56}\\), \\(\\frac{48}{56}\\) and \\(\\frac{35}{56}\\).",
        "misconceptionId": "G6-COMPARE:d23-C"
      },
      {
        "text": "\\(\\frac{6}{7}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{7}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{8}\\). Listed the largest first instead of the smallest first; over \\(56\\), \\(\\frac{6}{7} = \\frac{48}{56} &gt; \\frac{3}{4} = \\frac{42}{56} &gt; \\frac{5}{8} = \\frac{35}{56}\\).",
        "misconceptionId": "G6-WRONGOP:d23-D"
      }
    ],
    "backward": "6Nn7 gives the common multiple \\(56\\) used as the common denominator; comparing the unrelated denominators \\(4\\), \\(7\\) and \\(8\\) goes beyond 6Nn21, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d23-B",
        "description": "Chose \\(\\frac{3}{4}\\), \\(\\frac{5}{8}\\), \\(\\frac{6}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the tops alone, \\(3 &lt; 5 &lt; 6\\), and ignored the bottoms; over \\(56\\), \\(\\frac{5}{8} = \\frac{35}{56}\\) and \\(\\frac{3}{4} = \\frac{42}{56}\\), so \\(\\frac{5}{8} &lt; \\frac{3}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COMPARE:d23-C",
        "description": "Chose \\(\\frac{3}{4}\\), \\(\\frac{6}{7}\\), \\(\\frac{5}{8}\\)",
        "rootCause": "Values Not Actually Compared — Ordered by the bottoms, \\(4 &lt; 7 &lt; 8\\), as if more parts always meant a bigger fraction; over \\(56\\), \\(\\frac{5}{8} = \\frac{35}{56}\\) is the smallest of \\(\\frac{42}{56}\\), \\(\\frac{48}{56}\\) and \\(\\frac{35}{56}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-WRONGOP:d23-D",
        "description": "Chose \\(\\frac{6}{7}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{8}\\)",
        "rootCause": "Wrong Operation Substituted — Listed the largest first instead of the smallest first; over \\(56\\), \\(\\frac{6}{7} = \\frac{48}{56} &gt; \\frac{3}{4} = \\frac{42}{56} &gt; \\frac{5}{8} = \\frac{35}{56}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Larger denominator always means smaller fraction? Choose the verdict and reason.",
    "options": [
      {
        "text": "Yes: \\(\\frac{1}{8}\\) is smaller than \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(\\frac{1}{8}\\) is smaller than \\(\\frac{1}{4}\\). Used one example that fits the claim as if it proved it, but one example cannot prove \"always\": \\(\\frac{1}{2} = \\frac{4}{8}\\) and \\(\\frac{5}{8} &gt; \\frac{4}{8}\\) even though \\(8 &gt; 2\\).",
        "misconceptionId": "G6-COMPARE:d24-A"
      },
      {
        "text": "No: \\(\\frac{5}{8}\\) is larger than \\(\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{2} = \\frac{4}{8}\\), and \\(\\frac{5}{8} &gt; \\frac{4}{8}\\) although \\(8\\) is a larger denominator than \\(2\\), so the claim fails."
      },
      {
        "text": "No: \\(\\frac{5}{8}\\) is larger than \\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\frac{5}{8}\\) is larger than \\(\\frac{3}{8}\\). Compared two fractions with the same denominator, \\(8\\) and \\(8\\), so this does not test a larger denominator; a counterexample needs different denominators, like \\(\\frac{5}{8}\\) and \\(\\frac{1}{2}\\).",
        "misconceptionId": "G6-COMPARE:d24-C"
      },
      {
        "text": "No: \\(\\frac{1}{8}\\) is larger than \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\frac{1}{8}\\) is larger than \\(\\frac{1}{4}\\). Took the larger denominator as the larger fraction, \\(8 &gt; 4\\), but \\(\\frac{1}{4} = \\frac{2}{8}\\) and \\(\\frac{1}{8} &lt; \\frac{2}{8}\\), so \\(\\frac{1}{8}\\) is the smaller fraction.",
        "misconceptionId": "G6-COMPARE:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d24-A",
        "description": "Chose Yes: \\(\\frac{1}{8}\\) is smaller than \\(\\frac{1}{4}\\)",
        "rootCause": "Values Not Actually Compared — Used one example that fits the claim as if it proved it, but one example cannot prove \"always\": \\(\\frac{1}{2} = \\frac{4}{8}\\) and \\(\\frac{5}{8} &gt; \\frac{4}{8}\\) even though \\(8 &gt; 2\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:d24-C",
        "description": "Chose No: \\(\\frac{5}{8}\\) is larger than \\(\\frac{3}{8}\\)",
        "rootCause": "Values Not Actually Compared — Compared two fractions with the same denominator, \\(8\\) and \\(8\\), so this does not test a larger denominator; a counterexample needs different denominators, like \\(\\frac{5}{8}\\) and \\(\\frac{1}{2}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:d24-D",
        "description": "Chose No: \\(\\frac{1}{8}\\) is larger than \\(\\frac{1}{4}\\)",
        "rootCause": "Values Not Actually Compared — Took the larger denominator as the larger fraction, \\(8 &gt; 4\\), but \\(\\frac{1}{4} = \\frac{2}{8}\\) and \\(\\frac{1}{8} &lt; \\frac{2}{8}\\), so \\(\\frac{1}{8}\\) is the smaller fraction.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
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
    "question": "Write \\(9\\frac{1}{2}\\) as an improper fraction.",
    "options": [
      {
        "text": "\\(\\frac{11}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{2}\\). Multiplied the whole number by the top, \\(9 × 1 = 9\\), then added the bottom, \\(9 + 2 = 11\\), which mixes up the roles. \\(9 × 2 = 18\\) and \\(18 + 1 = 19\\).",
        "misconceptionId": "G6-FRACMIX:r1-A"
      },
      {
        "text": "\\(\\frac{19}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(9 × 2 = 18\\) halves in the wholes, and \\(18 + 1 = 19\\), so \\(\\frac{19}{2}\\)."
      },
      {
        "text": "\\(\\frac{18}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{18}{2}\\). Multiplied \\(9 × 2 = 18\\) for the wholes and forgot to add the \\(1\\) half. \\(18 + 1 = 19\\).",
        "misconceptionId": "G6-FRACMIX:r1-C"
      },
      {
        "text": "\\(\\frac{9}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{18}\\). Multiplied the whole number into the top and the bottom, \\(9 × 1 = 9\\) and \\(9 × 2 = 18\\), which makes a fraction less than \\(1\\) whole. \\(9 × 2 + 1 = 19\\).",
        "misconceptionId": "G6-EQUIV:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a mixed number to an improper fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACMIX:r1-A",
        "description": "Chose \\(\\frac{11}{2}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Multiplied the whole number by the top, \\(9 × 1 = 9\\), then added the bottom, \\(9 + 2 = 11\\), which mixes up the roles.",
        "remediation": "\\(9 × 2 = 18\\) and \\(18 + 1 = 19\\)."
      },
      {
        "misconceptionId": "G6-FRACMIX:r1-C",
        "description": "Chose \\(\\frac{18}{2}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Multiplied \\(9 × 2 = 18\\) for the wholes and forgot to add the \\(1\\) half.",
        "remediation": "\\(18 + 1 = 19\\)."
      },
      {
        "misconceptionId": "G6-EQUIV:r1-D",
        "description": "Chose \\(\\frac{9}{18}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied the whole number into the top and the bottom, \\(9 × 1 = 9\\) and \\(9 × 2 = 18\\), which makes a fraction less than \\(1\\) whole.",
        "remediation": "\\(9 × 2 + 1 = 19\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Work out \\(\\frac{1}{4} − \\frac{1}{12}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{2}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{12}\\). Worked out \\(\\frac{3}{12} − \\frac{1}{12} = \\frac{2}{12}\\) correctly but did not reduce it. Dividing top and bottom by \\(2\\) gives \\(\\frac{2}{12} = \\frac{1}{6}\\).",
        "misconceptionId": "G6-FRACLOWEST:r2-A"
      },
      {
        "text": "\\(\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{12}\\). Worked out \\(\\frac{3}{12} − \\frac{1}{12} = \\frac{2}{12}\\), then divided only the top by \\(2\\). Top and bottom must both be divided: \\(\\frac{2}{12} = \\frac{1}{6}\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-B"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Added instead of subtracting: \\(\\frac{3}{12} + \\frac{1}{12} = \\frac{4}{12} = \\frac{1}{3}\\). Taking away gives \\(\\frac{3}{12} − \\frac{1}{12} = \\frac{2}{12} = \\frac{1}{6}\\).",
        "misconceptionId": "G6-OPSWAP:r2-C"
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{4} = \\frac{3}{12}\\), so \\(\\frac{1}{4} − \\frac{1}{12} = \\frac{3}{12} − \\frac{1}{12} = \\frac{2}{12}\\), and dividing top and bottom by \\(2\\) gives \\(\\frac{1}{6}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting unlike fractions and reducing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACLOWEST:r2-A",
        "description": "Chose \\(\\frac{2}{12}\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Worked out \\(\\frac{3}{12} − \\frac{1}{12} = \\frac{2}{12}\\) correctly but did not reduce it.",
        "remediation": "Dividing top and bottom by \\(2\\) gives \\(\\frac{2}{12} = \\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r2-B",
        "description": "Chose \\(\\frac{1}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out \\(\\frac{3}{12} − \\frac{1}{12} = \\frac{2}{12}\\), then divided only the top by \\(2\\).",
        "remediation": "Top and bottom must both be divided: \\(\\frac{2}{12} = \\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r2-C",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Wrong Operation Substituted — Added instead of subtracting: \\(\\frac{3}{12} + \\frac{1}{12} = \\frac{4}{12} = \\frac{1}{3}\\).",
        "remediation": "Taking away gives \\(\\frac{3}{12} − \\frac{1}{12} = \\frac{2}{12} = \\frac{1}{6}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Write \\(\\frac{30}{9}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{27}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{27}{6}\\). Took the HCF \\(3\\) away from the top and the bottom (\\(30 − 3 = 27\\) and \\(9 − 3 = 6\\)) instead of dividing. Dividing gives \\(30 ÷ 3 = 10\\) and \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G6-FRACQTY:r3-A"
      },
      {
        "text": "\\(\\frac{90}{27}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{90}{27}\\). Multiplied the top and the bottom by \\(3\\) instead of dividing (\\(30 × 3 = 90\\) and \\(9 × 3 = 27\\)), which is equal but bigger. Dividing gives \\(30 ÷ 3 = 10\\) and \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G6-FRACQTY:r3-B"
      },
      {
        "text": "\\(\\frac{10}{3}\\)",
        "correct": true,
        "feedback": "Correct. The HCF of \\(30\\) and \\(9\\) is \\(3\\): \\(30 ÷ 3 = 10\\) and \\(9 ÷ 3 = 3\\), so \\(\\frac{30}{9} = \\frac{10}{3}\\)."
      },
      {
        "text": "\\(\\frac{10}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{9}\\). Divided only the top by \\(3\\) \\((30 ÷ 3 = 10)\\) and left the bottom as \\(9\\). Both must be divided: \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a fraction in lowest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACQTY:r3-A",
        "description": "Chose \\(\\frac{27}{6}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took the HCF \\(3\\) away from the top and the bottom (\\(30 − 3 = 27\\) and \\(9 − 3 = 6\\)) instead of dividing.",
        "remediation": "Dividing gives \\(30 ÷ 3 = 10\\) and \\(9 ÷ 3 = 3\\)."
      },
      {
        "misconceptionId": "G6-FRACQTY:r3-B",
        "description": "Chose \\(\\frac{90}{27}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the top and the bottom by \\(3\\) instead of dividing (\\(30 × 3 = 90\\) and \\(9 × 3 = 27\\)), which is equal but bigger.",
        "remediation": "Dividing gives \\(30 ÷ 3 = 10\\) and \\(9 ÷ 3 = 3\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-D",
        "description": "Chose \\(\\frac{10}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(3\\) \\((30 ÷ 3 = 10)\\) and left the bottom as \\(9\\).",
        "remediation": "Both must be divided: \\(9 ÷ 3 = 3\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Work out \\(\\frac{4}{5} × \\frac{7}{8}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": true,
        "feedback": "Correct. Cancel \\(4\\) with \\(8\\): \\(\\frac{4}{5} × \\frac{7}{8} = \\frac{1}{5} × \\frac{7}{2} = \\frac{7}{10}\\)."
      },
      {
        "text": "\\(\\frac{32}{35}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{32}{35}\\). Turned \\(\\frac{7}{8}\\) upside down and multiplied: \\(\\frac{4}{5} × \\frac{8}{7} = \\frac{32}{35}\\), which is dividing by \\(\\frac{7}{8}\\), not multiplying.",
        "misconceptionId": "G6-FRACFLIP:r4-B"
      },
      {
        "text": "\\(\\frac{7}{40}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{40}\\). Cancelled the \\(4\\) on top to \\(1\\) but left the \\(8\\) below unchanged: \\(\\frac{4}{5} × \\frac{7}{8} = \\frac{1}{5} × \\frac{7}{8} = \\frac{7}{40}\\). The \\(8\\) must be divided by \\(4\\) as well.",
        "misconceptionId": "G6-EQUIV:r4-C"
      },
      {
        "text": "\\(\\frac{28}{40}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{28}{40}\\). Multiplied the tops and the bottoms: \\(4 × 7 = 28\\) and \\(5 × 8 = 40\\), but stopped before writing it in lowest form. \\(\\frac{28}{40} = \\frac{7}{10}\\) once both are divided by \\(4\\).",
        "misconceptionId": "G6-FRACBOTTOMS:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for \\(\\frac{9}{10} × \\frac{5}{12}\\) in lowest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACFLIP:r4-B",
        "description": "Chose \\(\\frac{32}{35}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{7}{8}\\) upside down and multiplied: \\(\\frac{4}{5} × \\frac{8}{7} = \\frac{32}{35}\\), which is dividing by \\(\\frac{7}{8}\\), not multiplying.",
        "remediation": "To divide by a fraction, keep the first fraction and multiply by the reciprocal of the divisor: 3/4 ÷ 2/3 = 3/4 × 3/2."
      },
      {
        "misconceptionId": "G6-EQUIV:r4-C",
        "description": "Chose \\(\\frac{7}{40}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Cancelled the \\(4\\) on top to \\(1\\) but left the \\(8\\) below unchanged: \\(\\frac{4}{5} × \\frac{7}{8} = \\frac{1}{5} × \\frac{7}{8} = \\frac{7}{40}\\).",
        "remediation": "The \\(8\\) must be divided by \\(4\\) as well."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:r4-D",
        "description": "Chose \\(\\frac{28}{40}\\)",
        "rootCause": "Denominators Added Like Numerators — Multiplied the tops and the bottoms: \\(4 × 7 = 28\\) and \\(5 × 8 = 40\\), but stopped before writing it in lowest form.",
        "remediation": "\\(\\frac{28}{40} = \\frac{7}{10}\\) once both are divided by \\(4\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Order from largest to smallest: \\(\\frac{7}{12}\\); \\(\\frac{2}{3}\\); \\(\\frac{8}{9}\\)",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\), \\(\\frac{8}{9}\\), \\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\), \\(\\frac{8}{9}\\), \\(\\frac{7}{12}\\). Put the smallest bottom first, \\(3 &lt; 9 &lt; 12\\), as if fewer parts always meant a bigger fraction; over \\(36\\), \\(\\frac{8}{9} = \\frac{32}{36}\\) and \\(\\frac{2}{3} = \\frac{24}{36}\\), so \\(\\frac{8}{9} &gt; \\frac{2}{3}\\).",
        "misconceptionId": "G6-COMPARE:r5-A"
      },
      {
        "text": "\\(\\frac{8}{9}\\), \\(\\frac{2}{3}\\), \\(\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(36\\): \\(\\frac{7}{12} = \\frac{21}{36}\\), \\(\\frac{2}{3} = \\frac{24}{36}\\) and \\(\\frac{8}{9} = \\frac{32}{36}\\), so \\(\\frac{32}{36} &gt; \\frac{24}{36} &gt; \\frac{21}{36}\\) gives \\(\\frac{8}{9}\\), \\(\\frac{2}{3}\\), \\(\\frac{7}{12}\\)."
      },
      {
        "text": "\\(\\frac{2}{3}\\), \\(\\frac{7}{12}\\), \\(\\frac{8}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\), \\(\\frac{7}{12}\\), \\(\\frac{8}{9}\\). Compared only the first two, \\(\\frac{2}{3} = \\frac{24}{36}\\) and \\(\\frac{7}{12} = \\frac{21}{36}\\), and left \\(\\frac{8}{9}\\) last without comparing it; \\(\\frac{8}{9} = \\frac{32}{36}\\) is the largest.",
        "misconceptionId": "G6-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(\\frac{7}{12}\\), \\(\\frac{8}{9}\\), \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\), \\(\\frac{8}{9}\\), \\(\\frac{2}{3}\\). Left \\(\\frac{7}{12}\\) first and compared only the last two, \\(\\frac{8}{9} = \\frac{32}{36}\\) and \\(\\frac{2}{3} = \\frac{24}{36}\\); but \\(\\frac{7}{12} = \\frac{21}{36}\\) is the smallest, so it belongs last.",
        "misconceptionId": "G6-INCOMPLETE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering fractions with unlike denominators.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r5-A",
        "description": "Chose \\(\\frac{2}{3}\\), \\(\\frac{8}{9}\\), \\(\\frac{7}{12}\\)",
        "rootCause": "Values Not Actually Compared — Put the smallest bottom first, \\(3 &lt; 9 &lt; 12\\), as if fewer parts always meant a bigger fraction; over \\(36\\), \\(\\frac{8}{9} = \\frac{32}{36}\\) and \\(\\frac{2}{3} = \\frac{24}{36}\\), so \\(\\frac{8}{9} &gt; \\frac{2}{3}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-C",
        "description": "Chose \\(\\frac{2}{3}\\), \\(\\frac{7}{12}\\), \\(\\frac{8}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared only the first two, \\(\\frac{2}{3} = \\frac{24}{36}\\) and \\(\\frac{7}{12} = \\frac{21}{36}\\), and left \\(\\frac{8}{9}\\) last without comparing it; \\(\\frac{8}{9} = \\frac{32}{36}\\) is the largest.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-D",
        "description": "Chose \\(\\frac{7}{12}\\), \\(\\frac{8}{9}\\), \\(\\frac{2}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left \\(\\frac{7}{12}\\) first and compared only the last two, \\(\\frac{8}{9} = \\frac{32}{36}\\) and \\(\\frac{2}{3} = \\frac{24}{36}\\); but \\(\\frac{7}{12} = \\frac{21}{36}\\) is the smallest, so it belongs last.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Bigger numerator always means bigger fraction? Choose the verdict and reason.",
    "options": [
      {
        "text": "No: \\(\\frac{3}{8}\\) is smaller than \\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{8} = \\frac{9}{24}\\) and \\(\\frac{2}{3} = \\frac{16}{24}\\), so \\(\\frac{3}{8} &lt; \\frac{2}{3}\\) even though \\(3 &gt; 2\\)."
      },
      {
        "text": "No: \\(\\frac{5}{9}\\) is smaller than \\(\\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\frac{5}{9}\\) is smaller than \\(\\frac{7}{9}\\). Gave an example where the smaller numerator is the smaller fraction, which agrees with the claim; a counterexample needs the bigger numerator on the smaller fraction, like \\(\\frac{3}{8}\\) and \\(\\frac{2}{3}\\).",
        "misconceptionId": "G6-COMPARE:r6-B"
      },
      {
        "text": "Yes: \\(\\frac{5}{6}\\) is larger than \\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(\\frac{5}{6}\\) is larger than \\(\\frac{1}{6}\\). Used one example that fits the claim as if it proved it, \\(5 &gt; 1\\) and \\(\\frac{5}{6} &gt; \\frac{1}{6}\\), but one example cannot prove \"always\": \\(\\frac{3}{8} &lt; \\frac{2}{3}\\) although \\(3 &gt; 2\\).",
        "misconceptionId": "G6-COMPARE:r6-C"
      },
      {
        "text": "No: \\(\\frac{2}{3}\\) is smaller than \\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\frac{2}{3}\\) is smaller than \\(\\frac{3}{8}\\). Compared by numerators only, \\(2 &lt; 3\\), so \\(\\frac{2}{3}\\) was called the smaller; but \\(\\frac{2}{3} = \\frac{16}{24}\\) and \\(\\frac{3}{8} = \\frac{9}{24}\\), so \\(\\frac{2}{3}\\) is the larger.",
        "misconceptionId": "G6-INCOMPLETE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a claim about every fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r6-B",
        "description": "Chose No: \\(\\frac{5}{9}\\) is smaller than \\(\\frac{7}{9}\\)",
        "rootCause": "Values Not Actually Compared — Gave an example where the smaller numerator is the smaller fraction, which agrees with the claim; a counterexample needs the bigger numerator on the smaller fraction, like \\(\\frac{3}{8}\\) and \\(\\frac{2}{3}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:r6-C",
        "description": "Chose Yes: \\(\\frac{5}{6}\\) is larger than \\(\\frac{1}{6}\\)",
        "rootCause": "Values Not Actually Compared — Used one example that fits the claim as if it proved it, \\(5 &gt; 1\\) and \\(\\frac{5}{6} &gt; \\frac{1}{6}\\), but one example cannot prove \"always\": \\(\\frac{3}{8} &lt; \\frac{2}{3}\\) although \\(3 &gt; 2\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r6-D",
        "description": "Chose No: \\(\\frac{2}{3}\\) is smaller than \\(\\frac{3}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared by numerators only, \\(2 &lt; 3\\), so \\(\\frac{2}{3}\\) was called the smaller; but \\(\\frac{2}{3} = \\frac{16}{24}\\) and \\(\\frac{3}{8} = \\frac{9}{24}\\), so \\(\\frac{2}{3}\\) is the larger.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Which fraction has numerator \\(5\\) (parts taken) and denominator \\(7\\) (parts in the whole)?",
    "options": [
      {
        "text": "\\(\\frac{7}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{5}\\). Swapped the two numbers, putting the parts in the whole on top and the parts taken on the bottom. The numerator \\(5\\) goes on top and the denominator \\(7\\) on the bottom: \\(\\frac{5}{7}\\).",
        "misconceptionId": "G6-FRACNAME:r7-A"
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Added \\(5 + 7 = 12\\) to make the bottom number, but the denominator is already given as \\(7\\). The fraction is \\(\\frac{5}{7}\\).",
        "misconceptionId": "G6-OTHER:r7-B"
      },
      {
        "text": "\\(\\frac{5}{35}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{35}\\). Multiplied \\(5 × 7 = 35\\) to make the bottom number, but the denominator is already given as \\(7\\). The fraction is \\(\\frac{5}{7}\\).",
        "misconceptionId": "G6-OTHER:r7-C"
      },
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": true,
        "feedback": "Correct. The numerator \\(5\\) is the top number and the denominator \\(7\\) is the bottom number, so the fraction is \\(\\frac{5}{7}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for what each number of a fraction means.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACNAME:r7-A",
        "description": "Chose \\(\\frac{7}{5}\\)",
        "rootCause": "Numerator and Denominator Mixed Up (Naming a Fraction) — Swapped the two numbers, putting the parts in the whole on top and the parts taken on the bottom.",
        "remediation": "The numerator \\(5\\) goes on top and the denominator \\(7\\) on the bottom: \\(\\frac{5}{7}\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r7-B",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(5 + 7 = 12\\) to make the bottom number, but the denominator is already given as \\(7\\).",
        "remediation": "The fraction is \\(\\frac{5}{7}\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r7-C",
        "description": "Chose \\(\\frac{5}{35}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied \\(5 × 7 = 35\\) to make the bottom number, but the denominator is already given as \\(7\\).",
        "remediation": "The fraction is \\(\\frac{5}{7}\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Work out \\(\\frac{7}{4} − \\frac{2}{4}\\).",
    "options": [
      {
        "text": "\\(\\frac{5}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{16}\\). Subtracted the tops, \\(7 − 2 = 5\\), but multiplied the bottoms, \\(4 × 4 = 16\\). The parts are the same size, so the bottom stays \\(4\\): \\(\\frac{5}{4}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:r8-A"
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\). Subtracted the tops, \\(7 − 2 = 5\\), then wrote the fraction upside down. The top counts the parts and the bottom names them: \\(\\frac{5}{4}\\).",
        "misconceptionId": "G6-FRACFLIP:r8-B"
      },
      {
        "text": "\\(\\frac{5}{4}\\)",
        "correct": true,
        "feedback": "Correct. The parts are all quarters, so subtract the tops and keep the \\(4\\): \\(7 − 2 = 5\\), so \\(\\frac{7}{4} − \\frac{2}{4} = \\frac{5}{4}\\)."
      },
      {
        "text": "\\(\\frac{9}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{4}\\). Added the tops, \\(7 + 2 = 9\\), when the sign says to take away. Taking away gives \\(7 − 2 = 5\\), so \\(\\frac{5}{4}\\).",
        "misconceptionId": "G6-FRACOPS:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting fractions with the same denominator.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:r8-A",
        "description": "Chose \\(\\frac{5}{16}\\)",
        "rootCause": "Denominators Added Like Numerators — Subtracted the tops, \\(7 − 2 = 5\\), but multiplied the bottoms, \\(4 × 4 = 16\\).",
        "remediation": "The parts are the same size, so the bottom stays \\(4\\): \\(\\frac{5}{4}\\)."
      },
      {
        "misconceptionId": "G6-FRACFLIP:r8-B",
        "description": "Chose \\(\\frac{4}{5}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Subtracted the tops, \\(7 − 2 = 5\\), then wrote the fraction upside down.",
        "remediation": "The top counts the parts and the bottom names them: \\(\\frac{5}{4}\\)."
      },
      {
        "misconceptionId": "G6-FRACOPS:r8-D",
        "description": "Chose \\(\\frac{9}{4}\\)",
        "rootCause": "Wrong Operation on the Numerators — Added the tops, \\(7 + 2 = 9\\), when the sign says to take away.",
        "remediation": "Taking away gives \\(7 − 2 = 5\\), so \\(\\frac{5}{4}\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which fraction equals \\(\\frac{5}{6}\\) and has \\(12\\) as its bottom number?",
    "options": [
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Changed only the bottom to \\(12\\) and kept the top \\(5\\), but both must be multiplied by \\(2\\): \\(6 × 2 = 12\\), so \\(5 × 2 = 10\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-A"
      },
      {
        "text": "\\(\\frac{11}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{12}\\). Added to the top the \\(6\\) that the bottom grew by \\((12 − 6 = 6)\\): \\(5 + 6 = 11\\). Multiply instead: \\(5 × 2 = 10\\).",
        "misconceptionId": "G6-WRONGOP:r9-B"
      },
      {
        "text": "\\(\\frac{30}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{30}{12}\\). Multiplied the top by \\(6\\), the old bottom, instead of by \\(2\\): \\(5 × 6 = 30\\). The bottom was multiplied by \\(2\\) \\((6 × 2 = 12)\\), so the top is \\(5 × 2 = 10\\).",
        "misconceptionId": "G6-WRONGOP:r9-C"
      },
      {
        "text": "\\(\\frac{10}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 2 = 12\\), so multiply the top by \\(2\\) too: \\(5 × 2 = 10\\), so \\(\\frac{5}{6} = \\frac{10}{12}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing an equivalent fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r9-A",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed only the bottom to \\(12\\) and kept the top \\(5\\), but both must be multiplied by \\(2\\): \\(6 × 2 = 12\\), so \\(5 × 2 = 10\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:r9-B",
        "description": "Chose \\(\\frac{11}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Added to the top the \\(6\\) that the bottom grew by \\((12 − 6 = 6)\\): \\(5 + 6 = 11\\).",
        "remediation": "Multiply instead: \\(5 × 2 = 10\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:r9-C",
        "description": "Chose \\(\\frac{30}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the top by \\(6\\), the old bottom, instead of by \\(2\\): \\(5 × 6 = 30\\).",
        "remediation": "The bottom was multiplied by \\(2\\) \\((6 × 2 = 12)\\), so the top is \\(5 × 2 = 10\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Which equals \\(\\frac{7}{10} ÷ \\frac{3}{8}\\)?",
    "options": [
      {
        "text": "\\(\\frac{7}{10} × \\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10} × \\frac{3}{8}\\). Changed the ÷ to × and left \\(\\frac{3}{8}\\) as it was, but the divisor has to be turned upside down too. Turned over, \\(\\frac{3}{8}\\) becomes \\(\\frac{8}{3}\\).",
        "misconceptionId": "G6-FRACFLIP:r10-A"
      },
      {
        "text": "\\(\\frac{10}{7} × \\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{7} × \\frac{3}{8}\\). Flipped the first fraction, \\(\\frac{7}{10}\\) into \\(\\frac{10}{7}\\), instead of the divisor. Only the fraction being divided by, \\(\\frac{3}{8}\\), is flipped.",
        "misconceptionId": "G6-WRONGOP:r10-B"
      },
      {
        "text": "\\(\\frac{7}{10} × \\frac{8}{3}\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(\\frac{3}{8}\\) is multiplying by its reciprocal \\(\\frac{8}{3}\\), so \\(\\frac{7}{10} ÷ \\frac{3}{8} = \\frac{7}{10} × \\frac{8}{3}\\)."
      },
      {
        "text": "\\(\\frac{10}{7} × \\frac{8}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{7} × \\frac{8}{3}\\). Flipped both fractions, but only the divisor \\(\\frac{3}{8}\\) is flipped; turning \\(\\frac{7}{10}\\) over as well changes the value of the answer.",
        "misconceptionId": "G6-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for dividing by \\(\\frac{10}{11}\\) as multiplying by its flip.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACFLIP:r10-A",
        "description": "Chose \\(\\frac{7}{10} × \\frac{3}{8}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Changed the ÷ to × and left \\(\\frac{3}{8}\\) as it was, but the divisor has to be turned upside down too.",
        "remediation": "Turned over, \\(\\frac{3}{8}\\) becomes \\(\\frac{8}{3}\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:r10-B",
        "description": "Chose \\(\\frac{10}{7} × \\frac{3}{8}\\)",
        "rootCause": "Wrong Operation Substituted — Flipped the first fraction, \\(\\frac{7}{10}\\) into \\(\\frac{10}{7}\\), instead of the divisor.",
        "remediation": "Only the fraction being divided by, \\(\\frac{3}{8}\\), is flipped."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r10-D",
        "description": "Chose \\(\\frac{10}{7} × \\frac{8}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped both fractions, but only the divisor \\(\\frac{3}{8}\\) is flipped; turning \\(\\frac{7}{10}\\) over as well changes the value of the answer.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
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
        "text": "\\(\\frac{5}{6} &gt; \\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6} &gt; \\frac{7}{10}\\). Took the bigger bottom, \\(10 &gt; 6\\), as the bigger fraction and judged the statement false; over \\(30\\), \\(\\frac{5}{6} = \\frac{25}{30}\\) and \\(\\frac{7}{10} = \\frac{21}{30}\\), so it is true.",
        "misconceptionId": "G6-COMPARE:r11-A"
      },
      {
        "text": "\\(\\frac{7}{12} &lt; \\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{2} = \\frac{6}{12}\\) and \\(\\frac{7}{12} &gt; \\frac{6}{12}\\), so \\(\\frac{7}{12}\\) is more than \\(\\frac{1}{2}\\) and the statement is false."
      },
      {
        "text": "\\(\\frac{3}{6} = \\frac{5}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6} = \\frac{5}{10}\\). Compared the tops and bottoms, \\(3\\) ≠ \\(5\\) and \\(6\\) ≠ \\(10\\), and judged the fractions unequal; but \\(\\frac{3}{6} = \\frac{1}{2}\\) and \\(\\frac{5}{10} = \\frac{1}{2}\\), so it is true.",
        "misconceptionId": "G6-COMPARE:r11-C"
      },
      {
        "text": "\\(\\frac{5}{12} &lt; \\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12} &lt; \\frac{1}{2}\\). Read the sign \\(&lt;\\) as \"greater than\" and judged the statement false; \\(\\frac{1}{2} = \\frac{6}{12}\\) and \\(\\frac{5}{12} &lt; \\frac{6}{12}\\), so it is true.",
        "misconceptionId": "G6-FRACCMP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging statements that compare fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r11-A",
        "description": "Chose \\(\\frac{5}{6} &gt; \\frac{7}{10}\\)",
        "rootCause": "Values Not Actually Compared — Took the bigger bottom, \\(10 &gt; 6\\), as the bigger fraction and judged the statement false; over \\(30\\), \\(\\frac{5}{6} = \\frac{25}{30}\\) and \\(\\frac{7}{10} = \\frac{21}{30}\\), so it is true.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:r11-C",
        "description": "Chose \\(\\frac{3}{6} = \\frac{5}{10}\\)",
        "rootCause": "Values Not Actually Compared — Compared the tops and bottoms, \\(3\\) ≠ \\(5\\) and \\(6\\) ≠ \\(10\\), and judged the fractions unequal; but \\(\\frac{3}{6} = \\frac{1}{2}\\) and \\(\\frac{5}{10} = \\frac{1}{2}\\), so it is true.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-FRACCMP:r11-D",
        "description": "Chose \\(\\frac{5}{12} &lt; \\frac{1}{2}\\)",
        "rootCause": "Fractions Compared by Tops or Bottoms Alone — Read the sign \\(&lt;\\) as \"greater than\" and judged the statement false; \\(\\frac{1}{2} = \\frac{6}{12}\\) and \\(\\frac{5}{12} &lt; \\frac{6}{12}\\), so it is true.",
        "remediation": "Same bottoms: compare the tops. Different bottoms: rewrite both over a common denominator first, then compare."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is the claim \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{4}{10}\\) true? Choose the best reply.",
    "options": [
      {
        "text": "False: \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{11}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4} = \\frac{9}{12}\\) and \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{11}{12}\\), not \\(\\frac{4}{10}\\)."
      },
      {
        "text": "False: \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{10}{12}\\)",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{10}{12}\\). Changed only \\(\\frac{3}{4}\\) into twelfths, \\(\\frac{3}{4} = \\frac{9}{12}\\), then added the top of \\(\\frac{1}{6}\\) unchanged: \\(9 + 1 = 10\\); but \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(\\frac{9}{12} + \\frac{2}{12} = \\frac{11}{12}\\).",
        "misconceptionId": "G6-INCOMPLETE:r12-B"
      },
      {
        "text": "False: \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{4}{6}\\)",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{4}{6}\\). Kept the denominator \\(6\\) and added the tops, \\(3 + 1 = 4\\), without changing \\(\\frac{3}{4}\\) into sixths; \\(\\frac{3}{4}\\) ≠ \\(\\frac{3}{6}\\), so the sum is not \\(\\frac{4}{6}\\).",
        "misconceptionId": "G6-INCOMPLETE:r12-C"
      },
      {
        "text": "True: \\(3 + 1 = 4\\) and \\(4 + 6 = 10\\)",
        "correct": false,
        "feedback": "Chose True: \\(3 + 1 = 4\\) and \\(4 + 6 = 10\\). Added the tops and the bottoms separately, but parts of different sizes cannot be added that way: \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{11}{12}\\).",
        "misconceptionId": "G6-UNEQUAL:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a sum of unlike fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r12-B",
        "description": "Chose False: \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{10}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Changed only \\(\\frac{3}{4}\\) into twelfths, \\(\\frac{3}{4} = \\frac{9}{12}\\), then added the top of \\(\\frac{1}{6}\\) unchanged: \\(9 + 1 = 10\\); but \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(\\frac{9}{12} + \\frac{2}{12} = \\frac{11}{12}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r12-C",
        "description": "Chose False: \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{4}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Kept the denominator \\(6\\) and added the tops, \\(3 + 1 = 4\\), without changing \\(\\frac{3}{4}\\) into sixths; \\(\\frac{3}{4}\\) ≠ \\(\\frac{3}{6}\\), so the sum is not \\(\\frac{4}{6}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-UNEQUAL:r12-D",
        "description": "Chose True: \\(3 + 1 = 4\\) and \\(4 + 6 = 10\\)",
        "rootCause": "Parts Not Checked for Equal Size — Added the tops and the bottoms separately, but parts of different sizes cannot be added that way: \\(\\frac{3}{4} + \\frac{1}{6} = \\frac{11}{12}\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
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
  title: "Fractions — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Fractions and mixed numbers, equivalent fractions and lowest form, comparing and ordering, adding and subtracting, multiplying and dividing proper fractions, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter a fraction is written like 3/4, a mixed number like 2 1/3 and a blank like ☐. Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
