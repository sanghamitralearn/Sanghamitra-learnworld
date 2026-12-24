// Fractions — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch03-fractions-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch3FractionsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-3-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 2;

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
    "question": "Which mixed number equals \\(\\frac{25}{8}\\)?",
    "options": [
      {
        "text": "\\(3\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{3}\\). Divided \\(25\\) by \\(8\\) to get \\(3\\) remainder \\(1\\), but wrote the remainder over the quotient \\(3\\) instead of over the divisor \\(8\\). It should be \\(3\\frac{1}{8}\\).",
        "misconceptionId": "G7-MIXED:w1-A"
      },
      {
        "text": "\\(4\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{1}{8}\\). Rounded \\(25 ÷ 8 = 3.125\\) up to \\(4\\) for the whole part and kept the remainder \\(1\\). Only \\(3 × 8 = 24\\) fits in \\(25\\), so the whole part is \\(3\\): \\(3\\frac{1}{8}\\).",
        "misconceptionId": "G7-MIXED:w1-B"
      },
      {
        "text": "\\(3\\frac{1}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(25 ÷ 8 = 3\\) with \\(1\\) left over, so \\(3\\) whole and \\(\\frac{1}{8}\\): \\(3\\frac{1}{8}\\)."
      },
      {
        "text": "\\(1\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{8}\\). Divided \\(25\\) by \\(8\\) to get \\(3\\) remainder \\(1\\), then swapped them, writing the remainder \\(1\\) as the whole part and the quotient \\(3\\) as the numerator. The whole part is \\(3\\) and the numerator \\(1\\).",
        "misconceptionId": "G7-MIXED:w1-D"
      }
    ],
    "retryHint": "Find how many whole eights fit into \\(25\\) and what is left over.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:w1-A",
        "description": "Chose \\(3\\frac{1}{3}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(25\\) by \\(8\\) to get \\(3\\) remainder \\(1\\), but wrote the remainder over the quotient \\(3\\) instead of over the divisor \\(8\\).",
        "remediation": "It should be \\(3\\frac{1}{8}\\)."
      },
      {
        "misconceptionId": "G7-MIXED:w1-B",
        "description": "Chose \\(4\\frac{1}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Rounded \\(25 ÷ 8 = 3.125\\) up to \\(4\\) for the whole part and kept the remainder \\(1\\).",
        "remediation": "Only \\(3 × 8 = 24\\) fits in \\(25\\), so the whole part is \\(3\\): \\(3\\frac{1}{8}\\)."
      },
      {
        "misconceptionId": "G7-MIXED:w1-D",
        "description": "Chose \\(1\\frac{3}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(25\\) by \\(8\\) to get \\(3\\) remainder \\(1\\), then swapped them, writing the remainder \\(1\\) as the whole part and the quotient \\(3\\) as the numerator.",
        "remediation": "The whole part is \\(3\\) and the numerator \\(1\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find ☐ in \\(2\\frac{1}{12}\\) − ☐ = \\(\\frac{1}{4}\\).",
    "options": [
      {
        "text": "\\(1\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. ☐ = \\(2\\frac{1}{12} − \\frac{1}{4} = 2\\frac{1}{12} − \\frac{3}{12} = 1\\frac{13}{12} − \\frac{3}{12} = 1\\frac{10}{12} = 1\\frac{5}{6}\\)."
      },
      {
        "text": "\\(2\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{5}{6}\\). Borrowed \\(1\\) to make \\(\\frac{13}{12}\\), then \\(\\frac{13}{12} − \\frac{3}{12} = \\frac{10}{12}\\), but kept the whole \\(2\\) instead of reducing it to \\(1\\), so the borrowed \\(1\\) was counted twice. \\(1 + \\frac{10}{12} = 1\\frac{5}{6}\\).",
        "misconceptionId": "G7-WRONGOP:w2-B"
      },
      {
        "text": "\\(2\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{6}\\). Took the smaller fraction from the larger, \\(\\frac{3}{12} − \\frac{1}{12} = \\frac{2}{12} = \\frac{1}{6}\\), and kept the whole \\(2\\). \\(\\frac{1}{12}\\) is smaller than \\(\\frac{3}{12}\\), so borrow: \\(1\\frac{13}{12} − \\frac{3}{12} = 1\\frac{10}{12}\\).",
        "misconceptionId": "G7-COMPARE:w2-C"
      },
      {
        "text": "\\(2\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{3}\\). Added \\(2\\frac{1}{12} + \\frac{3}{12} = 2\\frac{4}{12} = 2\\frac{1}{3}\\) instead of subtracting. The missing part is \\(2\\frac{1}{12} − \\frac{1}{4} = 1\\frac{5}{6}\\).",
        "misconceptionId": "G7-OPSWAP:w2-D"
      }
    ],
    "retryHint": "Rewrite \\(\\frac{1}{4}\\) in twelfths. Since \\(\\frac{1}{12}\\) is less than that, write \\(2\\frac{1}{12}\\) as \\(1\\frac{13}{12}\\) before subtracting.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w2-B",
        "description": "Chose \\(2\\frac{5}{6}\\)",
        "rootCause": "Wrong Operation Substituted — Borrowed \\(1\\) to make \\(\\frac{13}{12}\\), then \\(\\frac{13}{12} − \\frac{3}{12} = \\frac{10}{12}\\), but kept the whole \\(2\\) instead of reducing it to \\(1\\), so the borrowed \\(1\\) was counted twice.",
        "remediation": "\\(1 + \\frac{10}{12} = 1\\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:w2-C",
        "description": "Chose \\(2\\frac{1}{6}\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller fraction from the larger, \\(\\frac{3}{12} − \\frac{1}{12} = \\frac{2}{12} = \\frac{1}{6}\\), and kept the whole \\(2\\).",
        "remediation": "\\(\\frac{1}{12}\\) is smaller than \\(\\frac{3}{12}\\), so borrow: \\(1\\frac{13}{12} − \\frac{3}{12} = 1\\frac{10}{12}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w2-D",
        "description": "Chose \\(2\\frac{1}{3}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\frac{1}{12} + \\frac{3}{12} = 2\\frac{4}{12} = 2\\frac{1}{3}\\) instead of subtracting.",
        "remediation": "The missing part is \\(2\\frac{1}{12} − \\frac{1}{4} = 1\\frac{5}{6}\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(\\frac{2}{3} = \\frac{3}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3} = \\frac{3}{2}\\). Turned \\(\\frac{2}{3}\\) upside down and treated the result as the same number; but \\(\\frac{2}{3} &lt; 1\\) and \\(\\frac{3}{2} &gt; 1\\), so they differ.",
        "misconceptionId": "G7-FRACFLIP:w3-A"
      },
      {
        "text": "\\(\\frac{3}{5} = \\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5} = \\frac{5}{7}\\). Added \\(2\\) to the numerator and denominator of \\(\\frac{3}{5}\\) to get \\(\\frac{5}{7}\\) and believed the value stayed the same; but \\(\\frac{3}{5} = \\frac{21}{35}\\) and \\(\\frac{5}{7} = \\frac{25}{35}\\), which differ.",
        "misconceptionId": "G7-EQUIV:w3-B"
      },
      {
        "text": "\\(\\frac{6}{8} = \\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{8} = \\frac{3}{8}\\). Halved only the numerator \\(6\\) to get \\(3\\) and left the denominator \\(8\\); but \\(\\frac{6}{8} = \\frac{3}{4}\\), and \\(\\frac{3}{4}\\) ≠ \\(\\frac{3}{8}\\).",
        "misconceptionId": "G7-INCOMPLETE:w3-C"
      },
      {
        "text": "\\(\\frac{4}{6} = \\frac{6}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{4}{6} = \\frac{2}{3}\\) and \\(\\frac{6}{9} = \\frac{2}{3}\\) after dividing by the common factor, so \\(\\frac{4}{6} = \\frac{6}{9}\\)."
      }
    ],
    "retryHint": "Divide the top and bottom of each fraction by the same number until neither can be divided again, then compare.",
    "backward": "Comparing and ordering fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACFLIP:w3-A",
        "description": "Chose \\(\\frac{2}{3} = \\frac{3}{2}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{2}{3}\\) upside down and treated the result as the same number; but \\(\\frac{2}{3} &lt; 1\\) and \\(\\frac{3}{2} &gt; 1\\), so they differ.",
        "remediation": "To divide by a fraction, keep the first fraction and multiply by the reciprocal of the divisor: 3/4 ÷ 2/3 = 3/4 × 3/2."
      },
      {
        "misconceptionId": "G7-EQUIV:w3-B",
        "description": "Chose \\(\\frac{3}{5} = \\frac{5}{7}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(2\\) to the numerator and denominator of \\(\\frac{3}{5}\\) to get \\(\\frac{5}{7}\\) and believed the value stayed the same; but \\(\\frac{3}{5} = \\frac{21}{35}\\) and \\(\\frac{5}{7} = \\frac{25}{35}\\), which differ.",
        "remediation": "An equivalent fraction multiplies (or divides) the top and the bottom by the same number: 2/5 = 4/10. Adding to both changes the amount."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w3-C",
        "description": "Chose \\(\\frac{6}{8} = \\frac{3}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved only the numerator \\(6\\) to get \\(3\\) and left the denominator \\(8\\); but \\(\\frac{6}{8} = \\frac{3}{4}\\), and \\(\\frac{3}{4}\\) ≠ \\(\\frac{3}{8}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "☐ = \\(\\frac{3}{4} × \\frac{2}{7}\\), in simplest form",
    "options": [
      {
        "text": "\\(\\frac{6}{28}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{28}\\). Multiplied the tops, \\(3 × 2 = 6\\), and the bottoms, \\(4 × 7 = 28\\), then stopped. Dividing both by \\(2\\) gives \\(\\frac{6}{28} = \\frac{3}{14}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:w4-A"
      },
      {
        "text": "\\(\\frac{3}{14}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4} × \\frac{2}{7} = \\frac{6}{28} = \\frac{3}{14}\\), or cancel the \\(2\\) with the \\(4\\) first."
      },
      {
        "text": "\\(\\frac{5}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{11}\\). Added the tops, \\(3 + 2 = 5\\), and the bottoms, \\(4 + 7 = 11\\), instead of multiplying. Multiplying gives \\(\\frac{6}{28} = \\frac{3}{14}\\).",
        "misconceptionId": "G7-OPSWAP:w4-C"
      },
      {
        "text": "\\(\\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{7}\\). Multiplied the numerators, \\(3 × 2 = 6\\), but kept the denominator \\(7\\) of the second fraction. The bottoms multiply too: \\(4 × 7 = 28\\), so \\(\\frac{6}{28} = \\frac{3}{14}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:w4-D"
      }
    ],
    "retryHint": "Look for a number that divides one top and the other bottom, then multiply across.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACBOTTOMS:w4-A",
        "description": "Chose \\(\\frac{6}{28}\\)",
        "rootCause": "Denominators Added Like Numerators — Multiplied the tops, \\(3 × 2 = 6\\), and the bottoms, \\(4 × 7 = 28\\), then stopped.",
        "remediation": "Dividing both by \\(2\\) gives \\(\\frac{6}{28} = \\frac{3}{14}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:w4-C",
        "description": "Chose \\(\\frac{5}{11}\\)",
        "rootCause": "Wrong Operation Substituted — Added the tops, \\(3 + 2 = 5\\), and the bottoms, \\(4 + 7 = 11\\), instead of multiplying.",
        "remediation": "Multiplying gives \\(\\frac{6}{28} = \\frac{3}{14}\\)."
      },
      {
        "misconceptionId": "G7-FRACBOTTOMS:w4-D",
        "description": "Chose \\(\\frac{6}{7}\\)",
        "rootCause": "Denominators Added Like Numerators — Multiplied the numerators, \\(3 × 2 = 6\\), but kept the denominator \\(7\\) of the second fraction.",
        "remediation": "The bottoms multiply too: \\(4 × 7 = 28\\), so \\(\\frac{6}{28} = \\frac{3}{14}\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Dividing \\(3\\) by \\(11\\) gives \\(0.27\\) so far. What digit comes next?",
    "options": [
      {
        "text": "digit \\(7\\)",
        "correct": false,
        "feedback": "Chose digit \\(7\\). Copied the last digit shown, \\(7\\), as the next one. After \\(0.27\\) the remainder is \\(3\\) again, and \\(30 ÷ 11 = 2\\) remainder \\(8\\) gives a \\(2\\).",
        "misconceptionId": "G7-MIXED:w5-A"
      },
      {
        "text": "digit \\(1\\)",
        "correct": false,
        "feedback": "Chose digit \\(1\\). Took a digit of the divisor \\(11\\) as the next one. Instead \\(11 × 2 = 22\\) fits into \\(30\\) but \\(11 × 3 = 33\\) does not, so the next digit is \\(2\\).",
        "misconceptionId": "G7-FRACFLIP:w5-B"
      },
      {
        "text": "digit \\(3\\)",
        "correct": false,
        "feedback": "Chose digit \\(3\\). Took the numerator \\(3\\) as the next digit. A digit comes from dividing, and \\(30 ÷ 11 = 2\\) remainder \\(8\\), so the next digit is \\(2\\).",
        "misconceptionId": "G7-MIXED:w5-C"
      },
      {
        "text": "digit \\(2\\)",
        "correct": true,
        "feedback": "Correct. \\(30 ÷ 11 = 2\\) remainder \\(8\\) and \\(80 ÷ 11 = 7\\) remainder \\(3\\), so \\(0.27\\) leaves the remainder \\(3\\), and \\(30 ÷ 11 = 2\\) remainder \\(8\\) gives the next digit \\(2\\): \\(\\frac{3}{11} = 0.2727\\)…."
      }
    ],
    "retryHint": "Carry on dividing: bring down a zero beside the last remainder and divide by \\(11\\) again.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:w5-A",
        "description": "Chose digit \\(7\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Copied the last digit shown, \\(7\\), as the next one.",
        "remediation": "After \\(0.27\\) the remainder is \\(3\\) again, and \\(30 ÷ 11 = 2\\) remainder \\(8\\) gives a \\(2\\)."
      },
      {
        "misconceptionId": "G7-FRACFLIP:w5-B",
        "description": "Chose digit \\(1\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Took a digit of the divisor \\(11\\) as the next one.",
        "remediation": "Instead \\(11 × 2 = 22\\) fits into \\(30\\) but \\(11 × 3 = 33\\) does not, so the next digit is \\(2\\)."
      },
      {
        "misconceptionId": "G7-MIXED:w5-C",
        "description": "Chose digit \\(3\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Took the numerator \\(3\\) as the next digit.",
        "remediation": "A digit comes from dividing, and \\(30 ÷ 11 = 2\\) remainder \\(8\\), so the next digit is \\(2\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Which has the same value as \\(\\frac{7}{12} ÷ 2\\)?",
    "options": [
      {
        "text": "\\(\\frac{7}{12} × 2\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12} × 2\\). Multiplied by \\(2\\) instead of dividing: \\(\\frac{7}{12} × 2 = \\frac{7}{6}\\), which is larger than \\(\\frac{7}{12}\\), while \\(\\frac{7}{12} ÷ 2 = \\frac{7}{24}\\).",
        "misconceptionId": "G7-FRACQTY:w6-A"
      },
      {
        "text": "\\(\\frac{12}{7} × \\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{7} × \\frac{1}{2}\\). Turned \\(\\frac{7}{12}\\) upside down and also multiplied by \\(\\frac{1}{2}\\): \\(\\frac{12}{7} × \\frac{1}{2} = \\frac{6}{7}\\). Only the \\(2\\) is replaced by \\(\\frac{1}{2}\\): \\(\\frac{7}{12} × \\frac{1}{2} = \\frac{7}{24}\\).",
        "misconceptionId": "G7-FRACFLIP:w6-B"
      },
      {
        "text": "\\(\\frac{7}{12} × \\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(2\\) is multiplying by \\(\\frac{1}{2}\\): \\(\\frac{7}{12} × \\frac{1}{2} = \\frac{7}{24}\\), and \\(\\frac{7}{12} ÷ 2 = \\frac{7}{24}\\)."
      },
      {
        "text": "\\(\\frac{12}{7} × 2\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{7} × 2\\). Turned \\(\\frac{7}{12}\\) upside down and multiplied by \\(2\\): \\(\\frac{12}{7} × 2 = \\frac{24}{7}\\). The dividend stays as it is: \\(\\frac{7}{12} × \\frac{1}{2} = \\frac{7}{24}\\).",
        "misconceptionId": "G7-FRACFLIP:w6-D"
      }
    ],
    "retryHint": "Work out \\(\\frac{7}{12} ÷ 2\\) first, then work out each expression and match the value.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACQTY:w6-A",
        "description": "Chose \\(\\frac{7}{12} × 2\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied by \\(2\\) instead of dividing: \\(\\frac{7}{12} × 2 = \\frac{7}{6}\\), which is larger than \\(\\frac{7}{12}\\), while \\(\\frac{7}{12} ÷ 2 = \\frac{7}{24}\\).",
        "remediation": "To find 3/4 of 36, share 36 into 4 equal groups (9 each) and take 3 of them (27). To find the whole from a part, find one part first."
      },
      {
        "misconceptionId": "G7-FRACFLIP:w6-B",
        "description": "Chose \\(\\frac{12}{7} × \\frac{1}{2}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{7}{12}\\) upside down and also multiplied by \\(\\frac{1}{2}\\): \\(\\frac{12}{7} × \\frac{1}{2} = \\frac{6}{7}\\).",
        "remediation": "Only the \\(2\\) is replaced by \\(\\frac{1}{2}\\): \\(\\frac{7}{12} × \\frac{1}{2} = \\frac{7}{24}\\)."
      },
      {
        "misconceptionId": "G7-FRACFLIP:w6-D",
        "description": "Chose \\(\\frac{12}{7} × 2\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{7}{12}\\) upside down and multiplied by \\(2\\): \\(\\frac{12}{7} × 2 = \\frac{24}{7}\\).",
        "remediation": "The dividend stays as it is: \\(\\frac{7}{12} × \\frac{1}{2} = \\frac{7}{24}\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(\\frac{3}{8} &gt; 0.35\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{8} = 0.375\\) because \\(3 ÷ 8 = 0.375\\), and \\(0.375 &gt; 0.35\\), so \\(\\frac{3}{8} &gt; 0.35\\)."
      },
      {
        "text": "\\(\\frac{3}{8} &lt; 0.35\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8} &lt; 0.35\\). Compared the numerator \\(3\\) with the digits \\(35\\) of \\(0.35\\) as whole numbers, and \\(3 &lt; 35\\); but \\(\\frac{3}{8} = 0.375\\), and \\(0.375 &gt; 0.35\\).",
        "misconceptionId": "G7-COMPARE:w7-B"
      },
      {
        "text": "\\(\\frac{3}{8} &gt; 0.4\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8} &gt; 0.4\\). Read \\(\\frac{3}{8}\\) as the decimal \\(3.8\\), and \\(3.8 &gt; 0.4\\); but \\(3 ÷ 8 = 0.375\\), and \\(0.375 &lt; 0.4\\).",
        "misconceptionId": "G7-FRACDEC:w7-C"
      },
      {
        "text": "\\(\\frac{3}{8} = 0.38\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8} = 0.38\\). Rounded \\(0.375\\) up to \\(0.38\\) and treated the rounded value as exact; but \\(3 ÷ 8 = 0.375\\), and \\(0.375\\) ≠ \\(0.38\\).",
        "misconceptionId": "G7-ROUND:w7-D"
      }
    ],
    "retryHint": "Divide the numerator by the denominator to turn the fraction into a decimal before comparing.",
    "backward": "No Stage 7 source covers comparing a fraction with a decimal; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:w7-B",
        "description": "Chose \\(\\frac{3}{8} &lt; 0.35\\)",
        "rootCause": "Values Not Actually Compared — Compared the numerator \\(3\\) with the digits \\(35\\) of \\(0.35\\) as whole numbers, and \\(3 &lt; 35\\); but \\(\\frac{3}{8} = 0.375\\), and \\(0.375 &gt; 0.35\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-FRACDEC:w7-C",
        "description": "Chose \\(\\frac{3}{8} &gt; 0.4\\)",
        "rootCause": "Fraction Written as a Decimal by Joining Digits — Read \\(\\frac{3}{8}\\) as the decimal \\(3.8\\), and \\(3.8 &gt; 0.4\\); but \\(3 ÷ 8 = 0.375\\), and \\(0.375 &lt; 0.4\\).",
        "remediation": "A fraction is a division: 3/8 = 3 ÷ 8 = 0.375. Writing the top and bottom side by side (0.38) gives a different number."
      },
      {
        "misconceptionId": "G7-ROUND:w7-D",
        "description": "Chose \\(\\frac{3}{8} = 0.38\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.375\\) up to \\(0.38\\) and treated the rounded value as exact; but \\(3 ÷ 8 = 0.375\\), and \\(0.375\\) ≠ \\(0.38\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "\\(\\frac{5}{8} × 10\\) = ☐. Answer as a mixed number in simplest form.",
    "options": [
      {
        "text": "\\(6\\frac{2}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(6\\frac{2}{8}\\). Multiplied to \\(\\frac{50}{8}\\) and wrote \\(6\\frac{2}{8}\\) but left \\(\\frac{2}{8}\\) unreduced. Since \\(\\frac{2}{8} = \\frac{1}{4}\\), the answer is \\(6\\frac{1}{4}\\).",
        "misconceptionId": "G7-OTHER:w8-A"
      },
      {
        "text": "\\(6\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{8} × 10 = \\frac{50}{8} = \\frac{25}{4} = 6\\frac{1}{4}\\)."
      },
      {
        "text": "\\(3\\frac{1}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{8}\\). Divided only the numerator \\(50\\) by \\(2\\), getting \\(25\\), and left the denominator as \\(8\\). Both must be divided by \\(2\\): \\(\\frac{50}{8} = \\frac{25}{4} = 6\\frac{1}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:w8-C"
      },
      {
        "text": "\\(\\frac{5}{80}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{80}\\). Multiplied the \\(10\\) into the denominator, \\(8\\) times \\(10\\) giving \\(80\\), and left the \\(5\\). The \\(10\\) multiplies the numerator: \\(5 × 10 = 50\\), so \\(\\frac{50}{8} = 6\\frac{1}{4}\\).",
        "misconceptionId": "G7-WRONGOP:w8-D"
      }
    ],
    "retryHint": "Multiply the numerator by the whole number and keep the denominator.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w8-A",
        "description": "Chose \\(6\\frac{2}{8}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied to \\(\\frac{50}{8}\\) and wrote \\(6\\frac{2}{8}\\) but left \\(\\frac{2}{8}\\) unreduced.",
        "remediation": "Since \\(\\frac{2}{8} = \\frac{1}{4}\\), the answer is \\(6\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w8-C",
        "description": "Chose \\(3\\frac{1}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the numerator \\(50\\) by \\(2\\), getting \\(25\\), and left the denominator as \\(8\\).",
        "remediation": "Both must be divided by \\(2\\): \\(\\frac{50}{8} = \\frac{25}{4} = 6\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:w8-D",
        "description": "Chose \\(\\frac{5}{80}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the \\(10\\) into the denominator, \\(8\\) times \\(10\\) giving \\(80\\), and left the \\(5\\).",
        "remediation": "The \\(10\\) multiplies the numerator: \\(5 × 10 = 50\\), so \\(\\frac{50}{8} = 6\\frac{1}{4}\\)."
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
    "question": "Which is NOT equal to \\(\\frac{3}{4}\\)?",
    "options": [
      {
        "text": "\\(\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\). Divided \\(9\\) and \\(12\\) by \\(2\\) only, saw \\(9 ÷ 2\\) is not a whole number, and judged \\(\\frac{9}{12}\\) cannot reduce to \\(\\frac{3}{4}\\). Dividing both by \\(3\\) gives \\(9 ÷ 3 = 3\\) and \\(12 ÷ 3 = 4\\), so \\(\\frac{9}{12}\\) is equal.",
        "misconceptionId": "G7-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(\\frac{6}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{8}\\). Added \\(3\\) to the top and bottom of \\(\\frac{3}{4}\\) to get \\(\\frac{6}{7}\\) and judged \\(\\frac{6}{8}\\) different. Scaling both by \\(2\\) gives \\(3 × 2 = 6\\) and \\(4 × 2 = 8\\), so \\(\\frac{6}{8}\\) is equal.",
        "misconceptionId": "G7-EQUIV:d1-B"
      },
      {
        "text": "\\(\\frac{11}{16}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{4} = \\frac{12}{16}\\) (multiply top and bottom by \\(4\\)), and \\(\\frac{11}{16}\\) is different from \\(\\frac{12}{16}\\)."
      },
      {
        "text": "\\(\\frac{12}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{16}\\). Multiplied only the top of \\(\\frac{3}{4}\\) by \\(4\\) to get \\(\\frac{12}{4}\\), then judged \\(\\frac{12}{16}\\) different. Both must be multiplied: \\(3 × 4 = 12\\) and \\(4 × 4 = 16\\), so \\(\\frac{12}{16}\\) is equal.",
        "misconceptionId": "G7-INCOMPLETE:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d1-A",
        "description": "Chose \\(\\frac{9}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(9\\) and \\(12\\) by \\(2\\) only, saw \\(9 ÷ 2\\) is not a whole number, and judged \\(\\frac{9}{12}\\) cannot reduce to \\(\\frac{3}{4}\\).",
        "remediation": "Dividing both by \\(3\\) gives \\(9 ÷ 3 = 3\\) and \\(12 ÷ 3 = 4\\), so \\(\\frac{9}{12}\\) is equal."
      },
      {
        "misconceptionId": "G7-EQUIV:d1-B",
        "description": "Chose \\(\\frac{6}{8}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(3\\) to the top and bottom of \\(\\frac{3}{4}\\) to get \\(\\frac{6}{7}\\) and judged \\(\\frac{6}{8}\\) different.",
        "remediation": "Scaling both by \\(2\\) gives \\(3 × 2 = 6\\) and \\(4 × 2 = 8\\), so \\(\\frac{6}{8}\\) is equal."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d1-D",
        "description": "Chose \\(\\frac{12}{16}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the top of \\(\\frac{3}{4}\\) by \\(4\\) to get \\(\\frac{12}{4}\\), then judged \\(\\frac{12}{16}\\) different.",
        "remediation": "Both must be multiplied: \\(3 × 4 = 12\\) and \\(4 × 4 = 16\\), so \\(\\frac{12}{16}\\) is equal."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find \\(\\frac{5}{6} − \\frac{3}{4}\\).",
    "options": [
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\). Changed \\(\\frac{5}{6}\\) to \\(\\frac{10}{12}\\) but left \\(\\frac{3}{4}\\) as \\(3\\) over \\(12\\), so \\(10 − 3 = 7\\). \\(\\frac{3}{4} = \\frac{9}{12}\\), so \\(\\frac{10}{12} − \\frac{9}{12} = \\frac{1}{12}\\).",
        "misconceptionId": "G7-OTHER:d2-A"
      },
      {
        "text": "\\(\\frac{1}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{6} = \\frac{10}{12}\\) and \\(\\frac{3}{4} = \\frac{9}{12}\\), so \\(\\frac{10}{12} − \\frac{9}{12} = \\frac{1}{12}\\)."
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\). Used the denominator \\(12\\) and subtracted the tops, \\(5 − 3 = 2\\), without rewriting either fraction, \\(\\frac{2}{12} = \\frac{1}{6}\\). \\(\\frac{10}{12} − \\frac{9}{12} = \\frac{1}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:d2-C"
      },
      {
        "text": "\\(1\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{7}{12}\\). Added \\(\\frac{10}{12} + \\frac{9}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\) instead of subtracting. The sign is minus: \\(\\frac{10}{12} − \\frac{9}{12} = \\frac{1}{12}\\).",
        "misconceptionId": "G7-OPSWAP:d2-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d2-A",
        "description": "Chose \\(\\frac{7}{12}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Changed \\(\\frac{5}{6}\\) to \\(\\frac{10}{12}\\) but left \\(\\frac{3}{4}\\) as \\(3\\) over \\(12\\), so \\(10 − 3 = 7\\).",
        "remediation": "\\(\\frac{3}{4} = \\frac{9}{12}\\), so \\(\\frac{10}{12} − \\frac{9}{12} = \\frac{1}{12}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d2-C",
        "description": "Chose \\(\\frac{1}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the denominator \\(12\\) and subtracted the tops, \\(5 − 3 = 2\\), without rewriting either fraction, \\(\\frac{2}{12} = \\frac{1}{6}\\).",
        "remediation": "\\(\\frac{10}{12} − \\frac{9}{12} = \\frac{1}{12}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d2-D",
        "description": "Chose \\(1\\frac{7}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(\\frac{10}{12} + \\frac{9}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\) instead of subtracting.",
        "remediation": "The sign is minus: \\(\\frac{10}{12} − \\frac{9}{12} = \\frac{1}{12}\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Smallest to largest: \\(\\frac{2}{3}\\); \\(\\frac{3}{8}\\); \\(\\frac{5}{6}\\); \\(\\frac{7}{12}\\)",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\); \\(\\frac{3}{8}\\); \\(\\frac{5}{6}\\); \\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\); \\(\\frac{3}{8}\\); \\(\\frac{5}{6}\\); \\(\\frac{7}{12}\\). Ordered by the numerators \\(2\\), \\(3\\), \\(5\\), \\(7\\) alone and ignored the denominators; but \\(\\frac{3}{8} = \\frac{9}{24}\\) and \\(\\frac{2}{3} = \\frac{16}{24}\\), so \\(\\frac{3}{8} &lt; \\frac{2}{3}\\).",
        "misconceptionId": "G7-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(\\frac{5}{6}\\); \\(\\frac{2}{3}\\); \\(\\frac{7}{12}\\); \\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\); \\(\\frac{2}{3}\\); \\(\\frac{7}{12}\\); \\(\\frac{3}{8}\\). Found the right order \\(\\frac{3}{8}\\), \\(\\frac{7}{12}\\), \\(\\frac{2}{3}\\), \\(\\frac{5}{6}\\) but wrote it from largest to smallest; the question asks for smallest first, and \\(\\frac{3}{8} &lt; \\frac{5}{6}\\).",
        "misconceptionId": "G7-WRONGQ:d3-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\); \\(\\frac{5}{6}\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\); \\(\\frac{5}{6}\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{12}\\). Ordered by the denominators \\(3\\), \\(6\\), \\(8\\), \\(12\\), so the larger denominator meant the larger fraction; but \\(\\frac{5}{6} = \\frac{20}{24}\\) and \\(\\frac{3}{8} = \\frac{9}{24}\\), so \\(\\frac{5}{6} &gt; \\frac{3}{8}\\).",
        "misconceptionId": "G7-COMPARE:d3-C"
      },
      {
        "text": "\\(\\frac{3}{8}\\); \\(\\frac{7}{12}\\); \\(\\frac{2}{3}\\); \\(\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. Over \\(24\\): \\(\\frac{2}{3} = \\frac{16}{24}\\), \\(\\frac{3}{8} = \\frac{9}{24}\\), \\(\\frac{5}{6} = \\frac{20}{24}\\) and \\(\\frac{7}{12} = \\frac{14}{24}\\), and \\(9 &lt; 14 &lt; 16 &lt; 20\\), so the order is \\(\\frac{3}{8}\\); \\(\\frac{7}{12}\\); \\(\\frac{2}{3}\\); \\(\\frac{5}{6}\\)."
      }
    ],
    "backward": "Comparing and ordering fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d3-A",
        "description": "Chose \\(\\frac{2}{3}\\); \\(\\frac{3}{8}\\); \\(\\frac{5}{6}\\); \\(\\frac{7}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the numerators \\(2\\), \\(3\\), \\(5\\), \\(7\\) alone and ignored the denominators; but \\(\\frac{3}{8} = \\frac{9}{24}\\) and \\(\\frac{2}{3} = \\frac{16}{24}\\), so \\(\\frac{3}{8} &lt; \\frac{2}{3}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-WRONGQ:d3-B",
        "description": "Chose \\(\\frac{5}{6}\\); \\(\\frac{2}{3}\\); \\(\\frac{7}{12}\\); \\(\\frac{3}{8}\\)",
        "rootCause": "Wrong Value Reported — Found the right order \\(\\frac{3}{8}\\), \\(\\frac{7}{12}\\), \\(\\frac{2}{3}\\), \\(\\frac{5}{6}\\) but wrote it from largest to smallest; the question asks for smallest first, and \\(\\frac{3}{8} &lt; \\frac{5}{6}\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-COMPARE:d3-C",
        "description": "Chose \\(\\frac{2}{3}\\); \\(\\frac{5}{6}\\); \\(\\frac{3}{8}\\); \\(\\frac{7}{12}\\)",
        "rootCause": "Values Not Actually Compared — Ordered by the denominators \\(3\\), \\(6\\), \\(8\\), \\(12\\), so the larger denominator meant the larger fraction; but \\(\\frac{5}{6} = \\frac{20}{24}\\) and \\(\\frac{3}{8} = \\frac{9}{24}\\), so \\(\\frac{5}{6} &gt; \\frac{3}{8}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Find \\(3 × 2\\frac{1}{4}\\).",
    "options": [
      {
        "text": "\\(6\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\frac{1}{4} = \\frac{9}{4}\\), and \\(3 × \\frac{9}{4} = \\frac{27}{4} = 6\\frac{3}{4}\\)."
      },
      {
        "text": "\\(6\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(6\\frac{1}{4}\\). Multiplied only the whole part, \\(3 × 2 = 6\\), and left the \\(\\frac{1}{4}\\) unchanged. The fraction is multiplied too: \\(3 × \\frac{1}{4} = \\frac{3}{4}\\), so \\(6 + \\frac{3}{4} = 6\\frac{3}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-B"
      },
      {
        "text": "\\(2\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{3}{4}\\). Multiplied only the fraction, \\(3 × \\frac{1}{4} = \\frac{3}{4}\\), and left the whole part \\(2\\) unchanged. The \\(2\\) is multiplied too: \\(3 × 2 = 6\\), so \\(6 + \\frac{3}{4} = 6\\frac{3}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(2\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{4}\\). Changed \\(2\\frac{1}{4}\\) to \\(\\frac{3}{4}\\) by adding the \\(2\\) to the numerator \\(1\\), so \\(3 × \\frac{3}{4} = \\frac{9}{4} = 2\\frac{1}{4}\\). Two wholes are \\(2 × 4 = 8\\) quarters, so \\(2\\frac{1}{4} = \\frac{9}{4}\\), not \\(\\frac{3}{4}\\).",
        "misconceptionId": "G7-OTHER:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers integer × mixed number; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d4-B",
        "description": "Chose \\(6\\frac{1}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the whole part, \\(3 × 2 = 6\\), and left the \\(\\frac{1}{4}\\) unchanged.",
        "remediation": "The fraction is multiplied too: \\(3 × \\frac{1}{4} = \\frac{3}{4}\\), so \\(6 + \\frac{3}{4} = 6\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d4-C",
        "description": "Chose \\(2\\frac{3}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the fraction, \\(3 × \\frac{1}{4} = \\frac{3}{4}\\), and left the whole part \\(2\\) unchanged.",
        "remediation": "The \\(2\\) is multiplied too: \\(3 × 2 = 6\\), so \\(6 + \\frac{3}{4} = 6\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d4-D",
        "description": "Chose \\(2\\frac{1}{4}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Changed \\(2\\frac{1}{4}\\) to \\(\\frac{3}{4}\\) by adding the \\(2\\) to the numerator \\(1\\), so \\(3 × \\frac{3}{4} = \\frac{9}{4} = 2\\frac{1}{4}\\).",
        "remediation": "Two wholes are \\(2 × 4 = 8\\) quarters, so \\(2\\frac{1}{4} = \\frac{9}{4}\\), not \\(\\frac{3}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which fraction gives a decimal that never ends?",
    "options": [
      {
        "text": "\\(\\frac{11}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{10}\\). Spotted the \\(11\\) and remembered that elevenths recur, though \\(11\\) is the numerator here. \\(11 ÷ 10 = 1.1\\) ends.",
        "misconceptionId": "G7-RECUR:d5-A"
      },
      {
        "text": "\\(\\frac{9}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\). Tested the denominator \\(12\\) before simplifying, saw the factor \\(3\\) and called it recurring. But \\(\\frac{9}{12} = \\frac{3}{4}\\) and \\(3 ÷ 4 = 0.75\\) ends.",
        "misconceptionId": "G7-RECUR:d5-B"
      },
      {
        "text": "\\(\\frac{5}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{9}\\) is in simplest form and \\(9 = 3 × 3\\) has a prime factor other than \\(2\\) or \\(5\\), so \\(5 ÷ 9 = 0.555\\)… never ends. \\(\\frac{9}{12} = \\frac{3}{4} = 0.75\\), \\(\\frac{5}{8} = 0.625\\) and \\(\\frac{11}{10} = 1.1\\) all end."
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Divided \\(5 ÷ 8 = 0.625\\) and took a three-digit decimal to be endless. It ends: \\(50 ÷ 8 = 6\\) remainder \\(2\\), \\(20 ÷ 8 = 2\\) remainder \\(4\\), \\(40 ÷ 8 = 5\\) remainder \\(0\\).",
        "misconceptionId": "G7-MIXED:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:d5-A",
        "description": "Chose \\(\\frac{11}{10}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Spotted the \\(11\\) and remembered that elevenths recur, though \\(11\\) is the numerator here.",
        "remediation": "\\(11 ÷ 10 = 1.1\\) ends."
      },
      {
        "misconceptionId": "G7-RECUR:d5-B",
        "description": "Chose \\(\\frac{9}{12}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Tested the denominator \\(12\\) before simplifying, saw the factor \\(3\\) and called it recurring.",
        "remediation": "But \\(\\frac{9}{12} = \\frac{3}{4}\\) and \\(3 ÷ 4 = 0.75\\) ends."
      },
      {
        "misconceptionId": "G7-MIXED:d5-D",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Divided \\(5 ÷ 8 = 0.625\\) and took a three-digit decimal to be endless.",
        "remediation": "It ends: \\(50 ÷ 8 = 6\\) remainder \\(2\\), \\(20 ÷ 8 = 2\\) remainder \\(4\\), \\(40 ÷ 8 = 5\\) remainder \\(0\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(\\frac{3}{4} ÷ \\frac{1}{12}\\).",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Turned both fractions upside down, \\(\\frac{4}{3}\\) and \\(12\\), and multiplied: \\(\\frac{4}{3} × 12 = \\frac{48}{3} = 16\\). Only \\(\\frac{1}{12}\\) is flipped: \\(\\frac{3}{4} × 12 = 9\\).",
        "misconceptionId": "G7-FRACFLIP:d6-A"
      },
      {
        "text": "\\(\\frac{1}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{16}\\). Multiplied \\(\\frac{3}{4}\\) by \\(\\frac{1}{12}\\) instead of dividing: \\(\\frac{3}{4} × \\frac{1}{12} = \\frac{3}{48} = \\frac{1}{16}\\). Dividing by \\(\\frac{1}{12}\\) means multiplying by \\(12\\): \\(\\frac{3}{4} × 12 = 9\\).",
        "misconceptionId": "G7-FRACQTY:d6-B"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Multiplied the numerator \\(3\\) by \\(12\\) and left the denominator \\(4\\) out: \\(3 × 12 = 36\\). Dividing by \\(\\frac{1}{12}\\) means multiplying by \\(12\\) and keeping the \\(4\\): \\(\\frac{3}{4} × 12 = 9\\).",
        "misconceptionId": "G7-OTHER:d6-C"
      },
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. Flip the divisor and multiply: \\(\\frac{3}{4} × \\frac{12}{1} = \\frac{36}{4} = 9\\)."
      }
    ],
    "backward": "Multiplying and dividing proper fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACFLIP:d6-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned both fractions upside down, \\(\\frac{4}{3}\\) and \\(12\\), and multiplied: \\(\\frac{4}{3} × 12 = \\frac{48}{3} = 16\\).",
        "remediation": "Only \\(\\frac{1}{12}\\) is flipped: \\(\\frac{3}{4} × 12 = 9\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:d6-B",
        "description": "Chose \\(\\frac{1}{16}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(\\frac{3}{4}\\) by \\(\\frac{1}{12}\\) instead of dividing: \\(\\frac{3}{4} × \\frac{1}{12} = \\frac{3}{48} = \\frac{1}{16}\\).",
        "remediation": "Dividing by \\(\\frac{1}{12}\\) means multiplying by \\(12\\): \\(\\frac{3}{4} × 12 = 9\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d6-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied the numerator \\(3\\) by \\(12\\) and left the denominator \\(4\\) out: \\(3 × 12 = 36\\).",
        "remediation": "Dividing by \\(\\frac{1}{12}\\) means multiplying by \\(12\\) and keeping the \\(4\\): \\(\\frac{3}{4} × 12 = 9\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Write \\(\\frac{7}{8}\\) as a decimal.",
    "options": [
      {
        "text": "\\(0.875\\)",
        "correct": true,
        "feedback": "Correct. \\(7 ÷ 8 = 0.875\\), or \\(\\frac{1}{8} = 0.125\\) and \\(7 × 0.125 = 0.875\\)."
      },
      {
        "text": "\\(0.78\\)",
        "correct": false,
        "feedback": "Chose \\(0.78\\). Wrote the numerator \\(7\\) and denominator \\(8\\) side by side after the point instead of dividing. \\(7 ÷ 8 = 0.875\\).",
        "misconceptionId": "G7-FRACQTY:d7-B"
      },
      {
        "text": "\\(0.125\\)",
        "correct": false,
        "feedback": "Chose \\(0.125\\). Divided \\(1\\) by \\(8\\) for the value of one eighth and did not multiply by the numerator \\(7\\). Seven eighths is \\(7 × 0.125 = 0.875\\).",
        "misconceptionId": "G7-FRACQTY:d7-C"
      },
      {
        "text": "\\(0.7\\)",
        "correct": false,
        "feedback": "Chose \\(0.7\\). Read the numerator \\(7\\) as \\(7\\) tenths and ignored the denominator \\(8\\). Dividing \\(7\\) by \\(8\\) gives \\(0.875\\).",
        "misconceptionId": "G7-INCOMPLETE:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACQTY:d7-B",
        "description": "Chose \\(0.78\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Wrote the numerator \\(7\\) and denominator \\(8\\) side by side after the point instead of dividing.",
        "remediation": "\\(7 ÷ 8 = 0.875\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:d7-C",
        "description": "Chose \\(0.125\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided \\(1\\) by \\(8\\) for the value of one eighth and did not multiply by the numerator \\(7\\).",
        "remediation": "Seven eighths is \\(7 × 0.125 = 0.875\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d7-D",
        "description": "Chose \\(0.7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the numerator \\(7\\) as \\(7\\) tenths and ignored the denominator \\(8\\).",
        "remediation": "Dividing \\(7\\) by \\(8\\) gives \\(0.875\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find \\(\\frac{1}{3} + (−\\frac{3}{4})\\).",
    "options": [
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Took the smaller magnitude from the larger, \\(\\frac{9}{12} − \\frac{4}{12} = \\frac{5}{12}\\), but dropped the minus belonging to \\(−\\frac{3}{4}\\). \\(\\frac{4}{12} + (−\\frac{9}{12}) = −\\frac{5}{12}\\).",
        "misconceptionId": "G7-COMPARE:d8-A"
      },
      {
        "text": "\\(−\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3} = \\frac{4}{12}\\) and \\(−\\frac{3}{4} = −\\frac{9}{12}\\), so \\(\\frac{4}{12} + (−\\frac{9}{12}) = −\\frac{5}{12}\\)."
      },
      {
        "text": "\\(−\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{6}\\). Used the denominator \\(12\\) and added the tops \\(1 + (−3) = −2\\) without rewriting either fraction, \\(−\\frac{2}{12} = −\\frac{1}{6}\\). \\(\\frac{4}{12} + (−\\frac{9}{12}) = −\\frac{5}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:d8-C"
      },
      {
        "text": "\\(1\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{12}\\). Added \\(\\frac{4}{12} + \\frac{9}{12} = \\frac{13}{12} = 1\\frac{1}{12}\\), ignoring that \\(−\\frac{3}{4}\\) is negative. Opposite signs subtract: \\(\\frac{9}{12} − \\frac{4}{12} = \\frac{5}{12}\\), and the sign of the larger magnitude is minus.",
        "misconceptionId": "G7-INCOMPLETE:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers adding a negative fraction; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d8-A",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller magnitude from the larger, \\(\\frac{9}{12} − \\frac{4}{12} = \\frac{5}{12}\\), but dropped the minus belonging to \\(−\\frac{3}{4}\\).",
        "remediation": "\\(\\frac{4}{12} + (−\\frac{9}{12}) = −\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d8-C",
        "description": "Chose \\(−\\frac{1}{6}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used the denominator \\(12\\) and added the tops \\(1 + (−3) = −2\\) without rewriting either fraction, \\(−\\frac{2}{12} = −\\frac{1}{6}\\).",
        "remediation": "\\(\\frac{4}{12} + (−\\frac{9}{12}) = −\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d8-D",
        "description": "Chose \\(1\\frac{1}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(\\frac{4}{12} + \\frac{9}{12} = \\frac{13}{12} = 1\\frac{1}{12}\\), ignoring that \\(−\\frac{3}{4}\\) is negative.",
        "remediation": "Opposite signs subtract: \\(\\frac{9}{12} − \\frac{4}{12} = \\frac{5}{12}\\), and the sign of the larger magnitude is minus."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which sign makes this true: \\(−\\frac{7}{10}\\) ☐ \\(−\\frac{3}{4}\\)?",
    "options": [
      {
        "text": "\\(−\\frac{7}{10} &gt; −\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(−\\frac{7}{10} = −\\frac{14}{20}\\) and \\(−\\frac{3}{4} = −\\frac{15}{20}\\), and \\(−14 &gt; −15\\), so \\(−\\frac{7}{10} &gt; −\\frac{3}{4}\\)."
      },
      {
        "text": "\\(−\\frac{7}{10} &lt; −\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{7}{10} &lt; −\\frac{3}{4}\\). Compared the sizes without the minus signs, saw that \\(\\frac{3}{4}\\) is more than \\(\\frac{7}{10}\\), and took \\(−\\frac{3}{4}\\) as the greater number; but \\(−\\frac{14}{20} &gt; −\\frac{15}{20}\\) because \\(−14\\) is nearer zero.",
        "misconceptionId": "G7-UNEQUAL:d9-B"
      },
      {
        "text": "\\(−\\frac{7}{10} = −\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{7}{10} = −\\frac{3}{4}\\). Cut \\(−\\frac{3}{4} = −0.75\\) to \\(−0.7\\) by dropping the last digit and called it equal to \\(−\\frac{7}{10}\\); but \\(−\\frac{15}{20}\\) and \\(−\\frac{14}{20}\\) differ, since \\(−15 &lt; −14\\).",
        "misconceptionId": "G7-OTHER:d9-C"
      },
      {
        "text": "\\(−\\frac{7}{10} ≤ −\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{7}{10} ≤ −\\frac{3}{4}\\). Found that \\(−\\frac{7}{10}\\) lies right of \\(−\\frac{3}{4}\\) but read \\(≤\\) as the sign that points at the greater number; \\(≤\\) means less than or equal, and \\(−\\frac{7}{10} &gt; −\\frac{3}{4}\\).",
        "misconceptionId": "G7-INEQ:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing negative fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNEQUAL:d9-B",
        "description": "Chose \\(−\\frac{7}{10} &lt; −\\frac{3}{4}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Compared the sizes without the minus signs, saw that \\(\\frac{3}{4}\\) is more than \\(\\frac{7}{10}\\), and took \\(−\\frac{3}{4}\\) as the greater number; but \\(−\\frac{14}{20} &gt; −\\frac{15}{20}\\) because \\(−14\\) is nearer zero.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G7-OTHER:d9-C",
        "description": "Chose \\(−\\frac{7}{10} = −\\frac{3}{4}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Cut \\(−\\frac{3}{4} = −0.75\\) to \\(−0.7\\) by dropping the last digit and called it equal to \\(−\\frac{7}{10}\\); but \\(−\\frac{15}{20}\\) and \\(−\\frac{14}{20}\\) differ, since \\(−15 &lt; −14\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-INEQ:d9-D",
        "description": "Chose \\(−\\frac{7}{10} ≤ −\\frac{3}{4}\\)",
        "rootCause": "Comparison Symbol Misread (Less Than or Equal and Greater Than or Equal) — Found that \\(−\\frac{7}{10}\\) lies right of \\(−\\frac{3}{4}\\) but read \\(≤\\) as the sign that points at the greater number; \\(≤\\) means less than or equal, and \\(−\\frac{7}{10} &gt; −\\frac{3}{4}\\).",
        "remediation": "≤ means less than or equal, ≥ means greater than or equal, ≠ means not equal. Work out both sides first, then pick the symbol that matches."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Find the missing factor: ☐ × \\(\\frac{7}{10} = \\frac{1}{2}\\)",
    "options": [
      {
        "text": "\\(1\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{7}\\). Took the reciprocal of \\(\\frac{7}{10}\\) alone, \\(\\frac{10}{7} = 1\\frac{3}{7}\\), and never used the \\(\\frac{1}{2}\\). The \\(\\frac{1}{2}\\) must be divided by \\(\\frac{7}{10}\\): \\(\\frac{1}{2} ÷ \\frac{7}{10} = \\frac{5}{7}\\).",
        "misconceptionId": "G7-FRACFLIP:d10-A"
      },
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": true,
        "feedback": "Correct. Divide the product by the known factor: \\(\\frac{1}{2} ÷ \\frac{7}{10} = \\frac{1}{2} × \\frac{10}{7} = \\frac{5}{7}\\). Check: \\(\\frac{5}{7} × \\frac{7}{10} = \\frac{35}{70} = \\frac{1}{2}\\)."
      },
      {
        "text": "\\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4}\\). Subtracted the numerators, \\(7 − 1 = 6\\), and the denominators, \\(10 − 2 = 8\\), giving \\(\\frac{6}{8} = \\frac{3}{4}\\). A missing factor comes from dividing: \\(\\frac{1}{2} ÷ \\frac{7}{10} = \\frac{5}{7}\\).",
        "misconceptionId": "G7-OTHER:d10-C"
      },
      {
        "text": "\\(\\frac{7}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{20}\\). Multiplied the two printed fractions, \\(\\frac{1}{2} × \\frac{7}{10} = \\frac{7}{20}\\), instead of dividing the product by the known factor. Check: \\(\\frac{7}{20} × \\frac{7}{10} = \\frac{49}{200}\\), which is not \\(\\frac{1}{2}\\).",
        "misconceptionId": "G7-FRACQTY:d10-D"
      }
    ],
    "backward": "Multiplying and dividing proper fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACFLIP:d10-A",
        "description": "Chose \\(1\\frac{3}{7}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Took the reciprocal of \\(\\frac{7}{10}\\) alone, \\(\\frac{10}{7} = 1\\frac{3}{7}\\), and never used the \\(\\frac{1}{2}\\).",
        "remediation": "The \\(\\frac{1}{2}\\) must be divided by \\(\\frac{7}{10}\\): \\(\\frac{1}{2} ÷ \\frac{7}{10} = \\frac{5}{7}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d10-C",
        "description": "Chose \\(\\frac{3}{4}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Subtracted the numerators, \\(7 − 1 = 6\\), and the denominators, \\(10 − 2 = 8\\), giving \\(\\frac{6}{8} = \\frac{3}{4}\\).",
        "remediation": "A missing factor comes from dividing: \\(\\frac{1}{2} ÷ \\frac{7}{10} = \\frac{5}{7}\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:d10-D",
        "description": "Chose \\(\\frac{7}{20}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the two printed fractions, \\(\\frac{1}{2} × \\frac{7}{10} = \\frac{7}{20}\\), instead of dividing the product by the known factor.",
        "remediation": "Check: \\(\\frac{7}{20} × \\frac{7}{10} = \\frac{49}{200}\\), which is not \\(\\frac{1}{2}\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which fraction equals \\(0.2727\\)… (\\(27\\) repeating)?",
    "options": [
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Rounded \\(0.2727\\)… to one place as \\(0.3\\) and wrote \\(\\frac{3}{10}\\). But \\(3 ÷ 10 = 0.3\\) exactly, which is not \\(0.2727\\)….",
        "misconceptionId": "G7-ROUND:d11-A"
      },
      {
        "text": "\\(\\frac{8}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{11}\\). Wrote the block backwards as \\(0.7272\\)… and matched that to \\(\\frac{8}{11}\\). But \\(8 ÷ 11 = 0.7272\\)…, which is not \\(0.2727\\)….",
        "misconceptionId": "G7-RECUR:d11-B"
      },
      {
        "text": "\\(\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{9}\\). Took only the first repeating digit, \\(2\\), over \\(9\\) as in \\(0.222\\)…. But \\(2 ÷ 9 = 0.222\\)…, not \\(0.2727\\)….",
        "misconceptionId": "G7-INCOMPLETE:d11-C"
      },
      {
        "text": "\\(\\frac{3}{11}\\)",
        "correct": true,
        "feedback": "Correct. Two digits repeat, so try elevenths: \\(\\frac{27}{99} = \\frac{3}{11}\\). Check: \\(30 ÷ 11 = 2\\) remainder \\(8\\), \\(80 ÷ 11 = 7\\) remainder \\(3\\), and \\(3\\) is the start again, so \\(\\frac{3}{11} = 0.2727\\)… (\\(27\\) repeating)."
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d11-A",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.2727\\)… to one place as \\(0.3\\) and wrote \\(\\frac{3}{10}\\).",
        "remediation": "But \\(3 ÷ 10 = 0.3\\) exactly, which is not \\(0.2727\\)…."
      },
      {
        "misconceptionId": "G7-RECUR:d11-B",
        "description": "Chose \\(\\frac{8}{11}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Wrote the block backwards as \\(0.7272\\)… and matched that to \\(\\frac{8}{11}\\).",
        "remediation": "But \\(8 ÷ 11 = 0.7272\\)…, which is not \\(0.2727\\)…."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d11-C",
        "description": "Chose \\(\\frac{2}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the first repeating digit, \\(2\\), over \\(9\\) as in \\(0.222\\)….",
        "remediation": "But \\(2 ÷ 9 = 0.222\\)…, not \\(0.2727\\)…."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(7 ÷ \\frac{2}{9}\\).",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Multiplied \\(7\\) by the denominator \\(9\\) only and did not divide by the numerator \\(2\\): \\(7 × 9 = 63\\). Dividing by \\(\\frac{2}{9}\\) means multiplying by \\(\\frac{9}{2}\\): \\(7 × \\frac{9}{2} = \\frac{63}{2} = 31\\frac{1}{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:d12-A"
      },
      {
        "text": "\\(11\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(11\\frac{1}{2}\\). Added \\(7\\) and the reciprocal \\(\\frac{9}{2}\\) instead of multiplying them: \\(7 + \\frac{9}{2} = \\frac{23}{2} = 11\\frac{1}{2}\\). Dividing by \\(\\frac{2}{9}\\) means multiplying by \\(\\frac{9}{2}\\): \\(7 × \\frac{9}{2} = 31\\frac{1}{2}\\).",
        "misconceptionId": "G7-OPSWAP:d12-B"
      },
      {
        "text": "\\(31\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(\\frac{2}{9}\\) is multiplying by \\(\\frac{9}{2}\\): \\(7 × \\frac{9}{2} = \\frac{63}{2} = 31\\frac{1}{2}\\)."
      },
      {
        "text": "\\(1\\frac{5}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{5}{9}\\). Multiplied \\(7\\) by \\(\\frac{2}{9}\\) instead of dividing: \\(7 × \\frac{2}{9} = \\frac{14}{9} = 1\\frac{5}{9}\\), an answer smaller than \\(7\\). Dividing by \\(\\frac{2}{9}\\) means multiplying by \\(\\frac{9}{2}\\): \\(7 × \\frac{9}{2} = \\frac{63}{2} = 31\\frac{1}{2}\\).",
        "misconceptionId": "G7-FRACQTY:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d12-A",
        "description": "Chose \\(63\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(7\\) by the denominator \\(9\\) only and did not divide by the numerator \\(2\\): \\(7 × 9 = 63\\).",
        "remediation": "Dividing by \\(\\frac{2}{9}\\) means multiplying by \\(\\frac{9}{2}\\): \\(7 × \\frac{9}{2} = \\frac{63}{2} = 31\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d12-B",
        "description": "Chose \\(11\\frac{1}{2}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(7\\) and the reciprocal \\(\\frac{9}{2}\\) instead of multiplying them: \\(7 + \\frac{9}{2} = \\frac{23}{2} = 11\\frac{1}{2}\\).",
        "remediation": "Dividing by \\(\\frac{2}{9}\\) means multiplying by \\(\\frac{9}{2}\\): \\(7 × \\frac{9}{2} = 31\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:d12-D",
        "description": "Chose \\(1\\frac{5}{9}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(7\\) by \\(\\frac{2}{9}\\) instead of dividing: \\(7 × \\frac{2}{9} = \\frac{14}{9} = 1\\frac{5}{9}\\), an answer smaller than \\(7\\).",
        "remediation": "Dividing by \\(\\frac{2}{9}\\) means multiplying by \\(\\frac{9}{2}\\): \\(7 × \\frac{9}{2} = \\frac{63}{2} = 31\\frac{1}{2}\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "\\(−\\frac{11}{8}\\) lies between which two integers?",
    "options": [
      {
        "text": "\\(−1\\) and \\(0\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\) and \\(0\\). Converted \\(−\\frac{11}{8}\\) to \\(−1\\) \\(\\frac{3}{8}\\) and took the whole part \\(−1\\) as the lower end, moving toward zero for the upper end. A negative mixed number is further from zero than its whole part, so the ends are \\(−2\\) and \\(−1\\).",
        "misconceptionId": "G7-NEGNUM:d13-A"
      },
      {
        "text": "\\(1\\) and \\(2\\)",
        "correct": false,
        "feedback": "Chose \\(1\\) and \\(2\\). Converted \\(\\frac{11}{8} = 1\\frac{3}{8}\\) correctly and placed it between \\(1\\) and \\(2\\), but dropped the minus sign. The negative number lies between \\(−2\\) and \\(−1\\).",
        "misconceptionId": "G7-NEGNUM:d13-B"
      },
      {
        "text": "\\(−11\\) and \\(−8\\)",
        "correct": false,
        "feedback": "Chose \\(−11\\) and \\(−8\\). Read the numerator and denominator as the two integers, with a minus sign on each. Dividing finds the integers: \\(11 ÷ 8 = 1\\) remainder \\(3\\), so \\(−2\\) and \\(−1\\).",
        "misconceptionId": "G7-NEGNUM:d13-C"
      },
      {
        "text": "\\(−2\\) and \\(−1\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{11}{8} = 1\\frac{3}{8}\\), so \\(−\\frac{11}{8} = −1\\) \\(\\frac{3}{8}\\), which is past \\(−1\\) towards \\(−2\\): between \\(−2\\) and \\(−1\\)."
      }
    ],
    "backward": "No Stage 7 source covers placing negative fractions on a number line; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NEGNUM:d13-A",
        "description": "Chose \\(−1\\) and \\(0\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Converted \\(−\\frac{11}{8}\\) to \\(−1\\) \\(\\frac{3}{8}\\) and took the whole part \\(−1\\) as the lower end, moving toward zero for the upper end.",
        "remediation": "A negative mixed number is further from zero than its whole part, so the ends are \\(−2\\) and \\(−1\\)."
      },
      {
        "misconceptionId": "G7-NEGNUM:d13-B",
        "description": "Chose \\(1\\) and \\(2\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Converted \\(\\frac{11}{8} = 1\\frac{3}{8}\\) correctly and placed it between \\(1\\) and \\(2\\), but dropped the minus sign.",
        "remediation": "The negative number lies between \\(−2\\) and \\(−1\\)."
      },
      {
        "misconceptionId": "G7-NEGNUM:d13-C",
        "description": "Chose \\(−11\\) and \\(−8\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Read the numerator and denominator as the two integers, with a minus sign on each.",
        "remediation": "Dividing finds the integers: \\(11 ÷ 8 = 1\\) remainder \\(3\\), so \\(−2\\) and \\(−1\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Which is closest to \\(4\\frac{7}{8} − 1\\frac{1}{9}\\)?",
    "options": [
      {
        "text": "about \\(3\\)",
        "correct": false,
        "feedback": "Chose about \\(3\\). Dropped the fractions, \\(4 − 1 = 3\\), so \\(\\frac{7}{8}\\) was never rounded up. \\(\\frac{7}{8}\\) is nearly \\(1\\), so \\(4\\frac{7}{8}\\) is about \\(5\\), and \\(5 − 1 = 4\\).",
        "misconceptionId": "G7-INCOMPLETE:d14-A"
      },
      {
        "text": "about \\(6\\)",
        "correct": false,
        "feedback": "Chose about \\(6\\). Added the rounded numbers, \\(5 + 1 = 6\\), but the sign is minus. \\(5 − 1 = 4\\).",
        "misconceptionId": "G7-FRACOPS:d14-B"
      },
      {
        "text": "about \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\frac{7}{8}\\) is about \\(5\\) and \\(1\\frac{1}{9}\\) is about \\(1\\), and \\(5 − 1 = 4\\)."
      },
      {
        "text": "about \\(2\\)",
        "correct": false,
        "feedback": "Chose about \\(2\\). Rounded \\(4\\frac{7}{8}\\) down to \\(4\\) and \\(1\\frac{1}{9}\\) up to \\(2\\), then \\(4 − 2 = 2\\). \\(\\frac{7}{8}\\) is nearer to \\(1\\) than to \\(0\\), so round up to \\(5\\), and \\(\\frac{1}{9}\\) is small, so \\(1\\frac{1}{9}\\) is about \\(1\\): \\(5 − 1 = 4\\).",
        "misconceptionId": "G7-ROUND:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers estimating with fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d14-A",
        "description": "Chose about \\(3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Dropped the fractions, \\(4 − 1 = 3\\), so \\(\\frac{7}{8}\\) was never rounded up.",
        "remediation": "\\(\\frac{7}{8}\\) is nearly \\(1\\), so \\(4\\frac{7}{8}\\) is about \\(5\\), and \\(5 − 1 = 4\\)."
      },
      {
        "misconceptionId": "G7-FRACOPS:d14-B",
        "description": "Chose about \\(6\\)",
        "rootCause": "Wrong Operation on the Numerators — Added the rounded numbers, \\(5 + 1 = 6\\), but the sign is minus.",
        "remediation": "\\(5 − 1 = 4\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d14-D",
        "description": "Chose about \\(2\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4\\frac{7}{8}\\) down to \\(4\\) and \\(1\\frac{1}{9}\\) up to \\(2\\), then \\(4 − 2 = 2\\).",
        "remediation": "\\(\\frac{7}{8}\\) is nearer to \\(1\\) than to \\(0\\), so round up to \\(5\\), and \\(\\frac{1}{9}\\) is small, so \\(1\\frac{1}{9}\\) is about \\(1\\): \\(5 − 1 = 4\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(4\\frac{3}{5} &gt; \\frac{22}{5}\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\frac{3}{5} = \\frac{23}{5}\\) because \\(4 × 5 + 3 = 23\\), and \\(23 &gt; 22\\), so \\(4\\frac{3}{5} &gt; \\frac{22}{5}\\)."
      },
      {
        "text": "\\(2\\frac{3}{8} &gt; \\frac{21}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{3}{8} &gt; \\frac{21}{8}\\). Joined the digits to read \\(2\\frac{3}{8}\\) as \\(\\frac{23}{8}\\), and \\(\\frac{23}{8} &gt; \\frac{21}{8}\\); but \\(2 × 8 + 3 = 19\\), so \\(2\\frac{3}{8} = \\frac{19}{8}\\), and \\(\\frac{19}{8} &lt; \\frac{21}{8}\\).",
        "misconceptionId": "G7-FRACMIX:d15-B"
      },
      {
        "text": "\\(2\\frac{1}{6} &lt; \\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{6} &lt; \\frac{5}{6}\\). Dropped the whole part \\(2\\) and compared \\(\\frac{1}{6}\\) with \\(\\frac{5}{6}\\); but \\(2 × 6 + 1 = 13\\), so \\(2\\frac{1}{6} = \\frac{13}{6}\\), and \\(\\frac{13}{6} &gt; \\frac{5}{6}\\).",
        "misconceptionId": "G7-COMPARE:d15-C"
      },
      {
        "text": "\\(3\\frac{2}{5} &lt; \\frac{6}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{2}{5} &lt; \\frac{6}{5}\\). Added the whole part to the numerator, \\(3 + 2 = 5\\), to get \\(\\frac{5}{5}\\), and \\(\\frac{5}{5} &lt; \\frac{6}{5}\\); but \\(3 × 5 + 2 = 17\\), so \\(3\\frac{2}{5} = \\frac{17}{5}\\), and \\(\\frac{17}{5} &gt; \\frac{6}{5}\\).",
        "misconceptionId": "G7-OTHER:d15-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACMIX:d15-B",
        "description": "Chose \\(2\\frac{3}{8} &gt; \\frac{21}{8}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Joined the digits to read \\(2\\frac{3}{8}\\) as \\(\\frac{23}{8}\\), and \\(\\frac{23}{8} &gt; \\frac{21}{8}\\); but \\(2 × 8 + 3 = 19\\), so \\(2\\frac{3}{8} = \\frac{19}{8}\\), and \\(\\frac{19}{8} &lt; \\frac{21}{8}\\).",
        "remediation": "Mixed to improper: wholes × denominator + numerator, over the same denominator. Improper to mixed: the quotient is the wholes, the remainder goes over the denominator."
      },
      {
        "misconceptionId": "G7-COMPARE:d15-C",
        "description": "Chose \\(2\\frac{1}{6} &lt; \\frac{5}{6}\\)",
        "rootCause": "Values Not Actually Compared — Dropped the whole part \\(2\\) and compared \\(\\frac{1}{6}\\) with \\(\\frac{5}{6}\\); but \\(2 × 6 + 1 = 13\\), so \\(2\\frac{1}{6} = \\frac{13}{6}\\), and \\(\\frac{13}{6} &gt; \\frac{5}{6}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-OTHER:d15-D",
        "description": "Chose \\(3\\frac{2}{5} &lt; \\frac{6}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the whole part to the numerator, \\(3 + 2 = 5\\), to get \\(\\frac{5}{5}\\), and \\(\\frac{5}{5} &lt; \\frac{6}{5}\\); but \\(3 × 5 + 2 = 17\\), so \\(3\\frac{2}{5} = \\frac{17}{5}\\), and \\(\\frac{17}{5} &gt; \\frac{6}{5}\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Which is the best estimate of \\(6\\frac{1}{7} × 9\\)?",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Rounded \\(6\\frac{1}{7}\\) up to \\(7\\) although \\(\\frac{1}{7}\\) is less than a half, so \\(7 × 9 = 63\\) overshoots. Round down to \\(6\\): \\(6 × 9 = 54\\).",
        "misconceptionId": "G7-ROUND:d16-A"
      },
      {
        "text": "\\(54\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\frac{1}{7}\\) is close to \\(6\\), and \\(6 × 9 = 54\\), near the exact product \\(6\\frac{1}{7} × 9 = 55\\frac{2}{7}\\)."
      },
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). Rounded \\(9\\) up to \\(10\\) as well as \\(6\\frac{1}{7}\\) down to \\(6\\), so \\(6 × 10 = 60\\) drifts away. The \\(9\\) needs no rounding: \\(6 × 9 = 54\\).",
        "misconceptionId": "G7-ROUND:d16-C"
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Added \\(6 + 9 = 15\\) instead of multiplying. The product is \\(6 × 9 = 54\\).",
        "misconceptionId": "G7-OPSWAP:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers estimating a product with a mixed number; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:d16-A",
        "description": "Chose \\(63\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(6\\frac{1}{7}\\) up to \\(7\\) although \\(\\frac{1}{7}\\) is less than a half, so \\(7 × 9 = 63\\) overshoots.",
        "remediation": "Round down to \\(6\\): \\(6 × 9 = 54\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d16-C",
        "description": "Chose \\(60\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(9\\) up to \\(10\\) as well as \\(6\\frac{1}{7}\\) down to \\(6\\), so \\(6 × 10 = 60\\) drifts away.",
        "remediation": "The \\(9\\) needs no rounding: \\(6 × 9 = 54\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d16-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(6 + 9 = 15\\) instead of multiplying.",
        "remediation": "The product is \\(6 × 9 = 54\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "\\(\\frac{\\square}{11} = 0.6363\\)… (\\(63\\) repeating). What is ☐?",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). Took the repeating block \\(63\\) as the numerator and ignored the denominator \\(11\\). But \\(63 ÷ 11 = 5\\) remainder \\(8\\), far above \\(0.6363\\)….",
        "misconceptionId": "G7-INCOMPLETE:d17-A"
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Used the first repeating digit as the numerator. But \\(6 ÷ 11 = 0.5454\\)…, not \\(0.6363\\)….",
        "misconceptionId": "G7-RECUR:d17-B"
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Wrote the block backwards as \\(36\\) and used it as the numerator. But \\(36 ÷ 11 = 3\\) remainder \\(3\\), so about \\(3.27\\), not \\(0.6363\\)….",
        "misconceptionId": "G7-RECUR:d17-C"
      },
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. Two digits repeat over \\(11\\), so try ☐ = \\(7\\): \\(70 ÷ 11 = 6\\) remainder \\(4\\) and \\(40 ÷ 11 = 3\\) remainder \\(7\\), and \\(7\\) is the start again, so \\(\\frac{7}{11} = 0.6363\\)…."
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d17-A",
        "description": "Chose \\(63\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the repeating block \\(63\\) as the numerator and ignored the denominator \\(11\\).",
        "remediation": "But \\(63 ÷ 11 = 5\\) remainder \\(8\\), far above \\(0.6363\\)…."
      },
      {
        "misconceptionId": "G7-RECUR:d17-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Used the first repeating digit as the numerator.",
        "remediation": "But \\(6 ÷ 11 = 0.5454\\)…, not \\(0.6363\\)…."
      },
      {
        "misconceptionId": "G7-RECUR:d17-C",
        "description": "Chose \\(36\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Wrote the block backwards as \\(36\\) and used it as the numerator.",
        "remediation": "But \\(36 ÷ 11 = 3\\) remainder \\(3\\), so about \\(3.27\\), not \\(0.6363\\)…."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(8 ÷ \\frac{6}{5} &gt; 8\\)",
        "correct": false,
        "feedback": "Chose \\(8 ÷ \\frac{6}{5} &gt; 8\\). Treated \\(\\frac{6}{5}\\) as a fraction below \\(1\\) and expected the quotient to grow, but \\(\\frac{6}{5}\\) is more than \\(1\\): \\(8 ÷ \\frac{6}{5} = 8 × \\frac{5}{6} = \\frac{40}{6} = 6\\frac{2}{3}\\), which is less than \\(8\\).",
        "misconceptionId": "G7-MIXED:d18-A"
      },
      {
        "text": "\\(8 ÷ \\frac{5}{6} &gt; 8\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{6}\\) is less than \\(1\\), so it fits into \\(8\\) more than \\(8\\) times: \\(8 ÷ \\frac{5}{6} = 8 × \\frac{6}{5} = \\frac{48}{5} = 9\\frac{3}{5}\\), which is more than \\(8\\)."
      },
      {
        "text": "\\(8 × \\frac{5}{6} &gt; 8\\)",
        "correct": false,
        "feedback": "Chose \\(8 × \\frac{5}{6} &gt; 8\\). Multiplied \\(8\\) by \\(\\frac{5}{6}\\) and expected multiplication to make the number bigger: \\(8 × \\frac{5}{6} = \\frac{40}{6} = 6\\frac{2}{3}\\), which is less than \\(8\\) because \\(\\frac{5}{6}\\) is below \\(1\\).",
        "misconceptionId": "G7-COMPARE:d18-C"
      },
      {
        "text": "\\(8 ÷ \\frac{5}{6} = 8 × \\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(8 ÷ \\frac{5}{6} = 8 × \\frac{5}{6}\\). Replaced the division by a multiplication by the same fraction: \\(8 × \\frac{5}{6} = 6\\frac{2}{3}\\), while \\(8 ÷ \\frac{5}{6} = 8 × \\frac{6}{5} = 9\\frac{3}{5}\\), so the two are not equal.",
        "misconceptionId": "G7-OTHER:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MIXED:d18-A",
        "description": "Chose \\(8 ÷ \\frac{6}{5} &gt; 8\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Treated \\(\\frac{6}{5}\\) as a fraction below \\(1\\) and expected the quotient to grow, but \\(\\frac{6}{5}\\) is more than \\(1\\): \\(8 ÷ \\frac{6}{5} = 8 × \\frac{5}{6} = \\frac{40}{6} = 6\\frac{2}{3}\\), which is less than \\(8\\).",
        "remediation": "Divide the numerator by the denominator: the quotient is the number of wholes, the remainder goes over the same denominator. To go back, wholes × denominator + numerator."
      },
      {
        "misconceptionId": "G7-COMPARE:d18-C",
        "description": "Chose \\(8 × \\frac{5}{6} &gt; 8\\)",
        "rootCause": "Values Not Actually Compared — Multiplied \\(8\\) by \\(\\frac{5}{6}\\) and expected multiplication to make the number bigger: \\(8 × \\frac{5}{6} = \\frac{40}{6} = 6\\frac{2}{3}\\), which is less than \\(8\\) because \\(\\frac{5}{6}\\) is below \\(1\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-OTHER:d18-D",
        "description": "Chose \\(8 ÷ \\frac{5}{6} = 8 × \\frac{5}{6}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Replaced the division by a multiplication by the same fraction: \\(8 × \\frac{5}{6} = 6\\frac{2}{3}\\), while \\(8 ÷ \\frac{5}{6} = 8 × \\frac{6}{5} = 9\\frac{3}{5}\\), so the two are not equal.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Which fraction lies between \\(\\frac{3}{4}\\) and \\(\\frac{7}{8}\\)?",
    "options": [
      {
        "text": "\\(\\frac{13}{16}\\)",
        "correct": true,
        "feedback": "Correct. In sixteenths \\(\\frac{3}{4} = \\frac{12}{16}\\) and \\(\\frac{7}{8} = \\frac{14}{16}\\), so \\(\\frac{13}{16}\\) lies between them."
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Picked a numerator between \\(3\\) and \\(7\\), namely \\(5\\), and kept the denominator \\(8\\), without comparing values. \\(\\frac{5}{8} = \\frac{10}{16}\\), which is below \\(\\frac{12}{16} = \\frac{3}{4}\\).",
        "misconceptionId": "G7-INCOMPLETE:d19-B"
      },
      {
        "text": "\\(\\frac{3}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\). Kept the numerator \\(3\\) and picked a denominator between \\(4\\) and \\(8\\), namely \\(6\\), but \\(\\frac{3}{6} = \\frac{8}{16}\\) is below \\(\\frac{3}{4} = \\frac{12}{16}\\). Comparing in sixteenths gives \\(\\frac{13}{16}\\).",
        "misconceptionId": "G7-OTHER:d19-C"
      },
      {
        "text": "\\(\\frac{14}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{16}\\). Converted both to sixteenths, \\(\\frac{3}{4} = \\frac{12}{16}\\) and \\(\\frac{7}{8} = \\frac{14}{16}\\), then took the upper end \\(\\frac{14}{16}\\). A fraction strictly between must be \\(\\frac{13}{16}\\), not an end value.",
        "misconceptionId": "G7-COUNT:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers finding fractions between two fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d19-B",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Picked a numerator between \\(3\\) and \\(7\\), namely \\(5\\), and kept the denominator \\(8\\), without comparing values.",
        "remediation": "\\(\\frac{5}{8} = \\frac{10}{16}\\), which is below \\(\\frac{12}{16} = \\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d19-C",
        "description": "Chose \\(\\frac{3}{6}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Kept the numerator \\(3\\) and picked a denominator between \\(4\\) and \\(8\\), namely \\(6\\), but \\(\\frac{3}{6} = \\frac{8}{16}\\) is below \\(\\frac{3}{4} = \\frac{12}{16}\\).",
        "remediation": "Comparing in sixteenths gives \\(\\frac{13}{16}\\)."
      },
      {
        "misconceptionId": "G7-COUNT:d19-D",
        "description": "Chose \\(\\frac{14}{16}\\)",
        "rootCause": "Counting Off-By-One — Converted both to sixteenths, \\(\\frac{3}{4} = \\frac{12}{16}\\) and \\(\\frac{7}{8} = \\frac{14}{16}\\), then took the upper end \\(\\frac{14}{16}\\).",
        "remediation": "A fraction strictly between must be \\(\\frac{13}{16}\\), not an end value."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "Find \\(2\\frac{3}{4} + 1\\frac{5}{6}\\).",
    "options": [
      {
        "text": "\\(3\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{7}{12}\\). Added the wholes, \\(2 + 1 = 3\\), and the fractions, \\(\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12}\\), but wrote only the leftover \\(\\frac{7}{12}\\) and forgot the \\(1\\) carried from \\(\\frac{19}{12} = 1\\frac{7}{12}\\). \\(3 + 1\\frac{7}{12} = 4\\frac{7}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:d20-A"
      },
      {
        "text": "\\(3\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{4}{5}\\). Added the wholes, \\(2 + 1 = 3\\), then the tops and the bottoms of the fractions, \\(3 + 5 = 8\\) and \\(4 + 6 = 10\\), so \\(\\frac{8}{10} = \\frac{4}{5}\\). A common denominator is needed: \\(\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\).",
        "misconceptionId": "G7-FRACBOTTOMS:d20-B"
      },
      {
        "text": "\\(4\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. Wholes: \\(2 + 1 = 3\\). Fractions: \\(\\frac{3}{4} + \\frac{5}{6} = \\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\). Total \\(3 + 1\\frac{7}{12} = 4\\frac{7}{12}\\)."
      },
      {
        "text": "\\(1\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{7}{12}\\). Added the fractions correctly, \\(\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\), but left out the wholes \\(2 + 1 = 3\\). \\(3 + 1\\frac{7}{12} = 4\\frac{7}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:d20-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d20-A",
        "description": "Chose \\(3\\frac{7}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the wholes, \\(2 + 1 = 3\\), and the fractions, \\(\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12}\\), but wrote only the leftover \\(\\frac{7}{12}\\) and forgot the \\(1\\) carried from \\(\\frac{19}{12} = 1\\frac{7}{12}\\).",
        "remediation": "\\(3 + 1\\frac{7}{12} = 4\\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G7-FRACBOTTOMS:d20-B",
        "description": "Chose \\(3\\frac{4}{5}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the wholes, \\(2 + 1 = 3\\), then the tops and the bottoms of the fractions, \\(3 + 5 = 8\\) and \\(4 + 6 = 10\\), so \\(\\frac{8}{10} = \\frac{4}{5}\\).",
        "remediation": "A common denominator is needed: \\(\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d20-D",
        "description": "Chose \\(1\\frac{7}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the fractions correctly, \\(\\frac{9}{12} + \\frac{10}{12} = \\frac{19}{12} = 1\\frac{7}{12}\\), but left out the wholes \\(2 + 1 = 3\\).",
        "remediation": "\\(3 + 1\\frac{7}{12} = 4\\frac{7}{12}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(\\frac{5}{8} ≥ \\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8} ≥ \\frac{2}{3}\\). Saw that \\(5 &gt; 2\\) and \\(8 &gt; 3\\) and took the larger numbers as the larger fraction; but \\(\\frac{5}{8} = \\frac{15}{24}\\) and \\(\\frac{2}{3} = \\frac{16}{24}\\), so \\(\\frac{5}{8} &lt; \\frac{2}{3}\\).",
        "misconceptionId": "G7-COMPARE:d21-A"
      },
      {
        "text": "\\(\\frac{3}{4} ≤ \\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{4} ≤ \\frac{5}{8}\\). Compared only the numerators \\(3\\) and \\(5\\); but \\(\\frac{3}{4} = \\frac{6}{8}\\) and \\(\\frac{5}{8} &lt; \\frac{6}{8}\\), so \\(\\frac{3}{4} &gt; \\frac{5}{8}\\).",
        "misconceptionId": "G7-COMPAREFRAC:d21-B"
      },
      {
        "text": "\\(−\\frac{1}{2} ≤ −\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{1}{2} ≤ −\\frac{2}{3}\\). Ignored the minus signs, compared \\(\\frac{1}{2} = \\frac{3}{6}\\) with \\(\\frac{2}{3} = \\frac{4}{6}\\), and took the smaller size as the smaller number; but \\(−\\frac{1}{2} = −\\frac{3}{6}\\) and \\(−\\frac{2}{3} = −\\frac{4}{6}\\), so \\(−\\frac{1}{2} &gt; −\\frac{2}{3}\\).",
        "misconceptionId": "G7-UNEQUAL:d21-C"
      },
      {
        "text": "\\(\\frac{6}{9} ≤ \\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{6}{9} = \\frac{2}{3}\\) after dividing by \\(3\\), so the two sides are equal, and \\(≤\\) allows equal: \\(\\frac{6}{9} ≤ \\frac{2}{3}\\)."
      }
    ],
    "backward": "No Stage 7 source covers comparing with \\(≤\\) and \\(≥\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d21-A",
        "description": "Chose \\(\\frac{5}{8} ≥ \\frac{2}{3}\\)",
        "rootCause": "Values Not Actually Compared — Saw that \\(5 &gt; 2\\) and \\(8 &gt; 3\\) and took the larger numbers as the larger fraction; but \\(\\frac{5}{8} = \\frac{15}{24}\\) and \\(\\frac{2}{3} = \\frac{16}{24}\\), so \\(\\frac{5}{8} &lt; \\frac{2}{3}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPAREFRAC:d21-B",
        "description": "Chose \\(\\frac{3}{4} ≤ \\frac{5}{8}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared only the numerators \\(3\\) and \\(5\\); but \\(\\frac{3}{4} = \\frac{6}{8}\\) and \\(\\frac{5}{8} &lt; \\frac{6}{8}\\), so \\(\\frac{3}{4} &gt; \\frac{5}{8}\\).",
        "remediation": "Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8)."
      },
      {
        "misconceptionId": "G7-UNEQUAL:d21-C",
        "description": "Chose \\(−\\frac{1}{2} ≤ −\\frac{2}{3}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Ignored the minus signs, compared \\(\\frac{1}{2} = \\frac{3}{6}\\) with \\(\\frac{2}{3} = \\frac{4}{6}\\), and took the smaller size as the smaller number; but \\(−\\frac{1}{2} = −\\frac{3}{6}\\) and \\(−\\frac{2}{3} = −\\frac{4}{6}\\), so \\(−\\frac{1}{2} &gt; −\\frac{2}{3}\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Find \\(\\frac{11}{12} × \\frac{6}{7}\\) in simplest form.",
    "options": [
      {
        "text": "\\(\\frac{66}{84}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{66}{84}\\). Multiplied \\(11 × 6 = 66\\) and \\(12 × 7 = 84\\) but did not reduce. Dividing both by \\(6\\) gives \\(\\frac{66}{84} = \\frac{11}{14}\\).",
        "misconceptionId": "G7-FRACLOWEST:d22-A"
      },
      {
        "text": "\\(\\frac{17}{19}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{19}\\). Added the tops, \\(11 + 6 = 17\\), and the bottoms, \\(12 + 7 = 19\\), instead of multiplying. Multiplying gives \\(\\frac{66}{84} = \\frac{11}{14}\\).",
        "misconceptionId": "G7-OPSWAP:d22-B"
      },
      {
        "text": "\\(\\frac{11}{14}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{11}{12} × \\frac{6}{7} = \\frac{11}{2} × \\frac{1}{7} = \\frac{11}{14}\\), cancelling \\(6\\) with \\(12\\)."
      },
      {
        "text": "\\(\\frac{66}{14}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{66}{14}\\). Cancelled the \\(12\\) below only, \\(12 ÷ 6 = 2\\), and kept \\(11 × 6 = 66\\) on top, so \\(66\\) over \\(2 × 7 = 14\\) was written. Both \\(6\\) and \\(12\\) are divided by \\(6\\): \\(\\frac{11}{12} × \\frac{6}{7} = \\frac{11}{14}\\).",
        "misconceptionId": "G7-INCOMPLETE:d22-D"
      }
    ],
    "backward": "Multiplying and dividing proper fractions, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACLOWEST:d22-A",
        "description": "Chose \\(\\frac{66}{84}\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Multiplied \\(11 × 6 = 66\\) and \\(12 × 7 = 84\\) but did not reduce.",
        "remediation": "Dividing both by \\(6\\) gives \\(\\frac{66}{84} = \\frac{11}{14}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:d22-B",
        "description": "Chose \\(\\frac{17}{19}\\)",
        "rootCause": "Wrong Operation Substituted — Added the tops, \\(11 + 6 = 17\\), and the bottoms, \\(12 + 7 = 19\\), instead of multiplying.",
        "remediation": "Multiplying gives \\(\\frac{66}{84} = \\frac{11}{14}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d22-D",
        "description": "Chose \\(\\frac{66}{14}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cancelled the \\(12\\) below only, \\(12 ÷ 6 = 2\\), and kept \\(11 × 6 = 66\\) on top, so \\(66\\) over \\(2 × 7 = 14\\) was written.",
        "remediation": "Both \\(6\\) and \\(12\\) are divided by \\(6\\): \\(\\frac{11}{12} × \\frac{6}{7} = \\frac{11}{14}\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which statement is true about \\(\\frac{9}{12}\\) and \\(\\frac{5}{6}\\) as decimals?",
    "options": [
      {
        "text": "\\(\\frac{9}{12}\\) terminates; \\(\\frac{5}{6}\\) recurs",
        "correct": true,
        "feedback": "Correct. \\(\\frac{9}{12} = \\frac{3}{4}\\) and \\(4 = 2 × 2\\) has no other prime, so it ends as \\(0.75\\). \\(\\frac{5}{6}\\) is in simplest form and \\(6 = 2 × 3\\) has the factor \\(3\\), so \\(\\frac{5}{6} = 0.8333\\)… recurs."
      },
      {
        "text": "\\(\\frac{9}{12}\\) recurs; \\(\\frac{5}{6}\\) terminates",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{12}\\) recurs; \\(\\frac{5}{6}\\) terminates. Looked for the factor \\(3\\) in the numerators \\(9\\) and \\(5\\) instead of the denominators. But \\(\\frac{9}{12} = \\frac{3}{4}\\) ends, and \\(\\frac{5}{6}\\) has the factor \\(3\\) in \\(6\\), so it recurs.",
        "misconceptionId": "G7-WRONGOP:d23-B"
      },
      {
        "text": "Both recur",
        "correct": false,
        "feedback": "Chose Both recur. Tested the denominators \\(12\\) and \\(6\\) as written, saw a factor \\(3\\) in each and called both recurring. But \\(\\frac{9}{12} = \\frac{3}{4} = 0.75\\), which ends.",
        "misconceptionId": "G7-RECUR:d23-C"
      },
      {
        "text": "Both terminate",
        "correct": false,
        "feedback": "Chose Both terminate. Checked only that \\(12\\) and \\(6\\) are even and ignored the factor \\(3\\) in each. But \\(50 ÷ 6 = 8\\) remainder \\(2\\) and \\(20 ÷ 6 = 3\\) remainder \\(2\\), so \\(\\frac{5}{6} = 0.8333\\)… recurs.",
        "misconceptionId": "G7-INCOMPLETE:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers recurring decimals; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d23-B",
        "description": "Chose \\(\\frac{9}{12}\\) recurs; \\(\\frac{5}{6}\\) terminates",
        "rootCause": "Wrong Operation Substituted — Looked for the factor \\(3\\) in the numerators \\(9\\) and \\(5\\) instead of the denominators.",
        "remediation": "But \\(\\frac{9}{12} = \\frac{3}{4}\\) ends, and \\(\\frac{5}{6}\\) has the factor \\(3\\) in \\(6\\), so it recurs."
      },
      {
        "misconceptionId": "G7-RECUR:d23-C",
        "description": "Chose Both recur",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Tested the denominators \\(12\\) and \\(6\\) as written, saw a factor \\(3\\) in each and called both recurring.",
        "remediation": "But \\(\\frac{9}{12} = \\frac{3}{4} = 0.75\\), which ends."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d23-D",
        "description": "Chose Both terminate",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Checked only that \\(12\\) and \\(6\\) are even and ignored the factor \\(3\\) in each.",
        "remediation": "But \\(50 ÷ 6 = 8\\) remainder \\(2\\) and \\(20 ÷ 6 = 3\\) remainder \\(2\\), so \\(\\frac{5}{6} = 0.8333\\)… recurs."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "Find \\(\\frac{1}{2} ÷ \\frac{3}{4} × 12\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{18}\\). Multiplied \\(\\frac{3}{4} × 12\\) first: \\(\\frac{3}{4} × 12 = 9\\), then \\(\\frac{1}{2} ÷ 9 = \\frac{1}{18}\\). Division and multiplication go left to right, so \\(\\frac{1}{2} ÷ \\frac{3}{4}\\) comes first and gives \\(\\frac{2}{3}\\).",
        "misconceptionId": "G7-OPORDER:d24-A"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. Work left to right: \\(\\frac{1}{2} ÷ \\frac{3}{4} = \\frac{1}{2} × \\frac{4}{3} = \\frac{2}{3}\\), then \\(\\frac{2}{3} × 12 = 8\\)."
      },
      {
        "text": "\\(4\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{1}{2}\\). Multiplied everything and skipped the flip: \\(\\frac{1}{2} × \\frac{3}{4} = \\frac{3}{8}\\), then \\(\\frac{3}{8} × 12 = \\frac{9}{2} = 4\\frac{1}{2}\\). The ÷ means multiplying by \\(\\frac{4}{3}\\), so \\(\\frac{1}{2} × \\frac{4}{3} × 12 = 8\\).",
        "misconceptionId": "G7-FRACFLIP:d24-C"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Turned the dividend \\(\\frac{1}{2}\\) upside down instead of the divisor: \\(2 × \\frac{3}{4} = \\frac{3}{2}\\), then \\(\\frac{3}{2} × 12 = 18\\). The divisor \\(\\frac{3}{4}\\) is flipped: \\(\\frac{1}{2} × \\frac{4}{3} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 12 = 8\\).",
        "misconceptionId": "G7-WRONGOP:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers the order of operations with fractions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPORDER:d24-A",
        "description": "Chose \\(\\frac{1}{18}\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Multiplied \\(\\frac{3}{4} × 12\\) first: \\(\\frac{3}{4} × 12 = 9\\), then \\(\\frac{1}{2} ÷ 9 = \\frac{1}{18}\\).",
        "remediation": "Division and multiplication go left to right, so \\(\\frac{1}{2} ÷ \\frac{3}{4}\\) comes first and gives \\(\\frac{2}{3}\\)."
      },
      {
        "misconceptionId": "G7-FRACFLIP:d24-C",
        "description": "Chose \\(4\\frac{1}{2}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Multiplied everything and skipped the flip: \\(\\frac{1}{2} × \\frac{3}{4} = \\frac{3}{8}\\), then \\(\\frac{3}{8} × 12 = \\frac{9}{2} = 4\\frac{1}{2}\\).",
        "remediation": "The ÷ means multiplying by \\(\\frac{4}{3}\\), so \\(\\frac{1}{2} × \\frac{4}{3} × 12 = 8\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d24-D",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Operation Substituted — Turned the dividend \\(\\frac{1}{2}\\) upside down instead of the divisor: \\(2 × \\frac{3}{4} = \\frac{3}{2}\\), then \\(\\frac{3}{2} × 12 = 18\\).",
        "remediation": "The divisor \\(\\frac{3}{4}\\) is flipped: \\(\\frac{1}{2} × \\frac{4}{3} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 12 = 8\\)."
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
    "question": "Which fraction lies between \\(−\\frac{1}{2}\\) and \\(−\\frac{3}{8}\\)?",
    "options": [
      {
        "text": "\\(\\frac{7}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{16}\\). Converted to sixteenths, found \\(8\\) and \\(6\\), took \\(7\\) between them, and dropped the minus sign. The answer must be negative: \\(−\\frac{7}{16}\\).",
        "misconceptionId": "G7-NEGNUM:r1-A"
      },
      {
        "text": "\\(−\\frac{7}{16}\\)",
        "correct": true,
        "feedback": "Correct. In sixteenths \\(−\\frac{1}{2} = −\\frac{8}{16}\\) and \\(−\\frac{3}{8} = −\\frac{6}{16}\\), so \\(−\\frac{7}{16}\\) lies between them."
      },
      {
        "text": "\\(−\\frac{9}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{9}{16}\\). Converted to sixteenths and stepped from \\(−\\frac{8}{16}\\) to \\(−\\frac{9}{16}\\), counting further from zero as if \\(−\\frac{1}{2}\\) were the larger end. \\(−\\frac{1}{2}\\) is the smaller: \\(−\\frac{8}{16} &lt; −\\frac{7}{16} &lt; −\\frac{6}{16}\\).",
        "misconceptionId": "G7-COMPARE:r1-C"
      },
      {
        "text": "\\(−\\frac{6}{16}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{6}{16}\\). Converted \\(−\\frac{3}{8}\\) to \\(−\\frac{6}{16}\\) and gave that end value back. It equals \\(−\\frac{3}{8}\\), an end of the range, so it is not between; \\(−\\frac{7}{16}\\) is.",
        "misconceptionId": "G7-WORKBACK:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a fraction between two fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NEGNUM:r1-A",
        "description": "Chose \\(\\frac{7}{16}\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Converted to sixteenths, found \\(8\\) and \\(6\\), took \\(7\\) between them, and dropped the minus sign.",
        "remediation": "The answer must be negative: \\(−\\frac{7}{16}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:r1-C",
        "description": "Chose \\(−\\frac{9}{16}\\)",
        "rootCause": "Values Not Actually Compared — Converted to sixteenths and stepped from \\(−\\frac{8}{16}\\) to \\(−\\frac{9}{16}\\), counting further from zero as if \\(−\\frac{1}{2}\\) were the larger end.",
        "remediation": "\\(−\\frac{1}{2}\\) is the smaller: \\(−\\frac{8}{16} &lt; −\\frac{7}{16} &lt; −\\frac{6}{16}\\)."
      },
      {
        "misconceptionId": "G7-WORKBACK:r1-D",
        "description": "Chose \\(−\\frac{6}{16}\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Converted \\(−\\frac{3}{8}\\) to \\(−\\frac{6}{16}\\) and gave that end value back.",
        "remediation": "It equals \\(−\\frac{3}{8}\\), an end of the range, so it is not between; \\(−\\frac{7}{16}\\) is."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "What is \\(1\\frac{3}{4} + 3\\frac{2}{3}\\)?",
    "options": [
      {
        "text": "\\(6\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(6\\frac{5}{12}\\). Added the wholes, \\(1 + 3 = 4\\), then counted the carried \\(1\\) twice, \\(4 + 1 + 1 = 6\\), as well as writing \\(\\frac{17}{12} = 1\\frac{5}{12}\\). The carry is added once: \\(4 + 1\\frac{5}{12} = 5\\frac{5}{12}\\).",
        "misconceptionId": "G7-COUNT:r2-A"
      },
      {
        "text": "\\(4\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{5}{12}\\). Added the wholes, \\(1 + 3 = 4\\), and the fractions, \\(\\frac{9}{12} + \\frac{8}{12} = \\frac{17}{12}\\), but wrote only the leftover \\(\\frac{5}{12}\\) and forgot the carried \\(1\\). \\(4 + 1\\frac{5}{12} = 5\\frac{5}{12}\\).",
        "misconceptionId": "G7-INCOMPLETE:r2-B"
      },
      {
        "text": "\\(1\\frac{11}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{11}{12}\\). Subtracted instead of adding, \\(3\\frac{2}{3} − 1\\frac{3}{4} = 1\\frac{11}{12}\\). The sign is plus: \\(4 + \\frac{17}{12} = 4 + 1\\frac{5}{12} = 5\\frac{5}{12}\\).",
        "misconceptionId": "G7-OPSWAP:r2-C"
      },
      {
        "text": "\\(5\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. Wholes: \\(1 + 3 = 4\\). Fractions: \\(\\frac{3}{4} + \\frac{2}{3} = \\frac{9}{12} + \\frac{8}{12} = \\frac{17}{12} = 1\\frac{5}{12}\\). Total \\(4 + 1\\frac{5}{12} = 5\\frac{5}{12}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding mixed numbers with a carry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r2-A",
        "description": "Chose \\(6\\frac{5}{12}\\)",
        "rootCause": "Counting Off-By-One — Added the wholes, \\(1 + 3 = 4\\), then counted the carried \\(1\\) twice, \\(4 + 1 + 1 = 6\\), as well as writing \\(\\frac{17}{12} = 1\\frac{5}{12}\\).",
        "remediation": "The carry is added once: \\(4 + 1\\frac{5}{12} = 5\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r2-B",
        "description": "Chose \\(4\\frac{5}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the wholes, \\(1 + 3 = 4\\), and the fractions, \\(\\frac{9}{12} + \\frac{8}{12} = \\frac{17}{12}\\), but wrote only the leftover \\(\\frac{5}{12}\\) and forgot the carried \\(1\\).",
        "remediation": "\\(4 + 1\\frac{5}{12} = 5\\frac{5}{12}\\)."
      },
      {
        "misconceptionId": "G7-OPSWAP:r2-C",
        "description": "Chose \\(1\\frac{11}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted instead of adding, \\(3\\frac{2}{3} − 1\\frac{3}{4} = 1\\frac{11}{12}\\).",
        "remediation": "The sign is plus: \\(4 + \\frac{17}{12} = 4 + 1\\frac{5}{12} = 5\\frac{5}{12}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Is \\(\\frac{5}{6} ≤ \\frac{10}{12}\\) true, and why?",
    "options": [
      {
        "text": "No, because \\(≤\\) means \\(\\frac{5}{6}\\) must be less than \\(\\frac{10}{12}\\)",
        "correct": false,
        "feedback": "Chose No, because \\(≤\\) means \\(\\frac{5}{6}\\) must be less than \\(\\frac{10}{12}\\). Read \\(≤\\) as the strict sign \\(&lt;\\) and so rejected equal values; but \\(\\frac{5}{6} = \\frac{10}{12}\\), and \\(≤\\) means less than or equal.",
        "misconceptionId": "G7-INEQ:r3-A"
      },
      {
        "text": "Yes, because \\(5\\) is less than \\(10\\)",
        "correct": false,
        "feedback": "Chose Yes, because \\(5\\) is less than \\(10\\). Judged by the numerators alone, \\(5 &lt; 10\\), and answered Yes; the numerators alone decide nothing, since \\(\\frac{5}{6} = \\frac{10}{12}\\) and the real reason is equality.",
        "misconceptionId": "G7-FRACPART:r3-B"
      },
      {
        "text": "Yes, because \\(\\frac{5}{6}\\) and \\(\\frac{10}{12}\\) are equal",
        "correct": true,
        "feedback": "Correct. \\(\\frac{10}{12} = \\frac{5}{6}\\) after dividing by \\(2\\), so the two are equal, and \\(≤\\) allows equal: \\(\\frac{5}{6} ≤ \\frac{10}{12}\\)."
      },
      {
        "text": "No, because \\(6\\) is the smaller denominator, so \\(\\frac{5}{6}\\) is larger",
        "correct": false,
        "feedback": "Chose No, because \\(6\\) is the smaller denominator, so \\(\\frac{5}{6}\\) is larger. Took the smaller denominator \\(6\\) as bigger pieces and so the bigger fraction; but \\(\\frac{10}{12} = \\frac{5}{6}\\), so neither is larger.",
        "misconceptionId": "G7-COMPARE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a statement with \\(≤\\) or \\(≥\\) is true.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INEQ:r3-A",
        "description": "Chose No, because \\(≤\\) means \\(\\frac{5}{6}\\) must be less than \\(\\frac{10}{12}\\)",
        "rootCause": "Comparison Symbol Misread (Less Than or Equal and Greater Than or Equal) — Read \\(≤\\) as the strict sign \\(&lt;\\) and so rejected equal values; but \\(\\frac{5}{6} = \\frac{10}{12}\\), and \\(≤\\) means less than or equal.",
        "remediation": "≤ means less than or equal, ≥ means greater than or equal, ≠ means not equal. Work out both sides first, then pick the symbol that matches."
      },
      {
        "misconceptionId": "G7-FRACPART:r3-B",
        "description": "Chose Yes, because \\(5\\) is less than \\(10\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Judged by the numerators alone, \\(5 &lt; 10\\), and answered Yes; the numerators alone decide nothing, since \\(\\frac{5}{6} = \\frac{10}{12}\\) and the real reason is equality.",
        "remediation": "To find 3/5 of 30, divide by the bottom (30 ÷ 5 = 6) and multiply by the top (6 × 3 = 18). To find the whole from a part, find one share first."
      },
      {
        "misconceptionId": "G7-COMPARE:r3-D",
        "description": "Chose No, because \\(6\\) is the smaller denominator, so \\(\\frac{5}{6}\\) is larger",
        "rootCause": "Values Not Actually Compared — Took the smaller denominator \\(6\\) as bigger pieces and so the bigger fraction; but \\(\\frac{10}{12} = \\frac{5}{6}\\), so neither is larger.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "☐ = \\(\\frac{6}{7} × \\frac{2}{3}\\), in simplest form",
    "options": [
      {
        "text": "\\(\\frac{4}{7}\\)",
        "correct": true,
        "feedback": "Correct. Cancel \\(6\\) with \\(3\\): \\(\\frac{6}{7} × \\frac{2}{3} = \\frac{12}{21} = \\frac{4}{7}\\)."
      },
      {
        "text": "\\(\\frac{12}{21}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{21}\\). Multiplied \\(6 × 2 = 12\\) and \\(7 × 3 = 21\\) and left it unreduced. Dividing both by \\(3\\) gives \\(\\frac{12}{21} = \\frac{4}{7}\\).",
        "misconceptionId": "G7-OTHER:r4-B"
      },
      {
        "text": "\\(\\frac{6}{21}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{21}\\). Multiplied the denominators, \\(7 × 3 = 21\\), but kept the first numerator \\(6\\) and ignored the \\(2\\). The numerators multiply too: \\(6 × 2 = 12\\), so \\(\\frac{12}{21} = \\frac{4}{7}\\).",
        "misconceptionId": "G7-INCOMPLETE:r4-C"
      },
      {
        "text": "\\(1\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{2}{7}\\). Turned \\(\\frac{2}{3}\\) upside down before multiplying, so \\(\\frac{6}{7} × \\frac{3}{2} = \\frac{18}{14} = 1\\frac{2}{7}\\). The second fraction stays as printed: \\(\\frac{6}{7} × \\frac{2}{3} = \\frac{12}{21} = \\frac{4}{7}\\).",
        "misconceptionId": "G7-FRACFLIP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for multiplying a fraction by a fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r4-B",
        "description": "Chose \\(\\frac{12}{21}\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied \\(6 × 2 = 12\\) and \\(7 × 3 = 21\\) and left it unreduced.",
        "remediation": "Dividing both by \\(3\\) gives \\(\\frac{12}{21} = \\frac{4}{7}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r4-C",
        "description": "Chose \\(\\frac{6}{21}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the denominators, \\(7 × 3 = 21\\), but kept the first numerator \\(6\\) and ignored the \\(2\\).",
        "remediation": "The numerators multiply too: \\(6 × 2 = 12\\), so \\(\\frac{12}{21} = \\frac{4}{7}\\)."
      },
      {
        "misconceptionId": "G7-FRACFLIP:r4-D",
        "description": "Chose \\(1\\frac{2}{7}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{2}{3}\\) upside down before multiplying, so \\(\\frac{6}{7} × \\frac{3}{2} = \\frac{18}{14} = 1\\frac{2}{7}\\).",
        "remediation": "The second fraction stays as printed: \\(\\frac{6}{7} × \\frac{2}{3} = \\frac{12}{21} = \\frac{4}{7}\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "Which list holds only decimals that end?",
    "options": [
      {
        "text": "\\(\\frac{3}{8}\\); \\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\); \\(\\frac{5}{6}\\). Checked that the denominators \\(8\\) and \\(6\\) are even and took every even denominator to give a decimal that ends. But \\(50 ÷ 6 = 8\\) remainder \\(2\\) and \\(20 ÷ 6 = 3\\) remainder \\(2\\), so \\(\\frac{5}{6} = 0.8333\\)… never ends.",
        "misconceptionId": "G7-RECUR:r5-A"
      },
      {
        "text": "\\(\\frac{6}{12}\\); \\(\\frac{3}{8}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{6}{12} = \\frac{1}{2} = 0.5\\) ends, and \\(\\frac{3}{8} = 0.375\\) ends since \\(8 = 2 × 2 × 2\\). Each other list holds \\(\\frac{5}{6}\\), \\(\\frac{7}{11}\\) or \\(\\frac{5}{9}\\), which recur."
      },
      {
        "text": "\\(\\frac{6}{12}\\); \\(\\frac{7}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{12}\\); \\(\\frac{7}{11}\\). Took \\(11\\), a prime number, to be a denominator that ends, as \\(2\\) and \\(5\\) do. But \\(70 ÷ 11 = 6\\) remainder \\(4\\) and \\(40 ÷ 11 = 3\\) remainder \\(7\\), so \\(\\frac{7}{11} = 0.6363\\)… never ends.",
        "misconceptionId": "G7-RECUR:r5-C"
      },
      {
        "text": "\\(\\frac{3}{8}\\); \\(\\frac{5}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\); \\(\\frac{5}{9}\\). Took any denominator below \\(10\\) to end, like tenths. But \\(50 ÷ 9 = 5\\) remainder \\(5\\), so \\(\\frac{5}{9} = 0.555\\)… never ends.",
        "misconceptionId": "G7-MIXED:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding terminating or recurring from the denominator.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:r5-A",
        "description": "Chose \\(\\frac{3}{8}\\); \\(\\frac{5}{6}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Checked that the denominators \\(8\\) and \\(6\\) are even and took every even denominator to give a decimal that ends.",
        "remediation": "But \\(50 ÷ 6 = 8\\) remainder \\(2\\) and \\(20 ÷ 6 = 3\\) remainder \\(2\\), so \\(\\frac{5}{6} = 0.8333\\)… never ends."
      },
      {
        "misconceptionId": "G7-RECUR:r5-C",
        "description": "Chose \\(\\frac{6}{12}\\); \\(\\frac{7}{11}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Took \\(11\\), a prime number, to be a denominator that ends, as \\(2\\) and \\(5\\) do.",
        "remediation": "But \\(70 ÷ 11 = 6\\) remainder \\(4\\) and \\(40 ÷ 11 = 3\\) remainder \\(7\\), so \\(\\frac{7}{11} = 0.6363\\)… never ends."
      },
      {
        "misconceptionId": "G7-MIXED:r5-D",
        "description": "Chose \\(\\frac{3}{8}\\); \\(\\frac{5}{9}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Took any denominator below \\(10\\) to end, like tenths.",
        "remediation": "But \\(50 ÷ 9 = 5\\) remainder \\(5\\), so \\(\\frac{5}{9} = 0.555\\)… never ends."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "\\(\\frac{4}{9} ÷ \\frac{2}{3} × 6\\) = ☐",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. Work left to right: \\(\\frac{4}{9} ÷ \\frac{2}{3} = \\frac{4}{9} × \\frac{3}{2} = \\frac{12}{18} = \\frac{2}{3}\\), then \\(\\frac{2}{3} × 6 = 4\\)."
      },
      {
        "text": "\\(20\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(20\\frac{1}{4}\\). Turned both fractions upside down and multiplied: \\(\\frac{9}{4} × \\frac{3}{2} = \\frac{27}{8}\\), then \\(\\frac{27}{8} × 6 = \\frac{81}{4} = 20\\frac{1}{4}\\). Only \\(\\frac{2}{3}\\) is flipped: \\(\\frac{4}{9} × \\frac{3}{2} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 6 = 4\\).",
        "misconceptionId": "G7-FRACFLIP:r6-B"
      },
      {
        "text": "\\(1\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{3}\\). Divided the numerators only, \\(4 ÷ 2 = 2\\), and kept the denominator \\(9\\): \\(\\frac{2}{9} × 6 = \\frac{12}{9} = 1\\frac{1}{3}\\). A fraction ÷ a fraction is done by flipping the divisor: \\(\\frac{4}{9} × \\frac{3}{2} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 6 = 4\\).",
        "misconceptionId": "G7-INCOMPLETE:r6-C"
      },
      {
        "text": "\\(\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{9}\\). Multiplied \\(\\frac{2}{3} × 6\\) first: \\(\\frac{2}{3} × 6 = 4\\), then \\(\\frac{4}{9} ÷ 4 = \\frac{1}{9}\\). Division and multiplication go left to right, so \\(\\frac{4}{9} ÷ \\frac{2}{3}\\) comes first and gives \\(\\frac{2}{3}\\).",
        "misconceptionId": "G7-OPORDER:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the order of operations with fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACFLIP:r6-B",
        "description": "Chose \\(20\\frac{1}{4}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned both fractions upside down and multiplied: \\(\\frac{9}{4} × \\frac{3}{2} = \\frac{27}{8}\\), then \\(\\frac{27}{8} × 6 = \\frac{81}{4} = 20\\frac{1}{4}\\).",
        "remediation": "Only \\(\\frac{2}{3}\\) is flipped: \\(\\frac{4}{9} × \\frac{3}{2} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 6 = 4\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r6-C",
        "description": "Chose \\(1\\frac{1}{3}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the numerators only, \\(4 ÷ 2 = 2\\), and kept the denominator \\(9\\): \\(\\frac{2}{9} × 6 = \\frac{12}{9} = 1\\frac{1}{3}\\).",
        "remediation": "A fraction ÷ a fraction is done by flipping the divisor: \\(\\frac{4}{9} × \\frac{3}{2} = \\frac{2}{3}\\) and \\(\\frac{2}{3} × 6 = 4\\)."
      },
      {
        "misconceptionId": "G7-OPORDER:r6-D",
        "description": "Chose \\(\\frac{1}{9}\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Multiplied \\(\\frac{2}{3} × 6\\) first: \\(\\frac{2}{3} × 6 = 4\\), then \\(\\frac{4}{9} ÷ 4 = \\frac{1}{9}\\).",
        "remediation": "Division and multiplication go left to right, so \\(\\frac{4}{9} ÷ \\frac{2}{3}\\) comes first and gives \\(\\frac{2}{3}\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Equivalent fractions, mixed numbers and rational numbers",
    "question": "Which decimal equals \\(\\frac{11}{8}\\)?",
    "options": [
      {
        "text": "\\(1.38\\)",
        "correct": false,
        "feedback": "Chose \\(1.38\\). Wrote the \\(3\\) and \\(8\\) of \\(\\frac{3}{8}\\) side by side after the point instead of dividing. \\(3 ÷ 8 = 0.375\\), so \\(1.375\\).",
        "misconceptionId": "G7-FRACQTY:r7-A"
      },
      {
        "text": "\\(0.375\\)",
        "correct": false,
        "feedback": "Chose \\(0.375\\). Divided \\(3\\) by \\(8\\) for the fraction part of \\(1\\frac{3}{8}\\) and dropped the whole part \\(1\\). The whole adds back: \\(1 + 0.375 = 1.375\\).",
        "misconceptionId": "G7-WRONGOP:r7-B"
      },
      {
        "text": "\\(1.3\\)",
        "correct": false,
        "feedback": "Chose \\(1.3\\). Divided \\(11\\) by \\(8\\) to get \\(1\\) remainder \\(3\\) and wrote \\(1.3\\), stopping the division after one step. Continuing gives \\(3 ÷ 8 = 0.375\\), so \\(1.375\\).",
        "misconceptionId": "G7-FRACLINE:r7-C"
      },
      {
        "text": "\\(1.375\\)",
        "correct": true,
        "feedback": "Correct. \\(11 ÷ 8 = 1.375\\), or \\(1\\frac{3}{8} = 1 + 3 × 0.125 = 1.375\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACQTY:r7-A",
        "description": "Chose \\(1.38\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Wrote the \\(3\\) and \\(8\\) of \\(\\frac{3}{8}\\) side by side after the point instead of dividing.",
        "remediation": "\\(3 ÷ 8 = 0.375\\), so \\(1.375\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r7-B",
        "description": "Chose \\(0.375\\)",
        "rootCause": "Wrong Operation Substituted — Divided \\(3\\) by \\(8\\) for the fraction part of \\(1\\frac{3}{8}\\) and dropped the whole part \\(1\\).",
        "remediation": "The whole adds back: \\(1 + 0.375 = 1.375\\)."
      },
      {
        "misconceptionId": "G7-FRACLINE:r7-C",
        "description": "Chose \\(1.3\\)",
        "rootCause": "Number Line Steps Miscounted — Divided \\(11\\) by \\(8\\) to get \\(1\\) remainder \\(3\\) and wrote \\(1.3\\), stopping the division after one step.",
        "remediation": "Continuing gives \\(3 ÷ 8 = 0.375\\), so \\(1.375\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting fractions and mixed numbers",
    "question": "What is \\(−\\frac{3}{4} + \\frac{1}{6}\\)?",
    "options": [
      {
        "text": "\\(−\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{2}{3}\\). Rewrote \\(−\\frac{3}{4}\\) as \\(−\\frac{9}{12}\\) but left \\(\\frac{1}{6}\\) as \\(1\\) over \\(12\\), so \\(−\\frac{9}{12} + \\frac{1}{12} = −\\frac{8}{12} = −\\frac{2}{3}\\). \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(−\\frac{9}{12} + \\frac{2}{12} = −\\frac{7}{12}\\).",
        "misconceptionId": "G7-FRACWHOLE:r8-A"
      },
      {
        "text": "\\(−\\frac{11}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(−\\frac{11}{12}\\). Added \\(−\\frac{9}{12} + (−\\frac{2}{12}) = −\\frac{11}{12}\\), treating \\(\\frac{1}{6}\\) as if it were negative too. \\(\\frac{1}{6}\\) is positive: \\(−\\frac{9}{12} + \\frac{2}{12} = −\\frac{7}{12}\\).",
        "misconceptionId": "G7-NEGNUM:r8-B"
      },
      {
        "text": "\\(−\\frac{7}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(−\\frac{3}{4} = −\\frac{9}{12}\\) and \\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(−\\frac{9}{12} + \\frac{2}{12} = −\\frac{7}{12}\\)."
      },
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\). Took the smaller magnitude from the larger, \\(\\frac{9}{12} − \\frac{2}{12} = \\frac{7}{12}\\), but dropped the minus of the larger magnitude \\(−\\frac{9}{12}\\). The answer is \\(−\\frac{7}{12}\\).",
        "misconceptionId": "G7-COMPARE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding a negative fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-FRACWHOLE:r8-A",
        "description": "Chose \\(−\\frac{2}{3}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Rewrote \\(−\\frac{3}{4}\\) as \\(−\\frac{9}{12}\\) but left \\(\\frac{1}{6}\\) as \\(1\\) over \\(12\\), so \\(−\\frac{9}{12} + \\frac{1}{12} = −\\frac{8}{12} = −\\frac{2}{3}\\).",
        "remediation": "\\(\\frac{1}{6} = \\frac{2}{12}\\), so \\(−\\frac{9}{12} + \\frac{2}{12} = −\\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G7-NEGNUM:r8-B",
        "description": "Chose \\(−\\frac{11}{12}\\)",
        "rootCause": "Minus Sign Lost (Negative Numbers) — Added \\(−\\frac{9}{12} + (−\\frac{2}{12}) = −\\frac{11}{12}\\), treating \\(\\frac{1}{6}\\) as if it were negative too.",
        "remediation": "\\(\\frac{1}{6}\\) is positive: \\(−\\frac{9}{12} + \\frac{2}{12} = −\\frac{7}{12}\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:r8-D",
        "description": "Chose \\(\\frac{7}{12}\\)",
        "rootCause": "Values Not Actually Compared — Took the smaller magnitude from the larger, \\(\\frac{9}{12} − \\frac{2}{12} = \\frac{7}{12}\\), but dropped the minus of the larger magnitude \\(−\\frac{9}{12}\\).",
        "remediation": "The answer is \\(−\\frac{7}{12}\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing and ordering fractions",
    "question": "Which sign makes this true: \\(−1\\) \\(\\frac{3}{10}\\) ☐ \\(−1\\) \\(\\frac{1}{4}\\)?",
    "options": [
      {
        "text": "\\(−1\\) \\(\\frac{3}{10} &gt; −1\\) \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\) \\(\\frac{3}{10} &gt; −1\\) \\(\\frac{1}{4}\\). Dropped the minus signs, found \\(1\\frac{3}{10}\\) the larger size, and concluded that the larger size gives the greater number, \\(−1\\) \\(\\frac{3}{10}\\); but \\(−\\frac{26}{20} &lt; −\\frac{25}{20}\\) because \\(−26\\) is further from zero.",
        "misconceptionId": "G7-UNEQUAL:r9-A"
      },
      {
        "text": "\\(−1\\) \\(\\frac{3}{10} = −1\\) \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\) \\(\\frac{3}{10} = −1\\) \\(\\frac{1}{4}\\). Looked at only the whole parts \\(−1\\) and \\(−1\\) and called the numbers equal; but \\(−1\\) \\(\\frac{3}{10} = −\\frac{26}{20}\\) and \\(−1\\) \\(\\frac{1}{4} = −\\frac{25}{20}\\) differ.",
        "misconceptionId": "G7-INCOMPLETE:r9-B"
      },
      {
        "text": "\\(−1\\) \\(\\frac{3}{10} ≥ −1\\) \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(−1\\) \\(\\frac{3}{10} ≥ −1\\) \\(\\frac{1}{4}\\). Treated \\(−1\\) \\(\\frac{3}{10}\\) as \\(−1 + \\frac{3}{10} = −\\frac{7}{10}\\) and \\(−1\\) \\(\\frac{1}{4}\\) as \\(−1 + \\frac{1}{4} = −\\frac{3}{4}\\), and \\(−\\frac{7}{10} &gt; −\\frac{3}{4}\\), so wrote \\(≥\\); but \\(−1\\) \\(\\frac{3}{10}\\) means \\(−1 − \\frac{3}{10} = −\\frac{13}{10}\\).",
        "misconceptionId": "G7-INEQ:r9-C"
      },
      {
        "text": "\\(−1\\) \\(\\frac{3}{10} &lt; −1\\) \\(\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(−1\\) \\(\\frac{3}{10} = −\\frac{26}{20}\\) and \\(−1\\) \\(\\frac{1}{4} = −\\frac{25}{20}\\), and \\(−26 &lt; −25\\), so \\(−1\\) \\(\\frac{3}{10} &lt; −1\\) \\(\\frac{1}{4}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two negative fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNEQUAL:r9-A",
        "description": "Chose \\(−1\\) \\(\\frac{3}{10} &gt; −1\\) \\(\\frac{1}{4}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Dropped the minus signs, found \\(1\\frac{3}{10}\\) the larger size, and concluded that the larger size gives the greater number, \\(−1\\) \\(\\frac{3}{10}\\); but \\(−\\frac{26}{20} &lt; −\\frac{25}{20}\\) because \\(−26\\) is further from zero.",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r9-B",
        "description": "Chose \\(−1\\) \\(\\frac{3}{10} = −1\\) \\(\\frac{1}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Looked at only the whole parts \\(−1\\) and \\(−1\\) and called the numbers equal; but \\(−1\\) \\(\\frac{3}{10} = −\\frac{26}{20}\\) and \\(−1\\) \\(\\frac{1}{4} = −\\frac{25}{20}\\) differ.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-INEQ:r9-C",
        "description": "Chose \\(−1\\) \\(\\frac{3}{10} ≥ −1\\) \\(\\frac{1}{4}\\)",
        "rootCause": "Comparison Symbol Misread (Less Than or Equal and Greater Than or Equal) — Treated \\(−1\\) \\(\\frac{3}{10}\\) as \\(−1 + \\frac{3}{10} = −\\frac{7}{10}\\) and \\(−1\\) \\(\\frac{1}{4}\\) as \\(−1 + \\frac{1}{4} = −\\frac{3}{4}\\), and \\(−\\frac{7}{10} &gt; −\\frac{3}{4}\\), so wrote \\(≥\\); but \\(−1\\) \\(\\frac{3}{10}\\) means \\(−1 − \\frac{3}{10} = −\\frac{13}{10}\\).",
        "remediation": "≤ means less than or equal, ≥ means greater than or equal, ≠ means not equal. Work out both sides first, then pick the symbol that matches."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying fractions",
    "question": "Find the missing factor: \\(\\frac{1}{3} = \\frac{7}{9}\\) × ☐",
    "options": [
      {
        "text": "\\(2\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{3}\\). Divided the factor by the product the wrong way round, \\(\\frac{7}{9} ÷ \\frac{1}{3} = \\frac{7}{3} = 2\\frac{1}{3}\\). The product goes on top: \\(\\frac{1}{3} ÷ \\frac{7}{9} = \\frac{3}{7}\\).",
        "misconceptionId": "G7-ROUND:r10-A"
      },
      {
        "text": "\\(\\frac{7}{27}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{27}\\). Multiplied the two printed fractions, \\(\\frac{1}{3} × \\frac{7}{9} = \\frac{7}{27}\\), instead of dividing. The box times \\(\\frac{7}{9}\\) must give \\(\\frac{1}{3}\\), and \\(\\frac{1}{3} ÷ \\frac{7}{9} = \\frac{3}{7}\\).",
        "misconceptionId": "G7-FRACQTY:r10-B"
      },
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{3} ÷ \\frac{7}{9} = \\frac{1}{3} × \\frac{9}{7} = \\frac{3}{7}\\). Check: \\(\\frac{7}{9} × \\frac{3}{7} = \\frac{21}{63} = \\frac{1}{3}\\)."
      },
      {
        "text": "\\(\\frac{9}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{7}\\). Took the reciprocal of \\(\\frac{7}{9}\\) and stopped, without multiplying it by \\(\\frac{1}{3}\\). The missing factor is \\(\\frac{1}{3} × \\frac{9}{7} = \\frac{3}{7}\\).",
        "misconceptionId": "G7-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing factor.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-ROUND:r10-A",
        "description": "Chose \\(2\\frac{1}{3}\\)",
        "rootCause": "Rounding or Significant Figures Error — Divided the factor by the product the wrong way round, \\(\\frac{7}{9} ÷ \\frac{1}{3} = \\frac{7}{3} = 2\\frac{1}{3}\\).",
        "remediation": "The product goes on top: \\(\\frac{1}{3} ÷ \\frac{7}{9} = \\frac{3}{7}\\)."
      },
      {
        "misconceptionId": "G7-FRACQTY:r10-B",
        "description": "Chose \\(\\frac{7}{27}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied the two printed fractions, \\(\\frac{1}{3} × \\frac{7}{9} = \\frac{7}{27}\\), instead of dividing.",
        "remediation": "The box times \\(\\frac{7}{9}\\) must give \\(\\frac{1}{3}\\), and \\(\\frac{1}{3} ÷ \\frac{7}{9} = \\frac{3}{7}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r10-D",
        "description": "Chose \\(\\frac{9}{7}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the reciprocal of \\(\\frac{7}{9}\\) and stopped, without multiplying it by \\(\\frac{1}{3}\\).",
        "remediation": "The missing factor is \\(\\frac{1}{3} × \\frac{9}{7} = \\frac{3}{7}\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Recurring decimals and fractions",
    "question": "\\(0.4545\\)… (\\(45\\) repeating) is equal to which fraction?",
    "options": [
      {
        "text": "\\(\\frac{9}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{11}\\). Added the digits of the block, \\(4 + 5 = 9\\), and put \\(9\\) over \\(11\\). But \\(9 ÷ 11 = 0.8181\\)…, not \\(0.4545\\)….",
        "misconceptionId": "G7-RECUR:r11-A"
      },
      {
        "text": "\\(\\frac{5}{11}\\)",
        "correct": true,
        "feedback": "Correct. Two digits repeat, so try elevenths: \\(50 ÷ 11 = 4\\) remainder \\(6\\) and \\(60 ÷ 11 = 5\\) remainder \\(5\\), and \\(5\\) is the start again, so \\(\\frac{5}{11} = 0.4545\\)… (\\(45\\) repeating)."
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Rounded \\(0.4545\\)… up to \\(0.5\\) and wrote \\(\\frac{1}{2}\\). But \\(1 ÷ 2 = 0.5\\) exactly, which is not \\(0.4545\\)….",
        "misconceptionId": "G7-ROUND:r11-C"
      },
      {
        "text": "\\(\\frac{4}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{11}\\). Used \\(11\\) for the two-digit repeat but took only the first digit, \\(4\\), as the numerator. But \\(4 ÷ 11 = 0.3636\\)…, not \\(0.4545\\)….",
        "misconceptionId": "G7-INCOMPLETE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the fraction that equals a recurring decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RECUR:r11-A",
        "description": "Chose \\(\\frac{9}{11}\\)",
        "rootCause": "Recurring Decimal Misread (Repeating Block) — Added the digits of the block, \\(4 + 5 = 9\\), and put \\(9\\) over \\(11\\).",
        "remediation": "But \\(9 ÷ 11 = 0.8181\\)…, not \\(0.4545\\)…."
      },
      {
        "misconceptionId": "G7-ROUND:r11-C",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(0.4545\\)… up to \\(0.5\\) and wrote \\(\\frac{1}{2}\\).",
        "remediation": "But \\(1 ÷ 2 = 0.5\\) exactly, which is not \\(0.4545\\)…."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r11-D",
        "description": "Chose \\(\\frac{4}{11}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used \\(11\\) for the two-digit repeat but took only the first digit, \\(4\\), as the numerator.",
        "remediation": "But \\(4 ÷ 11 = 0.3636\\)…, not \\(0.4545\\)…."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Dividing fractions, laws and order",
    "question": "\\(9 ÷ \\frac{2}{5}\\) = ☐",
    "options": [
      {
        "text": "\\(22\\frac{1}{2}\\)",
        "correct": true,
        "feedback": "Correct. Dividing by \\(\\frac{2}{5}\\) is multiplying by \\(\\frac{5}{2}\\): \\(9 × \\frac{5}{2} = \\frac{45}{2} = 22\\frac{1}{2}\\)."
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). Multiplied \\(9\\) by the denominator \\(5\\) only and did not divide by the numerator \\(2\\): \\(9 × 5 = 45\\). Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(9 × \\frac{5}{2} = \\frac{45}{2} = 22\\frac{1}{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-B"
      },
      {
        "text": "\\(4\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(4\\frac{1}{2}\\). Divided \\(9\\) by the numerator \\(2\\) only and ignored the denominator: \\(9 ÷ 2 = \\frac{9}{2} = 4\\frac{1}{2}\\). Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(9 × \\frac{5}{2} = \\frac{45}{2} = 22\\frac{1}{2}\\).",
        "misconceptionId": "G7-INCOMPLETE:r12-C"
      },
      {
        "text": "\\(90\\)",
        "correct": false,
        "feedback": "Chose \\(90\\). Multiplied \\(9\\) by both the numerator and the denominator: \\(9 × 2 × 5 = 90\\). Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(9 × \\frac{5}{2} = \\frac{45}{2} = 22\\frac{1}{2}\\).",
        "misconceptionId": "G7-OTHER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a whole number divided by a fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r12-B",
        "description": "Chose \\(45\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(9\\) by the denominator \\(5\\) only and did not divide by the numerator \\(2\\): \\(9 × 5 = 45\\).",
        "remediation": "Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(9 × \\frac{5}{2} = \\frac{45}{2} = 22\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r12-C",
        "description": "Chose \\(4\\frac{1}{2}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(9\\) by the numerator \\(2\\) only and ignored the denominator: \\(9 ÷ 2 = \\frac{9}{2} = 4\\frac{1}{2}\\).",
        "remediation": "Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(9 × \\frac{5}{2} = \\frac{45}{2} = 22\\frac{1}{2}\\)."
      },
      {
        "misconceptionId": "G7-OTHER:r12-D",
        "description": "Chose \\(90\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied \\(9\\) by both the numerator and the denominator: \\(9 × 2 × 5 = 90\\).",
        "remediation": "Dividing by \\(\\frac{2}{5}\\) means multiplying by \\(\\frac{5}{2}\\): \\(9 × \\frac{5}{2} = \\frac{45}{2} = 22\\frac{1}{2}\\)."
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
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Equivalent fractions, mixed numbers and rational numbers, comparing and ordering, recurring decimals, adding and subtracting, multiplying, and dividing fractions with the laws and order of operations — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter a fraction is written with a slash, like 3/4, a mixed number like 2 1/4, and a negative number with a minus sign, like −3/4. A recurring decimal is written like 0.333… (3 repeating). Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
