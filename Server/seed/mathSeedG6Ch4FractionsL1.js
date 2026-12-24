// Fractions — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-fractions-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch4FractionsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-4-fractions";
const CHAPTER_NAME = "Fractions";
const LEVEL = 1;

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
    "question": "\\(9\\) equal parts, \\(4\\) shaded. How many parts are unshaded?",
    "options": [
      {
        "text": "\\(13\\) parts",
        "correct": false,
        "feedback": "Chose \\(13\\) parts. Added the two numbers, \\(9 + 4 = 13\\), but the \\(4\\) shaded parts are already inside the \\(9\\). The unshaded parts are \\(9 − 4 = 5\\).",
        "misconceptionId": "G6-FRACNAME:w1-A"
      },
      {
        "text": "\\(36\\) parts",
        "correct": false,
        "feedback": "Chose \\(36\\) parts. Multiplied the two numbers, \\(9 × 4 = 36\\), which is far more parts than the bar has. The unshaded parts are \\(9 − 4 = 5\\).",
        "misconceptionId": "G6-FRACOPS:w1-B"
      },
      {
        "text": "\\(5\\) parts",
        "correct": true,
        "feedback": "Correct. \\(9 − 4 = 5\\) parts are unshaded."
      },
      {
        "text": "\\(9\\) parts",
        "correct": false,
        "feedback": "Chose \\(9\\) parts. Counted every part in the bar without taking away the \\(4\\) shaded ones. The unshaded parts are \\(9 − 4 = 5\\).",
        "misconceptionId": "G6-INCOMPLETE:w1-D"
      }
    ],
    "retryHint": "Take the shaded parts away from all the parts.",
    "backward": "No Stage 6 objective covers naming the parts of a fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACNAME:w1-A",
        "description": "Chose \\(13\\) parts",
        "rootCause": "Numerator and Denominator Mixed Up (Naming a Fraction) — Added the two numbers, \\(9 + 4 = 13\\), but the \\(4\\) shaded parts are already inside the \\(9\\).",
        "remediation": "The unshaded parts are \\(9 − 4 = 5\\)."
      },
      {
        "misconceptionId": "G6-FRACOPS:w1-B",
        "description": "Chose \\(36\\) parts",
        "rootCause": "Wrong Operation on the Numerators — Multiplied the two numbers, \\(9 × 4 = 36\\), which is far more parts than the bar has.",
        "remediation": "The unshaded parts are \\(9 − 4 = 5\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w1-D",
        "description": "Chose \\(9\\) parts",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted every part in the bar without taking away the \\(4\\) shaded ones.",
        "remediation": "The unshaded parts are \\(9 − 4 = 5\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "How many sixths are in \\(\\frac{2}{6} + \\frac{3}{6}\\)?",
    "options": [
      {
        "text": "\\(5\\) twelfths",
        "correct": false,
        "feedback": "Chose \\(5\\) twelfths. Added the tops \\(2 + 3 = 5\\) and the bottoms \\(6 + 6 = 12\\), so the parts became twelfths. The parts stay sixths, so \\(\\frac{2}{6} + \\frac{3}{6} = \\frac{5}{6}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:w2-A"
      },
      {
        "text": "\\(5\\) sixths",
        "correct": true,
        "feedback": "Correct. Sixths are all the same size, so count them: \\(2 + 3 = 5\\) sixths, which is \\(\\frac{5}{6}\\)."
      },
      {
        "text": "\\(6\\) sixths",
        "correct": false,
        "feedback": "Chose \\(6\\) sixths. Multiplied the tops, \\(2 × 3 = 6\\), instead of adding them. Two sixths and three sixths make \\(2 + 3 = 5\\) sixths.",
        "misconceptionId": "G6-OPSWAP:w2-C"
      },
      {
        "text": "\\(1\\) sixth",
        "correct": false,
        "feedback": "Chose \\(1\\) sixth. Subtracted the tops, \\(3 − 2 = 1\\), instead of putting the sixths together. Together they make \\(2 + 3 = 5\\) sixths.",
        "misconceptionId": "G6-WRONGOP:w2-D"
      }
    ],
    "retryHint": "Read \\(\\frac{2}{6}\\) as \"two sixths\" and \\(\\frac{3}{6}\\) as \"three sixths\", then count the sixths together.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:w2-A",
        "description": "Chose \\(5\\) twelfths",
        "rootCause": "Denominators Added Like Numerators — Added the tops \\(2 + 3 = 5\\) and the bottoms \\(6 + 6 = 12\\), so the parts became twelfths.",
        "remediation": "The parts stay sixths, so \\(\\frac{2}{6} + \\frac{3}{6} = \\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:w2-C",
        "description": "Chose \\(6\\) sixths",
        "rootCause": "Wrong Operation Substituted — Multiplied the tops, \\(2 × 3 = 6\\), instead of adding them.",
        "remediation": "Two sixths and three sixths make \\(2 + 3 = 5\\) sixths."
      },
      {
        "misconceptionId": "G6-WRONGOP:w2-D",
        "description": "Chose \\(1\\) sixth",
        "rootCause": "Wrong Operation Substituted — Subtracted the tops, \\(3 − 2 = 1\\), instead of putting the sixths together.",
        "remediation": "Together they make \\(2 + 3 = 5\\) sixths."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Cut each of \\(3\\) equal parts into \\(4\\). How many parts now?",
    "options": [
      {
        "text": "\\(12\\) parts",
        "correct": true,
        "feedback": "Correct. Each of the \\(3\\) parts becomes \\(4\\) parts, so \\(3 × 4 = 12\\)."
      },
      {
        "text": "\\(7\\) parts",
        "correct": false,
        "feedback": "Chose \\(7\\) parts. Added the \\(3\\) parts and the \\(4\\) to get \\(3 + 4 = 7\\), but every part is cut, so the parts multiply: \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-OTHER:w3-B"
      },
      {
        "text": "\\(4\\) parts",
        "correct": false,
        "feedback": "Chose \\(4\\) parts. Counted the parts in one cut third and stopped, but there are \\(3\\) thirds to count: \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-COUNT:w3-C"
      },
      {
        "text": "\\(15\\) parts",
        "correct": false,
        "feedback": "Chose \\(15\\) parts. Counted \\(4\\) cuts in each third, so \\(5\\) parts each: \\(3 × 5 = 15\\). Cutting into \\(4\\) means \\(4\\) parts, so \\(3 × 4 = 12\\).",
        "misconceptionId": "G6-COUNT:w3-D"
      }
    ],
    "retryHint": "Think about one third first: how many parts is it cut into, and how many thirds are there?",
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w3-B",
        "description": "Chose \\(7\\) parts",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the \\(3\\) parts and the \\(4\\) to get \\(3 + 4 = 7\\), but every part is cut, so the parts multiply: \\(3 × 4 = 12\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-COUNT:w3-C",
        "description": "Chose \\(4\\) parts",
        "rootCause": "Counting Off-By-One — Counted the parts in one cut third and stopped, but there are \\(3\\) thirds to count: \\(3 × 4 = 12\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-COUNT:w3-D",
        "description": "Chose \\(15\\) parts",
        "rootCause": "Counting Off-By-One — Counted \\(4\\) cuts in each third, so \\(5\\) parts each: \\(3 × 5 = 15\\).",
        "remediation": "Cutting into \\(4\\) means \\(4\\) parts, so \\(3 × 4 = 12\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Share \\(20\\) marbles equally among \\(4\\) children. How many marbles each?",
    "options": [
      {
        "text": "\\(80\\) marbles",
        "correct": false,
        "feedback": "Chose \\(80\\) marbles. Multiplied the \\(20\\) by the \\(4\\) children: \\(20 × 4 = 80\\), but sharing equally splits the marbles up and cannot make more of them. Sharing is \\(20 ÷ 4 = 5\\).",
        "misconceptionId": "G6-FRACOPS:w4-A"
      },
      {
        "text": "\\(16\\) marbles",
        "correct": false,
        "feedback": "Chose \\(16\\) marbles. Subtracted the \\(4\\) children from the \\(20\\) marbles: \\(20 − 4 = 16\\), which takes marbles away instead of sharing them equally. Sharing is \\(20 ÷ 4 = 5\\).",
        "misconceptionId": "G6-FRACQTY:w4-B"
      },
      {
        "text": "\\(24\\) marbles",
        "correct": false,
        "feedback": "Chose \\(24\\) marbles. Added the \\(4\\) children to the \\(20\\) marbles: \\(20 + 4 = 24\\), which makes a bigger pile instead of sharing it out. Sharing is \\(20 ÷ 4 = 5\\).",
        "misconceptionId": "G6-FRACQTY:w4-C"
      },
      {
        "text": "\\(5\\) marbles",
        "correct": true,
        "feedback": "Correct. Equal sharing is division: \\(20 ÷ 4 = 5\\) marbles each."
      }
    ],
    "retryHint": "Sharing equally into groups uses one operation; pick it, then check by multiplying your answer back by the number of groups.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACOPS:w4-A",
        "description": "Chose \\(80\\) marbles",
        "rootCause": "Wrong Operation on the Numerators — Multiplied the \\(20\\) by the \\(4\\) children: \\(20 × 4 = 80\\), but sharing equally splits the marbles up and cannot make more of them.",
        "remediation": "Sharing is \\(20 ÷ 4 = 5\\)."
      },
      {
        "misconceptionId": "G6-FRACQTY:w4-B",
        "description": "Chose \\(16\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Subtracted the \\(4\\) children from the \\(20\\) marbles: \\(20 − 4 = 16\\), which takes marbles away instead of sharing them equally.",
        "remediation": "Sharing is \\(20 ÷ 4 = 5\\)."
      },
      {
        "misconceptionId": "G6-FRACQTY:w4-C",
        "description": "Chose \\(24\\) marbles",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the \\(4\\) children to the \\(20\\) marbles: \\(20 + 4 = 24\\), which makes a bigger pile instead of sharing it out.",
        "remediation": "Sharing is \\(20 ÷ 4 = 5\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "A bar has \\(11\\) equal parts; \\(7\\) are shaded. Which fraction?",
    "options": [
      {
        "text": "\\(\\frac{11}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{7}\\). Wrote the number of parts on top and the shaded parts below, but the shaded parts belong on top: \\(7\\) shaded of \\(11\\) equal parts is \\(\\frac{7}{11}\\).",
        "misconceptionId": "G6-FRACNAME:w5-A"
      },
      {
        "text": "\\(\\frac{7}{11}\\)",
        "correct": true,
        "feedback": "Correct. The \\(7\\) shaded parts go on top and all \\(11\\) equal parts go on the bottom: \\(\\frac{7}{11}\\)."
      },
      {
        "text": "\\(\\frac{4}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{11}\\). Counted the parts left unshaded, \\(11 − 7 = 4\\), instead of the \\(7\\) shaded ones; the shaded fraction is \\(\\frac{7}{11}\\).",
        "misconceptionId": "G6-WRONGOP:w5-C"
      },
      {
        "text": "\\(\\frac{7}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{4}\\). Compared the \\(7\\) shaded parts with the \\(4\\) unshaded parts \\((11 − 7 = 4)\\), but the bottom must count all \\(11\\) equal parts: \\(\\frac{7}{11}\\).",
        "misconceptionId": "G6-COMPARE:w5-D"
      }
    ],
    "retryHint": "Count every equal part first; that count is the bottom number.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACNAME:w5-A",
        "description": "Chose \\(\\frac{11}{7}\\)",
        "rootCause": "Numerator and Denominator Mixed Up (Naming a Fraction) — Wrote the number of parts on top and the shaded parts below, but the shaded parts belong on top: \\(7\\) shaded of \\(11\\) equal parts is \\(\\frac{7}{11}\\).",
        "remediation": "The bottom number counts all the equal parts of the whole; the top number counts the parts taken."
      },
      {
        "misconceptionId": "G6-WRONGOP:w5-C",
        "description": "Chose \\(\\frac{4}{11}\\)",
        "rootCause": "Wrong Operation Substituted — Counted the parts left unshaded, \\(11 − 7 = 4\\), instead of the \\(7\\) shaded ones; the shaded fraction is \\(\\frac{7}{11}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-COMPARE:w5-D",
        "description": "Chose \\(\\frac{7}{4}\\)",
        "rootCause": "Values Not Actually Compared — Compared the \\(7\\) shaded parts with the \\(4\\) unshaded parts \\((11 − 7 = 4)\\), but the bottom must count all \\(11\\) equal parts: \\(\\frac{7}{11}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Work out \\(\\frac{1}{3}\\) of \\(18\\).",
    "options": [
      {
        "text": "\\(54\\)",
        "correct": false,
        "feedback": "Chose \\(54\\). Multiplied \\(18\\) by \\(3\\), the denominator, instead of splitting \\(18\\) into \\(3\\) equal parts: \\(18 × 3 = 54\\), but \\(18 ÷ 3 = 6\\).",
        "misconceptionId": "G6-FRACQTY:w6-A"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Subtracted the numerator \\(1\\) from \\(18\\) instead of finding a third share: \\(18 − 1 = 17\\), but \\(18 ÷ 3 = 6\\).",
        "misconceptionId": "G6-WRONGOP:w6-B"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. One third means \\(18 ÷ 3 = 6\\)."
      },
      {
        "text": "\\(15\\)",
        "correct": false,
        "feedback": "Chose \\(15\\). Subtracted \\(3\\) from \\(18\\) instead of finding a third share: \\(18 − 3 = 15\\), but \\(18 ÷ 3 = 6\\).",
        "misconceptionId": "G6-FRACQTY:w6-D"
      }
    ],
    "retryHint": "Split \\(18\\) into \\(3\\) equal groups and count how many are in one group.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACQTY:w6-A",
        "description": "Chose \\(54\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Multiplied \\(18\\) by \\(3\\), the denominator, instead of splitting \\(18\\) into \\(3\\) equal parts: \\(18 × 3 = 54\\), but \\(18 ÷ 3 = 6\\).",
        "remediation": "To find 3/4 of 36, share 36 into 4 equal groups (9 each) and take 3 of them (27). To find the whole from a part, find one part first."
      },
      {
        "misconceptionId": "G6-WRONGOP:w6-B",
        "description": "Chose \\(17\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the numerator \\(1\\) from \\(18\\) instead of finding a third share: \\(18 − 1 = 17\\), but \\(18 ÷ 3 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-FRACQTY:w6-D",
        "description": "Chose \\(15\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Subtracted \\(3\\) from \\(18\\) instead of finding a third share: \\(18 − 3 = 15\\), but \\(18 ÷ 3 = 6\\).",
        "remediation": "To find 3/4 of 36, share 36 into 4 equal groups (9 each) and take 3 of them (27). To find the whole from a part, find one part first."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "\\(2\\) wholes, each cut into \\(7\\) equal parts. How many parts?",
    "options": [
      {
        "text": "\\(9\\) parts",
        "correct": false,
        "feedback": "Chose \\(9\\) parts. Added the \\(2\\) wholes and the \\(7\\) parts, \\(2 + 7 = 9\\), which does not count the parts in each whole. Each whole has \\(7\\) parts, so \\(2\\) wholes have \\(2 × 7 = 14\\).",
        "misconceptionId": "G6-COUNT:w7-A"
      },
      {
        "text": "\\(7\\) parts",
        "correct": false,
        "feedback": "Chose \\(7\\) parts. Counted the parts in one whole only, and missed the second whole. \\(2\\) wholes have \\(2 × 7 = 14\\) parts.",
        "misconceptionId": "G6-INCOMPLETE:w7-B"
      },
      {
        "text": "\\(27\\) parts",
        "correct": false,
        "feedback": "Chose \\(27\\) parts. Joined the digits \\(2\\) and \\(7\\) into \\(27\\), which is not a count of parts. Each whole has \\(7\\) parts, so \\(2\\) wholes have \\(2 × 7 = 14\\).",
        "misconceptionId": "G6-FRACMIX:w7-C"
      },
      {
        "text": "\\(14\\) parts",
        "correct": true,
        "feedback": "Correct. \\(2 × 7 = 14\\) parts."
      }
    ],
    "retryHint": "Count the parts in one whole, then count how many wholes there are.",
    "backward": "No Stage 6 objective covers naming the parts of a fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:w7-A",
        "description": "Chose \\(9\\) parts",
        "rootCause": "Counting Off-By-One — Added the \\(2\\) wholes and the \\(7\\) parts, \\(2 + 7 = 9\\), which does not count the parts in each whole.",
        "remediation": "Each whole has \\(7\\) parts, so \\(2\\) wholes have \\(2 × 7 = 14\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w7-B",
        "description": "Chose \\(7\\) parts",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted the parts in one whole only, and missed the second whole.",
        "remediation": "\\(2\\) wholes have \\(2 × 7 = 14\\) parts."
      },
      {
        "misconceptionId": "G6-FRACMIX:w7-C",
        "description": "Chose \\(27\\) parts",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Joined the digits \\(2\\) and \\(7\\) into \\(27\\), which is not a count of parts.",
        "remediation": "Each whole has \\(7\\) parts, so \\(2\\) wholes have \\(2 × 7 = 14\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Start at \\(\\frac{5}{9}\\). Step back \\(4\\) ninths. Where are you?",
    "options": [
      {
        "text": "\\(\\frac{1}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(5\\) ninths take away \\(4\\) ninths leaves \\(1\\) ninth: \\(\\frac{5}{9} − \\frac{4}{9} = \\frac{1}{9}\\)."
      },
      {
        "text": "\\(\\frac{9}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{9}\\). Added \\(4\\) ninths to \\(\\frac{5}{9}\\) instead of stepping back, so \\(\\frac{5}{9} + \\frac{4}{9} = \\frac{9}{9}\\). Stepping back takes away: \\(5 − 4 = 1\\), giving \\(\\frac{1}{9}\\).",
        "misconceptionId": "G6-WRONGOP:w8-B"
      },
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\). Counted \\(4\\) ninths from zero and ignored the starting point \\(\\frac{5}{9}\\). Stepping back \\(4\\) from \\(5\\) ninths leaves \\(5 − 4 = 1\\) ninth, so \\(\\frac{1}{9}\\).",
        "misconceptionId": "G6-FRACQTY:w8-C"
      },
      {
        "text": "\\(\\frac{1}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{18}\\). Took \\(4\\) from \\(5\\) on the top, \\(5 − 4 = 1\\), but added the bottoms, \\(9 + 9 = 18\\). The parts stay ninths, so the answer is \\(\\frac{1}{9}\\).",
        "misconceptionId": "G6-FRACQTY:w8-D"
      }
    ],
    "retryHint": "Say the start as \"\\(5\\) ninths\" and take \\(4\\) of them away, one step at a time.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w8-B",
        "description": "Chose \\(\\frac{9}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(4\\) ninths to \\(\\frac{5}{9}\\) instead of stepping back, so \\(\\frac{5}{9} + \\frac{4}{9} = \\frac{9}{9}\\).",
        "remediation": "Stepping back takes away: \\(5 − 4 = 1\\), giving \\(\\frac{1}{9}\\)."
      },
      {
        "misconceptionId": "G6-FRACQTY:w8-C",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Counted \\(4\\) ninths from zero and ignored the starting point \\(\\frac{5}{9}\\).",
        "remediation": "Stepping back \\(4\\) from \\(5\\) ninths leaves \\(5 − 4 = 1\\) ninth, so \\(\\frac{1}{9}\\)."
      },
      {
        "misconceptionId": "G6-FRACQTY:w8-D",
        "description": "Chose \\(\\frac{1}{18}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took \\(4\\) from \\(5\\) on the top, \\(5 − 4 = 1\\), but added the bottoms, \\(9 + 9 = 18\\).",
        "remediation": "The parts stay ninths, so the answer is \\(\\frac{1}{9}\\)."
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
    "question": "A bar has \\(7\\) equal parts, \\(4\\) shaded. Which fraction is shaded?",
    "options": [
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{7}\\). Counted the unshaded parts, \\(7 − 4 = 3\\), and wrote them over \\(7\\). That names the part that is not shaded. The shaded part is \\(4\\) of the \\(7\\), so \\(\\frac{4}{7}\\).",
        "misconceptionId": "G6-FRACWHOLE:d1-A"
      },
      {
        "text": "\\(\\frac{4}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) shaded parts out of \\(7\\) equal parts is \\(\\frac{4}{7}\\)."
      },
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). Wrote the shaded parts over the unshaded parts, \\(4\\) over \\(7 − 4 = 3\\), which compares two groups of parts. The bottom number must count all \\(7\\) equal parts: \\(\\frac{4}{7}\\).",
        "misconceptionId": "G6-FRACWHOLE:d1-C"
      },
      {
        "text": "\\(\\frac{7}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{4}\\). Put the number of equal parts on top and the shaded parts on the bottom, which turns the fraction upside down. \\(4\\) shaded of \\(7\\) parts is \\(\\frac{4}{7}\\).",
        "misconceptionId": "G6-FRACNAME:d1-D"
      }
    ],
    "backward": "No Stage 6 objective covers naming the parts of a fraction; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACWHOLE:d1-A",
        "description": "Chose \\(\\frac{3}{7}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Counted the unshaded parts, \\(7 − 4 = 3\\), and wrote them over \\(7\\).",
        "remediation": "That names the part that is not shaded. The shaded part is \\(4\\) of the \\(7\\), so \\(\\frac{4}{7}\\)."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:d1-C",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Wrote the shaded parts over the unshaded parts, \\(4\\) over \\(7 − 4 = 3\\), which compares two groups of parts.",
        "remediation": "The bottom number must count all \\(7\\) equal parts: \\(\\frac{4}{7}\\)."
      },
      {
        "misconceptionId": "G6-FRACNAME:d1-D",
        "description": "Chose \\(\\frac{7}{4}\\)",
        "rootCause": "Numerator and Denominator Mixed Up (Naming a Fraction) — Put the number of equal parts on top and the shaded parts on the bottom, which turns the fraction upside down.",
        "remediation": "\\(4\\) shaded of \\(7\\) parts is \\(\\frac{4}{7}\\)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Work out \\(\\frac{5}{9} + \\frac{2}{9}\\).",
    "options": [
      {
        "text": "\\(\\frac{7}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{18}\\). Added the tops, \\(5 + 2 = 7\\), and the bottoms, \\(9 + 9 = 18\\). The parts stay ninths, so the bottom stays \\(9\\): \\(\\frac{5}{9} + \\frac{2}{9} = \\frac{7}{9}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d2-A"
      },
      {
        "text": "\\(\\frac{10}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{9}\\). Multiplied the tops, \\(5 × 2 = 10\\), instead of adding them. Adding gives \\(5 + 2 = 7\\), so \\(\\frac{5}{9} + \\frac{2}{9} = \\frac{7}{9}\\).",
        "misconceptionId": "G6-OPSWAP:d2-B"
      },
      {
        "text": "\\(\\frac{3}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{9}\\). Subtracted the tops, \\(5 − 2 = 3\\), instead of adding them. Adding gives \\(5 + 2 = 7\\), so \\(\\frac{5}{9} + \\frac{2}{9} = \\frac{7}{9}\\).",
        "misconceptionId": "G6-OPSWAP:d2-C"
      },
      {
        "text": "\\(\\frac{7}{9}\\)",
        "correct": true,
        "feedback": "Correct. The parts are all ninths, so add the tops and keep the \\(9\\): \\(5 + 2 = 7\\), so \\(\\frac{5}{9} + \\frac{2}{9} = \\frac{7}{9}\\). (bw: no Stage 6 objective covers adding or subtracting fractions with the same denominator; this is a declared extension)"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:d2-A",
        "description": "Chose \\(\\frac{7}{18}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops, \\(5 + 2 = 7\\), and the bottoms, \\(9 + 9 = 18\\).",
        "remediation": "The parts stay ninths, so the bottom stays \\(9\\): \\(\\frac{5}{9} + \\frac{2}{9} = \\frac{7}{9}\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d2-B",
        "description": "Chose \\(\\frac{10}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the tops, \\(5 × 2 = 10\\), instead of adding them.",
        "remediation": "Adding gives \\(5 + 2 = 7\\), so \\(\\frac{5}{9} + \\frac{2}{9} = \\frac{7}{9}\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d2-C",
        "description": "Chose \\(\\frac{3}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the tops, \\(5 − 2 = 3\\), instead of adding them.",
        "remediation": "Adding gives \\(5 + 2 = 7\\), so \\(\\frac{5}{9} + \\frac{2}{9} = \\frac{7}{9}\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Find the missing numerator (top number): \\(\\frac{2}{3}\\) = \\(\\frac{\\square}{12}\\)",
    "options": [
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). Added to the top the \\(9\\) that the bottom grew by \\((12 − 3 = 9)\\): \\(2 + 9 = 11\\). The bottom was multiplied \\((3 × 4 = 12)\\), so the top needs \\(2 × 4 = 8\\).",
        "misconceptionId": "G6-OTHER:d3-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Copied the top across and changed only the bottom, but both must be multiplied: \\(2 × 4 = 8\\).",
        "misconceptionId": "G6-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(3 × 4 = 12\\), so multiply the top by \\(4\\) as well: \\(2 × 4 = 8\\), so \\(\\frac{2}{3} = \\frac{8}{12}\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Multiplied the top by \\(3\\), the old bottom, instead of by \\(4\\): \\(2 × 3 = 6\\). The bottom was multiplied by \\(4\\) \\((3 × 4 = 12)\\), so the top is \\(2 × 4 = 8\\).",
        "misconceptionId": "G6-WRONGOP:d3-D"
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d3-A",
        "description": "Chose \\(11\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added to the top the \\(9\\) that the bottom grew by \\((12 − 3 = 9)\\): \\(2 + 9 = 11\\).",
        "remediation": "The bottom was multiplied \\((3 × 4 = 12)\\), so the top needs \\(2 × 4 = 8\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d3-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Copied the top across and changed only the bottom, but both must be multiplied: \\(2 × 4 = 8\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-WRONGOP:d3-D",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the top by \\(3\\), the old bottom, instead of by \\(4\\): \\(2 × 3 = 6\\).",
        "remediation": "The bottom was multiplied by \\(4\\) \\((3 × 4 = 12)\\), so the top is \\(2 × 4 = 8\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "How many kg is \\(\\frac{3}{5}\\) of \\(30\\) kg of rice?",
    "options": [
      {
        "text": "\\(18\\) kg of rice",
        "correct": true,
        "feedback": "Correct. \\(30 ÷ 5 = 6\\) kg is one fifth, then \\(6 × 3 = 18\\) kg."
      },
      {
        "text": "\\(10\\) kg of rice",
        "correct": false,
        "feedback": "Chose \\(10\\) kg of rice. Divided the \\(30\\) kg by the numerator \\(3\\): \\(30 ÷ 3 = 10\\) kg, which is \\(\\frac{1}{3}\\) of the rice, not \\(\\frac{1}{5}\\). The denominator sets the share: \\(30 ÷ 5 = 6\\), then \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-FRACPART:d4-B"
      },
      {
        "text": "\\(6\\) kg of rice",
        "correct": false,
        "feedback": "Chose \\(6\\) kg of rice. Divided the \\(30\\) kg by the denominator \\(5\\): \\(30 ÷ 5 = 6\\) kg and stopped, but \\(6\\) kg is only \\(\\frac{1}{5}\\) of the rice and the question asks for \\(3\\) fifths. \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-WRONGQ:d4-C"
      },
      {
        "text": "\\(12\\) kg of rice",
        "correct": false,
        "feedback": "Chose \\(12\\) kg of rice. Took \\(2\\) shares of \\(6\\) kg: \\(6 × 2 = 12\\), using the \\(2\\) parts left over instead of the \\(3\\) asked for. \\(6 × 3 = 18\\).",
        "misconceptionId": "G6-WRONGOP:d4-D"
      }
    ],
    "backward": "Finding a fraction of a quantity, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACPART:d4-B",
        "description": "Chose \\(10\\) kg of rice",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Divided the \\(30\\) kg by the numerator \\(3\\): \\(30 ÷ 3 = 10\\) kg, which is \\(\\frac{1}{3}\\) of the rice, not \\(\\frac{1}{5}\\).",
        "remediation": "The denominator sets the share: \\(30 ÷ 5 = 6\\), then \\(6 × 3 = 18\\)."
      },
      {
        "misconceptionId": "G6-WRONGQ:d4-C",
        "description": "Chose \\(6\\) kg of rice",
        "rootCause": "Wrong Value Reported — Divided the \\(30\\) kg by the denominator \\(5\\): \\(30 ÷ 5 = 6\\) kg and stopped, but \\(6\\) kg is only \\(\\frac{1}{5}\\) of the rice and the question asks for \\(3\\) fifths.",
        "remediation": "\\(6 × 3 = 18\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d4-D",
        "description": "Chose \\(12\\) kg of rice",
        "rootCause": "Wrong Operation Substituted — Took \\(2\\) shares of \\(6\\) kg: \\(6 × 2 = 12\\), using the \\(2\\) parts left over instead of the \\(3\\) asked for.",
        "remediation": "\\(6 × 3 = 18\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which sign makes this true? \\(\\frac{5}{8}\\) ☐ \\(\\frac{3}{8}\\)",
    "options": [
      {
        "text": "\\(&lt;\\)",
        "correct": false,
        "feedback": "Chose \\(&lt;\\). Read the sign the wrong way round and called \\(\\frac{5}{8}\\) the smaller; with equal bottoms the bigger top is the bigger fraction: \\(5 &gt; 3\\), so \\(\\frac{5}{8} &gt; \\frac{3}{8}\\).",
        "misconceptionId": "G6-COMPARE:d5-A"
      },
      {
        "text": "\\(≤\\)",
        "correct": false,
        "feedback": "Chose \\(≤\\). Took \\(≤\\) to mean \"bigger or equal\" and used it for the larger fraction, but \\(≤\\) means \"less than or equal\", and \\(\\frac{5}{8} &gt; \\frac{3}{8}\\).",
        "misconceptionId": "G6-COMPARE:d5-B"
      },
      {
        "text": "=",
        "correct": false,
        "feedback": "Chose =. Matched the bottoms, both \\(8\\), and called the fractions equal, but the tops differ: \\(5 &gt; 3\\), so \\(\\frac{5}{8} &gt; \\frac{3}{8}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d5-C"
      },
      {
        "text": "\\(&gt;\\)",
        "correct": true,
        "feedback": "Correct. Same bottoms, so compare the tops: \\(5 &gt; 3\\), so \\(\\frac{5}{8} &gt; \\frac{3}{8}\\)."
      }
    ],
    "backward": "Comparing fractions with the same or related denominators, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d5-A",
        "description": "Chose \\(&lt;\\)",
        "rootCause": "Values Not Actually Compared — Read the sign the wrong way round and called \\(\\frac{5}{8}\\) the smaller; with equal bottoms the bigger top is the bigger fraction: \\(5 &gt; 3\\), so \\(\\frac{5}{8} &gt; \\frac{3}{8}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:d5-B",
        "description": "Chose \\(≤\\)",
        "rootCause": "Values Not Actually Compared — Took \\(≤\\) to mean \"bigger or equal\" and used it for the larger fraction, but \\(≤\\) means \"less than or equal\", and \\(\\frac{5}{8} &gt; \\frac{3}{8}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d5-C",
        "description": "Chose =",
        "rootCause": "Denominators Added Like Numerators — Matched the bottoms, both \\(8\\), and called the fractions equal, but the tops differ: \\(5 &gt; 3\\), so \\(\\frac{5}{8} &gt; \\frac{3}{8}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which list holds every fraction with denominator \\(4\\) between \\(0\\) and \\(1\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\), \\(\\frac{2}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\), \\(\\frac{2}{4}\\). Counted quarters up to \\(\\frac{2}{4}\\), the halfway mark, and stopped there, so \\(\\frac{3}{4}\\) is missing.",
        "misconceptionId": "G6-FRACLINE:d6-A"
      },
      {
        "text": "\\(\\frac{1}{4}\\), \\(\\frac{2}{4}\\), \\(\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. Count the quarters from \\(\\frac{1}{4}\\) up to just below \\(\\frac{4}{4}\\): \\(\\frac{1}{4}\\), \\(\\frac{2}{4}\\), \\(\\frac{3}{4}\\)."
      },
      {
        "text": "\\(\\frac{1}{4}\\), \\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\), \\(\\frac{3}{4}\\). Left out \\(\\frac{2}{4}\\) because \\(\\frac{2}{4} = \\frac{1}{2}\\) looks like a different fraction, but it still has denominator \\(4\\).",
        "misconceptionId": "G6-INCOMPLETE:d6-C"
      },
      {
        "text": "\\(\\frac{1}{4}\\), \\(\\frac{2}{4}\\), \\(\\frac{3}{4}\\), \\(\\frac{4}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\), \\(\\frac{2}{4}\\), \\(\\frac{3}{4}\\), \\(\\frac{4}{4}\\). Counted on to \\(\\frac{4}{4}\\), but \\(\\frac{4}{4} = 1\\) and \\(1\\) is not between \\(0\\) and \\(1\\).",
        "misconceptionId": "G6-COUNT:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACLINE:d6-A",
        "description": "Chose \\(\\frac{1}{4}\\), \\(\\frac{2}{4}\\)",
        "rootCause": "Number Line Steps Miscounted — Counted quarters up to \\(\\frac{2}{4}\\), the halfway mark, and stopped there, so \\(\\frac{3}{4}\\) is missing.",
        "remediation": "Count the equal steps (the spaces), not the marks, from the 0 end; work out what one step is worth before counting."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d6-C",
        "description": "Chose \\(\\frac{1}{4}\\), \\(\\frac{3}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out \\(\\frac{2}{4}\\) because \\(\\frac{2}{4} = \\frac{1}{2}\\) looks like a different fraction, but it still has denominator \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COUNT:d6-D",
        "description": "Chose \\(\\frac{1}{4}\\), \\(\\frac{2}{4}\\), \\(\\frac{3}{4}\\), \\(\\frac{4}{4}\\)",
        "rootCause": "Counting Off-By-One — Counted on to \\(\\frac{4}{4}\\), but \\(\\frac{4}{4} = 1\\) and \\(1\\) is not between \\(0\\) and \\(1\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "In \\(\\frac{7}{9}\\), which number counts the equal parts taken?",
    "options": [
      {
        "text": "\\(7\\)",
        "correct": true,
        "feedback": "Correct. In \\(\\frac{7}{9}\\) the top number, \\(7\\) (the numerator), counts the equal parts taken; the bottom number, \\(9\\) (the denominator), counts the equal parts in the whole."
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Subtracted the two numbers, \\(9 − 7 = 2\\), which counts the parts not taken. The parts taken are counted by the top number, \\(7\\).",
        "misconceptionId": "G6-COUNT:d7-B"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Picked the bottom number, which counts all the equal parts in the whole, not the parts taken. The parts taken are counted by the top number, \\(7\\).",
        "misconceptionId": "G6-FRACNAME:d7-C"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Added the top and bottom numbers, \\(7 + 9 = 16\\), which counts nothing in the bar. The parts taken are counted by the top number, \\(7\\).",
        "misconceptionId": "G6-FRACQTY:d7-D"
      }
    ],
    "backward": "No Stage 6 objective covers what each number of a fraction means; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d7-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Counting Off-By-One — Subtracted the two numbers, \\(9 − 7 = 2\\), which counts the parts not taken.",
        "remediation": "The parts taken are counted by the top number, \\(7\\)."
      },
      {
        "misconceptionId": "G6-FRACNAME:d7-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Numerator and Denominator Mixed Up (Naming a Fraction) — Picked the bottom number, which counts all the equal parts in the whole, not the parts taken.",
        "remediation": "The parts taken are counted by the top number, \\(7\\)."
      },
      {
        "misconceptionId": "G6-FRACQTY:d7-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Added the top and bottom numbers, \\(7 + 9 = 16\\), which counts nothing in the bar.",
        "remediation": "The parts taken are counted by the top number, \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Work out \\(\\frac{8}{9} − \\frac{3}{9}\\).",
    "options": [
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6}\\). Subtracted \\(3\\) from the top and from the bottom, \\(8 − 3 = 5\\) and \\(9 − 3 = 6\\). The parts are still ninths, so only the tops change: \\(8 − 3 = 5\\), giving \\(\\frac{5}{9}\\).",
        "misconceptionId": "G6-FRACQTY:d8-A"
      },
      {
        "text": "\\(\\frac{11}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{9}\\). Added the tops, \\(8 + 3 = 11\\), when the sign says to take away. Taking away gives \\(8 − 3 = 5\\), so \\(\\frac{5}{9}\\).",
        "misconceptionId": "G6-FRACOPS:d8-B"
      },
      {
        "text": "\\(\\frac{5}{9}\\)",
        "correct": true,
        "feedback": "Correct. The parts are all ninths, so subtract the tops and keep the \\(9\\): \\(8 − 3 = 5\\), so \\(\\frac{8}{9} − \\frac{3}{9} = \\frac{5}{9}\\). (bw: no Stage 6 objective covers adding or subtracting fractions with the same denominator; this is a declared extension)"
      },
      {
        "text": "\\(\\frac{5}{18}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{18}\\). Subtracted the tops, \\(8 − 3 = 5\\), but added the bottoms, \\(9 + 9 = 18\\). The size of the parts does not change, so the bottom stays \\(9\\): \\(\\frac{5}{9}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d8-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACQTY:d8-A",
        "description": "Chose \\(\\frac{5}{6}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Subtracted \\(3\\) from the top and from the bottom, \\(8 − 3 = 5\\) and \\(9 − 3 = 6\\).",
        "remediation": "The parts are still ninths, so only the tops change: \\(8 − 3 = 5\\), giving \\(\\frac{5}{9}\\)."
      },
      {
        "misconceptionId": "G6-FRACOPS:d8-B",
        "description": "Chose \\(\\frac{11}{9}\\)",
        "rootCause": "Wrong Operation on the Numerators — Added the tops, \\(8 + 3 = 11\\), when the sign says to take away.",
        "remediation": "Taking away gives \\(8 − 3 = 5\\), so \\(\\frac{5}{9}\\)."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d8-D",
        "description": "Chose \\(\\frac{5}{18}\\)",
        "rootCause": "Denominators Added Like Numerators — Subtracted the tops, \\(8 − 3 = 5\\), but added the bottoms, \\(9 + 9 = 18\\).",
        "remediation": "The size of the parts does not change, so the bottom stays \\(9\\): \\(\\frac{5}{9}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which fraction equals \\(\\frac{3}{4}\\)?",
    "options": [
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\). Added \\(1\\) to the top and the bottom: \\(3 + 1 = 4\\) and \\(4 + 1 = 5\\). Adding changes the size; multiplying both by \\(3\\) keeps it: \\(3 × 3 = 9\\) and \\(4 × 3 = 12\\).",
        "misconceptionId": "G6-EQUIV:d9-A"
      },
      {
        "text": "\\(\\frac{3}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{12}\\). Multiplied only the bottom by \\(3\\) \\((4 × 3 = 12)\\) and left the top as \\(3\\). Both must be multiplied: \\(3 × 3 = 9\\), so \\(\\frac{9}{12}\\).",
        "misconceptionId": "G6-EQUIV:d9-B"
      },
      {
        "text": "\\(\\frac{9}{12}\\)",
        "correct": true,
        "feedback": "Correct. Multiply the top and the bottom by \\(3\\): \\(3 × 3 = 9\\) and \\(4 × 3 = 12\\), so \\(\\frac{3}{4} = \\frac{9}{12}\\)."
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Took \\(1\\) from the top and the bottom: \\(3 − 1 = 2\\) and \\(4 − 1 = 3\\). Taking away changes the size; multiply both by \\(3\\) instead: \\(3 × 3 = 9\\) and \\(4 × 3 = 12\\).",
        "misconceptionId": "G6-FRACQTY:d9-D"
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EQUIV:d9-A",
        "description": "Chose \\(\\frac{4}{5}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(1\\) to the top and the bottom: \\(3 + 1 = 4\\) and \\(4 + 1 = 5\\).",
        "remediation": "Adding changes the size; multiplying both by \\(3\\) keeps it: \\(3 × 3 = 9\\) and \\(4 × 3 = 12\\)."
      },
      {
        "misconceptionId": "G6-EQUIV:d9-B",
        "description": "Chose \\(\\frac{3}{12}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Multiplied only the bottom by \\(3\\) \\((4 × 3 = 12)\\) and left the top as \\(3\\).",
        "remediation": "Both must be multiplied: \\(3 × 3 = 9\\), so \\(\\frac{9}{12}\\)."
      },
      {
        "misconceptionId": "G6-FRACQTY:d9-D",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Took \\(1\\) from the top and the bottom: \\(3 − 1 = 2\\) and \\(4 − 1 = 3\\).",
        "remediation": "Taking away changes the size; multiply both by \\(3\\) instead: \\(3 × 3 = 9\\) and \\(4 × 3 = 12\\)."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Dividing by \\(\\frac{10}{11}\\) equals multiplying by which fraction?",
    "options": [
      {
        "text": "\\(\\frac{10}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{11}\\). Changed the ÷ to × and kept the divisor as it was, but the divisor must be turned upside down as well. Turned over, \\(\\frac{10}{11}\\) becomes \\(\\frac{11}{10}\\).",
        "misconceptionId": "G6-FRACFLIP:d10-A"
      },
      {
        "text": "\\(\\frac{1}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{10}\\). Put \\(1\\) over the numerator \\(10\\), as if only the \\(10\\) were being flipped, but the whole fraction is turned upside down. Flipping \\(\\frac{10}{11}\\) gives \\(\\frac{11}{10}\\).",
        "misconceptionId": "G6-MIXED:d10-B"
      },
      {
        "text": "\\(\\frac{1}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{11}\\). Subtracted \\(\\frac{10}{11}\\) from \\(1\\): \\(1 − \\frac{10}{11} = \\frac{1}{11}\\), which is the part left to make a whole, not the flipped fraction. Flipping \\(\\frac{10}{11}\\) gives \\(\\frac{11}{10}\\).",
        "misconceptionId": "G6-FRACFLIP:d10-C"
      },
      {
        "text": "\\(\\frac{11}{10}\\)",
        "correct": true,
        "feedback": "Correct. Turn \\(\\frac{10}{11}\\) upside down to get \\(\\frac{11}{10}\\), its reciprocal: \\(\\frac{10}{11} × \\frac{11}{10} = 1\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACFLIP:d10-A",
        "description": "Chose \\(\\frac{10}{11}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Changed the ÷ to × and kept the divisor as it was, but the divisor must be turned upside down as well.",
        "remediation": "Turned over, \\(\\frac{10}{11}\\) becomes \\(\\frac{11}{10}\\)."
      },
      {
        "misconceptionId": "G6-MIXED:d10-B",
        "description": "Chose \\(\\frac{1}{10}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Put \\(1\\) over the numerator \\(10\\), as if only the \\(10\\) were being flipped, but the whole fraction is turned upside down.",
        "remediation": "Flipping \\(\\frac{10}{11}\\) gives \\(\\frac{11}{10}\\)."
      },
      {
        "misconceptionId": "G6-FRACFLIP:d10-C",
        "description": "Chose \\(\\frac{1}{11}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Subtracted \\(\\frac{10}{11}\\) from \\(1\\): \\(1 − \\frac{10}{11} = \\frac{1}{11}\\), which is the part left to make a whole, not the flipped fraction.",
        "remediation": "Flipping \\(\\frac{10}{11}\\) gives \\(\\frac{11}{10}\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which sign makes this true? \\(\\frac{4}{9}\\) ☐ \\(\\frac{7}{9}\\)",
    "options": [
      {
        "text": "\\(&gt;\\)",
        "correct": false,
        "feedback": "Chose \\(&gt;\\). Turned the sign round and called \\(\\frac{4}{9}\\) the bigger; the bigger top makes the bigger fraction, and \\(4 &lt; 7\\), so \\(\\frac{4}{9} &lt; \\frac{7}{9}\\).",
        "misconceptionId": "G6-COMPARE:d11-A"
      },
      {
        "text": "\\(&lt;\\)",
        "correct": true,
        "feedback": "Correct. Same bottoms, so compare the tops: \\(4 &lt; 7\\), so \\(\\frac{4}{9} &lt; \\frac{7}{9}\\)."
      },
      {
        "text": "=",
        "correct": false,
        "feedback": "Chose =. Matched the bottoms, both \\(9\\), and called the fractions equal, but the tops differ: \\(4 &lt; 7\\), so \\(\\frac{4}{9} &lt; \\frac{7}{9}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d11-C"
      },
      {
        "text": "\\(≥\\)",
        "correct": false,
        "feedback": "Chose \\(≥\\). Took \\(≥\\) to mean \"smaller or equal\" and used it for the smaller fraction, but \\(≥\\) means \"greater than or equal\", and \\(\\frac{4}{9} &lt; \\frac{7}{9}\\).",
        "misconceptionId": "G6-COMPARE:d11-D"
      }
    ],
    "backward": "Comparing fractions with the same or related denominators, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d11-A",
        "description": "Chose \\(&gt;\\)",
        "rootCause": "Values Not Actually Compared — Turned the sign round and called \\(\\frac{4}{9}\\) the bigger; the bigger top makes the bigger fraction, and \\(4 &lt; 7\\), so \\(\\frac{4}{9} &lt; \\frac{7}{9}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-FRACBOTTOMS:d11-C",
        "description": "Chose =",
        "rootCause": "Denominators Added Like Numerators — Matched the bottoms, both \\(9\\), and called the fractions equal, but the tops differ: \\(4 &lt; 7\\), so \\(\\frac{4}{9} &lt; \\frac{7}{9}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-COMPARE:d11-D",
        "description": "Chose \\(≥\\)",
        "rootCause": "Values Not Actually Compared — Took \\(≥\\) to mean \"smaller or equal\" and used it for the smaller fraction, but \\(≥\\) means \"greater than or equal\", and \\(\\frac{4}{9} &lt; \\frac{7}{9}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is the easiest correct way to work out \\(\\frac{3}{8} × 4\\)?",
    "options": [
      {
        "text": "Cancel the \\(4\\) with the \\(8\\): \\(\\frac{3}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) and \\(8\\) share the factor \\(4\\), so cancel it: \\(\\frac{3}{8} × 4 = \\frac{3}{2}\\)."
      },
      {
        "text": "Multiply \\(8\\) by \\(4\\): \\(\\frac{3}{32}\\)",
        "correct": false,
        "feedback": "Chose Multiply \\(8\\) by \\(4\\): \\(\\frac{3}{32}\\). Multiplied the denominator by the whole number, which makes the parts smaller instead of taking \\(4\\) lots: \\(\\frac{3}{8} × 4 = \\frac{12}{8}\\), not \\(\\frac{3}{32}\\).",
        "misconceptionId": "G6-WRONGOP:d12-B"
      },
      {
        "text": "Multiply \\(3\\) and \\(8\\) by \\(4\\): \\(\\frac{12}{32}\\)",
        "correct": false,
        "feedback": "Chose Multiply \\(3\\) and \\(8\\) by \\(4\\): \\(\\frac{12}{32}\\). Multiplied the whole number into the numerator and the denominator, which leaves the value unchanged: \\(\\frac{12}{32} = \\frac{3}{8}\\), but \\(\\frac{3}{8} × 4 = \\frac{3}{2}\\).",
        "misconceptionId": "G6-FRACMULT:d12-C"
      },
      {
        "text": "Add \\(4\\) to the \\(3\\): \\(\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose Add \\(4\\) to the \\(3\\): \\(\\frac{7}{8}\\). Added \\(4\\) to the numerator as if \\(4\\) were more eighths, but multiplying by \\(4\\) means \\(4\\) lots of \\(\\frac{3}{8}\\): \\(\\frac{3}{8} × 4 = \\frac{3}{2}\\).",
        "misconceptionId": "G6-EQUIV:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d12-B",
        "description": "Chose Multiply \\(8\\) by \\(4\\): \\(\\frac{3}{32}\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the denominator by the whole number, which makes the parts smaller instead of taking \\(4\\) lots: \\(\\frac{3}{8} × 4 = \\frac{12}{8}\\), not \\(\\frac{3}{32}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-FRACMULT:d12-C",
        "description": "Chose Multiply \\(3\\) and \\(8\\) by \\(4\\): \\(\\frac{12}{32}\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Multiplied the whole number into the numerator and the denominator, which leaves the value unchanged: \\(\\frac{12}{32} = \\frac{3}{8}\\), but \\(\\frac{3}{8} × 4 = \\frac{3}{2}\\).",
        "remediation": "Multiply top by top and bottom by bottom, cancelling a top with a bottom first. Multiplying by a proper fraction makes a number smaller."
      },
      {
        "misconceptionId": "G6-EQUIV:d12-D",
        "description": "Chose Add \\(4\\) to the \\(3\\): \\(\\frac{7}{8}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(4\\) to the numerator as if \\(4\\) were more eighths, but multiplying by \\(4\\) means \\(4\\) lots of \\(\\frac{3}{8}\\): \\(\\frac{3}{8} × 4 = \\frac{3}{2}\\).",
        "remediation": "An equivalent fraction multiplies (or divides) the top and the bottom by the same number: 2/5 = 4/10. Adding to both changes the amount."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Which fraction is improper (\\(1\\) whole or more)?",
    "options": [
      {
        "text": "\\(\\frac{10}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{11}\\). Compared the top numbers and picked the biggest, \\(10\\), but \\(10\\) of \\(11\\) equal parts is less than \\(1\\) whole: \\(\\frac{10}{11} &lt; 1\\). The improper fraction is \\(\\frac{9}{7}\\).",
        "misconceptionId": "G6-COMPAREFRAC:d13-A"
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{12}\\). Compared the bottom numbers and picked the biggest, \\(12\\), but \\(5\\) of \\(12\\) equal parts is less than \\(1\\) whole: \\(\\frac{5}{12} &lt; 1\\). The improper fraction is \\(\\frac{9}{7}\\).",
        "misconceptionId": "G6-COMPAREFRAC:d13-B"
      },
      {
        "text": "\\(\\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{7}\\). Took \\(\\frac{6}{7}\\) as improper because it is close to \\(1\\) whole, but \\(6\\) of \\(7\\) equal parts is still less than a whole: \\(\\frac{6}{7} &lt; 1\\). The improper fraction is \\(\\frac{9}{7}\\).",
        "misconceptionId": "G6-OTHER:d13-C"
      },
      {
        "text": "\\(\\frac{9}{7}\\)",
        "correct": true,
        "feedback": "Correct. \\(7\\) sevenths make \\(1\\) whole and \\(\\frac{9}{7}\\) has \\(9\\) sevenths, so \\(\\frac{9}{7} &gt; 1\\)."
      }
    ],
    "backward": "No Stage 6 objective covers sorting fractions into proper, improper and mixed; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPAREFRAC:d13-A",
        "description": "Chose \\(\\frac{10}{11}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared the top numbers and picked the biggest, \\(10\\), but \\(10\\) of \\(11\\) equal parts is less than \\(1\\) whole: \\(\\frac{10}{11} &lt; 1\\).",
        "remediation": "The improper fraction is \\(\\frac{9}{7}\\)."
      },
      {
        "misconceptionId": "G6-COMPAREFRAC:d13-B",
        "description": "Chose \\(\\frac{5}{12}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared the bottom numbers and picked the biggest, \\(12\\), but \\(5\\) of \\(12\\) equal parts is less than \\(1\\) whole: \\(\\frac{5}{12} &lt; 1\\).",
        "remediation": "The improper fraction is \\(\\frac{9}{7}\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d13-C",
        "description": "Chose \\(\\frac{6}{7}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(\\frac{6}{7}\\) as improper because it is close to \\(1\\) whole, but \\(6\\) of \\(7\\) equal parts is still less than a whole: \\(\\frac{6}{7} &lt; 1\\).",
        "remediation": "The improper fraction is \\(\\frac{9}{7}\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Work out \\(\\frac{7}{9} + \\frac{4}{9}\\) as a mixed number.",
    "options": [
      {
        "text": "\\(2\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{2}{9}\\). Added \\(\\frac{7}{9} + \\frac{4}{9} = \\frac{11}{9}\\), then rounded the quotient up to \\(2\\) wholes. \\(9\\) goes into \\(11\\) only once with \\(2\\) left, so \\(\\frac{11}{9} = 1\\frac{2}{9}\\).",
        "misconceptionId": "G6-MIXED:d14-A"
      },
      {
        "text": "\\(1\\frac{2}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{7}{9} + \\frac{4}{9} = \\frac{11}{9}\\), and \\(9\\) goes into \\(11\\) once with \\(2\\) left, so \\(\\frac{11}{9} = 1\\frac{2}{9}\\). (bw: no Stage 6 objective covers adding or subtracting fractions with the same denominator; this is a declared extension)"
      },
      {
        "text": "\\(1\\frac{2}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{2}{11}\\). Added \\(\\frac{7}{9} + \\frac{4}{9} = \\frac{11}{9}\\) and found \\(1\\) whole with \\(2\\) left, then wrote the \\(2\\) over \\(11\\), the top, instead of over \\(9\\). The parts are ninths, so \\(\\frac{11}{9} = 1\\frac{2}{9}\\).",
        "misconceptionId": "G6-FRACWHOLE:d14-C"
      },
      {
        "text": "\\(2\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{9}\\). Added \\(\\frac{7}{9} + \\frac{4}{9} = \\frac{11}{9}\\), then swapped the whole number and the remainder to get \\(2\\) wholes and \\(1\\) ninth. \\(9\\) goes into \\(11\\) once with \\(2\\) left, so \\(\\frac{11}{9} = 1\\frac{2}{9}\\).",
        "misconceptionId": "G6-MIXED:d14-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MIXED:d14-A",
        "description": "Chose \\(2\\frac{2}{9}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Added \\(\\frac{7}{9} + \\frac{4}{9} = \\frac{11}{9}\\), then rounded the quotient up to \\(2\\) wholes.",
        "remediation": "\\(9\\) goes into \\(11\\) only once with \\(2\\) left, so \\(\\frac{11}{9} = 1\\frac{2}{9}\\)."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:d14-C",
        "description": "Chose \\(1\\frac{2}{11}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Added \\(\\frac{7}{9} + \\frac{4}{9} = \\frac{11}{9}\\) and found \\(1\\) whole with \\(2\\) left, then wrote the \\(2\\) over \\(11\\), the top, instead of over \\(9\\).",
        "remediation": "The parts are ninths, so \\(\\frac{11}{9} = 1\\frac{2}{9}\\)."
      },
      {
        "misconceptionId": "G6-MIXED:d14-D",
        "description": "Chose \\(2\\frac{1}{9}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Added \\(\\frac{7}{9} + \\frac{4}{9} = \\frac{11}{9}\\), then swapped the whole number and the remainder to get \\(2\\) wholes and \\(1\\) ninth.",
        "remediation": "\\(9\\) goes into \\(11\\) once with \\(2\\) left, so \\(\\frac{11}{9} = 1\\frac{2}{9}\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which fraction is in lowest form (cannot be reduced)?",
    "options": [
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. The only factors of \\(5\\) are \\(1\\) and \\(5\\), and \\(5\\) does not divide \\(12\\), so no number above \\(1\\) divides both."
      },
      {
        "text": "\\(\\frac{10}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{12}\\). Judged by the numbers being close together and did not look for a factor, but \\(2\\) divides both: \\(10 ÷ 2 = 5\\) and \\(12 ÷ 2 = 6\\), so \\(\\frac{10}{12} = \\frac{5}{6}\\).",
        "misconceptionId": "G6-WRONGOP:d15-B"
      },
      {
        "text": "\\(\\frac{6}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{8}\\). Saw that \\(6\\) and \\(8\\) are different numbers and stopped, but both are even: \\(6 ÷ 2 = 3\\) and \\(8 ÷ 2 = 4\\), so \\(\\frac{6}{8} = \\frac{3}{4}\\).",
        "misconceptionId": "G6-FRACLOWEST:d15-C"
      },
      {
        "text": "\\(\\frac{6}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{9}\\). Tried \\(2\\) on the top and the bottom, found that \\(9\\) is odd, and stopped; but \\(3\\) divides both: \\(6 ÷ 3 = 2\\) and \\(9 ÷ 3 = 3\\), so \\(\\frac{6}{9} = \\frac{2}{3}\\).",
        "misconceptionId": "G6-WRONGOP:d15-D"
      }
    ],
    "backward": "Factors of two-digit numbers, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d15-B",
        "description": "Chose \\(\\frac{10}{12}\\)",
        "rootCause": "Wrong Operation Substituted — Judged by the numbers being close together and did not look for a factor, but \\(2\\) divides both: \\(10 ÷ 2 = 5\\) and \\(12 ÷ 2 = 6\\), so \\(\\frac{10}{12} = \\frac{5}{6}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-FRACLOWEST:d15-C",
        "description": "Chose \\(\\frac{6}{8}\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Saw that \\(6\\) and \\(8\\) are different numbers and stopped, but both are even: \\(6 ÷ 2 = 3\\) and \\(8 ÷ 2 = 4\\), so \\(\\frac{6}{8} = \\frac{3}{4}\\).",
        "remediation": "Divide the top and the bottom by their highest common factor; check that the only number dividing both is 1."
      },
      {
        "misconceptionId": "G6-WRONGOP:d15-D",
        "description": "Chose \\(\\frac{6}{9}\\)",
        "rootCause": "Wrong Operation Substituted — Tried \\(2\\) on the top and the bottom, found that \\(9\\) is odd, and stopped; but \\(3\\) divides both: \\(6 ÷ 3 = 2\\) and \\(9 ÷ 3 = 3\\), so \\(\\frac{6}{9} = \\frac{2}{3}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "Which is true of \\(\\frac{5}{8} × \\frac{3}{4}\\)?",
    "options": [
      {
        "text": "Larger than both \\(\\frac{5}{8}\\) and \\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose Larger than both \\(\\frac{5}{8}\\) and \\(\\frac{3}{4}\\). Assumed that multiplying always makes a number bigger, but \\(\\frac{5}{8} × \\frac{3}{4} = \\frac{15}{32}\\) and \\(\\frac{15}{32} &lt; \\frac{5}{8}\\), so the product is smaller than both.",
        "misconceptionId": "G6-COMPARE:d16-A"
      },
      {
        "text": "Between \\(\\frac{5}{8}\\) and \\(\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose Between \\(\\frac{5}{8}\\) and \\(\\frac{3}{4}\\). Treated the product like an average of the two fractions, but \\(\\frac{5}{8} × \\frac{3}{4} = \\frac{15}{32}\\) and \\(\\frac{15}{32} &lt; \\frac{5}{8} &lt; \\frac{3}{4}\\), so it falls below both.",
        "misconceptionId": "G6-OTHER:d16-B"
      },
      {
        "text": "Smaller than both \\(\\frac{5}{8}\\) and \\(\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{8} × \\frac{3}{4} = \\frac{15}{32}\\), and \\(\\frac{15}{32} &lt; \\frac{5}{8} &lt; \\frac{3}{4}\\), so it is smaller than both."
      },
      {
        "text": "Equal to \\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose Equal to \\(\\frac{5}{8}\\). Multiplied by \\(\\frac{3}{4}\\) as if it were multiplying by \\(1\\), which would leave \\(\\frac{5}{8}\\) unchanged, but \\(\\frac{3}{4}\\) is less than \\(1\\) so \\(\\frac{15}{32} &lt; \\frac{5}{8}\\).",
        "misconceptionId": "G6-FRACMULT:d16-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d16-A",
        "description": "Chose Larger than both \\(\\frac{5}{8}\\) and \\(\\frac{3}{4}\\)",
        "rootCause": "Values Not Actually Compared — Assumed that multiplying always makes a number bigger, but \\(\\frac{5}{8} × \\frac{3}{4} = \\frac{15}{32}\\) and \\(\\frac{15}{32} &lt; \\frac{5}{8}\\), so the product is smaller than both.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-OTHER:d16-B",
        "description": "Chose Between \\(\\frac{5}{8}\\) and \\(\\frac{3}{4}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Treated the product like an average of the two fractions, but \\(\\frac{5}{8} × \\frac{3}{4} = \\frac{15}{32}\\) and \\(\\frac{15}{32} &lt; \\frac{5}{8} &lt; \\frac{3}{4}\\), so it falls below both.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-FRACMULT:d16-D",
        "description": "Chose Equal to \\(\\frac{5}{8}\\)",
        "rootCause": "Fraction Multiplying Rule Misapplied (Cancelling and Size) — Multiplied by \\(\\frac{3}{4}\\) as if it were multiplying by \\(1\\), which would leave \\(\\frac{5}{8}\\) unchanged, but \\(\\frac{3}{4}\\) is less than \\(1\\) so \\(\\frac{15}{32} &lt; \\frac{5}{8}\\).",
        "remediation": "Multiply top by top and bottom by bottom, cancelling a top with a bottom first. Multiplying by a proper fraction makes a number smaller."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which is larger, \\(\\frac{4}{11}\\) or \\(\\frac{9}{11}\\)?",
    "options": [
      {
        "text": "\\(\\frac{4}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{11}\\). Picked the fraction with the smaller top, but with equal bottoms the bigger top is the larger fraction: \\(9 &gt; 4\\), so \\(\\frac{9}{11}\\).",
        "misconceptionId": "G6-COMPARE:d17-A"
      },
      {
        "text": "\\(\\frac{13}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{11}\\). Added the tops, \\(4 + 9 = 13\\), instead of comparing them; the larger fraction has the bigger top, so it is \\(\\frac{9}{11}\\).",
        "misconceptionId": "G6-WRONGOP:d17-B"
      },
      {
        "text": "\\(\\frac{5}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{11}\\). Subtracted the tops, \\(9 − 4 = 5\\), to find the gap instead of naming the larger fraction, which is \\(\\frac{9}{11}\\).",
        "misconceptionId": "G6-WRONGOP:d17-C"
      },
      {
        "text": "\\(\\frac{9}{11}\\)",
        "correct": true,
        "feedback": "Correct. Same bottoms, so the bigger top wins: \\(9 &gt; 4\\), so \\(\\frac{9}{11} &gt; \\frac{4}{11}\\)."
      }
    ],
    "backward": "Comparing fractions with the same or related denominators, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d17-A",
        "description": "Chose \\(\\frac{4}{11}\\)",
        "rootCause": "Values Not Actually Compared — Picked the fraction with the smaller top, but with equal bottoms the bigger top is the larger fraction: \\(9 &gt; 4\\), so \\(\\frac{9}{11}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-WRONGOP:d17-B",
        "description": "Chose \\(\\frac{13}{11}\\)",
        "rootCause": "Wrong Operation Substituted — Added the tops, \\(4 + 9 = 13\\), instead of comparing them; the larger fraction has the bigger top, so it is \\(\\frac{9}{11}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d17-C",
        "description": "Chose \\(\\frac{5}{11}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the tops, \\(9 − 4 = 5\\), to find the gap instead of naming the larger fraction, which is \\(\\frac{9}{11}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is worked out first in \\(\\frac{1}{2} + \\frac{1}{4} × 2\\)?",
    "options": [
      {
        "text": "\\(\\frac{1}{2} + \\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2} + \\frac{1}{4}\\). Worked from left to right and added first, but multiplication comes before addition: \\(\\frac{1}{4} × 2 = \\frac{1}{2}\\) is done first.",
        "misconceptionId": "G6-OPORDER:d18-A"
      },
      {
        "text": "\\(\\frac{1}{2} × 2\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2} × 2\\). Multiplied the first fraction by \\(2\\) as if the \\(2\\) belonged to the \\(\\frac{1}{2}\\), but the \\(2\\) sits next to \\(\\frac{1}{4}\\): \\(\\frac{1}{4} × 2\\) is the product.",
        "misconceptionId": "G6-OPORDER:d18-B"
      },
      {
        "text": "\\(\\frac{1}{4} × 2\\)",
        "correct": true,
        "feedback": "Correct. Multiplication comes before addition, so \\(\\frac{1}{4} × 2 = \\frac{1}{2}\\) is done first, then \\(\\frac{1}{2} + \\frac{1}{2} = 1\\)."
      },
      {
        "text": "\\(\\frac{1}{4} + 2\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4} + 2\\). Replaced the × sign by + and joined the \\(\\frac{1}{4}\\) to the \\(2\\), but the sign says multiply, so \\(\\frac{1}{4} × 2\\) comes first.",
        "misconceptionId": "G6-FRACOPS:d18-D"
      }
    ],
    "backward": "The laws of arithmetic, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPORDER:d18-A",
        "description": "Chose \\(\\frac{1}{2} + \\frac{1}{4}\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Worked from left to right and added first, but multiplication comes before addition: \\(\\frac{1}{4} × 2 = \\frac{1}{2}\\) is done first.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G6-OPORDER:d18-B",
        "description": "Chose \\(\\frac{1}{2} × 2\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Multiplied the first fraction by \\(2\\) as if the \\(2\\) belonged to the \\(\\frac{1}{2}\\), but the \\(2\\) sits next to \\(\\frac{1}{4}\\): \\(\\frac{1}{4} × 2\\) is the product.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G6-FRACOPS:d18-D",
        "description": "Chose \\(\\frac{1}{4} + 2\\)",
        "rootCause": "Wrong Operation on the Numerators — Replaced the × sign by + and joined the \\(\\frac{1}{4}\\) to the \\(2\\), but the sign says multiply, so \\(\\frac{1}{4} × 2\\) comes first.",
        "remediation": "Read the sign before working: + joins the parts, − takes some away, × makes groups of, ÷ shares out."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Which list holds only proper fractions (less than \\(1\\) whole)?",
    "options": [
      {
        "text": "\\(\\frac{3}{7}\\), \\(\\frac{7}{7}\\), \\(\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{7}\\), \\(\\frac{7}{7}\\), \\(\\frac{2}{9}\\). Counted \\(\\frac{7}{7}\\) as a proper fraction, but \\(7\\) sevenths make exactly \\(1\\) whole, so \\(\\frac{7}{7}\\) is not less than \\(1\\): \\(\\frac{7}{7} = 1\\). The proper list is \\(\\frac{3}{7}\\), \\(\\frac{5}{8}\\), \\(\\frac{2}{9}\\).",
        "misconceptionId": "G6-COUNT:d19-A"
      },
      {
        "text": "\\(\\frac{3}{7}\\), \\(\\frac{5}{8}\\), \\(\\frac{2}{9}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{3}{7} &lt; 1\\), \\(\\frac{5}{8} &lt; 1\\) and \\(\\frac{2}{9} &lt; 1\\), so all three are proper."
      },
      {
        "text": "\\(\\frac{3}{7}\\), \\(\\frac{8}{5}\\), \\(\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{7}\\), \\(\\frac{8}{5}\\), \\(\\frac{2}{9}\\). Put the bigger number on top in the middle fraction, giving \\(\\frac{8}{5}\\), but \\(8\\) fifths is more than \\(1\\) whole: \\(\\frac{8}{5} &gt; 1\\). The middle fraction should be \\(\\frac{5}{8}\\), and \\(\\frac{5}{8} &lt; 1\\).",
        "misconceptionId": "G6-COMPARE:d19-C"
      },
      {
        "text": "\\(\\frac{7}{3}\\), \\(\\frac{8}{5}\\), \\(\\frac{9}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{3}\\), \\(\\frac{8}{5}\\), \\(\\frac{9}{2}\\). Put the bigger number on top in every fraction, so each is more than \\(1\\) whole: \\(\\frac{7}{3} &gt; 1\\), \\(\\frac{8}{5} &gt; 1\\) and \\(\\frac{9}{2} &gt; 1\\). The proper list is \\(\\frac{3}{7}\\), \\(\\frac{5}{8}\\), \\(\\frac{2}{9}\\).",
        "misconceptionId": "G6-COMPARE:d19-D"
      }
    ],
    "backward": "No Stage 6 objective covers sorting fractions into proper, improper and mixed; this is a declared extension.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d19-A",
        "description": "Chose \\(\\frac{3}{7}\\), \\(\\frac{7}{7}\\), \\(\\frac{2}{9}\\)",
        "rootCause": "Counting Off-By-One — Counted \\(\\frac{7}{7}\\) as a proper fraction, but \\(7\\) sevenths make exactly \\(1\\) whole, so \\(\\frac{7}{7}\\) is not less than \\(1\\): \\(\\frac{7}{7} = 1\\).",
        "remediation": "The proper list is \\(\\frac{3}{7}\\), \\(\\frac{5}{8}\\), \\(\\frac{2}{9}\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d19-C",
        "description": "Chose \\(\\frac{3}{7}\\), \\(\\frac{8}{5}\\), \\(\\frac{2}{9}\\)",
        "rootCause": "Values Not Actually Compared — Put the bigger number on top in the middle fraction, giving \\(\\frac{8}{5}\\), but \\(8\\) fifths is more than \\(1\\) whole: \\(\\frac{8}{5} &gt; 1\\).",
        "remediation": "The middle fraction should be \\(\\frac{5}{8}\\), and \\(\\frac{5}{8} &lt; 1\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d19-D",
        "description": "Chose \\(\\frac{7}{3}\\), \\(\\frac{8}{5}\\), \\(\\frac{9}{2}\\)",
        "rootCause": "Values Not Actually Compared — Put the bigger number on top in every fraction, so each is more than \\(1\\) whole: \\(\\frac{7}{3} &gt; 1\\), \\(\\frac{8}{5} &gt; 1\\) and \\(\\frac{9}{2} &gt; 1\\).",
        "remediation": "The proper list is \\(\\frac{3}{7}\\), \\(\\frac{5}{8}\\), \\(\\frac{2}{9}\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Write \\(\\frac{5}{12} + \\frac{10}{12}\\) as a mixed number in lowest form.",
    "options": [
      {
        "text": "\\(1\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{12} + \\frac{10}{12} = \\frac{15}{12} = 1\\frac{3}{12}\\), and dividing top and bottom of \\(\\frac{3}{12}\\) by \\(3\\) gives \\(\\frac{1}{4}\\), so \\(1\\frac{1}{4}\\)."
      },
      {
        "text": "\\(1\\frac{3}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{12}\\). Added \\(\\frac{5}{12} + \\frac{10}{12} = \\frac{15}{12}\\) and wrote it as \\(1\\frac{3}{12}\\), but \\(\\frac{3}{12}\\) can still be cut down. Dividing top and bottom by \\(3\\) gives \\(\\frac{3}{12} = \\frac{1}{4}\\), so \\(1\\frac{1}{4}\\).",
        "misconceptionId": "G6-FRACLOWEST:d20-B"
      },
      {
        "text": "\\(3\\frac{1}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(3\\frac{1}{12}\\). Added \\(\\frac{5}{12} + \\frac{10}{12} = \\frac{15}{12}\\), then swapped the whole number and the remainder. \\(\\frac{15}{12}\\) is \\(1\\) whole with \\(3\\) left, not \\(3\\) wholes with \\(1\\) left, so \\(\\frac{15}{12} = 1\\frac{3}{12} = 1\\frac{1}{4}\\).",
        "misconceptionId": "G6-MIXED:d20-C"
      },
      {
        "text": "\\(1\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{4}\\). Added \\(\\frac{5}{12} + \\frac{10}{12} = \\frac{15}{12} = 1\\frac{3}{12}\\), then divided only the bottom of \\(\\frac{3}{12}\\) by \\(3\\). Top and bottom must both be divided: \\(\\frac{3}{12} = \\frac{1}{4}\\), so \\(1\\frac{1}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:d20-D"
      }
    ],
    "backward": "Reducing a fraction to simplest form, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACLOWEST:d20-B",
        "description": "Chose \\(1\\frac{3}{12}\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Added \\(\\frac{5}{12} + \\frac{10}{12} = \\frac{15}{12}\\) and wrote it as \\(1\\frac{3}{12}\\), but \\(\\frac{3}{12}\\) can still be cut down.",
        "remediation": "Dividing top and bottom by \\(3\\) gives \\(\\frac{3}{12} = \\frac{1}{4}\\), so \\(1\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G6-MIXED:d20-C",
        "description": "Chose \\(3\\frac{1}{12}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Added \\(\\frac{5}{12} + \\frac{10}{12} = \\frac{15}{12}\\), then swapped the whole number and the remainder.",
        "remediation": "\\(\\frac{15}{12}\\) is \\(1\\) whole with \\(3\\) left, not \\(3\\) wholes with \\(1\\) left, so \\(\\frac{15}{12} = 1\\frac{3}{12} = 1\\frac{1}{4}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d20-D",
        "description": "Chose \\(1\\frac{3}{4}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(\\frac{5}{12} + \\frac{10}{12} = \\frac{15}{12} = 1\\frac{3}{12}\\), then divided only the bottom of \\(\\frac{3}{12}\\) by \\(3\\).",
        "remediation": "Top and bottom must both be divided: \\(\\frac{3}{12} = \\frac{1}{4}\\), so \\(1\\frac{1}{4}\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which fraction equals \\(\\frac{8}{12}\\)?",
    "options": [
      {
        "text": "\\(\\frac{9}{13}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{13}\\). Added \\(1\\) to the top and the bottom: \\(8 + 1 = 9\\) and \\(12 + 1 = 13\\). Adding changes the size; dividing both by \\(4\\) keeps it: \\(8 ÷ 4 = 2\\) and \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G6-EQUIV:d21-A"
      },
      {
        "text": "\\(\\frac{2}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{12}\\). Divided only the top by \\(4\\) \\((8 ÷ 4 = 2)\\) and left the bottom as \\(12\\). Both must be divided: \\(12 ÷ 4 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:d21-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. Divide the top and the bottom by \\(4\\): \\(8 ÷ 4 = 2\\) and \\(12 ÷ 4 = 3\\), so \\(\\frac{8}{12} = \\frac{2}{3}\\)."
      },
      {
        "text": "\\(\\frac{8}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{3}\\). Divided only the bottom by \\(4\\) \\((12 ÷ 4 = 3)\\) and left the top as \\(8\\). Both must be divided: \\(8 ÷ 4 = 2\\).",
        "misconceptionId": "G6-EQUIV:d21-D"
      }
    ],
    "backward": "Equivalent fractions, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EQUIV:d21-A",
        "description": "Chose \\(\\frac{9}{13}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Added \\(1\\) to the top and the bottom: \\(8 + 1 = 9\\) and \\(12 + 1 = 13\\).",
        "remediation": "Adding changes the size; dividing both by \\(4\\) keeps it: \\(8 ÷ 4 = 2\\) and \\(12 ÷ 4 = 3\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d21-B",
        "description": "Chose \\(\\frac{2}{12}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(4\\) \\((8 ÷ 4 = 2)\\) and left the bottom as \\(12\\).",
        "remediation": "Both must be divided: \\(12 ÷ 4 = 3\\)."
      },
      {
        "misconceptionId": "G6-EQUIV:d21-D",
        "description": "Chose \\(\\frac{8}{3}\\)",
        "rootCause": "Equivalent Fraction Built Wrongly (Add or Multiply One Number) — Divided only the bottom by \\(4\\) \\((12 ÷ 4 = 3)\\) and left the top as \\(8\\).",
        "remediation": "Both must be divided: \\(8 ÷ 4 = 2\\)."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "\\(\\frac{5}{8}\\) of a ribbon is \\(30\\) metres. How long is it?",
    "options": [
      {
        "text": "\\(6\\) metres of ribbon",
        "correct": false,
        "feedback": "Chose \\(6\\) metres of ribbon. Divided the \\(30\\) metres by the numerator \\(5\\): \\(30 ÷ 5 = 6\\) metres, which is one eighth of the ribbon only. The whole is \\(8\\) shares: \\(6 × 8 = 48\\).",
        "misconceptionId": "G6-FRACQTY:d22-A"
      },
      {
        "text": "\\(36\\) metres of ribbon",
        "correct": false,
        "feedback": "Chose \\(36\\) metres of ribbon. Added one share to the known part: \\(30 + 6 = 36\\), but \\(3\\) more shares are missing, not \\(1\\). \\(30 + 3 × 6 = 48\\).",
        "misconceptionId": "G6-FRACPART:d22-B"
      },
      {
        "text": "\\(240\\) metres of ribbon",
        "correct": false,
        "feedback": "Chose \\(240\\) metres of ribbon. Multiplied the \\(30\\) metres by the denominator \\(8\\): \\(30 × 8 = 240\\), forgetting to divide by the numerator \\(5\\). \\(30 ÷ 5 × 8 = 48\\).",
        "misconceptionId": "G6-INCOMPLETE:d22-C"
      },
      {
        "text": "\\(48\\) metres of ribbon",
        "correct": true,
        "feedback": "Correct. \\(5\\) shares are \\(30\\) metres, so \\(1\\) share is \\(30 ÷ 5 = 6\\) metres and the whole ribbon is \\(6 × 8 = 48\\) metres."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACQTY:d22-A",
        "description": "Chose \\(6\\) metres of ribbon",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided the \\(30\\) metres by the numerator \\(5\\): \\(30 ÷ 5 = 6\\) metres, which is one eighth of the ribbon only.",
        "remediation": "The whole is \\(8\\) shares: \\(6 × 8 = 48\\)."
      },
      {
        "misconceptionId": "G6-FRACPART:d22-B",
        "description": "Chose \\(36\\) metres of ribbon",
        "rootCause": "Fraction of an Amount Found Wrongly (One Share First) — Added one share to the known part: \\(30 + 6 = 36\\), but \\(3\\) more shares are missing, not \\(1\\).",
        "remediation": "\\(30 + 3 × 6 = 48\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d22-C",
        "description": "Chose \\(240\\) metres of ribbon",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the \\(30\\) metres by the denominator \\(8\\): \\(30 × 8 = 240\\), forgetting to divide by the numerator \\(5\\).",
        "remediation": "\\(30 ÷ 5 × 8 = 48\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which is largest: \\(\\frac{3}{5}\\); \\(\\frac{8}{5}\\); \\(\\frac{6}{5}\\)?",
    "options": [
      {
        "text": "\\(\\frac{8}{5}\\)",
        "correct": true,
        "feedback": "Correct. Same bottoms, so the biggest top gives the largest fraction: \\(8 &gt; 6 &gt; 3\\), so \\(\\frac{8}{5}\\)."
      },
      {
        "text": "\\(\\frac{14}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{14}{5}\\). Added the two biggest tops, \\(8 + 6 = 14\\), instead of comparing them; the biggest top is \\(8\\), so the largest fraction is \\(\\frac{8}{5}\\).",
        "misconceptionId": "G6-WRONGOP:d23-B"
      },
      {
        "text": "\\(\\frac{17}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{5}\\). Added all three tops, \\(3 + 8 + 6 = 17\\), instead of comparing them; the biggest top is \\(8\\), so the largest fraction is \\(\\frac{8}{5}\\).",
        "misconceptionId": "G6-WRONGOP:d23-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Took the only fraction under one whole as the largest, but a top bigger than the bottom \\(5\\) means more than a whole: \\(8 &gt; 5\\), so \\(\\frac{8}{5} &gt; \\frac{3}{5}\\).",
        "misconceptionId": "G6-INCOMPLETE:d23-D"
      }
    ],
    "backward": "Comparing fractions with the same or related denominators, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:d23-B",
        "description": "Chose \\(\\frac{14}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Added the two biggest tops, \\(8 + 6 = 14\\), instead of comparing them; the biggest top is \\(8\\), so the largest fraction is \\(\\frac{8}{5}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-WRONGOP:d23-C",
        "description": "Chose \\(\\frac{17}{5}\\)",
        "rootCause": "Wrong Operation Substituted — Added all three tops, \\(3 + 8 + 6 = 17\\), instead of comparing them; the biggest top is \\(8\\), so the largest fraction is \\(\\frac{8}{5}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d23-D",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the only fraction under one whole as the largest, but a top bigger than the bottom \\(5\\) means more than a whole: \\(8 &gt; 5\\), so \\(\\frac{8}{5} &gt; \\frac{3}{5}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is the claim \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{5}{14}\\) true? Choose the best reply.",
    "options": [
      {
        "text": "True: \\(3 + 2 = 5\\) and \\(7 + 7 = 14\\)",
        "correct": false,
        "feedback": "Chose True: \\(3 + 2 = 5\\) and \\(7 + 7 = 14\\). Added the tops and the bottoms, which treats the denominator as a number to add; sevenths stay sevenths: \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{5}{7}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:d24-A"
      },
      {
        "text": "False: \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{5}{7}\\)",
        "correct": true,
        "feedback": "Correct. The denominators match, so add the tops and keep the \\(7\\): \\(3 + 2 = 5\\), giving \\(\\frac{5}{7}\\), not \\(\\frac{5}{14}\\)."
      },
      {
        "text": "False: \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{1}{7}\\)",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{1}{7}\\). Subtracted the tops, \\(3 − 2 = 1\\), but the sign is +: \\(3 + 2 = 5\\), so \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{5}{7}\\).",
        "misconceptionId": "G6-FRACOPS:d24-C"
      },
      {
        "text": "False: \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{6}{7}\\). Multiplied the tops, \\(3 × 2 = 6\\), but like fractions add: \\(3 + 2 = 5\\), so \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{5}{7}\\).",
        "misconceptionId": "G6-FRACOPS:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:d24-A",
        "description": "Chose True: \\(3 + 2 = 5\\) and \\(7 + 7 = 14\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms, which treats the denominator as a number to add; sevenths stay sevenths: \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{5}{7}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-FRACOPS:d24-C",
        "description": "Chose False: \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{1}{7}\\)",
        "rootCause": "Wrong Operation on the Numerators — Subtracted the tops, \\(3 − 2 = 1\\), but the sign is +: \\(3 + 2 = 5\\), so \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{5}{7}\\).",
        "remediation": "Read the sign before working: + joins the parts, − takes some away, × makes groups of, ÷ shares out."
      },
      {
        "misconceptionId": "G6-FRACOPS:d24-D",
        "description": "Chose False: \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{6}{7}\\)",
        "rootCause": "Wrong Operation on the Numerators — Multiplied the tops, \\(3 × 2 = 6\\), but like fractions add: \\(3 + 2 = 5\\), so \\(\\frac{3}{7} + \\frac{2}{7} = \\frac{5}{7}\\).",
        "remediation": "Read the sign before working: + joins the parts, − takes some away, × makes groups of, ÷ shares out."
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
    "question": "Which list holds only mixed numbers (whole number and fraction)?",
    "options": [
      {
        "text": "\\(\\frac{7}{3}\\), \\(\\frac{29}{6}\\), \\(\\frac{15}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{3}\\), \\(\\frac{29}{6}\\), \\(\\frac{15}{8}\\). Picked the fractions with tops bigger than their bottoms, which are improper, but a mixed number has a whole number in front: \\(\\frac{7}{3} = 2\\frac{1}{3}\\). The mixed list is \\(2\\frac{1}{3}\\), \\(4\\frac{5}{6}\\), \\(1\\frac{7}{8}\\).",
        "misconceptionId": "G6-COMPARE:r1-A"
      },
      {
        "text": "\\(\\frac{1}{3}\\), \\(\\frac{5}{6}\\), \\(\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\), \\(\\frac{5}{6}\\), \\(\\frac{7}{8}\\). Picked fractions that are less than \\(1\\) whole, such as \\(\\frac{5}{6} &lt; 1\\), but these have no whole number in front, so they are proper fractions, not mixed numbers.",
        "misconceptionId": "G6-FRACMIX:r1-B"
      },
      {
        "text": "\\(2\\frac{1}{3}\\), \\(\\frac{29}{6}\\), \\(1\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{1}{3}\\), \\(\\frac{29}{6}\\), \\(1\\frac{7}{8}\\). Counted \\(\\frac{29}{6}\\) as a mixed number, but it has no whole number in front; written as a mixed number it is \\(4\\frac{5}{6}\\): \\(\\frac{29}{6} = 4\\frac{5}{6}\\).",
        "misconceptionId": "G6-COUNT:r1-C"
      },
      {
        "text": "\\(2\\frac{1}{3}\\), \\(4\\frac{5}{6}\\), \\(1\\frac{7}{8}\\)",
        "correct": true,
        "feedback": "Correct. Each of \\(2\\frac{1}{3}\\), \\(4\\frac{5}{6}\\) and \\(1\\frac{7}{8}\\) has a whole number in front of a fraction, so all three are mixed numbers."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sorting fractions into proper, improper and mixed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r1-A",
        "description": "Chose \\(\\frac{7}{3}\\), \\(\\frac{29}{6}\\), \\(\\frac{15}{8}\\)",
        "rootCause": "Values Not Actually Compared — Picked the fractions with tops bigger than their bottoms, which are improper, but a mixed number has a whole number in front: \\(\\frac{7}{3} = 2\\frac{1}{3}\\).",
        "remediation": "The mixed list is \\(2\\frac{1}{3}\\), \\(4\\frac{5}{6}\\), \\(1\\frac{7}{8}\\)."
      },
      {
        "misconceptionId": "G6-FRACMIX:r1-B",
        "description": "Chose \\(\\frac{1}{3}\\), \\(\\frac{5}{6}\\), \\(\\frac{7}{8}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Picked fractions that are less than \\(1\\) whole, such as \\(\\frac{5}{6} &lt; 1\\), but these have no whole number in front, so they are proper fractions, not mixed numbers.",
        "remediation": "Mixed to improper: wholes × denominator + numerator, over the same denominator. Improper to mixed: the quotient is the wholes, the remainder goes over the denominator."
      },
      {
        "misconceptionId": "G6-COUNT:r1-C",
        "description": "Chose \\(2\\frac{1}{3}\\), \\(\\frac{29}{6}\\), \\(1\\frac{7}{8}\\)",
        "rootCause": "Counting Off-By-One — Counted \\(\\frac{29}{6}\\) as a mixed number, but it has no whole number in front; written as a mixed number it is \\(4\\frac{5}{6}\\): \\(\\frac{29}{6} = 4\\frac{5}{6}\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Write \\(\\frac{7}{8} + \\frac{7}{8}\\) as a mixed number in lowest form.",
    "options": [
      {
        "text": "\\(1\\frac{6}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{6}{8}\\). Added \\(\\frac{7}{8} + \\frac{7}{8} = \\frac{14}{8} = 1\\frac{6}{8}\\) but stopped there. \\(\\frac{6}{8}\\) can still be divided top and bottom by \\(2\\): \\(\\frac{6}{8} = \\frac{3}{4}\\), so \\(1\\frac{3}{4}\\).",
        "misconceptionId": "G6-FRACLOWEST:r2-A"
      },
      {
        "text": "\\(1\\frac{3}{4}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{7}{8} + \\frac{7}{8} = \\frac{14}{8} = 1\\frac{6}{8}\\), and dividing top and bottom of \\(\\frac{6}{8}\\) by \\(2\\) gives \\(\\frac{3}{4}\\), so \\(1\\frac{3}{4}\\)."
      },
      {
        "text": "\\(2\\frac{3}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(2\\frac{3}{4}\\). Added \\(\\frac{7}{8} + \\frac{7}{8} = \\frac{14}{8}\\), then rounded the quotient up to \\(2\\) wholes, though \\(8\\) goes into \\(14\\) once with \\(6\\) left. So \\(\\frac{14}{8} = 1\\frac{6}{8} = 1\\frac{3}{4}\\).",
        "misconceptionId": "G6-MIXED:r2-C"
      },
      {
        "text": "\\(1\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{3}{8}\\). Added \\(\\frac{7}{8} + \\frac{7}{8} = \\frac{14}{8} = 1\\frac{6}{8}\\), then divided only the top of \\(\\frac{6}{8}\\) by \\(2\\). Top and bottom both need dividing: \\(\\frac{6}{8} = \\frac{3}{4}\\), so \\(1\\frac{3}{4}\\).",
        "misconceptionId": "G6-INCOMPLETE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a sum as a mixed number in lowest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACLOWEST:r2-A",
        "description": "Chose \\(1\\frac{6}{8}\\)",
        "rootCause": "Fraction Not Fully Simplified (Lowest Form) — Added \\(\\frac{7}{8} + \\frac{7}{8} = \\frac{14}{8} = 1\\frac{6}{8}\\) but stopped there.",
        "remediation": "\\(\\frac{6}{8}\\) can still be divided top and bottom by \\(2\\): \\(\\frac{6}{8} = \\frac{3}{4}\\), so \\(1\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-MIXED:r2-C",
        "description": "Chose \\(2\\frac{3}{4}\\)",
        "rootCause": "Mixed Number Converted Wrongly (Wholes and Parts) — Added \\(\\frac{7}{8} + \\frac{7}{8} = \\frac{14}{8}\\), then rounded the quotient up to \\(2\\) wholes, though \\(8\\) goes into \\(14\\) once with \\(6\\) left.",
        "remediation": "So \\(\\frac{14}{8} = 1\\frac{6}{8} = 1\\frac{3}{4}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r2-D",
        "description": "Chose \\(1\\frac{3}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added \\(\\frac{7}{8} + \\frac{7}{8} = \\frac{14}{8} = 1\\frac{6}{8}\\), then divided only the top of \\(\\frac{6}{8}\\) by \\(2\\).",
        "remediation": "Top and bottom both need dividing: \\(\\frac{6}{8} = \\frac{3}{4}\\), so \\(1\\frac{3}{4}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "\\(\\frac{3}{9}\\) is the same as which fraction?",
    "options": [
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": true,
        "feedback": "Correct. Divide the top and the bottom by \\(3\\): \\(3 ÷ 3 = 1\\) and \\(9 ÷ 3 = 3\\), so \\(\\frac{3}{9} = \\frac{1}{3}\\)."
      },
      {
        "text": "\\(\\frac{3}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{6}\\). Took the top from the bottom, \\(9 − 3 = 6\\), and kept \\(3\\) on top. That is a different size: \\(\\frac{3}{6}\\) is \\(\\frac{1}{2}\\). Dividing both by \\(3\\) keeps the size: \\(3 ÷ 3 = 1\\) and \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G6-UNEQUAL:r3-B"
      },
      {
        "text": "\\(\\frac{9}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{3}\\). Turned the fraction upside down, but that changes its size: \\(\\frac{9}{3} = 3\\) while \\(\\frac{3}{9}\\) is less than \\(1\\). Dividing both by \\(3\\) gives \\(\\frac{1}{3}\\).",
        "misconceptionId": "G6-UNEQUAL:r3-C"
      },
      {
        "text": "\\(\\frac{1}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{9}\\). Divided only the top by \\(3\\) \\((3 ÷ 3 = 1)\\) and left the bottom as \\(9\\). Both must be divided: \\(9 ÷ 3 = 3\\).",
        "misconceptionId": "G6-INCOMPLETE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing an equivalent fraction.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNEQUAL:r3-B",
        "description": "Chose \\(\\frac{3}{6}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Took the top from the bottom, \\(9 − 3 = 6\\), and kept \\(3\\) on top.",
        "remediation": "That is a different size: \\(\\frac{3}{6}\\) is \\(\\frac{1}{2}\\). Dividing both by \\(3\\) keeps the size: \\(3 ÷ 3 = 1\\) and \\(9 ÷ 3 = 3\\)."
      },
      {
        "misconceptionId": "G6-UNEQUAL:r3-C",
        "description": "Chose \\(\\frac{9}{3}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Turned the fraction upside down, but that changes its size: \\(\\frac{9}{3} = 3\\) while \\(\\frac{3}{9}\\) is less than \\(1\\).",
        "remediation": "Dividing both by \\(3\\) gives \\(\\frac{1}{3}\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r3-D",
        "description": "Chose \\(\\frac{1}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided only the top by \\(3\\) \\((3 ÷ 3 = 1)\\) and left the bottom as \\(9\\).",
        "remediation": "Both must be divided: \\(9 ÷ 3 = 3\\)."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "\\(\\frac{7}{10}\\) of the money is \\(42\\) rupees. How much money is there?",
    "options": [
      {
        "text": "\\(52\\) rupees",
        "correct": false,
        "feedback": "Chose \\(52\\) rupees. Added the denominator \\(10\\) to the \\(42\\) rupees: \\(42 + 10 = 52\\), but the denominator counts equal parts and not rupees. \\(42 ÷ 7 × 10 = 60\\).",
        "misconceptionId": "G6-OTHER:r4-A"
      },
      {
        "text": "\\(6\\) rupees",
        "correct": false,
        "feedback": "Chose \\(6\\) rupees. Divided the \\(42\\) rupees by the numerator \\(7\\): \\(42 ÷ 7 = 6\\) rupees, which is only one tenth of the money. The whole is \\(10\\) tenths: \\(6 × 10 = 60\\).",
        "misconceptionId": "G6-FRACQTY:r4-B"
      },
      {
        "text": "\\(60\\) rupees",
        "correct": true,
        "feedback": "Correct. \\(7\\) tenths are \\(42\\) rupees, so \\(1\\) tenth is \\(42 ÷ 7 = 6\\) rupees and the whole is \\(6 × 10 = 60\\) rupees."
      },
      {
        "text": "\\(45\\) rupees",
        "correct": false,
        "feedback": "Chose \\(45\\) rupees. Added the \\(3\\) missing tenths to the \\(42\\) rupees: \\(42 + 3 = 45\\), as if each tenth were \\(1\\) rupee, but each tenth is \\(6\\) rupees. \\(42 + 3 × 6 = 60\\).",
        "misconceptionId": "G6-OTHER:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the whole ribbon from \\(\\frac{5}{8}\\) of it being \\(30\\) metres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r4-A",
        "description": "Chose \\(52\\) rupees",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the denominator \\(10\\) to the \\(42\\) rupees: \\(42 + 10 = 52\\), but the denominator counts equal parts and not rupees.",
        "remediation": "\\(42 ÷ 7 × 10 = 60\\)."
      },
      {
        "misconceptionId": "G6-FRACQTY:r4-B",
        "description": "Chose \\(6\\) rupees",
        "rootCause": "Fraction of an Amount Found Wrongly (Equal Groups) — Divided the \\(42\\) rupees by the numerator \\(7\\): \\(42 ÷ 7 = 6\\) rupees, which is only one tenth of the money.",
        "remediation": "The whole is \\(10\\) tenths: \\(6 × 10 = 60\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r4-D",
        "description": "Chose \\(45\\) rupees",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the \\(3\\) missing tenths to the \\(42\\) rupees: \\(42 + 3 = 45\\), as if each tenth were \\(1\\) rupee, but each tenth is \\(6\\) rupees.",
        "remediation": "\\(42 + 3 × 6 = 60\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which is largest: \\(\\frac{5}{11}\\); \\(\\frac{13}{11}\\); \\(\\frac{9}{11}\\)?",
    "options": [
      {
        "text": "\\(\\frac{9}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{11}\\). Took the biggest fraction under one whole as the largest, but \\(\\frac{13}{11}\\) has a top bigger than its bottom: \\(13 &gt; 11\\), so \\(\\frac{13}{11} &gt; \\frac{9}{11}\\).",
        "misconceptionId": "G6-COMPARE:r5-A"
      },
      {
        "text": "\\(\\frac{13}{11}\\)",
        "correct": true,
        "feedback": "Correct. Same bottoms, so the biggest top gives the largest fraction: \\(13 &gt; 9 &gt; 5\\), so \\(\\frac{13}{11}\\)."
      },
      {
        "text": "\\(\\frac{11}{13}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{13}\\). Turned \\(\\frac{13}{11}\\) upside down so the top is smaller than the bottom, but that changes its size: \\(\\frac{13}{11} &gt; 1\\) while \\(\\frac{11}{13} &lt; 1\\).",
        "misconceptionId": "G6-UNEQUAL:r5-C"
      },
      {
        "text": "\\(\\frac{4}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{11}\\). Subtracted the two biggest tops, \\(13 − 9 = 4\\), instead of comparing them; the biggest top is \\(13\\), so the largest fraction is \\(\\frac{13}{11}\\).",
        "misconceptionId": "G6-WRONGOP:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing fractions with the same denominator.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r5-A",
        "description": "Chose \\(\\frac{9}{11}\\)",
        "rootCause": "Values Not Actually Compared — Took the biggest fraction under one whole as the largest, but \\(\\frac{13}{11}\\) has a top bigger than its bottom: \\(13 &gt; 11\\), so \\(\\frac{13}{11} &gt; \\frac{9}{11}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-UNEQUAL:r5-C",
        "description": "Chose \\(\\frac{11}{13}\\)",
        "rootCause": "Parts Not Checked for Equal Size — Turned \\(\\frac{13}{11}\\) upside down so the top is smaller than the bottom, but that changes its size: \\(\\frac{13}{11} &gt; 1\\) while \\(\\frac{11}{13} &lt; 1\\).",
        "remediation": "A fraction names equal parts: check that every part is the same size before you count, and measure unequal parts in the smallest part."
      },
      {
        "misconceptionId": "G6-WRONGOP:r5-D",
        "description": "Chose \\(\\frac{4}{11}\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted the two biggest tops, \\(13 − 9 = 4\\), instead of comparing them; the biggest top is \\(13\\), so the largest fraction is \\(\\frac{13}{11}\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is the claim \\(\\frac{7}{10} + \\frac{5}{10} = \\frac{12}{10}\\) true? Choose the best reply.",
    "options": [
      {
        "text": "False: \\(\\frac{7}{10} + \\frac{5}{10} = \\frac{12}{20}\\)",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{7}{10} + \\frac{5}{10} = \\frac{12}{20}\\). Added the tops and the bottoms, \\(7 + 5 = 12\\) and \\(10 + 10 = 20\\), but tenths add as tenths: \\(\\frac{7}{10} + \\frac{5}{10} = \\frac{12}{10}\\).",
        "misconceptionId": "G6-FRACBOTTOMS:r6-A"
      },
      {
        "text": "False: a sum of fractions cannot pass \\(1\\)",
        "correct": false,
        "feedback": "Chose False: a sum of fractions cannot pass \\(1\\). Assumed a sum of fractions cannot go past \\(1\\), but it can: \\(\\frac{7}{10} + \\frac{5}{10} = \\frac{12}{10}\\), which is more than \\(1\\).",
        "misconceptionId": "G6-OTHER:r6-B"
      },
      {
        "text": "False: \\(\\frac{7}{10} + \\frac{5}{10} = 12\\)",
        "correct": false,
        "feedback": "Chose False: \\(\\frac{7}{10} + \\frac{5}{10} = 12\\). Wrote only the total of the tops, \\(7 + 5 = 12\\), and dropped the \\(10\\), but the answer is \\(12\\) tenths, \\(\\frac{12}{10}\\).",
        "misconceptionId": "G6-INCOMPLETE:r6-C"
      },
      {
        "text": "True: \\(7 + 5 = 12\\) tenths",
        "correct": true,
        "feedback": "Correct. Tenths add as tenths: \\(7 + 5 = 12\\) tenths, which is \\(\\frac{12}{10}\\), so the claim is true."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a sum of like fractions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-FRACBOTTOMS:r6-A",
        "description": "Chose False: \\(\\frac{7}{10} + \\frac{5}{10} = \\frac{12}{20}\\)",
        "rootCause": "Denominators Added Like Numerators — Added the tops and the bottoms, \\(7 + 5 = 12\\) and \\(10 + 10 = 20\\), but tenths add as tenths: \\(\\frac{7}{10} + \\frac{5}{10} = \\frac{12}{10}\\).",
        "remediation": "Like fractions keep their denominator: 3/7 + 2/7 = 5/7. Unlike fractions are first rewritten over a common denominator."
      },
      {
        "misconceptionId": "G6-OTHER:r6-B",
        "description": "Chose False: a sum of fractions cannot pass \\(1\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Assumed a sum of fractions cannot go past \\(1\\), but it can: \\(\\frac{7}{10} + \\frac{5}{10} = \\frac{12}{10}\\), which is more than \\(1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r6-C",
        "description": "Chose False: \\(\\frac{7}{10} + \\frac{5}{10} = 12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote only the total of the tops, \\(7 + 5 = 12\\), and dropped the \\(10\\), but the answer is \\(12\\) tenths, \\(\\frac{12}{10}\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Fractions and mixed numbers",
    "question": "Which list holds only improper fractions?",
    "options": [
      {
        "text": "\\(\\frac{4}{11}\\), \\(\\frac{5}{8}\\), \\(\\frac{2}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{11}\\), \\(\\frac{5}{8}\\), \\(\\frac{2}{9}\\). Put the bigger number on the bottom in every fraction, so each is less than \\(1\\) whole: \\(\\frac{4}{11} &lt; 1\\), \\(\\frac{5}{8} &lt; 1\\) and \\(\\frac{2}{9} &lt; 1\\). The improper list is \\(\\frac{11}{4}\\), \\(\\frac{8}{5}\\), \\(\\frac{9}{2}\\).",
        "misconceptionId": "G6-COMPARE:r7-A"
      },
      {
        "text": "\\(\\frac{11}{4}\\), \\(\\frac{5}{8}\\), \\(\\frac{9}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{4}\\), \\(\\frac{5}{8}\\), \\(\\frac{9}{2}\\). Turned \\(\\frac{8}{5}\\) upside down into \\(\\frac{5}{8}\\), which is less than \\(1\\) whole: \\(\\frac{5}{8} &lt; 1\\). Eight fifths is more than a whole: \\(\\frac{8}{5} &gt; 1\\).",
        "misconceptionId": "G6-FRACFLIP:r7-B"
      },
      {
        "text": "\\(\\frac{11}{4}\\), \\(\\frac{8}{5}\\), \\(\\frac{9}{2}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{11}{4} &gt; 1\\), \\(\\frac{8}{5} &gt; 1\\) and \\(\\frac{9}{2} &gt; 1\\), so every fraction in the list is improper."
      },
      {
        "text": "\\(\\frac{11}{4}\\), \\(\\frac{8}{5}\\), \\(\\frac{6}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{11}{4}\\), \\(\\frac{8}{5}\\), \\(\\frac{6}{7}\\). Took \\(\\frac{6}{7}\\) as improper because it is close to \\(1\\) whole, but \\(6\\) of \\(7\\) equal parts is still less than a whole: \\(\\frac{6}{7} &lt; 1\\).",
        "misconceptionId": "G6-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sorting fractions into proper, improper and mixed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r7-A",
        "description": "Chose \\(\\frac{4}{11}\\), \\(\\frac{5}{8}\\), \\(\\frac{2}{9}\\)",
        "rootCause": "Values Not Actually Compared — Put the bigger number on the bottom in every fraction, so each is less than \\(1\\) whole: \\(\\frac{4}{11} &lt; 1\\), \\(\\frac{5}{8} &lt; 1\\) and \\(\\frac{2}{9} &lt; 1\\).",
        "remediation": "The improper list is \\(\\frac{11}{4}\\), \\(\\frac{8}{5}\\), \\(\\frac{9}{2}\\)."
      },
      {
        "misconceptionId": "G6-FRACFLIP:r7-B",
        "description": "Chose \\(\\frac{11}{4}\\), \\(\\frac{5}{8}\\), \\(\\frac{9}{2}\\)",
        "rootCause": "Wrong Fraction Turned Over When Dividing (Reciprocal) — Turned \\(\\frac{8}{5}\\) upside down into \\(\\frac{5}{8}\\), which is less than \\(1\\) whole: \\(\\frac{5}{8} &lt; 1\\).",
        "remediation": "Eight fifths is more than a whole: \\(\\frac{8}{5} &gt; 1\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r7-D",
        "description": "Chose \\(\\frac{11}{4}\\), \\(\\frac{8}{5}\\), \\(\\frac{6}{7}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took \\(\\frac{6}{7}\\) as improper because it is close to \\(1\\) whole, but \\(6\\) of \\(7\\) equal parts is still less than a whole: \\(\\frac{6}{7} &lt; 1\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Adding and subtracting",
    "question": "Write \\(\\frac{5}{6} + \\frac{2}{6}\\) as a mixed number.",
    "options": [
      {
        "text": "\\(1\\frac{1}{6}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}\\), and \\(\\frac{7}{6} = \\frac{6}{6} + \\frac{1}{6} = 1\\frac{1}{6}\\)."
      },
      {
        "text": "\\(1\\frac{7}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{7}{6}\\). Added \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}\\), then wrote \\(1\\) in front but left \\(\\frac{7}{6}\\) as it was. Take the whole out of \\(\\frac{7}{6}\\): \\(\\frac{7}{6} = \\frac{6}{6} + \\frac{1}{6}\\), which leaves \\(\\frac{1}{6}\\), so \\(1\\frac{1}{6}\\).",
        "misconceptionId": "G6-OTHER:r8-B"
      },
      {
        "text": "\\(1\\frac{1}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{1}{7}\\). Added \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}\\) and found \\(1\\) whole with \\(1\\) left, then wrote the \\(1\\) over the top \\(7\\) instead of over \\(6\\). The parts are sixths, so \\(\\frac{7}{6} = 1\\frac{1}{6}\\).",
        "misconceptionId": "G6-FRACWHOLE:r8-C"
      },
      {
        "text": "\\(1\\frac{5}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(1\\frac{5}{6}\\). Added \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}\\), took out \\(1\\) whole, then wrote back the first top \\(5\\) as the leftover. \\(\\frac{7}{6} = \\frac{6}{6} + \\frac{1}{6}\\), so the leftover is \\(\\frac{1}{6}\\): \\(1\\frac{1}{6}\\).",
        "misconceptionId": "G6-FRACMIX:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a sum as a mixed number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r8-B",
        "description": "Chose \\(1\\frac{7}{6}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}\\), then wrote \\(1\\) in front but left \\(\\frac{7}{6}\\) as it was.",
        "remediation": "Take the whole out of \\(\\frac{7}{6}\\): \\(\\frac{7}{6} = \\frac{6}{6} + \\frac{1}{6}\\), which leaves \\(\\frac{1}{6}\\), so \\(1\\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G6-FRACWHOLE:r8-C",
        "description": "Chose \\(1\\frac{1}{7}\\)",
        "rootCause": "Fraction Written Over the Wrong Whole (Denominator) — Added \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}\\) and found \\(1\\) whole with \\(1\\) left, then wrote the \\(1\\) over the top \\(7\\) instead of over \\(6\\).",
        "remediation": "The parts are sixths, so \\(\\frac{7}{6} = 1\\frac{1}{6}\\)."
      },
      {
        "misconceptionId": "G6-FRACMIX:r8-D",
        "description": "Chose \\(1\\frac{5}{6}\\)",
        "rootCause": "Mixed Number and Improper Fraction Converted Wrongly — Added \\(\\frac{5}{6} + \\frac{2}{6} = \\frac{7}{6}\\), took out \\(1\\) whole, then wrote back the first top \\(5\\) as the leftover.",
        "remediation": "\\(\\frac{7}{6} = \\frac{6}{6} + \\frac{1}{6}\\), so the leftover is \\(\\frac{1}{6}\\): \\(1\\frac{1}{6}\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Equivalent fractions and lowest form",
    "question": "Which of these is NOT in lowest form?",
    "options": [
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\). Saw that \\(4\\) and \\(9\\) are both square numbers and assumed they share a factor, but \\(4 = 2 × 2\\) and \\(9 = 3 × 3\\) share only \\(1\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-A"
      },
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\). Counted \\(1\\) as a common factor of \\(7\\) and \\(12\\), but dividing by \\(1\\) changes nothing: \\(7 ÷ 1 = 7\\) and \\(12 ÷ 1 = 12\\).",
        "misconceptionId": "G6-COUNT:r9-B"
      },
      {
        "text": "\\(\\frac{6}{12}\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) and \\(12\\) share the factor \\(6\\): \\(6 ÷ 6 = 1\\) and \\(12 ÷ 6 = 2\\), so \\(\\frac{6}{12} = \\frac{1}{2}\\)."
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Saw that \\(8\\) has the factors \\(2\\) and \\(4\\) and assumed \\(5\\) must share one, but \\(5\\) has only the factors \\(1\\) and \\(5\\).",
        "misconceptionId": "G6-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a fraction is in lowest form.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r9-A",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Saw that \\(4\\) and \\(9\\) are both square numbers and assumed they share a factor, but \\(4 = 2 × 2\\) and \\(9 = 3 × 3\\) share only \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-COUNT:r9-B",
        "description": "Chose \\(\\frac{7}{12}\\)",
        "rootCause": "Counting Off-By-One — Counted \\(1\\) as a common factor of \\(7\\) and \\(12\\), but dividing by \\(1\\) changes nothing: \\(7 ÷ 1 = 7\\) and \\(12 ÷ 1 = 12\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r9-D",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Saw that \\(8\\) has the factors \\(2\\) and \\(4\\) and assumed \\(5\\) must share one, but \\(5\\) has only the factors \\(1\\) and \\(5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Multiplying and dividing proper fractions",
    "question": "\\(\\frac{7}{8} × \\frac{2}{3}\\) is smaller than which?",
    "options": [
      {
        "text": "Only \\(\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose Only \\(\\frac{7}{8}\\). Compared the numerators of \\(\\frac{7}{12}\\) and \\(\\frac{2}{3}\\): \\(7 &gt; 2\\), so thought the product was larger than \\(\\frac{2}{3}\\), but \\(\\frac{7}{12} &lt; \\frac{8}{12}\\) and \\(\\frac{8}{12} = \\frac{2}{3}\\).",
        "misconceptionId": "G6-COMPAREFRAC:r10-A"
      },
      {
        "text": "Both \\(\\frac{7}{8}\\) and \\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{7}{8} × \\frac{2}{3} = \\frac{14}{24} = \\frac{7}{12}\\), and \\(\\frac{7}{12} &lt; \\frac{2}{3} &lt; \\frac{7}{8}\\)."
      },
      {
        "text": "Only \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose Only \\(\\frac{2}{3}\\). Compared the denominators of \\(\\frac{7}{12}\\) and \\(\\frac{7}{8}\\): \\(12 &gt; 8\\), so thought \\(\\frac{7}{12}\\) was the larger fraction, but with the same top the bigger denominator gives smaller parts, so \\(\\frac{7}{12} &lt; \\frac{7}{8}\\).",
        "misconceptionId": "G6-COMPAREFRAC:r10-C"
      },
      {
        "text": "Neither \\(\\frac{7}{8}\\) nor \\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose Neither \\(\\frac{7}{8}\\) nor \\(\\frac{2}{3}\\). Assumed that multiplying always makes a number bigger, but \\(\\frac{7}{8} × \\frac{2}{3} = \\frac{7}{12}\\) and \\(\\frac{7}{12} &lt; \\frac{2}{3} &lt; \\frac{7}{8}\\).",
        "misconceptionId": "G6-COMPARE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing \\(\\frac{5}{8} × \\frac{3}{4}\\) with its two factors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPAREFRAC:r10-A",
        "description": "Chose Only \\(\\frac{7}{8}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared the numerators of \\(\\frac{7}{12}\\) and \\(\\frac{2}{3}\\): \\(7 &gt; 2\\), so thought the product was larger than \\(\\frac{2}{3}\\), but \\(\\frac{7}{12} &lt; \\frac{8}{12}\\) and \\(\\frac{8}{12} = \\frac{2}{3}\\).",
        "remediation": "Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8)."
      },
      {
        "misconceptionId": "G6-COMPAREFRAC:r10-C",
        "description": "Chose Only \\(\\frac{2}{3}\\)",
        "rootCause": "Fractions Compared by One Number Only — Compared the denominators of \\(\\frac{7}{12}\\) and \\(\\frac{7}{8}\\): \\(12 &gt; 8\\), so thought \\(\\frac{7}{12}\\) was the larger fraction, but with the same top the bigger denominator gives smaller parts, so \\(\\frac{7}{12} &lt; \\frac{7}{8}\\).",
        "remediation": "Compare fractions with the same denominator by their numerators; otherwise write them over a common denominator first (3/4 = 6/8)."
      },
      {
        "misconceptionId": "G6-COMPARE:r10-D",
        "description": "Chose Neither \\(\\frac{7}{8}\\) nor \\(\\frac{2}{3}\\)",
        "rootCause": "Values Not Actually Compared — Assumed that multiplying always makes a number bigger, but \\(\\frac{7}{8} × \\frac{2}{3} = \\frac{7}{12}\\) and \\(\\frac{7}{12} &lt; \\frac{2}{3} &lt; \\frac{7}{8}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Comparing and ordering",
    "question": "Which is larger, \\(\\frac{3}{5}\\) or \\(\\frac{4}{5}\\)?",
    "options": [
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Picked the fraction with the smaller top, but with equal bottoms the bigger top is the larger fraction: \\(4 &gt; 3\\), so \\(\\frac{4}{5}\\).",
        "misconceptionId": "G6-COMPARE:r11-A"
      },
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\). Added the tops and the bottoms across, \\(3 + 4 = 7\\) and \\(5 + 5 = 10\\), which is not a comparison; the larger fraction is \\(\\frac{4}{5}\\).",
        "misconceptionId": "G6-COMPARE:r11-B"
      },
      {
        "text": "\\(\\frac{4}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{3}\\). Made a new fraction from the two tops, \\(4\\) over \\(3\\), instead of comparing the fractions; the bigger top is \\(4\\), so \\(\\frac{4}{5}\\) is larger.",
        "misconceptionId": "G6-WRONGOP:r11-C"
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": true,
        "feedback": "Correct. Same bottoms, so the bigger top wins: \\(4 &gt; 3\\), so \\(\\frac{4}{5} &gt; \\frac{3}{5}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing fractions with the same denominator.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:r11-A",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Values Not Actually Compared — Picked the fraction with the smaller top, but with equal bottoms the bigger top is the larger fraction: \\(4 &gt; 3\\), so \\(\\frac{4}{5}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-COMPARE:r11-B",
        "description": "Chose \\(\\frac{7}{10}\\)",
        "rootCause": "Values Not Actually Compared — Added the tops and the bottoms across, \\(3 + 4 = 7\\) and \\(5 + 5 = 10\\), which is not a comparison; the larger fraction is \\(\\frac{4}{5}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-WRONGOP:r11-C",
        "description": "Chose \\(\\frac{4}{3}\\)",
        "rootCause": "Wrong Operation Substituted — Made a new fraction from the two tops, \\(4\\) over \\(3\\), instead of comparing the fractions; the bigger top is \\(4\\), so \\(\\frac{4}{5}\\) is larger.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which is worked out first in \\((\\frac{5}{6} − \\frac{1}{6}) × 3\\)?",
    "options": [
      {
        "text": "\\(\\frac{5}{6} − \\frac{1}{6}\\)",
        "correct": true,
        "feedback": "Correct. A bracket is worked out first, so \\(\\frac{5}{6} − \\frac{1}{6} = \\frac{4}{6}\\) is done before the × \\(3\\)."
      },
      {
        "text": "\\(\\frac{5}{6} × 3\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6} × 3\\). Multiplied the first fraction by \\(3\\) as if the \\(3\\) belonged to the \\(\\frac{5}{6}\\), but the bracket \\(\\frac{5}{6} − \\frac{1}{6}\\) comes first.",
        "misconceptionId": "G6-OPORDER:r12-B"
      },
      {
        "text": "\\(\\frac{5}{6} − 3\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{6} − 3\\). Subtracted the \\(3\\) from the \\(\\frac{5}{6}\\) and skipped the \\(\\frac{1}{6}\\), but the bracket holds \\(\\frac{5}{6} − \\frac{1}{6}\\), which comes first.",
        "misconceptionId": "G6-OPORDER:r12-C"
      },
      {
        "text": "\\(\\frac{1}{6} × 3\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6} × 3\\). Multiplied \\(\\frac{1}{6}\\) by \\(3\\) first because × usually comes first, but the bracket is worked out before anything else.",
        "misconceptionId": "G6-OPORDER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding which part of an expression is worked out first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OPORDER:r12-B",
        "description": "Chose \\(\\frac{5}{6} × 3\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Multiplied the first fraction by \\(3\\) as if the \\(3\\) belonged to the \\(\\frac{5}{6}\\), but the bracket \\(\\frac{5}{6} − \\frac{1}{6}\\) comes first.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G6-OPORDER:r12-C",
        "description": "Chose \\(\\frac{5}{6} − 3\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Subtracted the \\(3\\) from the \\(\\frac{5}{6}\\) and skipped the \\(\\frac{1}{6}\\), but the bracket holds \\(\\frac{5}{6} − \\frac{1}{6}\\), which comes first.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
      },
      {
        "misconceptionId": "G6-OPORDER:r12-D",
        "description": "Chose \\(\\frac{1}{6} × 3\\)",
        "rootCause": "Bracket Order Broken (Wrong Part Worked First) — Multiplied \\(\\frac{1}{6}\\) by \\(3\\) first because × usually comes first, but the bracket is worked out before anything else.",
        "remediation": "Brackets first, then powers, then × and ÷, then + and −."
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
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Fractions and mixed numbers, equivalent fractions and lowest form, comparing and ordering, adding and subtracting, multiplying and dividing proper fractions, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: fractions and mixed numbers, equivalent fractions and lowest form, comparing and ordering fractions, adding and subtracting them, multiplying and dividing proper fractions, and problems that need several of these at once. Write your working on paper before you choose. In this chapter a fraction is written like 3/4, a mixed number like 2 1/3 and a blank like ☐. Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
