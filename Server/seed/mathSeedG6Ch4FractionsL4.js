// Fractions — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-fractions-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch4FractionsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-4-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 4;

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
    "tier": "C",
    "question": "How many sevenths are there in \\(5\\frac{2}{7}\\)?",
    "options": [
      {
        "text": "\\(37\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × 7 = 35\\) sevenths in \\(5\\) wholes, and \\(35 + 2 = 37\\)."
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). Multiplied \\(5 × 7 = 35\\) for the wholes and left out the \\(2\\) sevenths. \\(35 + 2 = 37\\).",
        "misconceptionId": "G6-INCOMPLETE:w1-B"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Added the whole number and the top number, \\(5 + 2 = 7\\), which counts nothing in sevenths. \\(5 × 7 = 35\\) and \\(35 + 2 = 37\\).",
        "misconceptionId": "G6-OTHER:w1-C"
      },
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). Joined the \\(5\\) and the \\(2\\) into \\(52\\), which is not a count of sevenths. \\(5 × 7 + 2 = 37\\).",
        "misconceptionId": "G6-OTHER:w1-D"
      }
    ],
    "retryHint": "Work out how many sevenths one whole holds, then take \\(5\\) wholes and add the extra sevenths.",
    "backward": "No Stage 6 objective covers changing a mixed number to an improper fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w1-B",
        "description": "Chose \\(35\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(5 × 7 = 35\\) for the wholes and left out the \\(2\\) sevenths.",
        "remediation": "\\(35 + 2 = 37\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w1-C",
        "description": "Chose \\(7\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the whole number and the top number, \\(5 + 2 = 7\\), which counts nothing in sevenths.",
        "remediation": "\\(5 × 7 = 35\\) and \\(35 + 2 = 37\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w1-D",
        "description": "Chose \\(52\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Joined the \\(5\\) and the \\(2\\) into \\(52\\), which is not a count of sevenths.",
        "remediation": "\\(5 × 7 + 2 = 37\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "tier": "H",
    "question": "☐ + \\(2\\frac{1}{2} = 5\\frac{3}{4}\\). What is ☐?",
    "options": [
      {
        "text": "\\(8\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(8\\frac{1}{4}\\). Added \\(5\\frac{3}{4} + 2\\frac{1}{2} = 8\\frac{1}{4}\\) instead of finding what is missing. ☐ is what is left when \\(2\\frac{1}{2}\\) is taken from \\(5\\frac{3}{4}\\): \\(5\\frac{3}{4} − 2\\frac{1}{2} = 3\\frac{1}{4}\\).",
        "misconceptionId": "G6-WRONGOP:w2-A"
      },
      {
        "text": "\\(3\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. ☐ = \\(5\\frac{3}{4} − 2\\frac{1}{2}\\), and \\(\\frac{1}{2} = \\frac{2}{4}\\), so \\(5\\frac{3}{4} − 2\\frac{2}{4} = 3\\frac{1}{4}\\)."
      },
      {
        "text": "\\(3\\frac{2}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{2}{4}\\). Subtracted the wholes, \\(5 − 2 = 3\\), and the tops, \\(3 − 1 = 2\\), but kept the bottom \\(4\\) without changing \\(\\frac{1}{2}\\). In quarters \\(\\frac{1}{2} = \\frac{2}{4}\\), so \\(\\frac{3}{4} − \\frac{2}{4} = \\frac{1}{4}\\) and ☐ = \\(3\\frac{1}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-C"
      },
      {
        "text": "\\(3\\frac{2}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{2}{2}\\). Subtracted the wholes, \\(5 − 2 = 3\\), the tops, \\(3 − 1 = 2\\), and the bottoms, \\(4 − 2 = 2\\). Bottoms are never subtracted: \\(\\frac{3}{4} − \\frac{2}{4} = \\frac{1}{4}\\), so \\(3\\frac{1}{4}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:w2-D"
      }
    ],
    "retryHint": "Check by adding: does your ☐ plus \\(2\\frac{1}{2}\\) reach \\(5\\frac{3}{4}\\)?",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w2-A",
        "description": "Chose \\(8\\frac{1}{4}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(5\\frac{3}{4} + 2\\frac{1}{2} = 8\\frac{1}{4}\\) instead of finding what is missing. ☐ is what is left when \\(2\\frac{1}{2}\\) is taken from \\(5\\frac{3}{4}\\): \\(5\\frac{3}{4} − 2\\frac{1}{2} = 3\\frac{1}{4}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-C",
        "description": "Chose \\(3\\frac{2}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the wholes, \\(5 − 2 = 3\\), and the tops, \\(3 − 1 = 2\\), but kept the bottom \\(4\\) without changing \\(\\frac{1}{2}\\).",
        "remediation": "In quarters \\(\\frac{1}{2} = \\frac{2}{4}\\), so \\(\\frac{3}{4} − \\frac{2}{4} = \\frac{1}{4}\\) and ☐ = \\(3\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:w2-D",
        "description": "Chose \\(3\\frac{2}{2}\\)",
        "rootCause": "Denominators Added Like Numerators — Subtracted the wholes, \\(5 − 2 = 3\\), the tops, \\(3 − 1 = 2\\), and the bottoms, \\(4 − 2 = 2\\).",
        "remediation": "Bottoms are never subtracted: \\(\\frac{3}{4} − \\frac{2}{4} = \\frac{1}{4}\\), so \\(3\\frac{1}{4}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "tier": "S",
    "question": "The HCF of \\(20\\) and \\(12\\) is \\(4\\). Write \\(\\frac{20}{12}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Divided only the top by \\(4\\) \\((20 ÷ 4 = 5)\\) and left the bottom as \\(12\\). Both must be divided: \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(\\frac{20}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{20}{3}\\). Divided only the bottom by \\(4\\) \\((12 ÷ 4 = 3)\\) and left the top as \\(20\\). Both must be divided: \\(20 ÷ 4 = 5\\).",
        "misconceptionId": "G6-EQUIV:w3-B"
      },
      {
        "text": "\\(\\frac{5}{3}\\)",
        "correct": true,
        "feedback": "Correct. Divide the top and the bottom by the HCF \\(4\\): \\(20 ÷ 4 = 5\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{20}{12} = \\frac{5}{3}\\)."
      },
      {
        "text": "\\(\\frac{10}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{6}\\). Divided by \\(2\\) instead of by the HCF \\(4\\) (\\(20 ÷ 2 = 10\\) and \\(12 ÷ 2 = 6\\)), so \\(\\frac{10}{6}\\) is still reducible: \\(\\frac{10}{6} = \\frac{5}{3}\\).",
        "misconceptionId": "G6-WRONGOP:w3-D"
      }
    ],
    "retryHint": "Use the HCF you are given on the top, and then do the same thing to the bottom.",
    "backward": "No Stage 6 objective covers a lowest form such as \\(\\frac{5}{3}\\), so Ch3 supplies the HCF as the tool; declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w3-A",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(4\\) \\((20 ÷ 4 = 5)\\) and left the bottom as \\(12\\).",
        "remediation": "Both must be divided: \\(12 ÷ 4 = 3\\)."
      },
      {
        "misconceptionId": "G6-EQUIV:w3-B",
        "description": "Chose \\(\\frac{20}{3}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided only the bottom by \\(4\\) \\((12 ÷ 4 = 3)\\) and left the top as \\(20\\).",
        "remediation": "Both must be divided: \\(20 ÷ 4 = 5\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w3-D",
        "description": "Chose \\(\\frac{10}{6}\\)",
        "rootCause": "Wrong Operation Substituted — Divided by \\(2\\) instead of by the HCF \\(4\\) (\\(20 ÷ 2 = 10\\) and \\(12 ÷ 2 = 6\\)), so \\(\\frac{10}{6}\\) is still reducible: \\(\\frac{10}{6} = \\frac{5}{3}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "tier": "S",
    "question": "A line is marked in steps of \\(\\frac{1}{8}\\). How many steps reach \\(\\frac{5}{8}\\)?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Counted the steps in the whole line: \\(8 × \\frac{1}{8} = 1\\), but \\(\\frac{5}{8}\\) is only part of the way along. Counting steps of \\(\\frac{1}{8}\\) up to \\(\\frac{5}{8}\\) gives \\(5\\).",
        "misconceptionId": "G6-FRACLINE:w4-A"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied the \\(5\\) by the \\(8\\): \\(5 × 8 = 40\\), but each step is a whole eighth, so \\(\\frac{5}{8}\\) needs only \\(5\\) steps.",
        "misconceptionId": "G6-FRACLINE:w4-B"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Subtracted the \\(5\\) from the \\(8\\): \\(8 − 5 = 3\\) counts the steps left over, not the steps used to reach \\(\\frac{5}{8}\\).",
        "misconceptionId": "G6-FRACLINE:w4-C"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. Each step is \\(\\frac{1}{8}\\), so \\(\\frac{5}{8}\\) is \\(5\\) steps: \\(\\frac{5}{8} ÷ \\frac{1}{8} = 5\\)."
      }
    ],
    "retryHint": "Treat the steps as equal jumps along the line and count how many jumps of that size are needed to reach the mark.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACLINE:w4-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Number Line Steps Miscounted — Counted the steps in the whole line: \\(8 × \\frac{1}{8} = 1\\), but \\(\\frac{5}{8}\\) is only part of the way along.",
        "remediation": "Counting steps of \\(\\frac{1}{8}\\) up to \\(\\frac{5}{8}\\) gives \\(5\\)."
      },
      {
        "misconceptionId": "G6-FRACLINE:w4-B",
        "description": "Chose \\(40\\)",
        "rootCause": "Number Line Steps Miscounted — Multiplied the \\(5\\) by the \\(8\\): \\(5 × 8 = 40\\), but each step is a whole eighth, so \\(\\frac{5}{8}\\) needs only \\(5\\) steps.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      },
      {
        "misconceptionId": "G6-FRACLINE:w4-C",
        "description": "Chose \\(3\\)",
        "rootCause": "Number Line Steps Miscounted — Subtracted the \\(5\\) from the \\(8\\): \\(8 − 5 = 3\\) counts the steps left over, not the steps used to reach \\(\\frac{5}{8}\\).",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "tier": "H",
    "question": "Order from largest to smallest: \\(\\frac{3}{4}\\); \\(\\frac{5}{6}\\); \\(\\frac{2}{3}\\); \\(\\frac{7}{10}\\)",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{6}\\), \\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{6}\\), \\(\\frac{7}{10}\\). Put the smallest bottom first, \\(3 &lt; 4 &lt; 6 &lt; 10\\), as if fewer parts always meant a bigger fraction; over \\(60\\), \\(\\frac{7}{10} = \\frac{42}{60}\\) and \\(\\frac{5}{6} = \\frac{50}{60}\\), so \\(\\frac{5}{6} &gt; \\frac{7}{10}\\).",
        "misconceptionId": "G6-COMPARE:w5-A"
      },
      {
        "text": "\\(\\frac{7}{10}\\), \\(\\frac{5}{6}\\), \\(\\frac{3}{4}\\), \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\), \\(\\frac{5}{6}\\), \\(\\frac{3}{4}\\), \\(\\frac{2}{3}\\). Ordered by the tops alone, \\(7 &gt; 5 &gt; 3 &gt; 2\\), and ignored the bottoms; over \\(60\\), \\(\\frac{7}{10} = \\frac{42}{60}\\) and \\(\\frac{5}{6} = \\frac{50}{60}\\), so \\(\\frac{7}{10} &lt; \\frac{5}{6}\\).",
        "misconceptionId": "G6-INCOMPLETE:w5-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\), \\(\\frac{7}{10}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\), \\(\\frac{7}{10}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{6}\\). Listed the smallest first instead of the largest first; over \\(60\\), \\(\\frac{2}{3} = \\frac{40}{60} &lt; \\frac{7}{10} = \\frac{42}{60} &lt; \\frac{3}{4} = \\frac{45}{60} &lt; \\frac{5}{6} = \\frac{50}{60}\\).",
        "misconceptionId": "G6-WRONGOP:w5-C"
      },
      {
        "text": "\\(\\frac{5}{6}\\), \\(\\frac{3}{4}\\), \\(\\frac{7}{10}\\), \\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(60\\): \\(\\frac{3}{4} = \\frac{45}{60}\\), \\(\\frac{5}{6} = \\frac{50}{60}\\), \\(\\frac{2}{3} = \\frac{40}{60}\\) and \\(\\frac{7}{10} = \\frac{42}{60}\\), so \\(50 &gt; 45 &gt; 42 &gt; 40\\) gives \\(\\frac{5}{6}\\), \\(\\frac{3}{4}\\), \\(\\frac{7}{10}\\), \\(\\frac{2}{3}\\)."
      }
    ],
    "retryHint": "Find one number that all four bottoms divide into, then rewrite each fraction over it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:w5-A",
        "description": "Chose \\(\\frac{2}{3}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{6}\\), \\(\\frac{7}{10}\\)",
        "rootCause": "Values Not Actually Compared — Put the smallest bottom first, \\(3 &lt; 4 &lt; 6 &lt; 10\\), as if fewer parts always meant a bigger fraction; over \\(60\\), \\(\\frac{7}{10} = \\frac{42}{60}\\) and \\(\\frac{5}{6} = \\frac{50}{60}\\), so \\(\\frac{5}{6} &gt; \\frac{7}{10}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-B",
        "description": "Chose \\(\\frac{7}{10}\\), \\(\\frac{5}{6}\\), \\(\\frac{3}{4}\\), \\(\\frac{2}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the tops alone, \\(7 &gt; 5 &gt; 3 &gt; 2\\), and ignored the bottoms; over \\(60\\), \\(\\frac{7}{10} = \\frac{42}{60}\\) and \\(\\frac{5}{6} = \\frac{50}{60}\\), so \\(\\frac{7}{10} &lt; \\frac{5}{6}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:w5-C",
        "description": "Chose \\(\\frac{2}{3}\\), \\(\\frac{7}{10}\\), \\(\\frac{3}{4}\\), \\(\\frac{5}{6}\\)",
        "rootCause": "Wrong Operation Substituted — Listed the smallest first instead of the largest first; over \\(60\\), \\(\\frac{2}{3} = \\frac{40}{60} &lt; \\frac{7}{10} = \\frac{42}{60} &lt; \\frac{3}{4} = \\frac{45}{60} &lt; \\frac{5}{6} = \\frac{50}{60}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "C",
    "question": "Two proper fractions always add to more than \\(\\frac{1}{2}\\)? Choose verdict and reason.",
    "options": [
      {
        "text": "Yes: \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\), which is more than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\), which is more than \\(\\frac{1}{2}\\). Tested one pair that gives more than \\(\\frac{1}{2}\\) and took it as proof, but \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\) is only one case; \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8}\\) is below \\(\\frac{1}{2}\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-A"
      },
      {
        "text": "No: \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8}\\), which is less than \\(\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8} = \\frac{1}{4}\\), and \\(\\frac{1}{4} &lt; \\frac{1}{2}\\), although both fractions are proper."
      },
      {
        "text": "Yes: each fraction is more than \\(0\\), so the sum is more than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Yes: each fraction is more than \\(0\\), so the sum is more than \\(\\frac{1}{2}\\). Assumed that any positive fractions must total more than \\(\\frac{1}{2}\\), but \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8}\\), and \\(\\frac{2}{8}\\) is less than \\(\\frac{1}{2}\\).",
        "misconceptionId": "G6-OTHER:w6-C"
      },
      {
        "text": "No: \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{16}\\), which is less than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{16}\\), which is less than \\(\\frac{1}{2}\\). Added the tops and the bottoms, \\(1 + 1 = 2\\) and \\(8 + 8 = 16\\), but eighths add as eighths: \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8}\\), not \\(\\frac{2}{16}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:w6-D"
      }
    ],
    "retryHint": "Try two small fractions, such as ones with a large denominator, add them, and compare the total with \\(\\frac{1}{2}\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w6-A",
        "description": "Chose Yes: \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\), which is more than \\(\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tested one pair that gives more than \\(\\frac{1}{2}\\) and took it as proof, but \\(\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}\\) is only one case; \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8}\\) is below \\(\\frac{1}{2}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:w6-C",
        "description": "Chose Yes: each fraction is more than \\(0\\), so the sum is more than \\(\\frac{1}{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Assumed that any positive fractions must total more than \\(\\frac{1}{2}\\), but \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8}\\), and \\(\\frac{2}{8}\\) is less than \\(\\frac{1}{2}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:w6-D",
        "description": "Chose No: \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{16}\\), which is less than \\(\\frac{1}{2}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms, \\(1 + 1 = 2\\) and \\(8 + 8 = 16\\), but eighths add as eighths: \\(\\frac{1}{8} + \\frac{1}{8} = \\frac{2}{8}\\), not \\(\\frac{2}{16}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "tier": "H",
    "question": "Which fraction lies between \\(3\\) and \\(4\\)?",
    "options": [
      {
        "text": "\\(\\frac{25}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 3 = 21\\) and \\(25 − 21 = 4\\), so \\(\\frac{25}{7} = 3\\frac{4}{7}\\), which lies between \\(3\\) and \\(4\\)."
      },
      {
        "text": "\\(\\frac{28}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{28}{7}\\). Divided \\(28\\) by \\(7\\) to get \\(4\\) wholes exactly: \\(28 ÷ 7 = 4\\). That is the end point \\(4\\) itself, not a number between \\(3\\) and \\(4\\).",
        "misconceptionId": "G6-OTHER:w7-B"
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Wrote the two whole numbers as a fraction, \\(3\\) over \\(4\\), which is less than \\(1\\) whole: \\(\\frac{3}{4} &lt; 1\\).",
        "misconceptionId": "G6-FRACWHOLE:w7-C"
      },
      {
        "text": "\\(\\frac{32}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{32}{7}\\). Took the first digit of \\(32\\) as the whole number, \\(3\\), but \\(7 × 4 = 28\\) and \\(32 − 28 = 4\\), so \\(\\frac{32}{7} = 4\\frac{4}{7}\\), which is more than \\(4\\).",
        "misconceptionId": "G6-FRACWHOLE:w7-D"
      }
    ],
    "retryHint": "Write each fraction as a mixed number and look at its whole number.",
    "backward": "Ordering and placing mixed numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w7-B",
        "description": "Chose \\(\\frac{28}{7}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided \\(28\\) by \\(7\\) to get \\(4\\) wholes exactly: \\(28 ÷ 7 = 4\\).",
        "remediation": "That is the end point \\(4\\) itself, not a number between \\(3\\) and \\(4\\)."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:w7-C",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the two whole numbers as a fraction, \\(3\\) over \\(4\\), which is less than \\(1\\) whole: \\(\\frac{3}{4} &lt; 1\\).",
        "remediation": "The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:w7-D",
        "description": "Chose \\(\\frac{32}{7}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Took the first digit of \\(32\\) as the whole number, \\(3\\), but \\(7 × 4 = 28\\) and \\(32 − 28 = 4\\), so \\(\\frac{32}{7} = 4\\frac{4}{7}\\), which is more than \\(4\\).",
        "remediation": "The denominator counts all the equal parts of the whole; the numerator counts the parts you are asked about."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "tier": "C",
    "question": "Which list holds every eighth between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\)?",
    "options": [
      {
        "text": "\\(\\frac{2}{8}\\), \\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\), \\(\\frac{5}{8}\\), \\(\\frac{6}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{8}\\), \\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\), \\(\\frac{5}{8}\\), \\(\\frac{6}{8}\\). Converted correctly, \\(\\frac{1}{4} = \\frac{2}{8}\\) and \\(\\frac{3}{4} = \\frac{6}{8}\\), but then listed the two ends as well; \"between\" leaves out \\(\\frac{2}{8}\\) and \\(\\frac{6}{8}\\).",
        "misconceptionId": "G6-INCOMPLETE:w8-A"
      },
      {
        "text": "\\(\\frac{3}{8}\\), \\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\), \\(\\frac{5}{8}\\). Left out \\(\\frac{4}{8}\\) because \\(\\frac{4}{8} = \\frac{1}{2}\\) simplifies, but \\(\\frac{4}{8}\\) is still an eighth and lies between \\(\\frac{2}{8}\\) and \\(\\frac{6}{8}\\).",
        "misconceptionId": "G6-INCOMPLETE:w8-B"
      },
      {
        "text": "\\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\), \\(\\frac{5}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{4} = \\frac{2}{8}\\) and \\(\\frac{3}{4} = \\frac{6}{8}\\), so the eighths between them are \\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\), \\(\\frac{5}{8}\\)."
      },
      {
        "text": "\\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\), \\(\\frac{5}{8}\\), \\(\\frac{6}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\), \\(\\frac{5}{8}\\), \\(\\frac{6}{8}\\). Included \\(\\frac{6}{8}\\), the upper end, although \\(\\frac{6}{8} = \\frac{3}{4}\\) is not between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\); the list must stop at \\(\\frac{5}{8}\\).",
        "misconceptionId": "G6-OTHER:w8-D"
      }
    ],
    "retryHint": "Write \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\) as eighths, then list the eighths that lie strictly inside.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w8-A",
        "description": "Chose \\(\\frac{2}{8}\\), \\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\), \\(\\frac{5}{8}\\), \\(\\frac{6}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Converted correctly, \\(\\frac{1}{4} = \\frac{2}{8}\\) and \\(\\frac{3}{4} = \\frac{6}{8}\\), but then listed the two ends as well; \"between\" leaves out \\(\\frac{2}{8}\\) and \\(\\frac{6}{8}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w8-B",
        "description": "Chose \\(\\frac{3}{8}\\), \\(\\frac{5}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\(\\frac{4}{8}\\) because \\(\\frac{4}{8} = \\frac{1}{2}\\) simplifies, but \\(\\frac{4}{8}\\) is still an eighth and lies between \\(\\frac{2}{8}\\) and \\(\\frac{6}{8}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:w8-D",
        "description": "Chose \\(\\frac{3}{8}\\), \\(\\frac{4}{8}\\), \\(\\frac{5}{8}\\), \\(\\frac{6}{8}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Included \\(\\frac{6}{8}\\), the upper end, although \\(\\frac{6}{8} = \\frac{3}{4}\\) is not between \\(\\frac{1}{4}\\) and \\(\\frac{3}{4}\\); the list must stop at \\(\\frac{5}{8}\\).",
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
    "clusterName": "Fractions and mixed numbers",
    "tier": "S",
    "question": "Write \\(7\\frac{2}{7}\\) as an improper fraction.",
    "options": [
      {
        "text": "\\(\\frac{49}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{49}{7}\\). Multiplied \\(7 × 7 = 49\\) for the wholes and left out the \\(2\\) sevenths. \\(49 + 2 = 51\\).",
        "misconceptionId": "G6-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(\\frac{9}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{7}\\). Added the whole number to the top, \\(7 + 2 = 9\\), so each whole counted as one seventh. \\(7 × 7 = 49\\) sevenths, and \\(49 + 2 = 51\\).",
        "misconceptionId": "G6-COUNT:d1-B"
      },
      {
        "text": "\\(\\frac{21}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{21}{7}\\). Multiplied the whole number by the top, \\(7 × 2 = 14\\), then added the bottom, \\(14 + 7 = 21\\), which mixes up the roles. \\(7 × 7 + 2 = 51\\).",
        "misconceptionId": "G6-FRACMIX:d1-C"
      },
      {
        "text": "\\(\\frac{51}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 7 = 49\\) sevenths in the wholes, and \\(49 + 2 = 51\\), so \\(\\frac{51}{7}\\)."
      }
    ],
    "backward": "No Stage 6 objective covers changing a mixed number to an improper fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d1-A",
        "description": "Chose \\(\\frac{49}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(7 × 7 = 49\\) for the wholes and left out the \\(2\\) sevenths.",
        "remediation": "\\(49 + 2 = 51\\)."
      },
      {
        "misconceptionId": "G6-COUNT:d1-B",
        "description": "Chose \\(\\frac{9}{7}\\)",
        "rootCause": "Counting Off-By-One — Added the whole number to the top, \\(7 + 2 = 9\\), so each whole counted as one seventh.",
        "remediation": "\\(7 × 7 = 49\\) sevenths, and \\(49 + 2 = 51\\)."
      },
      {
        "misconceptionId": "G6-FRACMIX:d1-C",
        "description": "Chose \\(\\frac{21}{7}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Multiplied the whole number by the top, \\(7 × 2 = 14\\), then added the bottom, \\(14 + 7 = 21\\), which mixes up the roles.",
        "remediation": "\\(7 × 7 + 2 = 51\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "tier": "S",
    "question": "\\(\\frac{\\square}{9} + \\frac{3}{9} = \\frac{13}{9}\\). What number is ☐?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. The tops must make \\(13\\) in all, so ☐ = \\(13 − 3 = 10\\), and \\(\\frac{10}{9} + \\frac{3}{9} = \\frac{13}{9}\\). (bw: no Stage 6 objective covers adding or subtracting fractions with the same denominator; this is a declared extension)"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Added \\(13 + 3 = 16\\) instead of taking \\(3\\) away from \\(13\\). The missing top is \\(13 − 3 = 10\\).",
        "misconceptionId": "G6-WRONGOP:d2-B"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Copied the top of \\(\\frac{13}{9}\\) without taking away the \\(3\\) that is already there. The missing top is \\(13 − 3 = 10\\).",
        "misconceptionId": "G6-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Subtracted the bottom, \\(13 − 9 = 4\\), instead of the \\(3\\) that is already there. The missing top is \\(13 − 3 = 10\\).",
        "misconceptionId": "G6-WRONGOP:d2-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d2-B",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(13 + 3 = 16\\) instead of taking \\(3\\) away from \\(13\\).",
        "remediation": "The missing top is \\(13 − 3 = 10\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d2-C",
        "description": "Chose \\(13\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Copied the top of \\(\\frac{13}{9}\\) without taking away the \\(3\\) that is already there.",
        "remediation": "The missing top is \\(13 − 3 = 10\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d2-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the bottom, \\(13 − 9 = 4\\), instead of the \\(3\\) that is already there.",
        "remediation": "The missing top is \\(13 − 3 = 10\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "tier": "T",
    "question": "Write \\(\\frac{42}{9}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{42}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{42}{9}\\). Tried \\(2\\) as a common factor, found that \\(9\\) is odd, and decided nothing divides both; but \\(3\\) does: \\(42 ÷ 3 = 14\\) and \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G6-WRONGOP:d3-A"
      },
      {
        "text": "\\(\\frac{14}{3}\\)",
        "correct": true,
        "feedback": "Correct. The HCF of \\(42\\) and \\(9\\) is \\(3\\): \\(42 ÷ 3 = 14\\) and \\(9 ÷ 3 = 3\\), so \\(\\frac{42}{9} = \\frac{14}{3}\\)."
      },
      {
        "text": "\\(\\frac{14}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{9}\\). Divided only the top by \\(3\\) \\((42 ÷ 3 = 14)\\) and left the bottom as \\(9\\). Both must be divided: \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(\\frac{6}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{9}\\). Divided only the top by \\(7\\) \\((42 ÷ 7 = 6)\\), a factor of \\(42\\) that does not divide \\(9\\), and left the bottom as \\(9\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-D"
      }
    ],
    "backward": "No Stage 6 objective covers a lowest form such as \\(\\frac{14}{3}\\), so Ch3 supplies the HCF as the tool; declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d3-A",
        "description": "Chose \\(\\frac{42}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Tried \\(2\\) as a common factor, found that \\(9\\) is odd, and decided nothing divides both; but \\(3\\) does: \\(42 ÷ 3 = 14\\) and \\(9 ÷ 3 = 3\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-C",
        "description": "Chose \\(\\frac{14}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(3\\) \\((42 ÷ 3 = 14)\\) and left the bottom as \\(9\\).",
        "remediation": "Both must be divided: \\(9 ÷ 3 = 3\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-D",
        "description": "Chose \\(\\frac{6}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(7\\) \\((42 ÷ 7 = 6)\\), a factor of \\(42\\) that does not divide \\(9\\), and left the bottom as \\(9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "tier": "H",
    "question": "☐ × \\(\\frac{6}{11} = \\frac{3}{4}\\). What fraction is ☐, in lowest form?",
    "options": [
      {
        "text": "\\(\\frac{9}{22}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{22}\\). Multiplied \\(\\frac{3}{4}\\) by \\(\\frac{6}{11}\\) instead of undoing the multiplication: \\(\\frac{3}{4} × \\frac{6}{11} = \\frac{18}{44} = \\frac{9}{22}\\).",
        "misconceptionId": "G6-WRONGOP:d4-A"
      },
      {
        "text": "\\(\\frac{11}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{2}\\). Flipped \\(\\frac{6}{11}\\) to \\(\\frac{11}{6}\\) and multiplied the tops only: \\(3 × 11 = 33\\) and kept \\(6\\) below, so \\(\\frac{33}{6} = \\frac{11}{2}\\), losing the \\(4\\) from the bottom.",
        "misconceptionId": "G6-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(\\frac{11}{8}\\)",
        "correct": true,
        "feedback": "Correct. Undo × \\(\\frac{6}{11}\\) by dividing by \\(\\frac{6}{11}\\): ☐ = \\(\\frac{3}{4} ÷ \\frac{6}{11} = \\frac{3}{4} × \\frac{11}{6} = \\frac{1}{4} × \\frac{11}{2} = \\frac{11}{8}\\)."
      },
      {
        "text": "\\(\\frac{22}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{22}{9}\\). Flipped both fractions: \\(\\frac{4}{3} × \\frac{11}{6} = \\frac{44}{18} = \\frac{22}{9}\\), but only \\(\\frac{6}{11}\\) is flipped.",
        "misconceptionId": "G6-INCOMPLETE:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d4-A",
        "description": "Chose \\(\\frac{9}{22}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(\\frac{3}{4}\\) by \\(\\frac{6}{11}\\) instead of undoing the multiplication: \\(\\frac{3}{4} × \\frac{6}{11} = \\frac{18}{44} = \\frac{9}{22}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-B",
        "description": "Chose \\(\\frac{11}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped \\(\\frac{6}{11}\\) to \\(\\frac{11}{6}\\) and multiplied the tops only: \\(3 × 11 = 33\\) and kept \\(6\\) below, so \\(\\frac{33}{6} = \\frac{11}{2}\\), losing the \\(4\\) from the bottom.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-D",
        "description": "Chose \\(\\frac{22}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped both fractions: \\(\\frac{4}{3} × \\frac{11}{6} = \\frac{44}{18} = \\frac{22}{9}\\), but only \\(\\frac{6}{11}\\) is flipped.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "tier": "C",
    "question": "Which is larger, \\(\\frac{3}{11}\\) or \\(\\frac{3}{12}\\)?",
    "options": [
      {
        "text": "\\(\\frac{3}{12}\\) is larger",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\) is larger. Took the bigger bottom, \\(12 &gt; 11\\), as the bigger fraction; with the same top, more parts means smaller parts, so \\(\\frac{3}{12} &lt; \\frac{3}{11}\\).",
        "misconceptionId": "G6-COMPARE:d5-A"
      },
      {
        "text": "\\(\\frac{3}{11}\\) is larger",
        "correct": true,
        "feedback": "Correct. The tops are equal and elevenths are bigger parts than twelfths, so \\(3\\) elevenths are more than \\(3\\) twelfths: \\(\\frac{3}{11} &gt; \\frac{3}{12}\\)."
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Saw the same top, \\(3\\) and \\(3\\), and called the fractions equal, but the bottoms differ; elevenths are bigger than twelfths, so \\(\\frac{3}{11} &gt; \\frac{3}{12}\\).",
        "misconceptionId": "G6-COMPARE:d5-C"
      },
      {
        "text": "They cannot be compared",
        "correct": false,
        "feedback": "Chose They cannot be compared. Stopped because the bottoms \\(11\\) and \\(12\\) differ, but with the same top the fraction cut into fewer parts is larger: \\(\\frac{3}{11} &gt; \\frac{3}{12}\\).",
        "misconceptionId": "G6-COMPARE:d5-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d5-A",
        "description": "Chose \\(\\frac{3}{12}\\) is larger",
        "rootCause": "Values Not Actually Compared — Took the bigger bottom, \\(12 &gt; 11\\), as the bigger fraction; with the same top, more parts means smaller parts, so \\(\\frac{3}{12} &lt; \\frac{3}{11}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-C",
        "description": "Chose They are equal",
        "rootCause": "Values Not Actually Compared — Saw the same top, \\(3\\) and \\(3\\), and called the fractions equal, but the bottoms differ; elevenths are bigger than twelfths, so \\(\\frac{3}{11} &gt; \\frac{3}{12}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-D",
        "description": "Chose They cannot be compared",
        "rootCause": "Values Not Actually Compared — Stopped because the bottoms \\(11\\) and \\(12\\) differ, but with the same top the fraction cut into fewer parts is larger: \\(\\frac{3}{11} &gt; \\frac{3}{12}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "T",
    "question": "Work out \\(\\frac{2}{3} ÷ \\frac{1}{4} × 3\\).",
    "options": [
      {
        "text": "equals \\(\\frac{8}{9}\\)",
        "correct": false,
        "feedback": "Chose equals \\(\\frac{8}{9}\\). Multiplied first, \\(\\frac{1}{4} × 3 = \\frac{3}{4}\\), then divided \\(\\frac{2}{3} ÷ \\frac{3}{4} = \\frac{8}{9}\\); but ÷ and × go left to right, so \\(\\frac{2}{3} ÷ \\frac{1}{4} = \\frac{8}{3}\\) comes first.",
        "misconceptionId": "G6-OPORDER:d6-A"
      },
      {
        "text": "equals \\(18\\)",
        "correct": false,
        "feedback": "Chose equals \\(18\\). Flipped both fractions, so \\(\\frac{2}{3} ÷ \\frac{1}{4}\\) became \\(\\frac{3}{2} × 4 = 6\\), then \\(6 × 3 = 18\\); but only the divisor is flipped: \\(\\frac{2}{3} × 4 = \\frac{8}{3}\\), and \\(\\frac{8}{3} × 3 = 8\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-B"
      },
      {
        "text": "equals \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose equals \\(\\frac{1}{2}\\). Multiplied by \\(\\frac{1}{4}\\) instead of dividing by it, \\(\\frac{2}{3} × \\frac{1}{4} × 3 = \\frac{1}{2}\\); but dividing by \\(\\frac{1}{4}\\) means × \\(4\\): \\(\\frac{2}{3} × 4 = \\frac{8}{3}\\).",
        "misconceptionId": "G6-FRACQTY:d6-C"
      },
      {
        "text": "equals \\(8\\)",
        "correct": true,
        "feedback": "Correct. Left to right: \\(\\frac{2}{3} ÷ \\frac{1}{4} = \\frac{2}{3} × 4 = \\frac{8}{3}\\), then \\(\\frac{8}{3} × 3 = 8\\)."
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPORDER:d6-A",
        "description": "Chose equals \\(\\frac{8}{9}\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Multiplied first, \\(\\frac{1}{4} × 3 = \\frac{3}{4}\\), then divided \\(\\frac{2}{3} ÷ \\frac{3}{4} = \\frac{8}{9}\\); but ÷ and × go left to right, so \\(\\frac{2}{3} ÷ \\frac{1}{4} = \\frac{8}{3}\\) comes first.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-B",
        "description": "Chose equals \\(18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped both fractions, so \\(\\frac{2}{3} ÷ \\frac{1}{4}\\) became \\(\\frac{3}{2} × 4 = 6\\), then \\(6 × 3 = 18\\); but only the divisor is flipped: \\(\\frac{2}{3} × 4 = \\frac{8}{3}\\), and \\(\\frac{8}{3} × 3 = 8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FRACQTY:d6-C",
        "description": "Chose equals \\(\\frac{1}{2}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied by \\(\\frac{1}{4}\\) instead of dividing by it, \\(\\frac{2}{3} × \\frac{1}{4} × 3 = \\frac{1}{2}\\); but dividing by \\(\\frac{1}{4}\\) means × \\(4\\): \\(\\frac{2}{3} × 4 = \\frac{8}{3}\\).",
        "remediation": "To find 3/4 of 36, share 36 into 4 equal groups (9 each) and take 3 of them (27). To find the whole from a part, find one part first."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "tier": "S",
    "question": "Denominator \\(7\\); numerator is \\(5\\) more than the denominator. Which fraction?",
    "options": [
      {
        "text": "\\(\\frac{12}{7}\\)",
        "correct": true,
        "feedback": "Correct. The numerator is \\(7 + 5 = 12\\), so the fraction is \\(\\frac{12}{7}\\)."
      },
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{7}\\). Subtracted \\(7 − 5 = 2\\) for the numerator, but the numerator is \\(5\\) more than \\(7\\), so \\(7 + 5 = 12\\).",
        "misconceptionId": "G6-OTHER:d7-B"
      },
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7}\\). Used \\(5\\) as the numerator without adding it on to the denominator. The numerator is \\(7 + 5 = 12\\).",
        "misconceptionId": "G6-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\). Wrote the numerator \\(12\\) and the denominator \\(7\\) the wrong way round, since \\(7 + 5 = 12\\) is the numerator and belongs on top: \\(\\frac{12}{7}\\).",
        "misconceptionId": "G6-FRACNAME:d7-D"
      }
    ],
    "backward": "No Stage 6 objective covers what each number of a fraction means; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d7-B",
        "description": "Chose \\(\\frac{2}{7}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted \\(7 − 5 = 2\\) for the numerator, but the numerator is \\(5\\) more than \\(7\\), so \\(7 + 5 = 12\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d7-C",
        "description": "Chose \\(\\frac{5}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(5\\) as the numerator without adding it on to the denominator.",
        "remediation": "The numerator is \\(7 + 5 = 12\\)."
      },
      {
        "misconceptionId": "G6-FRACNAME:d7-D",
        "description": "Chose \\(\\frac{7}{12}\\)",
        "rootCause": "Numerator and Denominator Mixed Up (Naming a Fraction) — Wrote the numerator \\(12\\) and the denominator \\(7\\) the wrong way round, since \\(7 + 5 = 12\\) is the numerator and belongs on top: \\(\\frac{12}{7}\\).",
        "remediation": "The bottom number counts all the equal parts of the whole; the top number counts the parts taken."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "tier": "C",
    "question": "Anu has \\(2\\frac{1}{9}\\) litres of juice. Ben has \\(1\\frac{4}{9}\\) litres more. How much has Ben?",
    "options": [
      {
        "text": "\\(1\\frac{3}{9}\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{9}\\) litres of juice. Subtracted, \\(2 − 1 = 1\\) and \\(\\frac{4}{9} − \\frac{1}{9} = \\frac{3}{9}\\), though Ben has more than Anu. More means add: \\(2\\frac{1}{9} + 1\\frac{4}{9} = 3\\frac{5}{9}\\).",
        "misconceptionId": "G6-OTHER:d8-A"
      },
      {
        "text": "\\(2\\frac{5}{9}\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(2\\frac{5}{9}\\) litres of juice. Added the fractions, \\(\\frac{1}{9} + \\frac{4}{9} = \\frac{5}{9}\\), but kept only Anu's \\(2\\) wholes and left out the extra \\(1\\). The wholes add too: \\(2 + 1 = 3\\), so \\(3\\frac{5}{9}\\).",
        "misconceptionId": "G6-INCOMPLETE:d8-B"
      },
      {
        "text": "\\(3\\frac{5}{9}\\) litres of juice",
        "correct": true,
        "feedback": "Correct. Add the wholes, \\(2 + 1 = 3\\), and the ninths, \\(\\frac{1}{9} + \\frac{4}{9} = \\frac{5}{9}\\), so \\(2\\frac{1}{9} + 1\\frac{4}{9} = 3\\frac{5}{9}\\) litres of juice."
      },
      {
        "text": "\\(3\\frac{5}{18}\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(3\\frac{5}{18}\\) litres of juice. Added the wholes, \\(2 + 1 = 3\\), and the tops, \\(1 + 4 = 5\\), but also added the bottoms, \\(9 + 9 = 18\\). The parts are ninths in both, so the bottom stays \\(9\\): \\(3\\frac{5}{9}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d8-D"
      }
    ],
    "backward": "Comparing fractions with the same or related denominators, from Stage 6, for the like-denominator step; adding mixed numbers has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d8-A",
        "description": "Chose \\(1\\frac{3}{9}\\) litres of juice",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted, \\(2 − 1 = 1\\) and \\(\\frac{4}{9} − \\frac{1}{9} = \\frac{3}{9}\\), though Ben has more than Anu.",
        "remediation": "More means add: \\(2\\frac{1}{9} + 1\\frac{4}{9} = 3\\frac{5}{9}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d8-B",
        "description": "Chose \\(2\\frac{5}{9}\\) litres of juice",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the fractions, \\(\\frac{1}{9} + \\frac{4}{9} = \\frac{5}{9}\\), but kept only Anu's \\(2\\) wholes and left out the extra \\(1\\).",
        "remediation": "The wholes add too: \\(2 + 1 = 3\\), so \\(3\\frac{5}{9}\\)."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d8-D",
        "description": "Chose \\(3\\frac{5}{18}\\) litres of juice",
        "rootCause": "Denominators Added Like Numerators — Added the wholes, \\(2 + 1 = 3\\), and the tops, \\(1 + 4 = 5\\), but also added the bottoms, \\(9 + 9 = 18\\).",
        "remediation": "The parts are ninths in both, so the bottom stays \\(9\\): \\(3\\frac{5}{9}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "tier": "H",
    "question": "Add \\(4\\) to \\(2\\) and \\(6\\) to \\(3\\) to turn \\(\\frac{2}{3}\\) into \\(\\frac{6}{9}\\). Equal? Why?",
    "options": [
      {
        "text": "No: different amounts were added to the top and the bottom.",
        "correct": false,
        "feedback": "Chose No: different amounts were added to the top and the bottom. Judged by the amounts (\\(4\\) and \\(6\\)) instead of the result, but \\(6 ÷ 3 = 2\\) and \\(9 ÷ 3 = 3\\), so \\(\\frac{6}{9} = \\frac{2}{3}\\).",
        "misconceptionId": "G6-WRONGOP:d9-A"
      },
      {
        "text": "Yes: \\(\\frac{6}{9} = \\frac{2}{3}\\), because \\(6 ÷ 3 = 2\\) and \\(9 ÷ 3 = 3\\).",
        "correct": true,
        "feedback": "Correct. \\(6 ÷ 3 = 2\\) and \\(9 ÷ 3 = 3\\), so \\(\\frac{6}{9}\\) reduces to \\(\\frac{2}{3}\\)."
      },
      {
        "text": "Yes: adding to the top and the bottom always keeps a fraction equal.",
        "correct": false,
        "feedback": "Chose Yes: adding to the top and the bottom always keeps a fraction equal. Took one true result as proof of a rule, but the rule fails: adding \\(2\\) to the top and bottom of \\(\\frac{3}{4}\\) gives \\(\\frac{5}{6}\\), and \\(\\frac{5}{6} = \\frac{10}{12}\\) while \\(\\frac{3}{4} = \\frac{9}{12}\\).",
        "misconceptionId": "G6-EQUIV:d9-C"
      },
      {
        "text": "No: \\(\\frac{6}{9}\\) is bigger than \\(\\frac{2}{3}\\) because \\(6\\) and \\(9\\) are bigger numbers.",
        "correct": false,
        "feedback": "Chose No: \\(\\frac{6}{9}\\) is bigger than \\(\\frac{2}{3}\\) because \\(6\\) and \\(9\\) are bigger numbers. Compared the size of the numbers instead of the fractions, but \\(\\frac{6}{9}\\) reduces to \\(\\frac{2}{3}\\) since \\(6 ÷ 3 = 2\\) and \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G6-UNEQUAL:d9-D"
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d9-A",
        "description": "Chose No: different amounts were added to the top and the bottom.",
        "rootCause": "Wrong Operation Substituted — Judged by the amounts (\\(4\\) and \\(6\\)) instead of the result, but \\(6 ÷ 3 = 2\\) and \\(9 ÷ 3 = 3\\), so \\(\\frac{6}{9} = \\frac{2}{3}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-EQUIV:d9-C",
        "description": "Chose Yes: adding to the top and the bottom always keeps a fraction equal.",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Took one true result as proof of a rule, but the rule fails: adding \\(2\\) to the top and bottom of \\(\\frac{3}{4}\\) gives \\(\\frac{5}{6}\\), and \\(\\frac{5}{6} = \\frac{10}{12}\\) while \\(\\frac{3}{4} = \\frac{9}{12}\\).",
        "remediation": "An equivalent fraction multiplies (or divides) the top and the bottom by the same number: 2/5 = 4/10. Adding to both changes the amount."
      },
      {
        "misconceptionId": "G6-UNEQUAL:d9-D",
        "description": "Chose No: \\(\\frac{6}{9}\\) is bigger than \\(\\frac{2}{3}\\) because \\(6\\) and \\(9\\) are bigger numbers.",
        "rootCause": "Parts Not Checked for Equal Size — Compared the size of the numbers instead of the fractions, but \\(\\frac{6}{9}\\) reduces to \\(\\frac{2}{3}\\) since \\(6 ÷ 3 = 2\\) and \\(9 ÷ 3 = 3\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "tier": "T",
    "question": "Write \\(\\frac{11}{12} ÷ \\frac{2}{9}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{33}{8}\\)",
        "correct": true,
        "feedback": "Correct. Flip only the divisor and cancel \\(3\\): \\(\\frac{11}{12} ÷ \\frac{2}{9} = \\frac{11}{12} × \\frac{9}{2} = \\frac{11}{4} × \\frac{3}{2} = \\frac{33}{8}\\)."
      },
      {
        "text": "\\(\\frac{33}{24}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{33}{24}\\). Multiplied \\(\\frac{11}{12} × \\frac{9}{2} = \\frac{99}{24}\\), then divided only the top by \\(3\\): \\(99 ÷ 3 = 33\\), leaving the \\(24\\) below. The bottom must be divided by \\(3\\) too.",
        "misconceptionId": "G6-INCOMPLETE:d10-B"
      },
      {
        "text": "\\(\\frac{54}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{54}{11}\\). Flipped both fractions: \\(\\frac{12}{11} × \\frac{9}{2} = \\frac{108}{22} = \\frac{54}{11}\\), but only the divisor \\(\\frac{2}{9}\\) is flipped.",
        "misconceptionId": "G6-INCOMPLETE:d10-C"
      },
      {
        "text": "\\(\\frac{8}{33}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{33}\\). Flipped the first fraction instead of the divisor: \\(\\frac{12}{11} × \\frac{2}{9} = \\frac{24}{99} = \\frac{8}{33}\\). Only the divisor \\(\\frac{2}{9}\\) is flipped.",
        "misconceptionId": "G6-WRONGOP:d10-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d10-B",
        "description": "Chose \\(\\frac{33}{24}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(\\frac{11}{12} × \\frac{9}{2} = \\frac{99}{24}\\), then divided only the top by \\(3\\): \\(99 ÷ 3 = 33\\), leaving the \\(24\\) below.",
        "remediation": "The bottom must be divided by \\(3\\) too."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d10-C",
        "description": "Chose \\(\\frac{54}{11}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped both fractions: \\(\\frac{12}{11} × \\frac{9}{2} = \\frac{108}{22} = \\frac{54}{11}\\), but only the divisor \\(\\frac{2}{9}\\) is flipped.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d10-D",
        "description": "Chose \\(\\frac{8}{33}\\)",
        "rootCause": "Wrong Operation Substituted — Flipped the first fraction instead of the divisor: \\(\\frac{12}{11} × \\frac{2}{9} = \\frac{24}{99} = \\frac{8}{33}\\).",
        "remediation": "Only the divisor \\(\\frac{2}{9}\\) is flipped."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "tier": "C",
    "question": "Which is larger, \\(5\\frac{3}{4}\\) or \\(6\\frac{1}{5}\\)?",
    "options": [
      {
        "text": "\\(5\\frac{3}{4}\\) is larger",
        "correct": false,
        "feedback": "Chose \\(5\\frac{3}{4}\\) is larger. Compared the fractional parts first, \\(\\frac{3}{4} &gt; \\frac{1}{5}\\), and ignored the wholes; but \\(5\\frac{3}{4} &lt; 6\\frac{1}{5}\\) because the whole \\(6\\) is already more than \\(5\\frac{3}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d11-A"
      },
      {
        "text": "They cannot be compared",
        "correct": false,
        "feedback": "Chose They cannot be compared. Stopped because the bottoms \\(4\\) and \\(5\\) differ, but the wholes settle it: \\(6\\frac{1}{5} &gt; 6 &gt; 5\\frac{3}{4}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d11-B"
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Rounded each to about \\(6\\), since \\(5\\frac{3}{4}\\) is near \\(6\\) and \\(6\\frac{1}{5}\\) is near \\(6\\), but \\(5\\frac{3}{4} &lt; 6 &lt; 6\\frac{1}{5}\\).",
        "misconceptionId": "G6-ROUND:d11-C"
      },
      {
        "text": "\\(6\\frac{1}{5}\\) is larger",
        "correct": true,
        "feedback": "Correct. The wholes differ, \\(6 &gt; 5\\), and \\(5\\frac{3}{4} &lt; 6\\), so \\(6\\frac{1}{5} &gt; 6 &gt; 5\\frac{3}{4}\\)."
      }
    ],
    "backward": "Ordering and placing mixed numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d11-A",
        "description": "Chose \\(5\\frac{3}{4}\\) is larger",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared the fractional parts first, \\(\\frac{3}{4} &gt; \\frac{1}{5}\\), and ignored the wholes; but \\(5\\frac{3}{4} &lt; 6\\frac{1}{5}\\) because the whole \\(6\\) is already more than \\(5\\frac{3}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d11-B",
        "description": "Chose They cannot be compared",
        "rootCause": "Denominators Added Like Numerators — Stopped because the bottoms \\(4\\) and \\(5\\) differ, but the wholes settle it: \\(6\\frac{1}{5} &gt; 6 &gt; 5\\frac{3}{4}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-ROUND:d11-C",
        "description": "Chose They are equal",
        "rootCause": "Rounding or Significant Figures Error — Rounded each to about \\(6\\), since \\(5\\frac{3}{4}\\) is near \\(6\\) and \\(6\\frac{1}{5}\\) is near \\(6\\), but \\(5\\frac{3}{4} &lt; 6 &lt; 6\\frac{1}{5}\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "S",
    "question": "Dividing by a proper fraction always makes a number smaller? Choose verdict and reason.",
    "options": [
      {
        "text": "Yes: \\(\\frac{1}{2} ÷ \\frac{1}{4} = \\frac{1}{8}\\), which is less than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(\\frac{1}{2} ÷ \\frac{1}{4} = \\frac{1}{8}\\), which is less than \\(\\frac{1}{2}\\). Multiplied instead of dividing, \\(\\frac{1}{2} × \\frac{1}{4} = \\frac{1}{8}\\), so the \"division\" looked smaller; but \\(\\frac{1}{2} ÷ \\frac{1}{4} = \\frac{1}{2} × 4 = 2\\).",
        "misconceptionId": "G6-FRACQTY:d12-A"
      },
      {
        "text": "Yes: \\(\\frac{1}{2} ÷ 2 = \\frac{1}{4}\\), which is less than \\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(\\frac{1}{2} ÷ 2 = \\frac{1}{4}\\), which is less than \\(\\frac{1}{2}\\). Divided by \\(2\\), a whole number, where \\(\\frac{1}{2} ÷ 2 = \\frac{1}{4}\\) is smaller; but \\(2\\) is not a proper fraction, so this example does not test the claim.",
        "misconceptionId": "G6-COMPARE:d12-B"
      },
      {
        "text": "No: \\(\\frac{1}{2} ÷ \\frac{1}{4} = 2\\), which is more than \\(\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{2} ÷ \\frac{1}{4} = \\frac{1}{2} × 4 = 2\\), and \\(2 &gt; \\frac{1}{2}\\), so dividing by a proper fraction can make a number larger."
      },
      {
        "text": "No: \\(\\frac{1}{4} ÷ \\frac{1}{2} = 2\\), which is more than \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose No: \\(\\frac{1}{4} ÷ \\frac{1}{2} = 2\\), which is more than \\(\\frac{1}{4}\\). Flipped the first fraction instead of the divisor, \\(4 × \\frac{1}{2} = 2\\); but the flip goes on the divisor: \\(\\frac{1}{4} × 2 = \\frac{1}{2}\\), not \\(2\\).",
        "misconceptionId": "G6-WRONGOP:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACQTY:d12-A",
        "description": "Chose Yes: \\(\\frac{1}{2} ÷ \\frac{1}{4} = \\frac{1}{8}\\), which is less than \\(\\frac{1}{2}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied instead of dividing, \\(\\frac{1}{2} × \\frac{1}{4} = \\frac{1}{8}\\), so the \"division\" looked smaller; but \\(\\frac{1}{2} ÷ \\frac{1}{4} = \\frac{1}{2} × 4 = 2\\).",
        "remediation": "To find 3/4 of 36, share 36 into 4 equal groups (9 each) and take 3 of them (27). To find the whole from a part, find one part first."
      },
      {
        "misconceptionId": "G6-COMPARE:d12-B",
        "description": "Chose Yes: \\(\\frac{1}{2} ÷ 2 = \\frac{1}{4}\\), which is less than \\(\\frac{1}{2}\\)",
        "rootCause": "Values Not Actually Compared — Divided by \\(2\\), a whole number, where \\(\\frac{1}{2} ÷ 2 = \\frac{1}{4}\\) is smaller; but \\(2\\) is not a proper fraction, so this example does not test the claim.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-WRONGOP:d12-D",
        "description": "Chose No: \\(\\frac{1}{4} ÷ \\frac{1}{2} = 2\\), which is more than \\(\\frac{1}{4}\\)",
        "rootCause": "Wrong Operation Substituted — Flipped the first fraction instead of the divisor, \\(4 × \\frac{1}{2} = 2\\); but the flip goes on the divisor: \\(\\frac{1}{4} × 2 = \\frac{1}{2}\\), not \\(2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "tier": "H",
    "question": "Dev wrote \\(\\frac{45}{7}\\) for \\(4\\frac{5}{7}\\). Which correction is right?",
    "options": [
      {
        "text": "\\(4\\frac{5}{7} = \\frac{28}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{5}{7} = \\frac{28}{7}\\). Multiplied \\(4 × 7 = 28\\) for the wholes and left out the \\(5\\) sevenths. \\(28 + 5 = 33\\).",
        "misconceptionId": "G6-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(4\\frac{5}{7} = \\frac{9}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{5}{7} = \\frac{9}{7}\\). Added the whole number to the top, \\(4 + 5 = 9\\), which treats each whole as one seventh. \\(4 × 7 = 28\\) and \\(28 + 5 = 33\\).",
        "misconceptionId": "G6-FRACMIX:d13-B"
      },
      {
        "text": "\\(4\\frac{5}{7} = \\frac{33}{7}\\)",
        "correct": true,
        "feedback": "Correct. Dev joined the digits \\(4\\) and \\(5\\). \\(4 × 7 = 28\\) and \\(28 + 5 = 33\\), so \\(4\\frac{5}{7} = \\frac{33}{7}\\)."
      },
      {
        "text": "\\(4\\frac{5}{7} = \\frac{20}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{5}{7} = \\frac{20}{7}\\). Multiplied the whole number by the top, \\(4 × 5 = 20\\), which mixes up the roles. \\(4 × 7 = 28\\) and \\(28 + 5 = 33\\).",
        "misconceptionId": "G6-FRACMIX:d13-D"
      }
    ],
    "backward": "No Stage 6 objective covers changing a mixed number to an improper fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d13-A",
        "description": "Chose \\(4\\frac{5}{7} = \\frac{28}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(4 × 7 = 28\\) for the wholes and left out the \\(5\\) sevenths.",
        "remediation": "\\(28 + 5 = 33\\)."
      },
      {
        "misconceptionId": "G6-FRACMIX:d13-B",
        "description": "Chose \\(4\\frac{5}{7} = \\frac{9}{7}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Added the whole number to the top, \\(4 + 5 = 9\\), which treats each whole as one seventh.",
        "remediation": "\\(4 × 7 = 28\\) and \\(28 + 5 = 33\\)."
      },
      {
        "misconceptionId": "G6-FRACMIX:d13-D",
        "description": "Chose \\(4\\frac{5}{7} = \\frac{20}{7}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Multiplied the whole number by the top, \\(4 × 5 = 20\\), which mixes up the roles.",
        "remediation": "\\(4 × 7 = 28\\) and \\(28 + 5 = 33\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "tier": "T",
    "question": "\\(6\\frac{1}{8} − 2\\frac{3}{8}\\), as a mixed number in lowest form",
    "options": [
      {
        "text": "\\(3\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{8}\\) is too small to take \\(\\frac{3}{8}\\) from, so regroup: \\(6\\frac{1}{8} = 5\\frac{9}{8}\\), then \\(5\\frac{9}{8} − 2\\frac{3}{8} = 3\\frac{6}{8} = 3\\frac{3}{4}\\)."
      },
      {
        "text": "\\(3\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{8}\\). Regrouped and subtracted correctly, \\(5\\frac{9}{8} − 2\\frac{3}{8} = 3\\frac{6}{8}\\), but divided only the top by \\(2\\). Top and bottom both need dividing: \\(\\frac{6}{8} = \\frac{3}{4}\\), so \\(3\\frac{3}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d14-B"
      },
      {
        "text": "\\(4\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{1}{4}\\). Subtracted the wholes, \\(6 − 2 = 4\\), then took the smaller fraction from the larger, \\(\\frac{3}{8} − \\frac{1}{8} = \\frac{2}{8} = \\frac{1}{4}\\). But \\(\\frac{1}{8}\\) is smaller than \\(\\frac{3}{8}\\), so regroup: \\(5\\frac{9}{8} − 2\\frac{3}{8} = 3\\frac{6}{8} = 3\\frac{3}{4}\\).",
        "misconceptionId": "G6-COMPARE:d14-C"
      },
      {
        "text": "\\(4\\frac{6}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{6}{8}\\). Regrouped \\(1\\) whole into \\(\\frac{8}{8}\\) to make \\(\\frac{9}{8}\\), but did not take it from the \\(6\\) wholes: \\(6\\frac{9}{8} − 2\\frac{3}{8} = 4\\frac{6}{8}\\). Taking \\(1\\) whole from \\(6\\) leaves \\(5\\): \\(5\\frac{9}{8} − 2\\frac{3}{8} = 3\\frac{6}{8} = 3\\frac{3}{4}\\).",
        "misconceptionId": "G6-OTHER:d14-D"
      }
    ],
    "backward": "Reducing a fraction to simplest form, from Stage 6, for \\(\\frac{6}{8} = \\frac{3}{4}\\); subtracting mixed numbers has no Stage 6 objective, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d14-B",
        "description": "Chose \\(3\\frac{3}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Regrouped and subtracted correctly, \\(5\\frac{9}{8} − 2\\frac{3}{8} = 3\\frac{6}{8}\\), but divided only the top by \\(2\\).",
        "remediation": "Top and bottom both need dividing: \\(\\frac{6}{8} = \\frac{3}{4}\\), so \\(3\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d14-C",
        "description": "Chose \\(4\\frac{1}{4}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the wholes, \\(6 − 2 = 4\\), then took the smaller fraction from the larger, \\(\\frac{3}{8} − \\frac{1}{8} = \\frac{2}{8} = \\frac{1}{4}\\).",
        "remediation": "But \\(\\frac{1}{8}\\) is smaller than \\(\\frac{3}{8}\\), so regroup: \\(5\\frac{9}{8} − 2\\frac{3}{8} = 3\\frac{6}{8} = 3\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d14-D",
        "description": "Chose \\(4\\frac{6}{8}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Regrouped \\(1\\) whole into \\(\\frac{8}{8}\\) to make \\(\\frac{9}{8}\\), but did not take it from the \\(6\\) wholes: \\(6\\frac{9}{8} − 2\\frac{3}{8} = 4\\frac{6}{8}\\).",
        "remediation": "Taking \\(1\\) whole from \\(6\\) leaves \\(5\\): \\(5\\frac{9}{8} − 2\\frac{3}{8} = 3\\frac{6}{8} = 3\\frac{3}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "tier": "C",
    "question": "Find the missing numerator: \\(1\\frac{2}{3}\\) = \\(\\frac{\\square}{12}\\)",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Found \\(\\frac{2}{3} = \\frac{8}{12}\\) by multiplying by \\(4\\) \\((2 × 4 = 8)\\) but left out the whole number \\(1\\), which is \\(\\frac{12}{12}\\) more: \\(8 + 12 = 20\\).",
        "misconceptionId": "G6-INCOMPLETE:d15-A"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Wrote \\(1\\frac{2}{3}\\) as \\(\\frac{5}{3}\\) \\((1 × 3 + 2 = 5)\\), then added to the top the \\(9\\) that the bottom grew by \\((12 − 3 = 9)\\): \\(5 + 9 = 14\\). Multiply instead: \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-WRONGOP:d15-B"
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Changed \\(1\\frac{2}{3}\\) into \\(\\frac{5}{3}\\) \\((1 × 3 + 2 = 5)\\) and stopped, but the bottom must be \\(12\\): \\(3 × 4 = 12\\), so the top is \\(5 × 4 = 20\\).",
        "misconceptionId": "G6-OTHER:d15-C"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\frac{2}{3} = \\frac{5}{3}\\) since \\(1 × 3 + 2 = 5\\), and \\(3 × 4 = 12\\), so \\(5 × 4 = 20\\), and \\(1\\frac{2}{3} = \\frac{20}{12}\\)."
      }
    ],
    "backward": "Equivalent fractions, from Stage 6, extended here to a mixed number; declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d15-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found \\(\\frac{2}{3} = \\frac{8}{12}\\) by multiplying by \\(4\\) \\((2 × 4 = 8)\\) but left out the whole number \\(1\\), which is \\(\\frac{12}{12}\\) more: \\(8 + 12 = 20\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d15-B",
        "description": "Chose \\(14\\)",
        "rootCause": "Wrong Operation Substituted — Wrote \\(1\\frac{2}{3}\\) as \\(\\frac{5}{3}\\) \\((1 × 3 + 2 = 5)\\), then added to the top the \\(9\\) that the bottom grew by \\((12 − 3 = 9)\\): \\(5 + 9 = 14\\).",
        "remediation": "Multiply instead: \\(5 × 4 = 20\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d15-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Changed \\(1\\frac{2}{3}\\) into \\(\\frac{5}{3}\\) \\((1 × 3 + 2 = 5)\\) and stopped, but the bottom must be \\(12\\): \\(3 × 4 = 12\\), so the top is \\(5 × 4 = 20\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "tier": "S",
    "question": "\\(7 × \\frac{5}{8}\\) = \\(\\frac{\\square}{8}\\). What number is ☐?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Added the \\(7\\) and the \\(5\\): \\(7 + 5 = 12\\), but the \\(7\\) multiplies the top number: \\(7 × 5 = 35\\).",
        "misconceptionId": "G6-WRONGOP:d16-A"
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. The \\(7\\) multiplies the top only: \\(7 × 5 = 35\\), so \\(7 × \\frac{5}{8} = \\frac{35}{8}\\)."
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Multiplied the \\(7\\) by the denominator \\(8\\): \\(7 × 8 = 56\\), but the denominator stays \\(8\\) and only the numerator is multiplied.",
        "misconceptionId": "G6-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied the numerator \\(5\\) by the denominator \\(8\\): \\(5 × 8 = 40\\), and left the \\(7\\) out of the working. The \\(7\\) multiplies the \\(5\\): \\(7 × 5 = 35\\).",
        "misconceptionId": "G6-FRACPART:d16-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d16-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Added the \\(7\\) and the \\(5\\): \\(7 + 5 = 12\\), but the \\(7\\) multiplies the top number: \\(7 × 5 = 35\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d16-C",
        "description": "Chose \\(56\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(7\\) by the denominator \\(8\\): \\(7 × 8 = 56\\), but the denominator stays \\(8\\) and only the numerator is multiplied.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FRACPART:d16-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Multiplied the numerator \\(5\\) by the denominator \\(8\\): \\(5 × 8 = 40\\), and left the \\(7\\) out of the working.",
        "remediation": "The \\(7\\) multiplies the \\(5\\): \\(7 × 5 = 35\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "tier": "H",
    "question": "Which lies between \\(2\\frac{3}{4}\\) and \\(3\\frac{1}{5}\\)?",
    "options": [
      {
        "text": "\\(2\\frac{4}{5}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(20\\): \\(\\frac{3}{4} = \\frac{15}{20}\\) and \\(\\frac{4}{5} = \\frac{16}{20}\\), so \\(2\\frac{3}{4} &lt; 2\\frac{4}{5}\\), and \\(2\\frac{4}{5} &lt; 3 &lt; 3\\frac{1}{5}\\)."
      },
      {
        "text": "\\(2\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{2}\\). Kept the whole \\(2\\) and picked a fraction between the fractional parts \\(\\frac{1}{5}\\) and \\(\\frac{3}{4}\\); \\(\\frac{1}{2}\\) does lie between them, but \\(2\\frac{1}{2} &lt; 2\\frac{3}{4}\\).",
        "misconceptionId": "G6-OTHER:d17-B"
      },
      {
        "text": "\\(3\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{4}\\). Took the whole \\(3\\) of the upper number with the fraction \\(\\frac{3}{4}\\) of the lower number; but \\(3\\frac{3}{4} &gt; 3\\frac{1}{5}\\), so it is above the range.",
        "misconceptionId": "G6-FRACCMP:d17-C"
      },
      {
        "text": "\\(2\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{5}\\). Took the whole \\(2\\) of the lower number with the fraction \\(\\frac{1}{5}\\) of the upper number; but \\(2\\frac{1}{5} &lt; 2\\frac{3}{4}\\), so it is below the range.",
        "misconceptionId": "G6-FRACCMP:d17-D"
      }
    ],
    "backward": "6Nn24 covers placing mixed numbers between whole numbers; comparing the unrelated fractional parts \\(\\frac{3}{4}\\) and \\(\\frac{4}{5}\\) goes beyond Stage 6, a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d17-B",
        "description": "Chose \\(2\\frac{1}{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Kept the whole \\(2\\) and picked a fraction between the fractional parts \\(\\frac{1}{5}\\) and \\(\\frac{3}{4}\\); \\(\\frac{1}{2}\\) does lie between them, but \\(2\\frac{1}{2} &lt; 2\\frac{3}{4}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-FRACCMP:d17-C",
        "description": "Chose \\(3\\frac{3}{4}\\)",
        "rootCause": "Fractions Compared by Tops or Bottoms Alone — Took the whole \\(3\\) of the upper number with the fraction \\(\\frac{3}{4}\\) of the lower number; but \\(3\\frac{3}{4} &gt; 3\\frac{1}{5}\\), so it is above the range.",
        "remediation": "Same bottoms: compare the tops. Different bottoms: rewrite both over a common denominator first, then compare."
      },
      {
        "misconceptionId": "G6-FRACCMP:d17-D",
        "description": "Chose \\(2\\frac{1}{5}\\)",
        "rootCause": "Fractions Compared by Tops or Bottoms Alone — Took the whole \\(2\\) of the lower number with the fraction \\(\\frac{1}{5}\\) of the upper number; but \\(2\\frac{1}{5} &lt; 2\\frac{3}{4}\\), so it is below the range.",
        "remediation": "Same bottoms: compare the tops. Different bottoms: rewrite both over a common denominator first, then compare."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Step 1: \\(5\\frac{1}{4} − 2\\frac{3}{4} = 4\\frac{5}{4} − 2\\frac{3}{4}\\). Step 2: \\(4 − 2 = 2\\). Step 3: \\(\\frac{5}{4} − \\frac{3}{4} = \\frac{2}{8}\\). Step 4: \\(2 + \\frac{2}{8} = 2\\frac{2}{8} = 2\\frac{1}{4}\\). Which step is first wrong?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Judged the regrouping wrong because \\(\\frac{5}{4}\\) looks too big for a fractional part, but \\(5\\frac{1}{4} = 4 + \\frac{4}{4} + \\frac{1}{4} = 4\\frac{5}{4}\\) is a correct regroup.",
        "misconceptionId": "G6-STEP:d18-A"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Expected \\(3\\) from the wholes because one was borrowed, but the borrowed whole already sits in the \\(\\frac{5}{4}\\), so \\(4 − 2 = 2\\) is right.",
        "misconceptionId": "G6-STEP:d18-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Like fractions keep their denominator: \\(\\frac{5}{4} − \\frac{3}{4} = \\frac{2}{4}\\), not \\(\\frac{2}{8}\\), so Step 3 is the first wrong step."
      },
      {
        "text": "Step 4",
        "correct": false,
        "feedback": "Chose Step 4. Distrusted \\(2\\frac{2}{8} = 2\\frac{1}{4}\\) because the fraction changed, but \\(\\frac{2}{8} = \\frac{1}{4}\\) is a correct simplification; the error came earlier, in Step 3.",
        "misconceptionId": "G6-STEP:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:d18-A",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Judged the regrouping wrong because \\(\\frac{5}{4}\\) looks too big for a fractional part, but \\(5\\frac{1}{4} = 4 + \\frac{4}{4} + \\frac{1}{4} = 4\\frac{5}{4}\\) is a correct regroup.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:d18-B",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Expected \\(3\\) from the wholes because one was borrowed, but the borrowed whole already sits in the \\(\\frac{5}{4}\\), so \\(4 − 2 = 2\\) is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:d18-D",
        "description": "Chose Step 4",
        "rootCause": "Error Location Misidentified — Distrusted \\(2\\frac{2}{8} = 2\\frac{1}{4}\\) because the fraction changed, but \\(\\frac{2}{8} = \\frac{1}{4}\\) is a correct simplification; the error came earlier, in Step 3.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "tier": "H",
    "question": "Which is NOT equal to the others?",
    "options": [
      {
        "text": "\\(2\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{3}\\). Picked the only mixed number as different, but \\(2 × 3 + 1 = 7\\), so \\(2\\frac{1}{3} = \\frac{7}{3}\\).",
        "misconceptionId": "G6-INCOMPLETE:d19-A"
      },
      {
        "text": "\\(\\frac{14}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{6}\\). Compared it with \\(\\frac{28}{12}\\) by doubling only the bottom \\((6 × 2 = 12)\\) and not the top, so thought they differed; but doubling both gives \\(14 × 2 = 28\\).",
        "misconceptionId": "G6-INCOMPLETE:d19-B"
      },
      {
        "text": "\\(\\frac{28}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{28}{12}\\). Took the biggest numerator as the odd one out, but \\(28 ÷ 4 = 7\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{28}{12} = \\frac{7}{3}\\).",
        "misconceptionId": "G6-OTHER:d19-C"
      },
      {
        "text": "\\(\\frac{29}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\frac{1}{3} = \\frac{7}{3}\\), \\(\\frac{14}{6} = \\frac{7}{3}\\) and \\(\\frac{28}{12} = \\frac{7}{3}\\), but \\(\\frac{29}{12}\\) is one twelfth more than \\(\\frac{28}{12}\\), so it is different."
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d19-A",
        "description": "Chose \\(2\\frac{1}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked the only mixed number as different, but \\(2 × 3 + 1 = 7\\), so \\(2\\frac{1}{3} = \\frac{7}{3}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d19-B",
        "description": "Chose \\(\\frac{14}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared it with \\(\\frac{28}{12}\\) by doubling only the bottom \\((6 × 2 = 12)\\) and not the top, so thought they differed; but doubling both gives \\(14 × 2 = 28\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:d19-C",
        "description": "Chose \\(\\frac{28}{12}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the biggest numerator as the odd one out, but \\(28 ÷ 4 = 7\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{28}{12} = \\frac{7}{3}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Order from smallest to largest: \\(\\frac{5}{6} × \\frac{3}{4}\\); \\(\\frac{5}{6} ÷ \\frac{3}{4}\\); \\(\\frac{3}{4} ÷ \\frac{5}{6}\\).",
    "options": [
      {
        "text": "\\(\\frac{5}{6} × \\frac{3}{4}\\), \\(\\frac{5}{6} ÷ \\frac{3}{4}\\), \\(\\frac{3}{4} ÷ \\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6} × \\frac{3}{4}\\), \\(\\frac{5}{6} ÷ \\frac{3}{4}\\), \\(\\frac{3}{4} ÷ \\frac{5}{6}\\). Flipped the dividend instead of the divisor in both quotients, which swaps their values: \\(\\frac{5}{6} ÷ \\frac{3}{4}\\) was taken as \\(\\frac{9}{10}\\) and \\(\\frac{3}{4} ÷ \\frac{5}{6}\\) as \\(\\frac{10}{9}\\). The true values are \\(\\frac{5}{6} ÷ \\frac{3}{4} = \\frac{10}{9}\\) and \\(\\frac{3}{4} ÷ \\frac{5}{6} = \\frac{9}{10}\\).",
        "misconceptionId": "G6-MIXED:d20-A"
      },
      {
        "text": "\\(\\frac{5}{6} × \\frac{3}{4}\\), \\(\\frac{3}{4} ÷ \\frac{5}{6}\\), \\(\\frac{5}{6} ÷ \\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{6} × \\frac{3}{4} = \\frac{5}{8}\\), \\(\\frac{3}{4} ÷ \\frac{5}{6} = \\frac{3}{4} × \\frac{6}{5} = \\frac{9}{10}\\) and \\(\\frac{5}{6} ÷ \\frac{3}{4} = \\frac{5}{6} × \\frac{4}{3} = \\frac{10}{9}\\), and \\(\\frac{5}{8} &lt; \\frac{9}{10} &lt; \\frac{10}{9}\\)."
      },
      {
        "text": "\\(\\frac{5}{6} ÷ \\frac{3}{4}\\), \\(\\frac{3}{4} ÷ \\frac{5}{6}\\), \\(\\frac{5}{6} × \\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6} ÷ \\frac{3}{4}\\), \\(\\frac{3}{4} ÷ \\frac{5}{6}\\), \\(\\frac{5}{6} × \\frac{3}{4}\\). Worked out the values correctly but wrote them from largest to smallest: \\(\\frac{10}{9} &gt; \\frac{9}{10} &gt; \\frac{5}{8}\\), the reverse of the order asked for.",
        "misconceptionId": "G6-FRACCMP:d20-C"
      },
      {
        "text": "\\(\\frac{3}{4} ÷ \\frac{5}{6}\\), \\(\\frac{5}{6} ÷ \\frac{3}{4}\\), \\(\\frac{5}{6} × \\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4} ÷ \\frac{5}{6}\\), \\(\\frac{5}{6} ÷ \\frac{3}{4}\\), \\(\\frac{5}{6} × \\frac{3}{4}\\). Put the product last because multiplying seems to make bigger, but \\(\\frac{5}{6} × \\frac{3}{4} = \\frac{5}{8}\\) and \\(\\frac{5}{8} &lt; \\frac{9}{10} &lt; \\frac{10}{9}\\), so the product is the smallest.",
        "misconceptionId": "G6-COMPARE:d20-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MIXED:d20-A",
        "description": "Chose \\(\\frac{5}{6} × \\frac{3}{4}\\), \\(\\frac{5}{6} ÷ \\frac{3}{4}\\), \\(\\frac{3}{4} ÷ \\frac{5}{6}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Flipped the dividend instead of the divisor in both quotients, which swaps their values: \\(\\frac{5}{6} ÷ \\frac{3}{4}\\) was taken as \\(\\frac{9}{10}\\) and \\(\\frac{3}{4} ÷ \\frac{5}{6}\\) as \\(\\frac{10}{9}\\).",
        "remediation": "The true values are \\(\\frac{5}{6} ÷ \\frac{3}{4} = \\frac{10}{9}\\) and \\(\\frac{3}{4} ÷ \\frac{5}{6} = \\frac{9}{10}\\)."
      },
      {
        "misconceptionId": "G6-FRACCMP:d20-C",
        "description": "Chose \\(\\frac{5}{6} ÷ \\frac{3}{4}\\), \\(\\frac{3}{4} ÷ \\frac{5}{6}\\), \\(\\frac{5}{6} × \\frac{3}{4}\\)",
        "rootCause": "Fractions Compared by Tops or Bottoms Alone — Worked out the values correctly but wrote them from largest to smallest: \\(\\frac{10}{9} &gt; \\frac{9}{10} &gt; \\frac{5}{8}\\), the reverse of the order asked for.",
        "remediation": "Same bottoms: compare the tops. Different bottoms: rewrite both over a common denominator first, then compare."
      },
      {
        "misconceptionId": "G6-COMPARE:d20-D",
        "description": "Chose \\(\\frac{3}{4} ÷ \\frac{5}{6}\\), \\(\\frac{5}{6} ÷ \\frac{3}{4}\\), \\(\\frac{5}{6} × \\frac{3}{4}\\)",
        "rootCause": "Values Not Actually Compared — Put the product last because multiplying seems to make bigger, but \\(\\frac{5}{6} × \\frac{3}{4} = \\frac{5}{8}\\) and \\(\\frac{5}{8} &lt; \\frac{9}{10} &lt; \\frac{10}{9}\\), so the product is the smallest.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which lies between \\(1\\frac{2}{3}\\) and \\(2\\frac{1}{6}\\)?",
    "options": [
      {
        "text": "\\(1\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{2}\\). Kept the whole \\(1\\) and picked a fraction between the fractional parts \\(\\frac{1}{6}\\) and \\(\\frac{2}{3}\\); \\(\\frac{1}{2}\\) does lie between them, but \\(1\\frac{1}{2} &lt; 1\\frac{2}{3}\\).",
        "misconceptionId": "G6-OTHER:r1-A"
      },
      {
        "text": "\\(2\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{5}\\). Went a little above the upper number \\(2\\frac{1}{6}\\) by taking the bigger fraction \\(\\frac{1}{5}\\); but \\(2\\frac{1}{5} &gt; 2\\frac{1}{6}\\), so it leaves the range.",
        "misconceptionId": "G6-COMPARE:r1-B"
      },
      {
        "text": "\\(1\\frac{4}{5}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(15\\): \\(\\frac{2}{3} = \\frac{10}{15}\\) and \\(\\frac{4}{5} = \\frac{12}{15}\\), so \\(1\\frac{2}{3} &lt; 1\\frac{4}{5}\\), and \\(1\\frac{2}{3} &lt; 1\\frac{4}{5} &lt; 2 &lt; 2\\frac{1}{6}\\)."
      },
      {
        "text": "\\(1\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{3}\\). Went a little below the lower number \\(1\\frac{2}{3}\\) by taking the smaller fraction \\(\\frac{1}{3}\\); but \\(1\\frac{1}{3} &lt; 1\\frac{2}{3}\\), so it falls below the range.",
        "misconceptionId": "G6-COMPARE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for placing a mixed number between two others.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r1-A",
        "description": "Chose \\(1\\frac{1}{2}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Kept the whole \\(1\\) and picked a fraction between the fractional parts \\(\\frac{1}{6}\\) and \\(\\frac{2}{3}\\); \\(\\frac{1}{2}\\) does lie between them, but \\(1\\frac{1}{2} &lt; 1\\frac{2}{3}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-COMPARE:r1-B",
        "description": "Chose \\(2\\frac{1}{5}\\)",
        "rootCause": "Values Not Actually Compared — Went a little above the upper number \\(2\\frac{1}{6}\\) by taking the bigger fraction \\(\\frac{1}{5}\\); but \\(2\\frac{1}{5} &gt; 2\\frac{1}{6}\\), so it leaves the range.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:r1-D",
        "description": "Chose \\(1\\frac{1}{3}\\)",
        "rootCause": "Values Not Actually Compared — Went a little below the lower number \\(1\\frac{2}{3}\\) by taking the smaller fraction \\(\\frac{1}{3}\\); but \\(1\\frac{1}{3} &lt; 1\\frac{2}{3}\\), so it falls below the range.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Step 1: \\(6\\frac{1}{5} − 2\\frac{3}{5} = 5\\frac{6}{5} − 2\\frac{3}{5}\\). Step 2: \\(6 − 2 = 4\\). Step 3: \\(\\frac{6}{5} − \\frac{3}{5} = \\frac{3}{5}\\). Step 4: \\(4 + \\frac{3}{5} = 4\\frac{3}{5}\\). Which step is first wrong?",
    "options": [
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Judged the regrouping wrong because \\(\\frac{6}{5}\\) is bigger than \\(1\\), but \\(6\\frac{1}{5} = 5 + \\frac{5}{5} + \\frac{1}{5} = 5\\frac{6}{5}\\) is a correct regroup.",
        "misconceptionId": "G6-COMPARE:r2-A"
      },
      {
        "text": "Step 4",
        "correct": false,
        "feedback": "Chose Step 4. Doubted Step 4 because it only joins the parts, but given Steps \\(2\\) and \\(3\\), \\(4 + \\frac{3}{5} = 4\\frac{3}{5}\\) is a correct joining; the error came earlier.",
        "misconceptionId": "G6-STEP:r2-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Doubted Step 3 because \\(\\frac{6}{5}\\) is improper, but subtracting like fractions is fine: \\(\\frac{6}{5} − \\frac{3}{5} = \\frac{3}{5}\\) is right.",
        "misconceptionId": "G6-STEP:r2-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. After regrouping to \\(5\\frac{6}{5}\\) the wholes are \\(5 − 2 = 3\\), not \\(6 − 2 = 4\\), so Step 2 used the old \\(6\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong step in a mixed-number subtraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r2-A",
        "description": "Chose Step 1",
        "rootCause": "Values Not Actually Compared — Judged the regrouping wrong because \\(\\frac{6}{5}\\) is bigger than \\(1\\), but \\(6\\frac{1}{5} = 5 + \\frac{5}{5} + \\frac{1}{5} = 5\\frac{6}{5}\\) is a correct regroup.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-STEP:r2-B",
        "description": "Chose Step 4",
        "rootCause": "Error Location Misidentified — Doubted Step 4 because it only joins the parts, but given Steps \\(2\\) and \\(3\\), \\(4 + \\frac{3}{5} = 4\\frac{3}{5}\\) is a correct joining; the error came earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-STEP:r2-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Doubted Step 3 because \\(\\frac{6}{5}\\) is improper, but subtracting like fractions is fine: \\(\\frac{6}{5} − \\frac{3}{5} = \\frac{3}{5}\\) is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which is NOT equal to the others?",
    "options": [
      {
        "text": "\\(\\frac{17}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\frac{1}{3} = \\frac{4}{3}\\), \\(\\frac{8}{6} = \\frac{4}{3}\\) and \\(\\frac{16}{12} = \\frac{4}{3}\\), but \\(\\frac{17}{12}\\) is one twelfth more than \\(\\frac{16}{12}\\)."
      },
      {
        "text": "\\(\\frac{8}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{6}\\). Reduced it by dividing only the top by \\(2\\) \\((8 ÷ 2 = 4)\\), getting \\(\\frac{4}{6}\\), so thought it differed; but dividing both gives \\(8 ÷ 2 = 4\\) and \\(6 ÷ 2 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(\\frac{16}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{16}{12}\\). Took the biggest numbers as the odd ones out, but \\(16 ÷ 4 = 4\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{16}{12} = \\frac{4}{3}\\).",
        "misconceptionId": "G6-OTHER:r3-C"
      },
      {
        "text": "\\(1\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{3}\\). Dropped the whole number \\(1\\) and read it as \\(\\frac{1}{3}\\), so thought it differed; but \\(1 × 3 + 1 = 4\\), so \\(1\\frac{1}{3} = \\frac{4}{3}\\).",
        "misconceptionId": "G6-OTHER:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting the fraction that is not equivalent.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r3-B",
        "description": "Chose \\(\\frac{8}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Reduced it by dividing only the top by \\(2\\) \\((8 ÷ 2 = 4)\\), getting \\(\\frac{4}{6}\\), so thought it differed; but dividing both gives \\(8 ÷ 2 = 4\\) and \\(6 ÷ 2 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-OTHER:r3-C",
        "description": "Chose \\(\\frac{16}{12}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the biggest numbers as the odd ones out, but \\(16 ÷ 4 = 4\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{16}{12} = \\frac{4}{3}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:r3-D",
        "description": "Chose \\(1\\frac{1}{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Dropped the whole number \\(1\\) and read it as \\(\\frac{1}{3}\\), so thought it differed; but \\(1 × 3 + 1 = 4\\), so \\(1\\frac{1}{3} = \\frac{4}{3}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Write \\(\\frac{44}{12}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{22}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{22}{6}\\). Divided the top and the bottom by \\(2\\) only (\\(44 ÷ 2 = 22\\) and \\(12 ÷ 2 = 6\\)) and stopped, but \\(22\\) and \\(6\\) still share \\(2\\), so \\(\\frac{22}{6} = \\frac{11}{3}\\).",
        "misconceptionId": "G6-INCOMPLETE:r4-A"
      },
      {
        "text": "\\(\\frac{11}{3}\\)",
        "correct": true,
        "feedback": "Correct. The HCF of \\(44\\) and \\(12\\) is \\(4\\): \\(44 ÷ 4 = 11\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{44}{12} = \\frac{11}{3}\\)."
      },
      {
        "text": "\\(\\frac{11}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{6}\\). Divided the top by \\(4\\) \\((44 ÷ 4 = 11)\\) but the bottom by \\(2\\) \\((12 ÷ 2 = 6)\\). The same number must go into both: \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G6-FRACMULT:r4-C"
      },
      {
        "text": "\\(\\frac{11}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{12}\\). Divided only the top by \\(4\\) \\((44 ÷ 4 = 11)\\) and left the bottom as \\(12\\). Both must be divided: \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a fraction in lowest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r4-A",
        "description": "Chose \\(\\frac{22}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the top and the bottom by \\(2\\) only (\\(44 ÷ 2 = 22\\) and \\(12 ÷ 2 = 6\\)) and stopped, but \\(22\\) and \\(6\\) still share \\(2\\), so \\(\\frac{22}{6} = \\frac{11}{3}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-FRACMULT:r4-C",
        "description": "Chose \\(\\frac{11}{6}\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Divided the top by \\(4\\) \\((44 ÷ 4 = 11)\\) but the bottom by \\(2\\) \\((12 ÷ 2 = 6)\\).",
        "remediation": "The same number must go into both: \\(12 ÷ 4 = 3\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r4-D",
        "description": "Chose \\(\\frac{11}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(4\\) \\((44 ÷ 4 = 11)\\) and left the bottom as \\(12\\).",
        "remediation": "Both must be divided: \\(12 ÷ 4 = 3\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "\\(\\frac{3}{5}\\) = ☐ × \\(\\frac{2}{3}\\). What fraction is ☐, in lowest form?",
    "options": [
      {
        "text": "\\(\\frac{10}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{9}\\). Divided the other way round: \\(\\frac{2}{3} ÷ \\frac{3}{5} = \\frac{2}{3} × \\frac{5}{3} = \\frac{10}{9}\\), which divides the factor by the product instead of the product by the factor.",
        "misconceptionId": "G6-WRONGOP:r5-A"
      },
      {
        "text": "\\(\\frac{1}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{10}\\). Cancelled the \\(3\\) in \\(\\frac{3}{5}\\) with the \\(3\\) in \\(\\frac{3}{2}\\), but both 3s are on top: \\(\\frac{3}{5} × \\frac{3}{2} = \\frac{1}{5} × \\frac{1}{2} = \\frac{1}{10}\\). Two numbers on top cannot cancel each other.",
        "misconceptionId": "G6-FRACMULT:r5-B"
      },
      {
        "text": "\\(\\frac{5}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2}\\). Flipped both fractions: \\(\\frac{5}{3} × \\frac{3}{2} = \\frac{15}{6} = \\frac{5}{2}\\), but only \\(\\frac{2}{3}\\) is flipped.",
        "misconceptionId": "G6-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(\\frac{9}{10}\\)",
        "correct": true,
        "feedback": "Correct. Undo × \\(\\frac{2}{3}\\) by dividing by \\(\\frac{2}{3}\\): ☐ = \\(\\frac{3}{5} ÷ \\frac{2}{3} = \\frac{3}{5} × \\frac{3}{2} = \\frac{9}{10}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding ☐ when ☐ × \\(\\frac{6}{11} = \\frac{3}{4}\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r5-A",
        "description": "Chose \\(\\frac{10}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Divided the other way round: \\(\\frac{2}{3} ÷ \\frac{3}{5} = \\frac{2}{3} × \\frac{5}{3} = \\frac{10}{9}\\), which divides the factor by the product instead of the product by the factor.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-FRACMULT:r5-B",
        "description": "Chose \\(\\frac{1}{10}\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Cancelled the \\(3\\) in \\(\\frac{3}{5}\\) with the \\(3\\) in \\(\\frac{3}{2}\\), but both 3s are on top: \\(\\frac{3}{5} × \\frac{3}{2} = \\frac{1}{5} × \\frac{1}{2} = \\frac{1}{10}\\).",
        "remediation": "Two numbers on top cannot cancel each other."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-C",
        "description": "Chose \\(\\frac{5}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped both fractions: \\(\\frac{5}{3} × \\frac{3}{2} = \\frac{15}{6} = \\frac{5}{2}\\), but only \\(\\frac{2}{3}\\) is flipped.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Work out \\(\\frac{4}{5} ÷ \\frac{2}{3} × 5\\).",
    "options": [
      {
        "text": "equals \\(\\frac{6}{25}\\)",
        "correct": false,
        "feedback": "Chose equals \\(\\frac{6}{25}\\). Multiplied first, \\(\\frac{2}{3} × 5 = \\frac{10}{3}\\), then divided \\(\\frac{4}{5} ÷ \\frac{10}{3} = \\frac{6}{25}\\); but ÷ and × go left to right, so \\(\\frac{4}{5} ÷ \\frac{2}{3} = \\frac{6}{5}\\) comes first.",
        "misconceptionId": "G6-OPORDER:r6-A"
      },
      {
        "text": "equals \\(6\\)",
        "correct": true,
        "feedback": "Correct. Left to right: \\(\\frac{4}{5} ÷ \\frac{2}{3} = \\frac{4}{5} × \\frac{3}{2} = \\frac{6}{5}\\), then \\(\\frac{6}{5} × 5 = 6\\)."
      },
      {
        "text": "equals \\(\\frac{31}{5}\\)",
        "correct": false,
        "feedback": "Chose equals \\(\\frac{31}{5}\\). Divided first, \\(\\frac{4}{5} ÷ \\frac{2}{3} = \\frac{6}{5}\\), then added the \\(5\\) instead of multiplying: \\(\\frac{6}{5} + 5 = \\frac{31}{5}\\), but \\(\\frac{6}{5} × 5 = 6\\).",
        "misconceptionId": "G6-OPSWAP:r6-C"
      },
      {
        "text": "equals \\(\\frac{25}{6}\\)",
        "correct": false,
        "feedback": "Chose equals \\(\\frac{25}{6}\\). Flipped the first fraction instead of the divisor, \\(\\frac{5}{4} × \\frac{2}{3} × 5 = \\frac{25}{6}\\); but the flip goes on \\(\\frac{2}{3}\\): \\(\\frac{4}{5} × \\frac{3}{2} = \\frac{6}{5}\\), and \\(\\frac{6}{5} × 5 = 6\\).",
        "misconceptionId": "G6-WRONGOP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working out a division and a multiplication in order.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPORDER:r6-A",
        "description": "Chose equals \\(\\frac{6}{25}\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Multiplied first, \\(\\frac{2}{3} × 5 = \\frac{10}{3}\\), then divided \\(\\frac{4}{5} ÷ \\frac{10}{3} = \\frac{6}{25}\\); but ÷ and × go left to right, so \\(\\frac{4}{5} ÷ \\frac{2}{3} = \\frac{6}{5}\\) comes first.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G6-OPSWAP:r6-C",
        "description": "Chose equals \\(\\frac{31}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Divided first, \\(\\frac{4}{5} ÷ \\frac{2}{3} = \\frac{6}{5}\\), then added the \\(5\\) instead of multiplying: \\(\\frac{6}{5} + 5 = \\frac{31}{5}\\), but \\(\\frac{6}{5} × 5 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:r6-D",
        "description": "Chose equals \\(\\frac{25}{6}\\)",
        "rootCause": "Wrong Operation Substituted — Flipped the first fraction instead of the divisor, \\(\\frac{5}{4} × \\frac{2}{3} × 5 = \\frac{25}{6}\\); but the flip goes on \\(\\frac{2}{3}\\): \\(\\frac{4}{5} × \\frac{3}{2} = \\frac{6}{5}\\), and \\(\\frac{6}{5} × 5 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Take \\(2\\) from \\(4\\) and \\(4\\) from \\(8\\) to turn \\(\\frac{4}{8}\\) into \\(\\frac{2}{4}\\). Equal? Why?",
    "options": [
      {
        "text": "Yes: \\(\\frac{2}{4} = \\frac{4}{8}\\), because \\(2 × 2 = 4\\) and \\(4 × 2 = 8\\).",
        "correct": true,
        "feedback": "Correct. \\(2 × 2 = 4\\) and \\(4 × 2 = 8\\), so \\(\\frac{2}{4} = \\frac{4}{8}\\), and both equal \\(\\frac{1}{2}\\)."
      },
      {
        "text": "No: subtracting always makes a fraction smaller.",
        "correct": false,
        "feedback": "Chose No: subtracting always makes a fraction smaller. Took the smaller numbers \\(2\\) and \\(4\\) to mean a smaller fraction, but \\(\\frac{2}{4}\\) and \\(\\frac{4}{8}\\) both equal \\(\\frac{1}{2}\\), because \\(2 × 2 = 4\\) and \\(4 × 2 = 8\\).",
        "misconceptionId": "G6-COMPARE:r7-B"
      },
      {
        "text": "Yes: taking away from the top and the bottom always keeps a fraction equal.",
        "correct": false,
        "feedback": "Chose Yes: taking away from the top and the bottom always keeps a fraction equal. Took one true result as proof of a rule, but taking \\(1\\) from the top and bottom of \\(\\frac{3}{4}\\) gives \\(\\frac{2}{3}\\), and \\(\\frac{2}{3} = \\frac{8}{12}\\) while \\(\\frac{3}{4} = \\frac{9}{12}\\).",
        "misconceptionId": "G6-OTHER:r7-C"
      },
      {
        "text": "No: \\(\\frac{2}{4}\\) is half of \\(\\frac{4}{8}\\), because \\(2\\) and \\(4\\) are half of \\(4\\) and \\(8\\).",
        "correct": false,
        "feedback": "Chose No: \\(\\frac{2}{4}\\) is half of \\(\\frac{4}{8}\\), because \\(2\\) and \\(4\\) are half of \\(4\\) and \\(8\\). Halved the top and the bottom and thought that halves the fraction, but \\(2 ÷ 2 = 1\\) and \\(4 ÷ 2 = 2\\) show \\(\\frac{2}{4} = \\frac{1}{2}\\), the same as \\(\\frac{4}{8}\\).",
        "misconceptionId": "G6-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a method for making equivalent fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r7-B",
        "description": "Chose No: subtracting always makes a fraction smaller.",
        "rootCause": "Values Not Actually Compared — Took the smaller numbers \\(2\\) and \\(4\\) to mean a smaller fraction, but \\(\\frac{2}{4}\\) and \\(\\frac{4}{8}\\) both equal \\(\\frac{1}{2}\\), because \\(2 × 2 = 4\\) and \\(4 × 2 = 8\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-OTHER:r7-C",
        "description": "Chose Yes: taking away from the top and the bottom always keeps a fraction equal.",
        "rootCause": "Not Yet Grouped (Grade 6) — Took one true result as proof of a rule, but taking \\(1\\) from the top and bottom of \\(\\frac{3}{4}\\) gives \\(\\frac{2}{3}\\), and \\(\\frac{2}{3} = \\frac{8}{12}\\) while \\(\\frac{3}{4} = \\frac{9}{12}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-OTHER:r7-D",
        "description": "Chose No: \\(\\frac{2}{4}\\) is half of \\(\\frac{4}{8}\\), because \\(2\\) and \\(4\\) are half of \\(4\\) and \\(8\\).",
        "rootCause": "Not Yet Grouped (Grade 6) — Halved the top and the bottom and thought that halves the fraction, but \\(2 ÷ 2 = 1\\) and \\(4 ÷ 2 = 2\\) show \\(\\frac{2}{4} = \\frac{1}{2}\\), the same as \\(\\frac{4}{8}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Write \\(\\frac{9}{10} ÷ \\frac{3}{11}\\) in lowest form.",
    "options": [
      {
        "text": "\\(\\frac{110}{27}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{110}{27}\\). Flipped both fractions: \\(\\frac{10}{9} × \\frac{11}{3} = \\frac{110}{27}\\), but only the divisor \\(\\frac{3}{11}\\) is flipped.",
        "misconceptionId": "G6-INCOMPLETE:r8-A"
      },
      {
        "text": "\\(\\frac{99}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{99}{10}\\). Flipped \\(\\frac{3}{11}\\) to \\(\\frac{11}{3}\\) and multiplied the tops only: \\(9 × 11 = 99\\), then kept the \\(10\\) below, losing the \\(3\\) from the bottom.",
        "misconceptionId": "G6-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(\\frac{33}{10}\\)",
        "correct": true,
        "feedback": "Correct. Flip only the divisor and cancel \\(3\\): \\(\\frac{9}{10} ÷ \\frac{3}{11} = \\frac{9}{10} × \\frac{11}{3} = \\frac{3}{10} × \\frac{11}{1} = \\frac{33}{10}\\)."
      },
      {
        "text": "\\(\\frac{27}{110}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{27}{110}\\). Multiplied the two fractions without flipping the divisor: \\(\\frac{9}{10} × \\frac{3}{11} = \\frac{27}{110}\\), which is a product, not a quotient.",
        "misconceptionId": "G6-MIXED:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for \\(\\frac{11}{12} ÷ \\frac{2}{9}\\) in lowest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r8-A",
        "description": "Chose \\(\\frac{110}{27}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped both fractions: \\(\\frac{10}{9} × \\frac{11}{3} = \\frac{110}{27}\\), but only the divisor \\(\\frac{3}{11}\\) is flipped.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r8-B",
        "description": "Chose \\(\\frac{99}{10}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Flipped \\(\\frac{3}{11}\\) to \\(\\frac{11}{3}\\) and multiplied the tops only: \\(9 × 11 = 99\\), then kept the \\(10\\) below, losing the \\(3\\) from the bottom.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-MIXED:r8-D",
        "description": "Chose \\(\\frac{27}{110}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Multiplied the two fractions without flipping the divisor: \\(\\frac{9}{10} × \\frac{3}{11} = \\frac{27}{110}\\), which is a product, not a quotient.",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Mia wrote \\(\\frac{9}{2}\\) for \\(8\\frac{1}{2}\\). Which correction is right?",
    "options": [
      {
        "text": "\\(8\\frac{1}{2} = \\frac{16}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(8\\frac{1}{2} = \\frac{16}{2}\\). Multiplied \\(8 × 2 = 16\\) for the wholes and left out the \\(1\\) half. \\(16 + 1 = 17\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-A"
      },
      {
        "text": "\\(8\\frac{1}{2} = \\frac{17}{2}\\)",
        "correct": true,
        "feedback": "Correct. Mia added the \\(8\\) to the \\(1\\) on top. \\(8 × 2 = 16\\) and \\(16 + 1 = 17\\), so \\(8\\frac{1}{2} = \\frac{17}{2}\\)."
      },
      {
        "text": "\\(8\\frac{1}{2} = \\frac{9}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(8\\frac{1}{2} = \\frac{9}{10}\\). Added the whole number to the top and to the bottom, \\(8 + 1 = 9\\) and \\(8 + 2 = 10\\), which makes a fraction less than \\(1\\) whole. \\(8 × 2 = 16\\) and \\(16 + 1 = 17\\).",
        "misconceptionId": "G6-EQUIV:r9-C"
      },
      {
        "text": "\\(8\\frac{1}{2} = \\frac{8}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(8\\frac{1}{2} = \\frac{8}{16}\\). Multiplied the whole number into the top and the bottom, \\(8 × 1 = 8\\) and \\(8 × 2 = 16\\), which makes a fraction less than \\(1\\) whole. \\(8 × 2 + 1 = 17\\).",
        "misconceptionId": "G6-EQUIV:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for correcting a mixed number written as an improper fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r9-A",
        "description": "Chose \\(8\\frac{1}{2} = \\frac{16}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(8 × 2 = 16\\) for the wholes and left out the \\(1\\) half.",
        "remediation": "\\(16 + 1 = 17\\)."
      },
      {
        "misconceptionId": "G6-EQUIV:r9-C",
        "description": "Chose \\(8\\frac{1}{2} = \\frac{9}{10}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added the whole number to the top and to the bottom, \\(8 + 1 = 9\\) and \\(8 + 2 = 10\\), which makes a fraction less than \\(1\\) whole.",
        "remediation": "\\(8 × 2 = 16\\) and \\(16 + 1 = 17\\)."
      },
      {
        "misconceptionId": "G6-EQUIV:r9-D",
        "description": "Chose \\(8\\frac{1}{2} = \\frac{8}{16}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied the whole number into the top and the bottom, \\(8 × 1 = 8\\) and \\(8 × 2 = 16\\), which makes a fraction less than \\(1\\) whole.",
        "remediation": "\\(8 × 2 + 1 = 17\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "\\(8\\frac{1}{12} − 3\\frac{4}{12}\\), as a mixed number in lowest form",
    "options": [
      {
        "text": "\\(4\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{2}{3}\\). Regrouped \\(8\\frac{1}{12}\\) as \\(7\\frac{12}{12}\\) but lost the \\(\\frac{1}{12}\\), then \\(7\\frac{12}{12} − 3\\frac{4}{12} = 4\\frac{8}{12} = 4\\frac{2}{3}\\). The whole turns into \\(\\frac{12}{12}\\) and the \\(\\frac{1}{12}\\) stays: \\(7\\frac{13}{12} − 3\\frac{4}{12} = 4\\frac{9}{12} = 4\\frac{3}{4}\\).",
        "misconceptionId": "G6-OTHER:r10-A"
      },
      {
        "text": "\\(5\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{1}{4}\\). Subtracted the wholes, \\(8 − 3 = 5\\), then took the smaller fraction from the larger, \\(\\frac{4}{12} − \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}\\). But \\(\\frac{1}{12}\\) is smaller than \\(\\frac{4}{12}\\), so regroup: \\(7\\frac{13}{12} − 3\\frac{4}{12} = 4\\frac{9}{12} = 4\\frac{3}{4}\\).",
        "misconceptionId": "G6-COMPARE:r10-B"
      },
      {
        "text": "\\(4\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{12}\\) is too small to take \\(\\frac{4}{12}\\) from, so regroup: \\(8\\frac{1}{12} = 7\\frac{13}{12}\\), then \\(7\\frac{13}{12} − 3\\frac{4}{12} = 4\\frac{9}{12} = 4\\frac{3}{4}\\)."
      },
      {
        "text": "\\(4\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{9}{12}\\). Regrouped and subtracted correctly, \\(7\\frac{13}{12} − 3\\frac{4}{12} = 4\\frac{9}{12}\\), but stopped before reducing. Dividing top and bottom of \\(\\frac{9}{12}\\) by \\(3\\) gives \\(\\frac{9}{12} = \\frac{3}{4}\\), so \\(4\\frac{3}{4}\\).",
        "misconceptionId": "G6-FRACLOWEST:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for subtracting mixed numbers with regrouping and reducing.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r10-A",
        "description": "Chose \\(4\\frac{2}{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Regrouped \\(8\\frac{1}{12}\\) as \\(7\\frac{12}{12}\\) but lost the \\(\\frac{1}{12}\\), then \\(7\\frac{12}{12} − 3\\frac{4}{12} = 4\\frac{8}{12} = 4\\frac{2}{3}\\).",
        "remediation": "The whole turns into \\(\\frac{12}{12}\\) and the \\(\\frac{1}{12}\\) stays: \\(7\\frac{13}{12} − 3\\frac{4}{12} = 4\\frac{9}{12} = 4\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:r10-B",
        "description": "Chose \\(5\\frac{1}{4}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted the wholes, \\(8 − 3 = 5\\), then took the smaller fraction from the larger, \\(\\frac{4}{12} − \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}\\).",
        "remediation": "But \\(\\frac{1}{12}\\) is smaller than \\(\\frac{4}{12}\\), so regroup: \\(7\\frac{13}{12} − 3\\frac{4}{12} = 4\\frac{9}{12} = 4\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-FRACLOWEST:r10-D",
        "description": "Chose \\(4\\frac{9}{12}\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Regrouped and subtracted correctly, \\(7\\frac{13}{12} − 3\\frac{4}{12} = 4\\frac{9}{12}\\), but stopped before reducing.",
        "remediation": "Dividing top and bottom of \\(\\frac{9}{12}\\) by \\(3\\) gives \\(\\frac{9}{12} = \\frac{3}{4}\\), so \\(4\\frac{3}{4}\\)."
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
  title: "Fractions — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 24-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every fractions cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 24 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1440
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
