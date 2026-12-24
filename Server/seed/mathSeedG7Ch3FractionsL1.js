// Fractions — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-fractions-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch3FractionsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-3-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 1;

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
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Fill the box: ☐ × \\(3 = 51\\).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Copied the factor \\(3\\) from the question instead of finding the missing factor. The box needs \\(51 ÷ 3 = 17\\).",
        "misconceptionId": "G7-WRONGOP:w1-A"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Subtracted \\(51 − 3 = 48\\), but the box is multiplied by \\(3\\), so division undoes it: \\(51 ÷ 3 = 17\\).",
        "misconceptionId": "G7-INVERSE:w1-B"
      },
      {
        "text": "\\(17\\)",
        "correct": true,
        "feedback": "Correct. Divide \\(51\\) by \\(3\\): \\(51 ÷ 3 = 17\\), and \\(17 × 3 = 51\\)."
      },
      {
        "text": "\\(153\\)",
        "correct": false,
        "feedback": "Chose \\(153\\). Multiplied \\(51 × 3 = 153\\), which makes the product bigger; to undo × \\(3\\), divide: \\(51 ÷ 3 = 17\\).",
        "misconceptionId": "G7-COMPARE:w1-D"
      }
    ],
    "retryHint": "Ask what \\(3\\) is multiplied by to reach \\(51\\); division undoes multiplication.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w1-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Copied the factor \\(3\\) from the question instead of finding the missing factor.",
        "remediation": "The box needs \\(51 ÷ 3 = 17\\)."
      },
      {
        "misconceptionId": "G7-INVERSE:w1-B",
        "description": "Chose \\(48\\)",
        "rootCause": "Inverse Operation Not Used to Check — Subtracted \\(51 − 3 = 48\\), but the box is multiplied by \\(3\\), so division undoes it: \\(51 ÷ 3 = 17\\).",
        "remediation": "Check a sum by taking one part from the total, and a difference by adding; to work back, undo each change with its inverse."
      },
      {
        "misconceptionId": "G7-COMPARE:w1-D",
        "description": "Chose \\(153\\)",
        "rootCause": "Values Not Actually Compared — Multiplied \\(51 × 3 = 153\\), which makes the product bigger; to undo × \\(3\\), divide: \\(51 ÷ 3 = 17\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Find ☐: \\(\\frac{5}{6}\\) = \\(\\frac{\\square}{12}\\).",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Added \\(6\\) to the top and to the bottom, \\(5 + 6 = 11\\) and \\(6 + 6 = 12\\), instead of multiplying both by \\(2\\). \\(5 × 2 = 10\\), so \\(\\frac{5}{6} = \\frac{10}{12}\\).",
        "misconceptionId": "G7-EQUIV:w2-A"
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. \\(6 × 2 = 12\\), so multiply the top by \\(2\\) as well: \\(5 × 2 = 10\\)."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Divided \\(12 ÷ 6 = 2\\) to find the scale factor and gave the factor itself as the answer. The top must be multiplied by it: \\(5 × 2 = 10\\).",
        "misconceptionId": "G7-OTHER:w2-C"
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Multiplied the top by the new denominator, \\(5 × 12 = 60\\), but the top is multiplied by the same factor as the bottom, \\(12 ÷ 6 = 2\\). \\(5 × 2 = 10\\).",
        "misconceptionId": "G7-OTHER:w2-D"
      }
    ],
    "retryHint": "Work out what \\(6\\) is multiplied by to reach \\(12\\), then multiply \\(5\\) by that same number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EQUIV:w2-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(6\\) to the top and to the bottom, \\(5 + 6 = 11\\) and \\(6 + 6 = 12\\), instead of multiplying both by \\(2\\).",
        "remediation": "\\(5 × 2 = 10\\), so \\(\\frac{5}{6} = \\frac{10}{12}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w2-C",
        "description": "Chose \\(2\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Divided \\(12 ÷ 6 = 2\\) to find the scale factor and gave the factor itself as the answer.",
        "remediation": "The top must be multiplied by it: \\(5 × 2 = 10\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w2-D",
        "description": "Chose \\(60\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied the top by the new denominator, \\(5 × 12 = 60\\), but the top is multiplied by the same factor as the bottom, \\(12 ÷ 6 = 2\\).",
        "remediation": "\\(5 × 2 = 10\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which sign makes this true: \\(\\frac{7}{12}\\) ☐ \\(\\frac{5}{12}\\)?",
    "options": [
      {
        "text": "\\(\\frac{7}{12} &gt; \\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. The denominators are equal, so compare the numerators: \\(7 &gt; 5\\), so \\(\\frac{7}{12} &gt; \\frac{5}{12}\\)."
      },
      {
        "text": "\\(\\frac{7}{12} = \\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12} = \\frac{5}{12}\\). Matched the equal denominators \\(12\\) and \\(12\\) and called the fractions equal, but the numerators \\(7\\) and \\(5\\) differ, so \\(\\frac{7}{12}\\) ≠ \\(\\frac{5}{12}\\).",
        "misconceptionId": "G7-FRACCMP:w3-B"
      },
      {
        "text": "\\(\\frac{7}{12} &lt; \\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12} &lt; \\frac{5}{12}\\). Read the sign backwards, as if it points at the larger number, though \\(7\\) twelfths is more than \\(5\\) twelfths: \\(\\frac{7}{12} &gt; \\frac{5}{12}\\).",
        "misconceptionId": "G7-COMPARE:w3-C"
      },
      {
        "text": "\\(\\frac{7}{12} ≤ \\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12} ≤ \\frac{5}{12}\\). Took \\(≤\\) to mean \"is more than\" after finding that \\(7\\) is more than \\(5\\); \\(≤\\) means less than or equal, and \\(\\frac{7}{12} &gt; \\frac{5}{12}\\).",
        "misconceptionId": "G7-INEQ:w3-D"
      }
    ],
    "retryHint": "With equal denominators the pieces are the same size, so count how many pieces each fraction has.",
    "backward": "Comparing and ordering fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACCMP:w3-B",
        "description": "Chose \\(\\frac{7}{12} = \\frac{5}{12}\\)",
        "rootCause": "Fractions Compared by Tops or Bottoms Alone — Matched the equal denominators \\(12\\) and \\(12\\) and called the fractions equal, but the numerators \\(7\\) and \\(5\\) differ, so \\(\\frac{7}{12}\\) ≠ \\(\\frac{5}{12}\\).",
        "remediation": "Same bottoms: compare the tops. Different bottoms: rewrite both over a common denominator first, then compare."
      },
      {
        "misconceptionId": "G7-COMPARE:w3-C",
        "description": "Chose \\(\\frac{7}{12} &lt; \\frac{5}{12}\\)",
        "rootCause": "Values Not Actually Compared — Read the sign backwards, as if it points at the larger number, though \\(7\\) twelfths is more than \\(5\\) twelfths: \\(\\frac{7}{12} &gt; \\frac{5}{12}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-INEQ:w3-D",
        "description": "Chose \\(\\frac{7}{12} ≤ \\frac{5}{12}\\)",
        "rootCause": "Comparison Symbol Misread (Less Than or Equal and Greater Than or Equal) — Took \\(≤\\) to mean \"is more than\" after finding that \\(7\\) is more than \\(5\\); \\(≤\\) means less than or equal, and \\(\\frac{7}{12} &gt; \\frac{5}{12}\\).",
        "remediation": "≤ means less than or equal, ≥ means greater than or equal, ≠ means not equal. Work out both sides first, then pick the symbol that matches."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Write \\(\\frac{7}{4}\\) as a mixed number.",
    "options": [
      {
        "text": "\\(1\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{7}\\). Wrote the \\(3\\) left over on top of \\(7\\), the numerator, instead of the denominator \\(4\\). The remainder stays over \\(4\\): \\(\\frac{7}{4} = 1\\frac{3}{4}\\).",
        "misconceptionId": "G7-FRACWHOLE:w4-A"
      },
      {
        "text": "\\(2\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{3}{4}\\). Rounded the number of whole 4s up to \\(2\\), but \\(2 × 4 = 8\\) is more than \\(7\\). Only one \\(4\\) fits, so \\(\\frac{7}{4} = 1\\frac{3}{4}\\).",
        "misconceptionId": "G7-ROUND:w4-B"
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Kept only the \\(3\\) left over as \\(\\frac{3}{4}\\) and dropped the whole number. One whole \\(\\frac{4}{4}\\) plus \\(\\frac{3}{4}\\) makes \\(\\frac{7}{4} = 1\\frac{3}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:w4-C"
      },
      {
        "text": "\\(1\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) goes into \\(7\\) once with \\(3\\) left over, so \\(\\frac{7}{4} = 1\\frac{3}{4}\\)."
      }
    ],
    "retryHint": "Count how many whole 4s fit in \\(7\\), then see what is left over.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACWHOLE:w4-A",
        "description": "Chose \\(1\\frac{3}{7}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the \\(3\\) left over on top of \\(7\\), the numerator, instead of the denominator \\(4\\).",
        "remediation": "The remainder stays over \\(4\\): \\(\\frac{7}{4} = 1\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G7-ROUND:w4-B",
        "description": "Chose \\(2\\frac{3}{4}\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the number of whole 4s up to \\(2\\), but \\(2 × 4 = 8\\) is more than \\(7\\).",
        "remediation": "Only one \\(4\\) fits, so \\(\\frac{7}{4} = 1\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w4-C",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Kept only the \\(3\\) left over as \\(\\frac{3}{4}\\) and dropped the whole number.",
        "remediation": "One whole \\(\\frac{4}{4}\\) plus \\(\\frac{3}{4}\\) makes \\(\\frac{7}{4} = 1\\frac{3}{4}\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Write \\(12\\) as a product of prime numbers.",
    "options": [
      {
        "text": "\\(2 × 6\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 6\\). Split \\(12\\) into \\(2 × 6\\) and stopped, although \\(6\\) is not prime. Splitting \\(6\\) again, \\(6 = 2 × 3\\), so \\(12 = 2 × 2 × 3\\).",
        "misconceptionId": "G7-MULTISTEP:w5-A"
      },
      {
        "text": "\\(2 × 2 × 3\\)",
        "correct": true,
        "feedback": "Correct. \\(12 = 2 × 6\\) and \\(6 = 2 × 3\\), so \\(12 = 2 × 2 × 3\\)."
      },
      {
        "text": "\\(2 × 3 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 3 × 3\\). Used the factor \\(3\\) twice, which makes \\(2 × 3 × 3 = 18\\), not \\(12\\). After two 2s, \\(12 ÷ 4 = 3\\) leaves one \\(3\\).",
        "misconceptionId": "G7-DOUBLE:w5-C"
      },
      {
        "text": "\\(2 × 2 × 2 × 3\\)",
        "correct": false,
        "feedback": "Chose \\(2 × 2 × 2 × 3\\). Multiplied in a third \\(2\\), which makes \\(2 × 2 × 2 × 3 = 24\\), not \\(12\\). Two 2s give \\(4\\), and \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G7-OTHER:w5-D"
      }
    ],
    "retryHint": "Divide \\(12\\) by the smallest prime that goes in, then repeat on what is left until only primes remain.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MULTISTEP:w5-A",
        "description": "Chose \\(2 × 6\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Split \\(12\\) into \\(2 × 6\\) and stopped, although \\(6\\) is not prime.",
        "remediation": "Splitting \\(6\\) again, \\(6 = 2 × 3\\), so \\(12 = 2 × 2 × 3\\)."
      },
      {
        "misconceptionId": "G7-DOUBLE:w5-C",
        "description": "Chose \\(2 × 3 × 3\\)",
        "rootCause": "Number Counted Twice or Left Out — Used the factor \\(3\\) twice, which makes \\(2 × 3 × 3 = 18\\), not \\(12\\).",
        "remediation": "After two 2s, \\(12 ÷ 4 = 3\\) leaves one \\(3\\)."
      },
      {
        "misconceptionId": "G7-OTHER:w5-D",
        "description": "Chose \\(2 × 2 × 2 × 3\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied in a third \\(2\\), which makes \\(2 × 2 × 2 × 3 = 24\\), not \\(12\\).",
        "remediation": "Two 2s give \\(4\\), and \\(12 ÷ 4 = 3\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(3 ÷ \\frac{2}{5}\\).",
    "options": [
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Multiplied \\(3\\) by the denominator \\(5\\) only and left out the division by the numerator \\(2\\): \\(3 × 5 = 15\\). Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(3 × \\frac{5}{2} = \\frac{15}{2} = 7\\frac{1}{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:w6-A"
      },
      {
        "text": "\\(1\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{5}\\). Multiplied \\(3\\) by \\(\\frac{2}{5}\\) instead of dividing: \\(3 × \\frac{2}{5} = \\frac{6}{5} = 1\\frac{1}{5}\\), which is less than \\(3\\). Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(3 × \\frac{5}{2} = \\frac{15}{2} = 7\\frac{1}{2}\\).",
        "misconceptionId": "G7-FRACQTY:w6-B"
      },
      {
        "text": "\\(7\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{2}{5}\\) fits into \\(1\\) two and a half times, so into \\(3\\) it fits \\(3 × \\frac{5}{2} = \\frac{15}{2} = 7\\frac{1}{2}\\) times."
      },
      {
        "text": "\\(5\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{1}{2}\\). Added \\(3\\) and the reciprocal \\(\\frac{5}{2}\\) instead of multiplying them: \\(3 + \\frac{5}{2} = \\frac{11}{2} = 5\\frac{1}{2}\\). Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(3 × \\frac{5}{2} = \\frac{15}{2} = 7\\frac{1}{2}\\).",
        "misconceptionId": "G7-OPSWAP:w6-D"
      }
    ],
    "retryHint": "Ask how many \\(\\frac{2}{5}\\) fit into \\(1\\) whole, then how many fit into \\(3\\) wholes.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w6-A",
        "description": "Chose \\(15\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(3\\) by the denominator \\(5\\) only and left out the division by the numerator \\(2\\): \\(3 × 5 = 15\\).",
        "remediation": "Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(3 × \\frac{5}{2} = \\frac{15}{2} = 7\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:w6-B",
        "description": "Chose \\(1\\frac{1}{5}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(3\\) by \\(\\frac{2}{5}\\) instead of dividing: \\(3 × \\frac{2}{5} = \\frac{6}{5} = 1\\frac{1}{5}\\), which is less than \\(3\\).",
        "remediation": "Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(3 × \\frac{5}{2} = \\frac{15}{2} = 7\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w6-D",
        "description": "Chose \\(5\\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) and the reciprocal \\(\\frac{5}{2}\\) instead of multiplying them: \\(3 + \\frac{5}{2} = \\frac{11}{2} = 5\\frac{1}{2}\\).",
        "remediation": "Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(3 × \\frac{5}{2} = \\frac{15}{2} = 7\\frac{1}{2}\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "What is the largest number that divides \\(18\\) and \\(30\\) exactly?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Tested only whether both numbers are even and stopped at \\(2\\), so missed that \\(18 ÷ 6 = 3\\) and \\(30 ÷ 6 = 5\\) also divide exactly.",
        "misconceptionId": "G7-EQUIV:w7-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Tested only \\(3\\), which divides both (\\(18 ÷ 3 = 6\\) and \\(30 ÷ 3 = 10\\)), without checking for a larger common factor such as \\(6\\).",
        "misconceptionId": "G7-UNEQUAL:w7-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Subtracted \\(30 − 18 = 12\\), the gap between them, but \\(12\\) does not divide \\(18\\) exactly, since \\(18 ÷ 12\\) leaves a remainder.",
        "misconceptionId": "G7-MIXED:w7-C"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. The common factors of \\(18\\) and \\(30\\) are \\(1\\), \\(2\\), \\(3\\) and \\(6\\); the largest is \\(6\\)."
      }
    ],
    "retryHint": "List every factor of \\(18\\), then every factor of \\(30\\), and circle the ones they share.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EQUIV:w7-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Tested only whether both numbers are even and stopped at \\(2\\), so missed that \\(18 ÷ 6 = 3\\) and \\(30 ÷ 6 = 5\\) also divide exactly.",
        "remediation": "An equivalent fraction multiplies (or divides) the top and the bottom by the same number: 2/5 = 4/10. Adding to both changes the amount."
      },
      {
        "misconceptionId": "G7-UNEQUAL:w7-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Parts Not Checked for Equal Size — Tested only \\(3\\), which divides both (\\(18 ÷ 3 = 6\\) and \\(30 ÷ 3 = 10\\)), without checking for a larger common factor such as \\(6\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G7-MIXED:w7-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Subtracted \\(30 − 18 = 12\\), the gap between them, but \\(12\\) does not divide \\(18\\) exactly, since \\(18 ÷ 12\\) leaves a remainder.",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find ☐: \\(\\frac{9}{12} − \\frac{4}{12}\\) = \\(\\frac{\\square}{12}\\).",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. The denominators match, so subtract the tops: \\(9 − 4 = 5\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Wrote down the \\(4\\) that is being taken away instead of subtracting it from \\(9\\). \\(9 − 4 = 5\\).",
        "misconceptionId": "G7-OPSWAP:w8-B"
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). Added the tops, \\(9 + 4 = 13\\), instead of taking \\(4\\) away. The sign is minus, so \\(9 − 4 = 5\\).",
        "misconceptionId": "G7-WRONGOP:w8-C"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Subtracted \\(12 − 9 = 3\\), using the denominator as the number to start from, instead of \\(9 − 4 = 5\\).",
        "misconceptionId": "G7-WRONGOP:w8-D"
      }
    ],
    "retryHint": "The bottoms are equal and stay as they are. Subtract only the numerators.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w8-B",
        "description": "Chose \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Wrote down the \\(4\\) that is being taken away instead of subtracting it from \\(9\\).",
        "remediation": "\\(9 − 4 = 5\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w8-C",
        "description": "Chose \\(13\\)",
        "rootCause": "Wrong Operation Substituted — Added the tops, \\(9 + 4 = 13\\), instead of taking \\(4\\) away.",
        "remediation": "The sign is minus, so \\(9 − 4 = 5\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w8-D",
        "description": "Chose \\(3\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(12 − 9 = 3\\), using the denominator as the number to start from, instead of \\(9 − 4 = 5\\).",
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
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Find the missing number: \\(\\frac{5}{8}\\) = \\(\\frac{\\square}{24}\\).",
    "options": [
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Added \\(16\\) to the numerator, matching the gap \\(24 − 8 = 16\\) between the denominators, which changes the value. Equal fractions need multiplying: \\(5 × 3 = 15\\).",
        "misconceptionId": "G7-EQUIV:d1-A"
      },
      {
        "text": "\\(15\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 3 = 24\\), so multiply the numerator by \\(3\\) as well: \\(5 × 3 = 15\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Left the numerator at \\(5\\) and changed only the denominator, so the fraction \\(\\frac{5}{24}\\) is smaller than \\(\\frac{5}{8}\\). Both parts must be multiplied by \\(3\\): \\(5 × 3 = 15\\).",
        "misconceptionId": "G7-INCOMPLETE:d1-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Multiplied the numerator by the old denominator, \\(5 × 8 = 40\\), instead of by the scale factor \\(3\\). The numerator becomes \\(5 × 3 = 15\\).",
        "misconceptionId": "G7-WRONGOP:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EQUIV:d1-A",
        "description": "Chose \\(21\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(16\\) to the numerator, matching the gap \\(24 − 8 = 16\\) between the denominators, which changes the value.",
        "remediation": "Equal fractions need multiplying: \\(5 × 3 = 15\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-C",
        "description": "Chose \\(5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left the numerator at \\(5\\) and changed only the denominator, so the fraction \\(\\frac{5}{24}\\) is smaller than \\(\\frac{5}{8}\\).",
        "remediation": "Both parts must be multiplied by \\(3\\): \\(5 × 3 = 15\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d1-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the numerator by the old denominator, \\(5 × 8 = 40\\), instead of by the scale factor \\(3\\).",
        "remediation": "The numerator becomes \\(5 × 3 = 15\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find \\(\\frac{5}{12} + \\frac{1}{6}\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Added the tops and the bottoms, \\(5 + 1 = 6\\) and \\(12 + 6 = 18\\), so \\(\\frac{6}{18} = \\frac{1}{3}\\). Unlike denominators need a common one first: \\(\\frac{1}{6} = \\frac{2}{12}\\), and \\(\\frac{5}{12} + \\frac{2}{12} = \\frac{7}{12}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:d2-A"
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Subtracted instead of adding, \\(\\frac{5}{12} − \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\). The sign is plus: \\(\\frac{5}{12} + \\frac{2}{12} = \\frac{7}{12}\\).",
        "misconceptionId": "G7-OPSWAP:d2-B"
      },
      {
        "text": "\\(\\frac{6}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{12}\\). Used the common denominator \\(12\\) and added \\(5 + 1 = 6\\), but \\(\\frac{1}{6}\\) was never rewritten as \\(\\frac{2}{12}\\). \\(5 + 2 = 7\\), so the sum is \\(\\frac{7}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(\\frac{5}{12} + \\frac{2}{12} = \\frac{7}{12}\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACBOTTOMS:d2-A",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms, \\(5 + 1 = 6\\) and \\(12 + 6 = 18\\), so \\(\\frac{6}{18} = \\frac{1}{3}\\).",
        "remediation": "Unlike denominators need a common one first: \\(\\frac{1}{6} = \\frac{2}{12}\\), and \\(\\frac{5}{12} + \\frac{2}{12} = \\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d2-B",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of adding, \\(\\frac{5}{12} − \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\).",
        "remediation": "The sign is plus: \\(\\frac{5}{12} + \\frac{2}{12} = \\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d2-C",
        "description": "Chose \\(\\frac{6}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the common denominator \\(12\\) and added \\(5 + 1 = 6\\), but \\(\\frac{1}{6}\\) was never rewritten as \\(\\frac{2}{12}\\).",
        "remediation": "\\(5 + 2 = 7\\), so the sum is \\(\\frac{7}{12}\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which sign makes this true: \\(\\frac{5}{8}\\) ☐ \\(\\frac{7}{10}\\)?",
    "options": [
      {
        "text": "\\(\\frac{5}{8} = \\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8} = \\frac{7}{10}\\). Added \\(2\\) to the numerator and denominator of \\(\\frac{5}{8}\\) to get \\(\\frac{7}{10}\\) and believed the value stayed the same; but \\(\\frac{5}{8} = \\frac{25}{40}\\) and \\(\\frac{7}{10} = \\frac{28}{40}\\), which differ.",
        "misconceptionId": "G7-EQUIV:d3-A"
      },
      {
        "text": "\\(\\frac{5}{8} &gt; \\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8} &gt; \\frac{7}{10}\\). Compared only the denominators \\(8\\) and \\(10\\) and took the smaller one as bigger pieces and so a bigger fraction; but \\(\\frac{5}{8} = \\frac{25}{40}\\) and \\(\\frac{7}{10} = \\frac{28}{40}\\), so \\(\\frac{5}{8} &lt; \\frac{7}{10}\\).",
        "misconceptionId": "G7-COMPAREFRAC:d3-B"
      },
      {
        "text": "\\(\\frac{5}{8} &lt; \\frac{7}{10}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(40\\): \\(\\frac{5}{8} = \\frac{25}{40}\\) and \\(\\frac{7}{10} = \\frac{28}{40}\\), and \\(25 &lt; 28\\), so \\(\\frac{5}{8} &lt; \\frac{7}{10}\\)."
      },
      {
        "text": "\\(\\frac{5}{8} ≥ \\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8} ≥ \\frac{7}{10}\\). Found \\(\\frac{25}{40} &lt; \\frac{28}{40}\\) correctly but then picked \\(≥\\), mixing up which way the weak signs open; the sign that fits is \\(&lt;\\).",
        "misconceptionId": "G7-INEQ:d3-D"
      }
    ],
    "backward": "Comparing and ordering fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EQUIV:d3-A",
        "description": "Chose \\(\\frac{5}{8} = \\frac{7}{10}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(2\\) to the numerator and denominator of \\(\\frac{5}{8}\\) to get \\(\\frac{7}{10}\\) and believed the value stayed the same; but \\(\\frac{5}{8} = \\frac{25}{40}\\) and \\(\\frac{7}{10} = \\frac{28}{40}\\), which differ.",
        "remediation": "An equivalent fraction multiplies (or divides) the top and the bottom by the same number: 2/5 = 4/10. Adding to both changes the amount."
      },
      {
        "misconceptionId": "G7-COMPAREFRAC:d3-B",
        "description": "Chose \\(\\frac{5}{8} &gt; \\frac{7}{10}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared only the denominators \\(8\\) and \\(10\\) and took the smaller one as bigger pieces and so a bigger fraction; but \\(\\frac{5}{8} = \\frac{25}{40}\\) and \\(\\frac{7}{10} = \\frac{28}{40}\\), so \\(\\frac{5}{8} &lt; \\frac{7}{10}\\).",
        "remediation": "Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8)."
      },
      {
        "misconceptionId": "G7-INEQ:d3-D",
        "description": "Chose \\(\\frac{5}{8} ≥ \\frac{7}{10}\\)",
        "rootCause": "Comparison Symbol Misread (Less Than or Equal and Greater Than or Equal) — Found \\(\\frac{25}{40} &lt; \\frac{28}{40}\\) correctly but then picked \\(≥\\), mixing up which way the weak signs open; the sign that fits is \\(&lt;\\).",
        "remediation": "≤ means less than or equal, ≥ means greater than or equal, ≠ means not equal. Work out both sides first, then pick the symbol that matches."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Find \\(\\frac{3}{4} × 5\\) in simplest form.",
    "options": [
      {
        "text": "\\(3\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4} × 5 = \\frac{15}{4} = 3\\frac{3}{4}\\)."
      },
      {
        "text": "\\(\\frac{3}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{20}\\). Put the \\(5\\) into the denominator, multiplying \\(4\\) by \\(5\\) and leaving the \\(3\\) alone. The \\(5\\) multiplies the numerator only: \\(3 × 5 = 15\\), so \\(\\frac{15}{4} = 3\\frac{3}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(\\frac{15}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{20}\\). Multiplied the \\(5\\) into the numerator and the denominator, which keeps the value \\(\\frac{3}{4}\\), since \\(\\frac{15}{20} = \\frac{3}{4}\\). Only the numerator is multiplied: \\(3 × 5 = 15\\), so \\(\\frac{15}{4} = 3\\frac{3}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(\\frac{8}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{4}\\). Added the \\(5\\) to the numerator, \\(3\\) plus \\(5\\), instead of multiplying, and kept the denominator \\(4\\). Multiplying gives \\(3 × 5 = 15\\), so \\(\\frac{15}{4} = 3\\frac{3}{4}\\).",
        "misconceptionId": "G7-FRACQTY:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d4-B",
        "description": "Chose \\(\\frac{3}{20}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Put the \\(5\\) into the denominator, multiplying \\(4\\) by \\(5\\) and leaving the \\(3\\) alone.",
        "remediation": "The \\(5\\) multiplies the numerator only: \\(3 × 5 = 15\\), so \\(\\frac{15}{4} = 3\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-C",
        "description": "Chose \\(\\frac{15}{20}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(5\\) into the numerator and the denominator, which keeps the value \\(\\frac{3}{4}\\), since \\(\\frac{15}{20} = \\frac{3}{4}\\).",
        "remediation": "Only the numerator is multiplied: \\(3 × 5 = 15\\), so \\(\\frac{15}{4} = 3\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:d4-D",
        "description": "Chose \\(\\frac{8}{4}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the \\(5\\) to the numerator, \\(3\\) plus \\(5\\), instead of multiplying, and kept the denominator \\(4\\).",
        "remediation": "Multiplying gives \\(3 × 5 = 15\\), so \\(\\frac{15}{4} = 3\\frac{3}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which fraction is a recurring decimal?",
    "options": [
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\). Divided \\(3 ÷ 8 = 0.375\\) and took a decimal with three digits to be one that never ends. It ends: \\(30 ÷ 8 = 3\\) remainder \\(6\\), \\(60 ÷ 8 = 7\\) remainder \\(4\\), \\(40 ÷ 8 = 5\\) remainder \\(0\\).",
        "misconceptionId": "G7-RECUR:d5-A"
      },
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\). Picked the largest denominator, \\(10\\), believing a bigger denominator means a decimal that never ends. But \\(7 ÷ 10 = 0.7\\) ends at once.",
        "misconceptionId": "G7-COMPARE:d5-B"
      },
      {
        "text": "\\(\\frac{9}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{4}\\). Divided \\(9 ÷ 4 = 2\\) remainder \\(1\\) and read the leftover \\(1\\) as a sign the digits repeat. Carrying on, \\(10 ÷ 4 = 2\\) remainder \\(2\\) and \\(20 ÷ 4 = 5\\) remainder \\(0\\), so \\(\\frac{9}{4} = 2.25\\) ends.",
        "misconceptionId": "G7-MIXED:d5-C"
      },
      {
        "text": "\\(\\frac{7}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(7 ÷ 9\\): \\(70 ÷ 9 = 7\\) remainder \\(7\\), the same remainder as the start, so \\(\\frac{7}{9} = 0.777\\)… (\\(7\\) repeating). The denominators \\(8\\), \\(4\\) and \\(10\\) have only the factors \\(2\\) and \\(5\\)."
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:d5-A",
        "description": "Chose \\(\\frac{3}{8}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Divided \\(3 ÷ 8 = 0.375\\) and took a decimal with three digits to be one that never ends.",
        "remediation": "It ends: \\(30 ÷ 8 = 3\\) remainder \\(6\\), \\(60 ÷ 8 = 7\\) remainder \\(4\\), \\(40 ÷ 8 = 5\\) remainder \\(0\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d5-B",
        "description": "Chose \\(\\frac{7}{10}\\)",
        "rootCause": "Values Not Actually Compared — Picked the largest denominator, \\(10\\), believing a bigger denominator means a decimal that never ends.",
        "remediation": "But \\(7 ÷ 10 = 0.7\\) ends at once."
      },
      {
        "misconceptionId": "G7-MIXED:d5-C",
        "description": "Chose \\(\\frac{9}{4}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(9 ÷ 4 = 2\\) remainder \\(1\\) and read the leftover \\(1\\) as a sign the digits repeat.",
        "remediation": "Carrying on, \\(10 ÷ 4 = 2\\) remainder \\(2\\) and \\(20 ÷ 4 = 5\\) remainder \\(0\\), so \\(\\frac{9}{4} = 2.25\\) ends."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(9 ÷ \\frac{3}{8}\\).",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Multiplied \\(9\\) by the numerator \\(3\\) only and ignored the denominator: \\(9 × 3 = 27\\). Dividing by \\(\\frac{3}{8}\\) means multiplying by \\(\\frac{8}{3}\\): \\(9 × \\frac{8}{3} = 24\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-A"
      },
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(\\frac{3}{8}\\) is multiplying by \\(\\frac{8}{3}\\): \\(9 × \\frac{8}{3} = \\frac{72}{3} = 24\\)."
      },
      {
        "text": "\\(3\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{8}\\). Multiplied \\(9\\) by \\(\\frac{3}{8}\\) instead of dividing: \\(9 × \\frac{3}{8} = \\frac{27}{8} = 3\\frac{3}{8}\\), an answer smaller than \\(9\\). Dividing by a fraction below \\(1\\) gives more: \\(9 × \\frac{8}{3} = 24\\).",
        "misconceptionId": "G7-FRACQTY:d6-C"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). Multiplied \\(9\\) by the denominator \\(8\\) only and did not divide by the numerator \\(3\\): \\(9 × 8 = 72\\). Dividing by \\(\\frac{3}{8}\\) means multiplying by \\(\\frac{8}{3}\\): \\(9 × \\frac{8}{3} = 24\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-D"
      }
    ],
    "backward": "Multiplying and dividing proper fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d6-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(9\\) by the numerator \\(3\\) only and ignored the denominator: \\(9 × 3 = 27\\).",
        "remediation": "Dividing by \\(\\frac{3}{8}\\) means multiplying by \\(\\frac{8}{3}\\): \\(9 × \\frac{8}{3} = 24\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:d6-C",
        "description": "Chose \\(3\\frac{3}{8}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(9\\) by \\(\\frac{3}{8}\\) instead of dividing: \\(9 × \\frac{3}{8} = \\frac{27}{8} = 3\\frac{3}{8}\\), an answer smaller than \\(9\\).",
        "remediation": "Dividing by a fraction below \\(1\\) gives more: \\(9 × \\frac{8}{3} = 24\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-D",
        "description": "Chose \\(72\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(9\\) by the denominator \\(8\\) only and did not divide by the numerator \\(3\\): \\(9 × 8 = 72\\).",
        "remediation": "Dividing by \\(\\frac{3}{8}\\) means multiplying by \\(\\frac{8}{3}\\): \\(9 × \\frac{8}{3} = 24\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Write \\(3\\frac{5}{8}\\) as an improper fraction.",
    "options": [
      {
        "text": "\\(\\frac{29}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 8 = 24\\), then \\(24 + 5 = 29\\), over the same denominator \\(8\\)."
      },
      {
        "text": "\\(\\frac{24}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{24}{8}\\). Multiplied the whole part by the denominator, \\(3 × 8 = 24\\), and forgot to add the \\(5\\) eighths. Adding gives \\(24 + 5 = 29\\), so \\(\\frac{29}{8}\\).",
        "misconceptionId": "G7-FRACPART:d7-B"
      },
      {
        "text": "\\(\\frac{15}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{8}\\). Multiplied the whole part by the numerator, \\(3 × 5 = 15\\), instead of by the denominator. The whole is \\(3 × 8 = 24\\) eighths, and \\(24 + 5 = 29\\), so \\(\\frac{29}{8}\\).",
        "misconceptionId": "G7-WRONGOP:d7-C"
      },
      {
        "text": "\\(\\frac{29}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{29}{5}\\). Built the numerator correctly as \\(3 × 8 + 5 = 29\\) but put it over the old numerator \\(5\\). The denominator stays \\(8\\), giving \\(\\frac{29}{8}\\).",
        "misconceptionId": "G7-OTHER:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACPART:d7-B",
        "description": "Chose \\(\\frac{24}{8}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Multiplied the whole part by the denominator, \\(3 × 8 = 24\\), and forgot to add the \\(5\\) eighths.",
        "remediation": "Adding gives \\(24 + 5 = 29\\), so \\(\\frac{29}{8}\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d7-C",
        "description": "Chose \\(\\frac{15}{8}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the whole part by the numerator, \\(3 × 5 = 15\\), instead of by the denominator.",
        "remediation": "The whole is \\(3 × 8 = 24\\) eighths, and \\(24 + 5 = 29\\), so \\(\\frac{29}{8}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d7-D",
        "description": "Chose \\(\\frac{29}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Built the numerator correctly as \\(3 × 8 + 5 = 29\\) but put it over the old numerator \\(5\\).",
        "remediation": "The denominator stays \\(8\\), giving \\(\\frac{29}{8}\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find ☐ in ☐ + \\(\\frac{1}{12} = \\frac{1}{2}\\).",
    "options": [
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\). Added \\(\\frac{6}{12} + \\frac{1}{12} = \\frac{7}{12}\\) instead of taking \\(\\frac{1}{12}\\) away. The missing part is the total minus the known part: \\(\\frac{6}{12} − \\frac{1}{12} = \\frac{5}{12}\\).",
        "misconceptionId": "G7-WRONGOP:d8-A"
      },
      {
        "text": "\\(\\frac{6}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{12}\\). Changed \\(\\frac{1}{2}\\) to \\(\\frac{6}{12}\\) and stopped, never taking the \\(\\frac{1}{12}\\) away. \\(\\frac{6}{12} − \\frac{1}{12} = \\frac{5}{12}\\).",
        "misconceptionId": "G7-MULTISTEP:d8-B"
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. ☐ = \\(\\frac{1}{2} − \\frac{1}{12} = \\frac{6}{12} − \\frac{1}{12} = \\frac{5}{12}\\)."
      },
      {
        "text": "\\(−\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{5}{12}\\). Subtracted in the wrong order, \\(\\frac{1}{12} − \\frac{6}{12} = −\\frac{5}{12}\\), taking the larger from the smaller. The total comes first: \\(\\frac{6}{12} − \\frac{1}{12} = \\frac{5}{12}\\).",
        "misconceptionId": "G7-COMPARE:d8-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d8-A",
        "description": "Chose \\(\\frac{7}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(\\frac{6}{12} + \\frac{1}{12} = \\frac{7}{12}\\) instead of taking \\(\\frac{1}{12}\\) away.",
        "remediation": "The missing part is the total minus the known part: \\(\\frac{6}{12} − \\frac{1}{12} = \\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-MULTISTEP:d8-B",
        "description": "Chose \\(\\frac{6}{12}\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Changed \\(\\frac{1}{2}\\) to \\(\\frac{6}{12}\\) and stopped, never taking the \\(\\frac{1}{12}\\) away.",
        "remediation": "\\(\\frac{6}{12} − \\frac{1}{12} = \\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d8-D",
        "description": "Chose \\(−\\frac{5}{12}\\)",
        "rootCause": "Values Not Actually Compared — Subtracted in the wrong order, \\(\\frac{1}{12} − \\frac{6}{12} = −\\frac{5}{12}\\), taking the larger from the smaller.",
        "remediation": "The total comes first: \\(\\frac{6}{12} − \\frac{1}{12} = \\frac{5}{12}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which sign makes this true: \\(\\frac{6}{8}\\) ☐ \\(\\frac{9}{12}\\)?",
    "options": [
      {
        "text": "\\(\\frac{6}{8} &lt; \\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{8} &lt; \\frac{9}{12}\\). Compared only the numerators \\(6\\) and \\(9\\) and saw that \\(6\\) is less; but \\(\\frac{6}{8} = \\frac{3}{4}\\) and \\(\\frac{9}{12} = \\frac{3}{4}\\), so the two fractions are equal.",
        "misconceptionId": "G7-COMPAREFRAC:d9-A"
      },
      {
        "text": "\\(\\frac{6}{8} &gt; \\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{8} &gt; \\frac{9}{12}\\). Compared only the denominators \\(8\\) and \\(12\\) and took the smaller one as bigger pieces and so the bigger fraction; but \\(\\frac{6}{8} = \\frac{3}{4}\\) and \\(\\frac{9}{12} = \\frac{3}{4}\\), so neither is bigger.",
        "misconceptionId": "G7-COMPAREFRAC:d9-B"
      },
      {
        "text": "\\(\\frac{6}{8} = \\frac{9}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{6}{8} = \\frac{3}{4}\\) and \\(\\frac{9}{12} = \\frac{3}{4}\\) once each is divided by its common factor, so \\(\\frac{6}{8} = \\frac{9}{12}\\)."
      },
      {
        "text": "\\(\\frac{6}{8}\\) ≠ \\(\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{8}\\) ≠ \\(\\frac{9}{12}\\). Looked at the different numerators and denominators and decided the fractions must differ; but \\(\\frac{6}{8} = \\frac{3}{4}\\) and \\(\\frac{9}{12} = \\frac{3}{4}\\), so they are equal.",
        "misconceptionId": "G7-INEQ:d9-D"
      }
    ],
    "backward": "Comparing and ordering fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPAREFRAC:d9-A",
        "description": "Chose \\(\\frac{6}{8} &lt; \\frac{9}{12}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared only the numerators \\(6\\) and \\(9\\) and saw that \\(6\\) is less; but \\(\\frac{6}{8} = \\frac{3}{4}\\) and \\(\\frac{9}{12} = \\frac{3}{4}\\), so the two fractions are equal.",
        "remediation": "Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8)."
      },
      {
        "misconceptionId": "G7-COMPAREFRAC:d9-B",
        "description": "Chose \\(\\frac{6}{8} &gt; \\frac{9}{12}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared only the denominators \\(8\\) and \\(12\\) and took the smaller one as bigger pieces and so the bigger fraction; but \\(\\frac{6}{8} = \\frac{3}{4}\\) and \\(\\frac{9}{12} = \\frac{3}{4}\\), so neither is bigger.",
        "remediation": "Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8)."
      },
      {
        "misconceptionId": "G7-INEQ:d9-D",
        "description": "Chose \\(\\frac{6}{8}\\) ≠ \\(\\frac{9}{12}\\)",
        "rootCause": "Comparison Symbol Misread (Less Than or Equal and Greater Than or Equal) — Looked at the different numerators and denominators and decided the fractions must differ; but \\(\\frac{6}{8} = \\frac{3}{4}\\) and \\(\\frac{9}{12} = \\frac{3}{4}\\), so they are equal.",
        "remediation": "≤ means less than or equal, ≥ means greater than or equal, ≠ means not equal. Work out both sides first, then pick the symbol that matches."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Find \\(\\frac{3}{7} × \\frac{2}{3}\\) in simplest form.",
    "options": [
      {
        "text": "\\(\\frac{6}{21}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{21}\\). Multiplied the tops, \\(3 × 2 = 6\\), and the bottoms, \\(7 × 3 = 21\\), but stopped there. Dividing both by \\(3\\) gives \\(\\frac{6}{21} = \\frac{2}{7}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:d10-A"
      },
      {
        "text": "\\(\\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{7}\\). Multiplied the numerators, \\(3 × 2 = 6\\), but kept the denominator \\(7\\) of the first fraction. The bottoms multiply too: \\(7 × 3 = 21\\), so \\(\\frac{6}{21} = \\frac{2}{7}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:d10-B"
      },
      {
        "text": "\\(\\frac{9}{14}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{14}\\). Turned \\(\\frac{2}{3}\\) upside down before multiplying, so \\(\\frac{3}{7} × \\frac{3}{2} = \\frac{9}{14}\\). The second fraction stays as printed: \\(\\frac{3}{7} × \\frac{2}{3} = \\frac{6}{21} = \\frac{2}{7}\\).",
        "misconceptionId": "G7-FRACFLIP:d10-C"
      },
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{7} × \\frac{2}{3} = \\frac{6}{21} = \\frac{2}{7}\\), or cancel the 3s first."
      }
    ],
    "backward": "Multiplying and dividing proper fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACBOTTOMS:d10-A",
        "description": "Chose \\(\\frac{6}{21}\\)",
        "rootCause": "Denominators Added Like Numerators — Multiplied the tops, \\(3 × 2 = 6\\), and the bottoms, \\(7 × 3 = 21\\), but stopped there.",
        "remediation": "Dividing both by \\(3\\) gives \\(\\frac{6}{21} = \\frac{2}{7}\\)."
      },
      {
        "misconceptionId": "G7-FRACBOTTOMS:d10-B",
        "description": "Chose \\(\\frac{6}{7}\\)",
        "rootCause": "Denominators Added Like Numerators — Multiplied the numerators, \\(3 × 2 = 6\\), but kept the denominator \\(7\\) of the first fraction.",
        "remediation": "The bottoms multiply too: \\(7 × 3 = 21\\), so \\(\\frac{6}{21} = \\frac{2}{7}\\)."
      },
      {
        "misconceptionId": "G7-FRACFLIP:d10-C",
        "description": "Chose \\(\\frac{9}{14}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{2}{3}\\) upside down before multiplying, so \\(\\frac{3}{7} × \\frac{3}{2} = \\frac{9}{14}\\).",
        "remediation": "The second fraction stays as printed: \\(\\frac{3}{7} × \\frac{2}{3} = \\frac{6}{21} = \\frac{2}{7}\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Write \\(\\frac{5}{9}\\) as a decimal.",
    "options": [
      {
        "text": "\\(0.5\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\). Replaced the denominator \\(9\\) by \\(10\\) and read \\(\\frac{5}{9}\\) as \\(\\frac{5}{10} = 0.5\\). But \\(\\frac{5}{9}\\) is a different number: \\(50 ÷ 9 = 5\\) remainder \\(5\\), so the 5s do not stop.",
        "misconceptionId": "G7-MIXED:d11-A"
      },
      {
        "text": "\\(0.555\\)… (\\(5\\) repeating)",
        "correct": true,
        "feedback": "Correct. \\(50 ÷ 9 = 5\\) remainder \\(5\\), and the remainder \\(5\\) is the start again, so the \\(5\\) repeats: \\(\\frac{5}{9} = 0.555\\)… (\\(5\\) repeating)."
      },
      {
        "text": "\\(0.55\\)",
        "correct": false,
        "feedback": "Chose \\(0.55\\). Divided \\(5\\) by \\(9\\) for two digits and then wrote the decimal as ending. The remainder is still \\(5\\) after each digit, since \\(50 ÷ 9 = 5\\) remainder \\(5\\), so the 5s go on forever.",
        "misconceptionId": "G7-MIXED:d11-C"
      },
      {
        "text": "\\(0.59\\)",
        "correct": false,
        "feedback": "Chose \\(0.59\\). Wrote the numerator \\(5\\) and the denominator \\(9\\) side by side after the point. A decimal comes from dividing: \\(50 ÷ 9 = 5\\) remainder \\(5\\), so the second digit is \\(5\\), not \\(9\\).",
        "misconceptionId": "G7-FRACDEC:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:d11-A",
        "description": "Chose \\(0.5\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Replaced the denominator \\(9\\) by \\(10\\) and read \\(\\frac{5}{9}\\) as \\(\\frac{5}{10} = 0.5\\).",
        "remediation": "But \\(\\frac{5}{9}\\) is a different number: \\(50 ÷ 9 = 5\\) remainder \\(5\\), so the 5s do not stop."
      },
      {
        "misconceptionId": "G7-MIXED:d11-C",
        "description": "Chose \\(0.55\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(5\\) by \\(9\\) for two digits and then wrote the decimal as ending.",
        "remediation": "The remainder is still \\(5\\) after each digit, since \\(50 ÷ 9 = 5\\) remainder \\(5\\), so the 5s go on forever."
      },
      {
        "misconceptionId": "G7-FRACDEC:d11-D",
        "description": "Chose \\(0.59\\)",
        "rootCause": "Fraction Written as a Decimal by Joining Digits — Wrote the numerator \\(5\\) and the denominator \\(9\\) side by side after the point.",
        "remediation": "A decimal comes from dividing: \\(50 ÷ 9 = 5\\) remainder \\(5\\), so the second digit is \\(5\\), not \\(9\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(\\frac{5}{8} ÷ 3\\).",
    "options": [
      {
        "text": "\\(\\frac{5}{24}\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(3\\) is multiplying by \\(\\frac{1}{3}\\): \\(\\frac{5}{8} × \\frac{1}{3} = \\frac{5}{24}\\)."
      },
      {
        "text": "\\(1\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{7}{8}\\). Multiplied \\(\\frac{5}{8}\\) by \\(3\\) instead of dividing: \\(\\frac{5}{8} × 3 = \\frac{15}{8} = 1\\frac{7}{8}\\), which is larger than \\(\\frac{5}{8}\\). Dividing by \\(3\\) gives \\(\\frac{5}{8} × \\frac{1}{3} = \\frac{5}{24}\\).",
        "misconceptionId": "G7-FRACQTY:d12-B"
      },
      {
        "text": "\\(\\frac{8}{15}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{15}\\). Flipped both numbers, \\(\\frac{5}{8}\\) to \\(\\frac{8}{5}\\) and \\(3\\) to \\(\\frac{1}{3}\\), then multiplied: \\(\\frac{8}{5} × \\frac{1}{3} = \\frac{8}{15}\\). Only the divisor is turned over: \\(\\frac{5}{8} × \\frac{1}{3} = \\frac{5}{24}\\).",
        "misconceptionId": "G7-EQUIV:d12-C"
      },
      {
        "text": "\\(\\frac{15}{24}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{15}{24}\\). Multiplied both the numerator and the denominator of \\(\\frac{5}{8}\\) by \\(3\\): \\(5 × 3 = 15\\) and \\(8 × 3 = 24\\). That only rewrites \\(\\frac{5}{8}\\) and does not divide it. Dividing by \\(3\\) changes the denominator only: \\(\\frac{5}{8} × \\frac{1}{3} = \\frac{5}{24}\\).",
        "misconceptionId": "G7-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Multiplying and dividing proper fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACQTY:d12-B",
        "description": "Chose \\(1\\frac{7}{8}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(\\frac{5}{8}\\) by \\(3\\) instead of dividing: \\(\\frac{5}{8} × 3 = \\frac{15}{8} = 1\\frac{7}{8}\\), which is larger than \\(\\frac{5}{8}\\).",
        "remediation": "Dividing by \\(3\\) gives \\(\\frac{5}{8} × \\frac{1}{3} = \\frac{5}{24}\\)."
      },
      {
        "misconceptionId": "G7-EQUIV:d12-C",
        "description": "Chose \\(\\frac{8}{15}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Flipped both numbers, \\(\\frac{5}{8}\\) to \\(\\frac{8}{5}\\) and \\(3\\) to \\(\\frac{1}{3}\\), then multiplied: \\(\\frac{8}{5} × \\frac{1}{3} = \\frac{8}{15}\\).",
        "remediation": "Only the divisor is turned over: \\(\\frac{5}{8} × \\frac{1}{3} = \\frac{5}{24}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d12-D",
        "description": "Chose \\(\\frac{15}{24}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied both the numerator and the denominator of \\(\\frac{5}{8}\\) by \\(3\\): \\(5 × 3 = 15\\) and \\(8 × 3 = 24\\).",
        "remediation": "That only rewrites \\(\\frac{5}{8}\\) and does not divide it. Dividing by \\(3\\) changes the denominator only: \\(\\frac{5}{8} × \\frac{1}{3} = \\frac{5}{24}\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Write \\(\\frac{12}{32}\\) in simplest form.",
    "options": [
      {
        "text": "\\(\\frac{6}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{16}\\). Divided top and bottom by \\(2\\) only (\\(12 ÷ 2 = 6\\), \\(32 ÷ 2 = 16\\)) and stopped, though \\(6\\) and \\(16\\) still share the factor \\(2\\). One more division gives \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(\\frac{12}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{8}\\). Divided only the denominator by \\(4\\) \\((32 ÷ 4 = 8)\\) and left the numerator at \\(12\\), which changes the value. Both need ÷ \\(4\\), giving \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-B"
      },
      {
        "text": "\\(\\frac{3}{32}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{32}\\). Divided only the numerator by \\(4\\) \\((12 ÷ 4 = 3)\\) and left the denominator at \\(32\\), which changes the value. Both need ÷ \\(4\\), giving \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": true,
        "feedback": "Correct. Divide top and bottom by \\(4\\): \\(12 ÷ 4 = 3\\) and \\(32 ÷ 4 = 8\\), and \\(3\\) and \\(8\\) share no common factor."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d13-A",
        "description": "Chose \\(\\frac{6}{16}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided top and bottom by \\(2\\) only (\\(12 ÷ 2 = 6\\), \\(32 ÷ 2 = 16\\)) and stopped, though \\(6\\) and \\(16\\) still share the factor \\(2\\).",
        "remediation": "One more division gives \\(\\frac{3}{8}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-B",
        "description": "Chose \\(\\frac{12}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the denominator by \\(4\\) \\((32 ÷ 4 = 8)\\) and left the numerator at \\(12\\), which changes the value.",
        "remediation": "Both need ÷ \\(4\\), giving \\(\\frac{3}{8}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d13-C",
        "description": "Chose \\(\\frac{3}{32}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the numerator by \\(4\\) \\((12 ÷ 4 = 3)\\) and left the denominator at \\(32\\), which changes the value.",
        "remediation": "Both need ÷ \\(4\\), giving \\(\\frac{3}{8}\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find \\(\\frac{1}{12} + (−\\frac{1}{6})\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{12}\\). Took the smaller from the larger, \\(\\frac{2}{12} − \\frac{1}{12} = \\frac{1}{12}\\), but dropped the minus belonging to the larger magnitude \\(−\\frac{2}{12}\\). \\(\\frac{1}{12} + (−\\frac{2}{12}) = −\\frac{1}{12}\\).",
        "misconceptionId": "G7-COMPARE:d14-A"
      },
      {
        "text": "\\(−\\frac{1}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(−\\frac{1}{6} = −\\frac{2}{12}\\), so \\(\\frac{1}{12} + (−\\frac{2}{12}) = −\\frac{1}{12}\\) because \\(\\frac{2}{12}\\) is bigger than \\(\\frac{1}{12}\\) and has the minus."
      },
      {
        "text": "\\(−\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{4}\\). Added the magnitudes, \\(\\frac{1}{12} + \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\), and kept the minus, as if both numbers were negative. With opposite signs subtract instead: \\(\\frac{2}{12} − \\frac{1}{12} = \\frac{1}{12}\\), negative.",
        "misconceptionId": "G7-EQUIV:d14-C"
      },
      {
        "text": "\\(0\\)",
        "correct": false,
        "feedback": "Chose \\(0\\). Added the tops, \\(1 + (−1) = 0\\), over \\(12\\) without rewriting \\(−\\frac{1}{6}\\) as \\(−\\frac{2}{12}\\). \\(\\frac{1}{12} + (−\\frac{2}{12}) = −\\frac{1}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers adding a negative fraction; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d14-A",
        "description": "Chose \\(\\frac{1}{12}\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller from the larger, \\(\\frac{2}{12} − \\frac{1}{12} = \\frac{1}{12}\\), but dropped the minus belonging to the larger magnitude \\(−\\frac{2}{12}\\).",
        "remediation": "\\(\\frac{1}{12} + (−\\frac{2}{12}) = −\\frac{1}{12}\\)."
      },
      {
        "misconceptionId": "G7-EQUIV:d14-C",
        "description": "Chose \\(−\\frac{1}{4}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added the magnitudes, \\(\\frac{1}{12} + \\frac{2}{12} = \\frac{3}{12} = \\frac{1}{4}\\), and kept the minus, as if both numbers were negative.",
        "remediation": "With opposite signs subtract instead: \\(\\frac{2}{12} − \\frac{1}{12} = \\frac{1}{12}\\), negative."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d14-D",
        "description": "Chose \\(0\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the tops, \\(1 + (−1) = 0\\), over \\(12\\) without rewriting \\(−\\frac{1}{6}\\) as \\(−\\frac{2}{12}\\).",
        "remediation": "\\(\\frac{1}{12} + (−\\frac{2}{12}) = −\\frac{1}{12}\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which sign makes this true: \\(\\frac{3}{4}\\) ☐ \\(0.8\\)?",
    "options": [
      {
        "text": "\\(\\frac{3}{4} &lt; 0.8\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4} = 0.75\\) because \\(3 ÷ 4 = 0.75\\), and \\(0.75 &lt; 0.8\\), so \\(\\frac{3}{4} &lt; 0.8\\)."
      },
      {
        "text": "\\(\\frac{3}{4} &gt; 0.8\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4} &gt; 0.8\\). Read \\(\\frac{3}{4}\\) as the decimal \\(3.4\\) by writing the numerator and denominator either side of the point, and \\(3.4 &gt; 0.8\\); but \\(\\frac{3}{4} = 0.75\\), so \\(\\frac{3}{4} &lt; 0.8\\).",
        "misconceptionId": "G7-FRACDEC:d15-B"
      },
      {
        "text": "\\(\\frac{3}{4} = 0.8\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4} = 0.8\\). Converted \\(\\frac{3}{4}\\) to \\(0.75\\) and rounded it up to \\(0.8\\), so called the two equal; but \\(0.75 &lt; 0.8\\), so the values differ.",
        "misconceptionId": "G7-ROUND:d15-C"
      },
      {
        "text": "\\(\\frac{3}{4} ≥ 0.8\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4} ≥ 0.8\\). Found \\(\\frac{3}{4} = 0.75\\) and \\(0.75 &lt; 0.8\\), but wrote \\(≥\\) because \\(≥\\) was read as the sign for \"is smaller\"; \\(≥\\) means greater than or equal.",
        "misconceptionId": "G7-COMPARE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing a fraction with a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACDEC:d15-B",
        "description": "Chose \\(\\frac{3}{4} &gt; 0.8\\)",
        "rootCause": "Fraction Written as a Decimal by Joining Digits — Read \\(\\frac{3}{4}\\) as the decimal \\(3.4\\) by writing the numerator and denominator either side of the point, and \\(3.4 &gt; 0.8\\); but \\(\\frac{3}{4} = 0.75\\), so \\(\\frac{3}{4} &lt; 0.8\\).",
        "remediation": "A fraction is a division: 3/8 = 3 ÷ 8 = 0.375. Writing the top and bottom side by side (0.38) gives a different number."
      },
      {
        "misconceptionId": "G7-ROUND:d15-C",
        "description": "Chose \\(\\frac{3}{4} = 0.8\\)",
        "rootCause": "Rounding or Significant Figures Error — Converted \\(\\frac{3}{4}\\) to \\(0.75\\) and rounded it up to \\(0.8\\), so called the two equal; but \\(0.75 &lt; 0.8\\), so the values differ.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-COMPARE:d15-D",
        "description": "Chose \\(\\frac{3}{4} ≥ 0.8\\)",
        "rootCause": "Values Not Actually Compared — Found \\(\\frac{3}{4} = 0.75\\) and \\(0.75 &lt; 0.8\\), but wrote \\(≥\\) because \\(≥\\) was read as the sign for \"is smaller\"; \\(≥\\) means greater than or equal.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Find \\(14 × \\frac{3}{8}\\) in simplest form.",
    "options": [
      {
        "text": "\\(5\\frac{2}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{2}{8}\\). Multiplied correctly to \\(\\frac{42}{8}\\) and changed it to a mixed number, but left \\(\\frac{2}{8}\\) unreduced. Since \\(\\frac{2}{8} = \\frac{1}{4}\\), the answer is \\(5\\frac{1}{4}\\).",
        "misconceptionId": "G7-OTHER:d16-A"
      },
      {
        "text": "\\(2\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{5}{8}\\). Divided only the numerator by \\(2\\) when cancelling, so \\(42\\) became \\(21\\), and left the denominator as \\(8\\). Both must be divided by \\(2\\): \\(\\frac{42}{8} = \\frac{21}{4} = 5\\frac{1}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-B"
      },
      {
        "text": "\\(5\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(14 × \\frac{3}{8} = \\frac{42}{8} = 5\\frac{2}{8} = 5\\frac{1}{4}\\), or cancel the \\(2\\) first: \\(7 × \\frac{3}{4} = \\frac{21}{4} = 5\\frac{1}{4}\\)."
      },
      {
        "text": "\\(1\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{4}\\). Divided \\(14\\) by the denominator \\(8\\), \\(\\frac{14}{8} = 1\\frac{3}{4}\\), and left out the numerator \\(3\\). The numerator is multiplied: \\(14 × 3 = 42\\), so \\(\\frac{42}{8} = 5\\frac{1}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d16-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d16-A",
        "description": "Chose \\(5\\frac{2}{8}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied correctly to \\(\\frac{42}{8}\\) and changed it to a mixed number, but left \\(\\frac{2}{8}\\) unreduced.",
        "remediation": "Since \\(\\frac{2}{8} = \\frac{1}{4}\\), the answer is \\(5\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-B",
        "description": "Chose \\(2\\frac{5}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the numerator by \\(2\\) when cancelling, so \\(42\\) became \\(21\\), and left the denominator as \\(8\\).",
        "remediation": "Both must be divided by \\(2\\): \\(\\frac{42}{8} = \\frac{21}{4} = 5\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-D",
        "description": "Chose \\(1\\frac{3}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(14\\) by the denominator \\(8\\), \\(\\frac{14}{8} = 1\\frac{3}{4}\\), and left out the numerator \\(3\\).",
        "remediation": "The numerator is multiplied: \\(14 × 3 = 42\\), so \\(\\frac{42}{8} = 5\\frac{1}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which fraction equals \\(0.444\\)… (\\(4\\) repeating)?",
    "options": [
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Read \\(0.444\\)… as \\(0.4\\), wrote \\(\\frac{4}{10}\\) and simplified it to \\(\\frac{2}{5}\\). But \\(\\frac{4}{10} = 0.4\\) ends, so it is not \\(0.444\\)….",
        "misconceptionId": "G7-RECUR:d17-A"
      },
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Put \\(1\\) over the repeating digit \\(4\\), copying the pattern \\(\\frac{1}{3} = 0.333\\)…. But \\(1 ÷ 4 = 0.25\\), not \\(0.444\\)….",
        "misconceptionId": "G7-RECUR:d17-B"
      },
      {
        "text": "\\(\\frac{8}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{9}\\). Added the repeating digit to itself, \\(4 + 4 = 8\\), and put it over \\(9\\). But \\(8 ÷ 9 = 0.888\\)…, not \\(0.444\\)….",
        "misconceptionId": "G7-RECUR:d17-C"
      },
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(40 ÷ 9 = 4\\) remainder \\(4\\), the same remainder as the start, so \\(\\frac{4}{9} = 0.444\\)… (\\(4\\) repeating)."
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:d17-A",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Read \\(0.444\\)… as \\(0.4\\), wrote \\(\\frac{4}{10}\\) and simplified it to \\(\\frac{2}{5}\\).",
        "remediation": "But \\(\\frac{4}{10} = 0.4\\) ends, so it is not \\(0.444\\)…."
      },
      {
        "misconceptionId": "G7-RECUR:d17-B",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Put \\(1\\) over the repeating digit \\(4\\), copying the pattern \\(\\frac{1}{3} = 0.333\\)….",
        "remediation": "But \\(1 ÷ 4 = 0.25\\), not \\(0.444\\)…."
      },
      {
        "misconceptionId": "G7-RECUR:d17-C",
        "description": "Chose \\(\\frac{8}{9}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Added the repeating digit to itself, \\(4 + 4 = 8\\), and put it over \\(9\\).",
        "remediation": "But \\(8 ÷ 9 = 0.888\\)…, not \\(0.444\\)…."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "What is the reciprocal of \\(\\frac{2}{9}\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Wrote \\(1\\) over the numerator \\(2\\), which is the reciprocal of \\(2\\) and not of \\(\\frac{2}{9}\\). Swapping both parts gives \\(\\frac{9}{2}\\), and \\(\\frac{2}{9} × \\frac{9}{2} = 1\\).",
        "misconceptionId": "G7-MIXED:d18-A"
      },
      {
        "text": "\\(\\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{9}\\). Subtracted the fraction from \\(1\\): \\(1 − \\frac{2}{9} = \\frac{7}{9}\\). A reciprocal is the number that multiplies \\(\\frac{2}{9}\\) to make \\(1\\), and that number is \\(\\frac{9}{2}\\) because \\(\\frac{2}{9} × \\frac{9}{2} = 1\\).",
        "misconceptionId": "G7-WRONGOP:d18-B"
      },
      {
        "text": "\\(\\frac{9}{2}\\)",
        "correct": true,
        "feedback": "Correct. The reciprocal swaps the numerator and denominator: \\(\\frac{2}{9}\\) becomes \\(\\frac{9}{2}\\), and \\(\\frac{2}{9} × \\frac{9}{2} = \\frac{18}{18} = 1\\)."
      },
      {
        "text": "\\(−\\frac{9}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{9}{2}\\). Swapped the numerator and denominator and also changed the sign to \\(−\\frac{9}{2}\\). A reciprocal keeps the sign: \\(\\frac{2}{9} × (−\\frac{9}{2}) = −1\\), not \\(1\\), while \\(\\frac{2}{9} × \\frac{9}{2} = 1\\).",
        "misconceptionId": "G7-FRACFLIP:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:d18-A",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Wrote \\(1\\) over the numerator \\(2\\), which is the reciprocal of \\(2\\) and not of \\(\\frac{2}{9}\\).",
        "remediation": "Swapping both parts gives \\(\\frac{9}{2}\\), and \\(\\frac{2}{9} × \\frac{9}{2} = 1\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d18-B",
        "description": "Chose \\(\\frac{7}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the fraction from \\(1\\): \\(1 − \\frac{2}{9} = \\frac{7}{9}\\).",
        "remediation": "A reciprocal is the number that multiplies \\(\\frac{2}{9}\\) to make \\(1\\), and that number is \\(\\frac{9}{2}\\) because \\(\\frac{2}{9} × \\frac{9}{2} = 1\\)."
      },
      {
        "misconceptionId": "G7-FRACFLIP:d18-D",
        "description": "Chose \\(−\\frac{9}{2}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Swapped the numerator and denominator and also changed the sign to \\(−\\frac{9}{2}\\).",
        "remediation": "A reciprocal keeps the sign: \\(\\frac{2}{9} × (−\\frac{9}{2}) = −1\\), not \\(1\\), while \\(\\frac{2}{9} × \\frac{9}{2} = 1\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Write \\(−2\\) \\(\\frac{3}{8}\\) as an improper fraction.",
    "options": [
      {
        "text": "\\(−\\frac{13}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{13}{8}\\). Applied the minus sign to the whole part only, \\(−16 + 3 = −13\\), instead of to the whole number. All of it is negative: \\(16 + 3 = 19\\), so \\(−\\frac{19}{8}\\).",
        "misconceptionId": "G7-WRONGQ:d19-A"
      },
      {
        "text": "\\(−\\frac{19}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(2 × 8 = 16\\), then \\(16 + 3 = 19\\), over \\(8\\), keeping the minus sign: \\(−\\frac{19}{8}\\)."
      },
      {
        "text": "\\(−\\frac{19}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{19}{3}\\). Built the numerator \\(2 × 8 + 3 = 19\\) but put it over the old numerator \\(3\\). The denominator stays \\(8\\), giving \\(−\\frac{19}{8}\\).",
        "misconceptionId": "G7-OTHER:d19-C"
      },
      {
        "text": "\\(\\frac{19}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{19}{8}\\). Converted \\(2\\frac{3}{8}\\) correctly with \\(2 × 8 + 3 = 19\\) but dropped the minus sign. The number is negative, so \\(−\\frac{19}{8}\\).",
        "misconceptionId": "G7-NEGNUM:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers negative mixed numbers; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d19-A",
        "description": "Chose \\(−\\frac{13}{8}\\)",
        "rootCause": "Wrong Value Reported — Applied the minus sign to the whole part only, \\(−16 + 3 = −13\\), instead of to the whole number.",
        "remediation": "All of it is negative: \\(16 + 3 = 19\\), so \\(−\\frac{19}{8}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d19-C",
        "description": "Chose \\(−\\frac{19}{3}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Built the numerator \\(2 × 8 + 3 = 19\\) but put it over the old numerator \\(3\\).",
        "remediation": "The denominator stays \\(8\\), giving \\(−\\frac{19}{8}\\)."
      },
      {
        "misconceptionId": "G7-NEGNUM:d19-D",
        "description": "Chose \\(\\frac{19}{8}\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Converted \\(2\\frac{3}{8}\\) correctly with \\(2 × 8 + 3 = 19\\) but dropped the minus sign.",
        "remediation": "The number is negative, so \\(−\\frac{19}{8}\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find \\(3\\frac{1}{5} + 2\\frac{3}{5}\\).",
    "options": [
      {
        "text": "\\(5\\frac{4}{5}\\)",
        "correct": true,
        "feedback": "Correct. Wholes: \\(3 + 2 = 5\\). Fractions: \\(\\frac{1}{5} + \\frac{3}{5} = \\frac{4}{5}\\). Together \\(5\\frac{4}{5}\\)."
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\). Added only the fractions, \\(\\frac{1}{5} + \\frac{3}{5} = \\frac{4}{5}\\), and left out the wholes \\(3 + 2 = 5\\). The answer keeps both: \\(5\\) and \\(\\frac{4}{5}\\).",
        "misconceptionId": "G7-INCOMPLETE:d20-B"
      },
      {
        "text": "\\(5\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{2}{5}\\). Added the wholes, \\(3 + 2 = 5\\), then added the tops and the bottoms of the fractions, \\(1 + 3 = 4\\) and \\(5 + 5 = 10\\), so \\(\\frac{4}{10} = \\frac{2}{5}\\). The denominator stays \\(5\\): \\(\\frac{1}{5} + \\frac{3}{5} = \\frac{4}{5}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:d20-C"
      },
      {
        "text": "\\(6\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(6\\frac{4}{5}\\). Added the wholes, \\(3 + 2 = 5\\), and then carried one more, although \\(\\frac{1}{5} + \\frac{3}{5} = \\frac{4}{5}\\) is less than \\(1\\). Nothing is carried, so \\(5\\frac{4}{5}\\).",
        "misconceptionId": "G7-OTHER:d20-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d20-B",
        "description": "Chose \\(\\frac{4}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the fractions, \\(\\frac{1}{5} + \\frac{3}{5} = \\frac{4}{5}\\), and left out the wholes \\(3 + 2 = 5\\).",
        "remediation": "The answer keeps both: \\(5\\) and \\(\\frac{4}{5}\\)."
      },
      {
        "misconceptionId": "G7-FRACBOTTOMS:d20-C",
        "description": "Chose \\(5\\frac{2}{5}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the wholes, \\(3 + 2 = 5\\), then added the tops and the bottoms of the fractions, \\(1 + 3 = 4\\) and \\(5 + 5 = 10\\), so \\(\\frac{4}{10} = \\frac{2}{5}\\).",
        "remediation": "The denominator stays \\(5\\): \\(\\frac{1}{5} + \\frac{3}{5} = \\frac{4}{5}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d20-D",
        "description": "Chose \\(6\\frac{4}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the wholes, \\(3 + 2 = 5\\), and then carried one more, although \\(\\frac{1}{5} + \\frac{3}{5} = \\frac{4}{5}\\) is less than \\(1\\).",
        "remediation": "Nothing is carried, so \\(5\\frac{4}{5}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which sign makes this true: \\(3\\frac{1}{4}\\) ☐ \\(\\frac{11}{4}\\)?",
    "options": [
      {
        "text": "\\(3\\frac{1}{4} &lt; \\frac{11}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{4} &lt; \\frac{11}{4}\\). Ignored the whole part \\(3\\) and compared \\(\\frac{1}{4}\\) with \\(\\frac{11}{4}\\); but \\(3\\frac{1}{4} = \\frac{13}{4}\\), and \\(\\frac{13}{4} &gt; \\frac{11}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d21-A"
      },
      {
        "text": "\\(3\\frac{1}{4} = \\frac{11}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{4} = \\frac{11}{4}\\). Saw that both fractions have denominator \\(4\\) and decided they must be equal; but \\(3\\frac{1}{4} = \\frac{13}{4}\\), and \\(\\frac{13}{4}\\) ≠ \\(\\frac{11}{4}\\).",
        "misconceptionId": "G7-INEQ:d21-B"
      },
      {
        "text": "\\(3\\frac{1}{4} &gt; \\frac{11}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\frac{1}{4} = \\frac{13}{4}\\) because \\(3 × 4 + 1 = 13\\), and \\(13 &gt; 11\\), so \\(3\\frac{1}{4} &gt; \\frac{11}{4}\\)."
      },
      {
        "text": "\\(3\\frac{1}{4} ≤ \\frac{11}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{4} ≤ \\frac{11}{4}\\). Converted \\(3\\frac{1}{4}\\) as \\(3 × 1 + 4 = 7\\) over \\(4\\), and \\(\\frac{7}{4} &lt; \\frac{11}{4}\\), so wrote \\(≤\\); but the whole part is multiplied by the denominator, \\(3 × 4 + 1 = 13\\), so \\(3\\frac{1}{4} = \\frac{13}{4} &gt; \\frac{11}{4}\\).",
        "misconceptionId": "G7-FRACPART:d21-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d21-A",
        "description": "Chose \\(3\\frac{1}{4} &lt; \\frac{11}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ignored the whole part \\(3\\) and compared \\(\\frac{1}{4}\\) with \\(\\frac{11}{4}\\); but \\(3\\frac{1}{4} = \\frac{13}{4}\\), and \\(\\frac{13}{4} &gt; \\frac{11}{4}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INEQ:d21-B",
        "description": "Chose \\(3\\frac{1}{4} = \\frac{11}{4}\\)",
        "rootCause": "Comparison Symbol Misread (Less Than or Equal and Greater Than or Equal) — Saw that both fractions have denominator \\(4\\) and decided they must be equal; but \\(3\\frac{1}{4} = \\frac{13}{4}\\), and \\(\\frac{13}{4}\\) ≠ \\(\\frac{11}{4}\\).",
        "remediation": "≤ means less than or equal, ≥ means greater than or equal, ≠ means not equal. Work out both sides first, then pick the symbol that matches."
      },
      {
        "misconceptionId": "G7-FRACPART:d21-D",
        "description": "Chose \\(3\\frac{1}{4} ≤ \\frac{11}{4}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Converted \\(3\\frac{1}{4}\\) as \\(3 × 1 + 4 = 7\\) over \\(4\\), and \\(\\frac{7}{4} &lt; \\frac{11}{4}\\), so wrote \\(≤\\); but the whole part is multiplied by the denominator, \\(3 × 4 + 1 = 13\\), so \\(3\\frac{1}{4} = \\frac{13}{4} &gt; \\frac{11}{4}\\).",
        "remediation": "To find 3/5 of 30, divide by the bottom (30 ÷ 5 = 6) and multiply by the top (6 × 3 = 18). To find the whole from a part, find one share first."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Find \\(\\frac{9}{10} × \\frac{5}{7}\\) in simplest form.",
    "options": [
      {
        "text": "\\(\\frac{45}{70}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{45}{70}\\). Multiplied the tops, \\(9 × 5 = 45\\), and the bottoms, \\(10 × 7 = 70\\), then stopped without reducing. Dividing both by \\(5\\) gives \\(\\frac{45}{70} = \\frac{9}{14}\\).",
        "misconceptionId": "G7-INCOMPLETE:d22-A"
      },
      {
        "text": "\\(3\\frac{3}{14}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{3}{14}\\). Cancelled the \\(5\\) on the bottom only, \\(70 ÷ 5 = 14\\), and left the \\(45\\) on top, so \\(\\frac{45}{14} = 3\\frac{3}{14}\\). Both parts are divided by \\(5\\): \\(\\frac{45}{70} = \\frac{9}{14}\\).",
        "misconceptionId": "G7-EQUIV:d22-B"
      },
      {
        "text": "\\(\\frac{14}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{17}\\). Added the tops, \\(9 + 5 = 14\\), and the bottoms, \\(10 + 7 = 17\\), instead of multiplying. Multiplying gives \\(\\frac{45}{70} = \\frac{9}{14}\\).",
        "misconceptionId": "G7-OPSWAP:d22-C"
      },
      {
        "text": "\\(\\frac{9}{14}\\)",
        "correct": true,
        "feedback": "Correct. Cancel \\(5\\) with \\(10\\): \\(\\frac{9}{10} × \\frac{5}{7} = \\frac{45}{70} = \\frac{9}{14}\\)."
      }
    ],
    "backward": "Multiplying and dividing proper fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d22-A",
        "description": "Chose \\(\\frac{45}{70}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the tops, \\(9 × 5 = 45\\), and the bottoms, \\(10 × 7 = 70\\), then stopped without reducing.",
        "remediation": "Dividing both by \\(5\\) gives \\(\\frac{45}{70} = \\frac{9}{14}\\)."
      },
      {
        "misconceptionId": "G7-EQUIV:d22-B",
        "description": "Chose \\(3\\frac{3}{14}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Cancelled the \\(5\\) on the bottom only, \\(70 ÷ 5 = 14\\), and left the \\(45\\) on top, so \\(\\frac{45}{14} = 3\\frac{3}{14}\\).",
        "remediation": "Both parts are divided by \\(5\\): \\(\\frac{45}{70} = \\frac{9}{14}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d22-C",
        "description": "Chose \\(\\frac{14}{17}\\)",
        "rootCause": "Wrong Operation Substituted — Added the tops, \\(9 + 5 = 14\\), and the bottoms, \\(10 + 7 = 17\\), instead of multiplying.",
        "remediation": "Multiplying gives \\(\\frac{45}{70} = \\frac{9}{14}\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Compare \\(0.333\\)… (\\(3\\) repeating) with \\(0.34\\).",
    "options": [
      {
        "text": "\\(0.333\\)… is smaller",
        "correct": true,
        "feedback": "Correct. Tenths: \\(3\\) and \\(3\\) match. Hundredths: \\(3\\) and \\(4\\), and \\(3 &lt; 4\\), so \\(0.333\\)… is below \\(0.34\\) whatever digits follow."
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Compared only the tenths digits, \\(3\\) and \\(3\\), and stopped there. The hundredths digits differ, \\(3\\) and \\(4\\), and \\(3 &lt; 4\\), so \\(0.333\\)… is smaller.",
        "misconceptionId": "G7-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(0.333\\)… is larger",
        "correct": false,
        "feedback": "Chose \\(0.333\\)… is larger. Counted the endless 3s as extra digits and so a bigger number, comparing length instead of size. At the hundredths the digits are \\(3\\) and \\(4\\), and \\(3 &lt; 4\\), so \\(0.333\\)… is smaller.",
        "misconceptionId": "G7-UNEQUAL:d23-C"
      },
      {
        "text": "They cannot be compared",
        "correct": false,
        "feedback": "Chose They cannot be compared. Decided a decimal that never ends has no exact size to compare. Its size is \\(\\frac{1}{3} = 0.333\\)…, and its hundredths digit is \\(3\\), which is below the \\(4\\) of \\(0.34\\).",
        "misconceptionId": "G7-UNEQUAL:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing a recurring decimal with a terminating one; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d23-B",
        "description": "Chose They are equal",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared only the tenths digits, \\(3\\) and \\(3\\), and stopped there.",
        "remediation": "The hundredths digits differ, \\(3\\) and \\(4\\), and \\(3 &lt; 4\\), so \\(0.333\\)… is smaller."
      },
      {
        "misconceptionId": "G7-UNEQUAL:d23-C",
        "description": "Chose \\(0.333\\)… is larger",
        "rootCause": "Parts Not Checked for Equal Size — Counted the endless 3s as extra digits and so a bigger number, comparing length instead of size.",
        "remediation": "At the hundredths the digits are \\(3\\) and \\(4\\), and \\(3 &lt; 4\\), so \\(0.333\\)… is smaller."
      },
      {
        "misconceptionId": "G7-UNEQUAL:d23-D",
        "description": "Chose They cannot be compared",
        "rootCause": "Parts Not Checked for Equal Size — Decided a decimal that never ends has no exact size to compare.",
        "remediation": "Its size is \\(\\frac{1}{3} = 0.333\\)…, and its hundredths digit is \\(3\\), which is below the \\(4\\) of \\(0.34\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(\\frac{1}{2} + 8 × \\frac{3}{4}\\).",
    "options": [
      {
        "text": "\\(6\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(6\\frac{3}{8}\\). Added \\(\\frac{1}{2}\\) and \\(8\\) first because they come first: \\(\\frac{1}{2} + 8 = \\frac{17}{2}\\), then \\(\\frac{17}{2} × \\frac{3}{4} = \\frac{51}{8} = 6\\frac{3}{8}\\). Multiplication is done before addition: \\(8 × \\frac{3}{4} = 6\\) and \\(\\frac{1}{2} + 6 = 6\\frac{1}{2}\\).",
        "misconceptionId": "G7-OTHER:d24-A"
      },
      {
        "text": "\\(6\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Multiply before adding: \\(8 × \\frac{3}{4} = \\frac{24}{4} = 6\\), then \\(\\frac{1}{2} + 6 = 6\\frac{1}{2}\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Worked out only \\(8 × \\frac{3}{4} = \\frac{24}{4} = 6\\) and never added the \\(\\frac{1}{2}\\). The total is \\(\\frac{1}{2} + 6 = 6\\frac{1}{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:d24-C"
      },
      {
        "text": "\\(24\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(24\\frac{1}{2}\\). Multiplied \\(8\\) by the numerator \\(3\\) only and forgot to divide by \\(4\\): \\(8 × 3 = 24\\), then \\(\\frac{1}{2} + 24 = 24\\frac{1}{2}\\). The product is \\(8 × \\frac{3}{4} = 6\\), so the total is \\(\\frac{1}{2} + 6 = 6\\frac{1}{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers the order of operations with fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d24-A",
        "description": "Chose \\(6\\frac{3}{8}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added \\(\\frac{1}{2}\\) and \\(8\\) first because they come first: \\(\\frac{1}{2} + 8 = \\frac{17}{2}\\), then \\(\\frac{17}{2} × \\frac{3}{4} = \\frac{51}{8} = 6\\frac{3}{8}\\).",
        "remediation": "Multiplication is done before addition: \\(8 × \\frac{3}{4} = 6\\) and \\(\\frac{1}{2} + 6 = 6\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d24-C",
        "description": "Chose \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out only \\(8 × \\frac{3}{4} = \\frac{24}{4} = 6\\) and never added the \\(\\frac{1}{2}\\).",
        "remediation": "The total is \\(\\frac{1}{2} + 6 = 6\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d24-D",
        "description": "Chose \\(24\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(8\\) by the numerator \\(3\\) only and forgot to divide by \\(4\\): \\(8 × 3 = 24\\), then \\(\\frac{1}{2} + 24 = 24\\frac{1}{2}\\).",
        "remediation": "The product is \\(8 × \\frac{3}{4} = 6\\), so the total is \\(\\frac{1}{2} + 6 = 6\\frac{1}{2}\\)."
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
    "question": "Which fraction is equal to \\(−4\\) \\(\\frac{3}{8}\\)?",
    "options": [
      {
        "text": "\\(−\\frac{12}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{12}{8}\\). Multiplied the whole part by the numerator, \\(4 × 3 = 12\\), instead of by the denominator. The whole is \\(4 × 8 = 32\\) eighths, so \\(−\\frac{35}{8}\\).",
        "misconceptionId": "G7-WRONGOP:r1-A"
      },
      {
        "text": "\\(−\\frac{29}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{29}{8}\\). Took the minus sign on the whole part only, \\(−32 + 3 = −29\\), instead of on the whole number. Both parts are negative: \\(32 + 3 = 35\\), so \\(−\\frac{35}{8}\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(−\\frac{32}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{32}{8}\\). Multiplied the whole part by the denominator, \\(4 × 8 = 32\\), and left out the \\(3\\) eighths. Adding gives \\(32 + 3 = 35\\), so \\(−\\frac{35}{8}\\).",
        "misconceptionId": "G7-INCOMPLETE:r1-C"
      },
      {
        "text": "\\(−\\frac{35}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(4 × 8 = 32\\), then \\(32 + 3 = 35\\), over \\(8\\) with the minus sign: \\(−\\frac{35}{8}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a negative mixed number as an improper fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r1-A",
        "description": "Chose \\(−\\frac{12}{8}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the whole part by the numerator, \\(4 × 3 = 12\\), instead of by the denominator.",
        "remediation": "The whole is \\(4 × 8 = 32\\) eighths, so \\(−\\frac{35}{8}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-B",
        "description": "Chose \\(−\\frac{29}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the minus sign on the whole part only, \\(−32 + 3 = −29\\), instead of on the whole number.",
        "remediation": "Both parts are negative: \\(32 + 3 = 35\\), so \\(−\\frac{35}{8}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r1-C",
        "description": "Chose \\(−\\frac{32}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the whole part by the denominator, \\(4 × 8 = 32\\), and left out the \\(3\\) eighths.",
        "remediation": "Adding gives \\(32 + 3 = 35\\), so \\(−\\frac{35}{8}\\)."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Which is equal to \\(4\\frac{1}{5} + 1\\frac{2}{5}\\)?",
    "options": [
      {
        "text": "\\(5\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{3}{10}\\). Added the wholes, \\(4 + 1 = 5\\), then the tops and the bottoms, \\(1 + 2 = 3\\) and \\(5 + 5 = 10\\). The common denominator \\(5\\) stays: \\(\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:r2-A"
      },
      {
        "text": "\\(5\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. Wholes: \\(4 + 1 = 5\\). Fractions: \\(\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}\\). Together \\(5\\frac{3}{5}\\)."
      },
      {
        "text": "\\(2\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{4}{5}\\). Subtracted instead of adding, \\(4\\frac{1}{5} − 1\\frac{2}{5} = 2\\frac{4}{5}\\). The sign is plus: \\(4 + 1 = 5\\) and \\(\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}\\).",
        "misconceptionId": "G7-OPSWAP:r2-C"
      },
      {
        "text": "\\(4\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{3}{5}\\). Added the fractions, \\(\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}\\), but copied only the whole \\(4\\) and left out the \\(1\\). Wholes \\(4 + 1 = 5\\).",
        "misconceptionId": "G7-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding mixed numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACBOTTOMS:r2-A",
        "description": "Chose \\(5\\frac{3}{10}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the wholes, \\(4 + 1 = 5\\), then the tops and the bottoms, \\(1 + 2 = 3\\) and \\(5 + 5 = 10\\).",
        "remediation": "The common denominator \\(5\\) stays: \\(\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r2-C",
        "description": "Chose \\(2\\frac{4}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of adding, \\(4\\frac{1}{5} − 1\\frac{2}{5} = 2\\frac{4}{5}\\).",
        "remediation": "The sign is plus: \\(4 + 1 = 5\\) and \\(\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r2-D",
        "description": "Chose \\(4\\frac{3}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the fractions, \\(\\frac{1}{5} + \\frac{2}{5} = \\frac{3}{5}\\), but copied only the whole \\(4\\) and left out the \\(1\\).",
        "remediation": "Wholes \\(4 + 1 = 5\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which sign makes this true: \\(\\frac{17}{6}\\) ☐ \\(2\\frac{5}{6}\\)?",
    "options": [
      {
        "text": "\\(\\frac{17}{6} = 2\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\frac{5}{6} = \\frac{17}{6}\\) because \\(2 × 6 + 5 = 17\\), so \\(\\frac{17}{6} = 2\\frac{5}{6}\\)."
      },
      {
        "text": "\\(\\frac{17}{6} &lt; 2\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{6} &lt; 2\\frac{5}{6}\\). Wrote \\(2\\frac{5}{6}\\) as \\(\\frac{25}{6}\\) by joining the digits, and \\(\\frac{17}{6} &lt; \\frac{25}{6}\\); but \\(2 × 6 + 5 = 17\\), so \\(2\\frac{5}{6} = \\frac{17}{6}\\).",
        "misconceptionId": "G7-FRACDEC:r3-B"
      },
      {
        "text": "\\(\\frac{17}{6} &gt; 2\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{6} &gt; 2\\frac{5}{6}\\). Dropped the whole part \\(2\\) and compared \\(\\frac{17}{6}\\) with \\(\\frac{5}{6}\\), and \\(\\frac{17}{6} &gt; \\frac{5}{6}\\); but with the whole part \\(2\\frac{5}{6} = \\frac{17}{6}\\), so they are equal.",
        "misconceptionId": "G7-COMPARE:r3-C"
      },
      {
        "text": "\\(\\frac{17}{6}\\) ≠ \\(2\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{6}\\) ≠ \\(2\\frac{5}{6}\\). Saw different digits in \\(\\frac{17}{6}\\) and \\(2\\frac{5}{6}\\) and decided the numbers differ; but \\(2 × 6 + 5 = 17\\), so \\(2\\frac{5}{6} = \\frac{17}{6}\\).",
        "misconceptionId": "G7-INEQ:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing a mixed number with an improper fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACDEC:r3-B",
        "description": "Chose \\(\\frac{17}{6} &lt; 2\\frac{5}{6}\\)",
        "rootCause": "Fraction Written as a Decimal by Joining Digits — Wrote \\(2\\frac{5}{6}\\) as \\(\\frac{25}{6}\\) by joining the digits, and \\(\\frac{17}{6} &lt; \\frac{25}{6}\\); but \\(2 × 6 + 5 = 17\\), so \\(2\\frac{5}{6} = \\frac{17}{6}\\).",
        "remediation": "A fraction is a division: 3/8 = 3 ÷ 8 = 0.375. Writing the top and bottom side by side (0.38) gives a different number."
      },
      {
        "misconceptionId": "G7-COMPARE:r3-C",
        "description": "Chose \\(\\frac{17}{6} &gt; 2\\frac{5}{6}\\)",
        "rootCause": "Values Not Actually Compared — Dropped the whole part \\(2\\) and compared \\(\\frac{17}{6}\\) with \\(\\frac{5}{6}\\), and \\(\\frac{17}{6} &gt; \\frac{5}{6}\\); but with the whole part \\(2\\frac{5}{6} = \\frac{17}{6}\\), so they are equal.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-INEQ:r3-D",
        "description": "Chose \\(\\frac{17}{6}\\) ≠ \\(2\\frac{5}{6}\\)",
        "rootCause": "Comparison Symbol Misread (Less Than or Equal and Greater Than or Equal) — Saw different digits in \\(\\frac{17}{6}\\) and \\(2\\frac{5}{6}\\) and decided the numbers differ; but \\(2 × 6 + 5 = 17\\), so \\(2\\frac{5}{6} = \\frac{17}{6}\\).",
        "remediation": "≤ means less than or equal, ≥ means greater than or equal, ≠ means not equal. Work out both sides first, then pick the symbol that matches."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Complete in simplest form: \\(\\frac{5}{8} × \\frac{4}{7}\\) = ☐",
    "options": [
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7}\\). Reduced \\(\\frac{20}{56}\\) by dividing the top by \\(4\\) but the bottom by \\(8\\), so the two parts were not divided by the same number. Dividing both by \\(4\\) gives \\(\\frac{20}{56} = \\frac{5}{14}\\).",
        "misconceptionId": "G7-OTHER:r4-A"
      },
      {
        "text": "\\(\\frac{5}{56}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{56}\\). Multiplied the denominators, \\(8 × 7 = 56\\), but kept the first numerator \\(5\\) and lost the \\(4\\). The numerators multiply too: \\(5 × 4 = 20\\), so \\(\\frac{20}{56} = \\frac{5}{14}\\).",
        "misconceptionId": "G7-FRACMULT:r4-B"
      },
      {
        "text": "\\(\\frac{5}{14}\\)",
        "correct": true,
        "feedback": "Correct. Cancel \\(4\\) with \\(8\\): \\(\\frac{5}{8} × \\frac{4}{7} = \\frac{20}{56} = \\frac{5}{14}\\)."
      },
      {
        "text": "\\(\\frac{20}{14}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{20}{14}\\). Multiplied across to \\(\\frac{20}{56}\\), then divided only the bottom by \\(4\\) to get \\(14\\) and left the top \\(20\\). Both parts must be divided by \\(4\\): \\(\\frac{20}{56} = \\frac{5}{14}\\).",
        "misconceptionId": "G7-EQUIV:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a fraction by a fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r4-A",
        "description": "Chose \\(\\frac{5}{7}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Reduced \\(\\frac{20}{56}\\) by dividing the top by \\(4\\) but the bottom by \\(8\\), so the two parts were not divided by the same number.",
        "remediation": "Dividing both by \\(4\\) gives \\(\\frac{20}{56} = \\frac{5}{14}\\)."
      },
      {
        "misconceptionId": "G7-FRACMULT:r4-B",
        "description": "Chose \\(\\frac{5}{56}\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Multiplied the denominators, \\(8 × 7 = 56\\), but kept the first numerator \\(5\\) and lost the \\(4\\).",
        "remediation": "The numerators multiply too: \\(5 × 4 = 20\\), so \\(\\frac{20}{56} = \\frac{5}{14}\\)."
      },
      {
        "misconceptionId": "G7-EQUIV:r4-D",
        "description": "Chose \\(\\frac{20}{14}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied across to \\(\\frac{20}{56}\\), then divided only the bottom by \\(4\\) to get \\(14\\) and left the top \\(20\\).",
        "remediation": "Both parts must be divided by \\(4\\): \\(\\frac{20}{56} = \\frac{5}{14}\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which is greater: \\(0.2727\\)… (\\(27\\) repeating) or \\(0.27\\)?",
    "options": [
      {
        "text": "\\(0.27\\) is greater",
        "correct": false,
        "feedback": "Chose \\(0.27\\) is greater. Judged the decimal with more digits to be the smaller, as if longer meant smaller. Extra digits add value: \\(0.27 = 0.270\\) and \\(0.2727\\)… has thousandths digit \\(2\\), which is more than \\(0\\), so \\(0.2727\\)… is greater.",
        "misconceptionId": "G7-COMPARE:r5-A"
      },
      {
        "text": "\\(0.2727\\)… is greater",
        "correct": true,
        "feedback": "Correct. Line up the places: \\(0.2727\\)… and \\(0.2700\\)…. Tenths \\(2\\) and \\(2\\) match, hundredths \\(7\\) and \\(7\\) match, and the thousandths digits are \\(2\\) and \\(0\\) with \\(2 &gt; 0\\), so \\(0.2727\\)… is greater."
      },
      {
        "text": "They are equal",
        "correct": false,
        "feedback": "Chose They are equal. Dropped the dots and read \\(0.2727\\)… as \\(0.27\\). But \\(0.27 = 0.270\\) and the thousandths digit of \\(0.2727\\)… is \\(2\\), more than \\(0\\), so the two are not equal.",
        "misconceptionId": "G7-RECUR:r5-C"
      },
      {
        "text": "They cannot be compared",
        "correct": false,
        "feedback": "Chose They cannot be compared. Decided an endless decimal has no size to set against \\(0.27\\). After \\(0.27\\) it carries on with \\(2\\) and \\(7\\), so it passes \\(0.27\\).",
        "misconceptionId": "G7-UNEQUAL:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing a recurring decimal with a terminating one.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r5-A",
        "description": "Chose \\(0.27\\) is greater",
        "rootCause": "Values Not Actually Compared — Judged the decimal with more digits to be the smaller, as if longer meant smaller.",
        "remediation": "Extra digits add value: \\(0.27 = 0.270\\) and \\(0.2727\\)… has thousandths digit \\(2\\), which is more than \\(0\\), so \\(0.2727\\)… is greater."
      },
      {
        "misconceptionId": "G7-RECUR:r5-C",
        "description": "Chose They are equal",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Dropped the dots and read \\(0.2727\\)… as \\(0.27\\).",
        "remediation": "But \\(0.27 = 0.270\\) and the thousandths digit of \\(0.2727\\)… is \\(2\\), more than \\(0\\), so the two are not equal."
      },
      {
        "misconceptionId": "G7-UNEQUAL:r5-D",
        "description": "Chose They cannot be compared",
        "rootCause": "Parts Not Checked for Equal Size — Decided an endless decimal has no size to set against \\(0.27\\).",
        "remediation": "After \\(0.27\\) it carries on with \\(2\\) and \\(7\\), so it passes \\(0.27\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(7 − \\frac{5}{8} × 4\\).",
    "options": [
      {
        "text": "\\(6\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(6\\frac{1}{2}\\). Divided \\(4\\) by the denominator \\(8\\) only and ignored the numerator \\(5\\): \\(4 ÷ 8 = \\frac{1}{2}\\), then \\(7 − \\frac{1}{2} = \\frac{13}{2} = 6\\frac{1}{2}\\). The product is \\(\\frac{5}{8} × 4 = \\frac{5}{2}\\), and \\(7 − \\frac{5}{2} = \\frac{9}{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-A"
      },
      {
        "text": "\\(25\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(25\\frac{1}{2}\\). Subtracted first because it comes first: \\(7 − \\frac{5}{8} = \\frac{51}{8}\\), then \\(\\frac{51}{8} × 4 = \\frac{51}{2} = 25\\frac{1}{2}\\). Multiplication is done before subtraction: \\(\\frac{5}{8} × 4 = \\frac{5}{2}\\) and \\(7 − \\frac{5}{2} = \\frac{9}{2}\\).",
        "misconceptionId": "G7-OPORDER:r6-B"
      },
      {
        "text": "\\(9\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(9\\frac{1}{2}\\). Added the product to \\(7\\) instead of subtracting it: \\(7 + \\frac{5}{2} = \\frac{19}{2} = 9\\frac{1}{2}\\). The sign is minus, so \\(7 − \\frac{5}{2} = \\frac{9}{2}\\).",
        "misconceptionId": "G7-OPSWAP:r6-C"
      },
      {
        "text": "\\(4\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Multiply before subtracting: \\(\\frac{5}{8} × 4 = \\frac{20}{8} = \\frac{5}{2}\\), then \\(7 − \\frac{5}{2} = \\frac{9}{2} = 4\\frac{1}{2}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of operations with fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r6-A",
        "description": "Chose \\(6\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(4\\) by the denominator \\(8\\) only and ignored the numerator \\(5\\): \\(4 ÷ 8 = \\frac{1}{2}\\), then \\(7 − \\frac{1}{2} = \\frac{13}{2} = 6\\frac{1}{2}\\).",
        "remediation": "The product is \\(\\frac{5}{8} × 4 = \\frac{5}{2}\\), and \\(7 − \\frac{5}{2} = \\frac{9}{2}\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:r6-B",
        "description": "Chose \\(25\\frac{1}{2}\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Subtracted first because it comes first: \\(7 − \\frac{5}{8} = \\frac{51}{8}\\), then \\(\\frac{51}{8} × 4 = \\frac{51}{2} = 25\\frac{1}{2}\\).",
        "remediation": "Multiplication is done before subtraction: \\(\\frac{5}{8} × 4 = \\frac{5}{2}\\) and \\(7 − \\frac{5}{2} = \\frac{9}{2}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r6-C",
        "description": "Chose \\(9\\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — Added the product to \\(7\\) instead of subtracting it: \\(7 + \\frac{5}{2} = \\frac{19}{2} = 9\\frac{1}{2}\\).",
        "remediation": "The sign is minus, so \\(7 − \\frac{5}{2} = \\frac{9}{2}\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Find the missing number: \\(\\frac{\\square}{40} = \\frac{7}{8}\\).",
    "options": [
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). Added \\(32\\) to the numerator, the gap \\(40 − 8 = 32\\) between the denominators, which changes the value. Equal fractions need multiplying: \\(7 × 5 = 35\\).",
        "misconceptionId": "G7-EQUIV:r7-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Added the scale factor to the numerator, \\(7 + 5 = 12\\), instead of multiplying by it. The numerator becomes \\(7 × 5 = 35\\).",
        "misconceptionId": "G7-OPSWAP:r7-B"
      },
      {
        "text": "\\(35\\)",
        "correct": true,
        "feedback": "Correct. \\(8 × 5 = 40\\), so multiply the numerator by \\(5\\) too: \\(7 × 5 = 35\\)."
      },
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Gave back the scale factor, \\(40 ÷ 8 = 5\\), as the missing numerator rather than using it. Multiply the numerator by it: \\(7 × 5 = 35\\).",
        "misconceptionId": "G7-WRONGQ:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing numerator.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-EQUIV:r7-A",
        "description": "Chose \\(39\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(32\\) to the numerator, the gap \\(40 − 8 = 32\\) between the denominators, which changes the value.",
        "remediation": "Equal fractions need multiplying: \\(7 × 5 = 35\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r7-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Operation Substituted — Added the scale factor to the numerator, \\(7 + 5 = 12\\), instead of multiplying by it.",
        "remediation": "The numerator becomes \\(7 × 5 = 35\\)."
      },
      {
        "misconceptionId": "G7-WRONGQ:r7-D",
        "description": "Chose \\(5\\)",
        "rootCause": "Wrong Value Reported — Gave back the scale factor, \\(40 ÷ 8 = 5\\), as the missing numerator rather than using it.",
        "remediation": "Multiply the numerator by it: \\(7 × 5 = 35\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "What is \\(\\frac{1}{3} + \\frac{7}{12}\\)?",
    "options": [
      {
        "text": "\\(\\frac{11}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3} = \\frac{4}{12}\\), so \\(\\frac{4}{12} + \\frac{7}{12} = \\frac{11}{12}\\)."
      },
      {
        "text": "\\(\\frac{8}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{12}\\). Used the common denominator \\(12\\) and added the tops \\(1 + 7 = 8\\), but \\(\\frac{1}{3}\\) was never rewritten as \\(\\frac{4}{12}\\). \\(4 + 7 = 11\\), so the sum is \\(\\frac{11}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:r8-B"
      },
      {
        "text": "\\(\\frac{11}{24}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{24}\\). Rewrote \\(\\frac{1}{3}\\) as \\(\\frac{4}{12}\\) and added the tops \\(4 + 7 = 11\\), then added the bottoms \\(12 + 12 = 24\\) as well. The denominator stays \\(12\\) when the fractions are added: \\(\\frac{11}{12}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:r8-C"
      },
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Wrote \\(\\frac{1}{3}\\) as \\(\\frac{3}{12}\\), putting the old bottom \\(3\\) on top of the new bottom \\(12\\), then added \\(3 + 7 = 10\\) so \\(\\frac{10}{12} = \\frac{5}{6}\\). \\(\\frac{1}{3} = \\frac{4}{12}\\) because \\(3 × 4 = 12\\) and \\(1 × 4 = 4\\).",
        "misconceptionId": "G7-OTHER:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding fractions with unlike denominators.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r8-B",
        "description": "Chose \\(\\frac{8}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the common denominator \\(12\\) and added the tops \\(1 + 7 = 8\\), but \\(\\frac{1}{3}\\) was never rewritten as \\(\\frac{4}{12}\\).",
        "remediation": "\\(4 + 7 = 11\\), so the sum is \\(\\frac{11}{12}\\)."
      },
      {
        "misconceptionId": "G7-FRACBOTTOMS:r8-C",
        "description": "Chose \\(\\frac{11}{24}\\)",
        "rootCause": "Denominators Added Like Numerators — Rewrote \\(\\frac{1}{3}\\) as \\(\\frac{4}{12}\\) and added the tops \\(4 + 7 = 11\\), then added the bottoms \\(12 + 12 = 24\\) as well.",
        "remediation": "The denominator stays \\(12\\) when the fractions are added: \\(\\frac{11}{12}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r8-D",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Wrote \\(\\frac{1}{3}\\) as \\(\\frac{3}{12}\\), putting the old bottom \\(3\\) on top of the new bottom \\(12\\), then added \\(3 + 7 = 10\\) so \\(\\frac{10}{12} = \\frac{5}{6}\\).",
        "remediation": "\\(\\frac{1}{3} = \\frac{4}{12}\\) because \\(3 × 4 = 12\\) and \\(1 × 4 = 4\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which sign completes \\(\\frac{5}{6}\\) ☐ \\(\\frac{7}{9}\\)?",
    "options": [
      {
        "text": "\\(\\frac{5}{6} &lt; \\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6} &lt; \\frac{7}{9}\\). Took the larger denominator \\(9\\) as the larger fraction, so \\(\\frac{7}{9}\\) looked bigger; but \\(\\frac{5}{6} = \\frac{15}{18}\\) and \\(\\frac{7}{9} = \\frac{14}{18}\\), so \\(\\frac{5}{6} &gt; \\frac{7}{9}\\).",
        "misconceptionId": "G7-COMPARE:r9-A"
      },
      {
        "text": "\\(\\frac{5}{6} = \\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6} = \\frac{7}{9}\\). Rounded both fractions to one decimal place, \\(0.8\\) and \\(0.8\\), and called them equal; but \\(\\frac{5}{6} = \\frac{15}{18}\\) and \\(\\frac{7}{9} = \\frac{14}{18}\\), which differ.",
        "misconceptionId": "G7-ROUND:r9-B"
      },
      {
        "text": "\\(\\frac{5}{6} &gt; \\frac{7}{9}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(18\\): \\(\\frac{5}{6} = \\frac{15}{18}\\) and \\(\\frac{7}{9} = \\frac{14}{18}\\), and \\(15 &gt; 14\\), so \\(\\frac{5}{6} &gt; \\frac{7}{9}\\)."
      },
      {
        "text": "\\(\\frac{5}{6} ≤ \\frac{7}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6} ≤ \\frac{7}{9}\\). Wrote \\(≤\\) after finding \\(\\frac{15}{18} &gt; \\frac{14}{18}\\), because \\(≤\\) was read as \"bigger or equal\"; \\(≤\\) means less than or equal, and \\(\\frac{5}{6} &gt; \\frac{7}{9}\\).",
        "misconceptionId": "G7-COMPARE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing unlike fractions with a sign.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:r9-A",
        "description": "Chose \\(\\frac{5}{6} &lt; \\frac{7}{9}\\)",
        "rootCause": "Values Not Actually Compared — Took the larger denominator \\(9\\) as the larger fraction, so \\(\\frac{7}{9}\\) looked bigger; but \\(\\frac{5}{6} = \\frac{15}{18}\\) and \\(\\frac{7}{9} = \\frac{14}{18}\\), so \\(\\frac{5}{6} &gt; \\frac{7}{9}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-ROUND:r9-B",
        "description": "Chose \\(\\frac{5}{6} = \\frac{7}{9}\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded both fractions to one decimal place, \\(0.8\\) and \\(0.8\\), and called them equal; but \\(\\frac{5}{6} = \\frac{15}{18}\\) and \\(\\frac{7}{9} = \\frac{14}{18}\\), which differ.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G7-COMPARE:r9-D",
        "description": "Chose \\(\\frac{5}{6} ≤ \\frac{7}{9}\\)",
        "rootCause": "Values Not Actually Compared — Wrote \\(≤\\) after finding \\(\\frac{15}{18} &gt; \\frac{14}{18}\\), because \\(≤\\) was read as \"bigger or equal\"; \\(≤\\) means less than or equal, and \\(\\frac{5}{6} &gt; \\frac{7}{9}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Complete in simplest form: \\(5 × \\frac{3}{7}\\) = ☐",
    "options": [
      {
        "text": "\\(5\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(5\\frac{3}{7}\\). Wrote the \\(5\\) in front of \\(\\frac{3}{7}\\) as a whole part instead of multiplying it. \\(5 × 3 = 15\\), so \\(\\frac{15}{7} = 2\\frac{1}{7}\\).",
        "misconceptionId": "G7-OPSWAP:r10-A"
      },
      {
        "text": "\\(2\\frac{1}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(5 × \\frac{3}{7} = \\frac{15}{7} = 2\\frac{1}{7}\\)."
      },
      {
        "text": "\\(\\frac{3}{35}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{35}\\). Multiplied the \\(5\\) into the denominator, \\(7\\) times \\(5\\) giving \\(35\\), and left the \\(3\\). The \\(5\\) multiplies the numerator: \\(5 × 3 = 15\\), so \\(\\frac{15}{7} = 2\\frac{1}{7}\\).",
        "misconceptionId": "G7-WRONGOP:r10-C"
      },
      {
        "text": "\\(\\frac{3}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\). Added the \\(5\\) to the denominator, \\(7\\) plus \\(5\\), instead of multiplying the numerator. \\(5 × 3 = 15\\), so the product is \\(\\frac{15}{7} = 2\\frac{1}{7}\\).",
        "misconceptionId": "G7-FRACQTY:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a fraction times a whole number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:r10-A",
        "description": "Chose \\(5\\frac{3}{7}\\)",
        "rootCause": "Wrong Operation Substituted — Wrote the \\(5\\) in front of \\(\\frac{3}{7}\\) as a whole part instead of multiplying it.",
        "remediation": "\\(5 × 3 = 15\\), so \\(\\frac{15}{7} = 2\\frac{1}{7}\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r10-C",
        "description": "Chose \\(\\frac{3}{35}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the \\(5\\) into the denominator, \\(7\\) times \\(5\\) giving \\(35\\), and left the \\(3\\).",
        "remediation": "The \\(5\\) multiplies the numerator: \\(5 × 3 = 15\\), so \\(\\frac{15}{7} = 2\\frac{1}{7}\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:r10-D",
        "description": "Chose \\(\\frac{3}{12}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the \\(5\\) to the denominator, \\(7\\) plus \\(5\\), instead of multiplying the numerator.",
        "remediation": "\\(5 × 3 = 15\\), so the product is \\(\\frac{15}{7} = 2\\frac{1}{7}\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "\\(9\\)/☐ is a recurring decimal. What is ☐?",
    "options": [
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). Saw that \\(8\\) does not divide \\(10\\) and took that to mean \\(\\frac{9}{8}\\) repeats. But \\(9 ÷ 8 = 1\\) remainder \\(1\\), \\(10 ÷ 8 = 1\\) remainder \\(2\\), \\(20 ÷ 8 = 2\\) remainder \\(4\\), \\(40 ÷ 8 = 5\\) remainder \\(0\\), so \\(\\frac{9}{8} = 1.125\\) ends.",
        "misconceptionId": "G7-RECUR:r11-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Saw the factor \\(3\\) in \\(12\\) and called \\(\\frac{9}{12}\\) recurring without simplifying. But \\(\\frac{9}{12} = \\frac{3}{4}\\) and \\(3 ÷ 4 = 0.75\\), which ends.",
        "misconceptionId": "G7-INCOMPLETE:r11-B"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Divided \\(9 ÷ 10 = 0.9\\) and read the single \\(9\\) as \\(0.999\\)… repeating. But \\(\\frac{9}{10}\\) is exactly \\(0.9\\), so it ends.",
        "misconceptionId": "G7-RECUR:r11-C"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(90 ÷ 11 = 8\\) remainder \\(2\\) and \\(20 ÷ 11 = 1\\) remainder \\(9\\), and \\(9\\) is the start again, so \\(\\frac{9}{11} = 0.8181\\)… (\\(81\\) repeating). The others end: \\(\\frac{9}{8} = 1.125\\), \\(\\frac{9}{10} = 0.9\\), \\(\\frac{9}{12} = 0.75\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for recognising which fraction gives a recurring decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:r11-A",
        "description": "Chose \\(8\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Saw that \\(8\\) does not divide \\(10\\) and took that to mean \\(\\frac{9}{8}\\) repeats.",
        "remediation": "But \\(9 ÷ 8 = 1\\) remainder \\(1\\), \\(10 ÷ 8 = 1\\) remainder \\(2\\), \\(20 ÷ 8 = 2\\) remainder \\(4\\), \\(40 ÷ 8 = 5\\) remainder \\(0\\), so \\(\\frac{9}{8} = 1.125\\) ends."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r11-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Saw the factor \\(3\\) in \\(12\\) and called \\(\\frac{9}{12}\\) recurring without simplifying.",
        "remediation": "But \\(\\frac{9}{12} = \\frac{3}{4}\\) and \\(3 ÷ 4 = 0.75\\), which ends."
      },
      {
        "misconceptionId": "G7-RECUR:r11-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Divided \\(9 ÷ 10 = 0.9\\) and read the single \\(9\\) as \\(0.999\\)… repeating.",
        "remediation": "But \\(\\frac{9}{10}\\) is exactly \\(0.9\\), so it ends."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "\\(6 ÷ \\frac{3}{10}\\) = ☐",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(\\frac{3}{10}\\) is multiplying by \\(\\frac{10}{3}\\): \\(6 × \\frac{10}{3} = \\frac{60}{3} = 20\\)."
      },
      {
        "text": "\\(\\frac{1}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{20}\\). Turned the \\(6\\) upside down instead of the divisor and multiplied: \\(\\frac{1}{6} × \\frac{3}{10} = \\frac{3}{60} = \\frac{1}{20}\\). The divisor is the fraction to flip: \\(6 × \\frac{10}{3} = 20\\).",
        "misconceptionId": "G7-WRONGOP:r12-B"
      },
      {
        "text": "\\(9\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(9\\frac{1}{3}\\). Added \\(6\\) and the reciprocal \\(\\frac{10}{3}\\) instead of multiplying them: \\(6 + \\frac{10}{3} = \\frac{28}{3} = 9\\frac{1}{3}\\). Dividing by \\(\\frac{3}{10}\\) means multiplying by \\(\\frac{10}{3}\\): \\(6 × \\frac{10}{3} = 20\\).",
        "misconceptionId": "G7-OPSWAP:r12-C"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Multiplied \\(6\\) by the numerator \\(3\\) only and ignored the denominator: \\(6 × 3 = 18\\). Dividing by \\(\\frac{3}{10}\\) means multiplying by \\(\\frac{10}{3}\\): \\(6 × \\frac{10}{3} = 20\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a whole number divided by a fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r12-B",
        "description": "Chose \\(\\frac{1}{20}\\)",
        "rootCause": "Wrong Operation Substituted — Turned the \\(6\\) upside down instead of the divisor and multiplied: \\(\\frac{1}{6} × \\frac{3}{10} = \\frac{3}{60} = \\frac{1}{20}\\).",
        "remediation": "The divisor is the fraction to flip: \\(6 × \\frac{10}{3} = 20\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r12-C",
        "description": "Chose \\(9\\frac{1}{3}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6\\) and the reciprocal \\(\\frac{10}{3}\\) instead of multiplying them: \\(6 + \\frac{10}{3} = \\frac{28}{3} = 9\\frac{1}{3}\\).",
        "remediation": "Dividing by \\(\\frac{3}{10}\\) means multiplying by \\(\\frac{10}{3}\\): \\(6 × \\frac{10}{3} = 20\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r12-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(6\\) by the numerator \\(3\\) only and ignored the denominator: \\(6 × 3 = 18\\).",
        "remediation": "Dividing by \\(\\frac{3}{10}\\) means multiplying by \\(\\frac{10}{3}\\): \\(6 × \\frac{10}{3} = 20\\)."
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
  title: "Fractions — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Equivalent fractions, mixed numbers and rational numbers, comparing and ordering, recurring decimals, adding and subtracting, multiplying, and dividing fractions with the laws and order of operations — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: equivalent fractions and mixed numbers, comparing and ordering fractions, recurring decimals, adding and subtracting fractions, multiplying fractions, dividing fractions and the order of operations, and problems that need several of these at once. Write your working on paper before you choose. In this chapter a fraction is written with a slash, like 3/4, a mixed number like 2 1/4, and a negative number with a minus sign, like −3/4. A recurring decimal is written like 0.333… (3 repeating). Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
