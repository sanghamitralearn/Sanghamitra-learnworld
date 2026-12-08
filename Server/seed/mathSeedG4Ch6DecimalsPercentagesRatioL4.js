// Decimals, Percentages and Ratio — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-decimals-percentages-ratio-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch6DecimalsPercentagesRatioL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-6-decimals-percentages-ratio";
const CHAPTER_NAME = "Decimals, Percentages and Ratio";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Decimal place value",
  "C2": "Comparing, ordering and rounding",
  "C3": "Adding and subtracting decimals",
  "C4": "Multiplying and dividing by 10 and 100, doubling, halving",
  "C5": "Percentages and equivalence",
  "C6": "Ratio and mixed problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "tier": "S",
    "question": "A shop label reads \\(5.09\\) litres. What does the \\(0\\) in that reading tell you?",
    "options": [
      {
        "text": "There are no tenths of a litre.",
        "correct": true,
        "feedback": "Correct. The \\(0\\) stands in the first column after the point, so no tenths of a litre are counted, while the \\(9\\) gives nine hundredths."
      },
      {
        "text": "There are no hundredths of a litre.",
        "correct": false,
        "feedback": "Chose that there are no hundredths of a litre. Named the two columns after the point in the wrong order, hundredths first, so the \\(0\\) was taken for the hundredths digit; the \\(9\\) fills it.",
        "misconceptionId": "G4-DECPLACE:w1-B"
      },
      {
        "text": "There are no whole litres.",
        "correct": false,
        "feedback": "Chose that there are no whole litres. Looked in front of the point for the \\(0\\), but the \\(5\\) standing there counts five whole litres.",
        "misconceptionId": "G4-HALFDOUBLE:w1-C"
      },
      {
        "text": "The \\(9\\) is worth nine tenths of a litre.",
        "correct": false,
        "feedback": "Chose that the \\(9\\) is worth nine tenths of a litre. Stepped over the \\(0\\) and read the \\(9\\) as the digit beside the point, one column too far left.",
        "misconceptionId": "G4-DECPLACE:w1-D"
      }
    ],
    "retryHint": "Point to the two columns after the point, name them in order, and see which one the \\(0\\) is sitting in.",
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:w1-B",
        "description": "Chose There are no hundredths of a litre.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Named the two columns after the point in the wrong order, hundredths first, so the \\(0\\) was taken for the hundredths digit; the \\(9\\) fills it.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:w1-C",
        "description": "Chose There are no whole litres.",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Looked in front of the point for the \\(0\\), but the \\(5\\) standing there counts five whole litres.",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G4-DECPLACE:w1-D",
        "description": "Chose The \\(9\\) is worth nine tenths of a litre.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Stepped over the \\(0\\) and read the \\(9\\) as the digit beside the point, one column too far left.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "tier": "S",
    "question": "A dye mix of \\(3.8\\) litres colours one day's bottles. Tomorrow the stall needs half as much. How much dye is that?",
    "options": [
      {
        "text": "\\(1.4\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.4\\) litres. Halved the \\(3\\) litres to \\(1\\) and threw away the leftover litre, then halved the \\(8\\) tenths to \\(4\\) tenths, \\(1 + 0.4 = 1.4\\). The leftover litre adds \\(0.5\\), so tomorrow takes \\(1.9\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:w2-A"
      },
      {
        "text": "\\(1.9\\) litres",
        "correct": true,
        "feedback": "Correct. Half of \\(3\\) litres is \\(1.5\\) and half of \\(8\\) tenths is \\(4\\) tenths, and \\(1.5 + 0.4 = 1.9\\)."
      },
      {
        "text": "\\(2.3\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.3\\) litres. Halved the \\(3\\) litres to \\(1.5\\) and copied the \\(8\\) tenths down without halving them, \\(1.5 + 0.8 = 2.3\\). Halving the tenths too gives \\(1.9\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:w2-C"
      },
      {
        "text": "\\(3.4\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.4\\) litres. Halved the \\(8\\) tenths to \\(4\\) tenths and left the \\(3\\) whole litres standing, \\(3 + 0.4 = 3.4\\). The litres are halved as well: \\(1.9\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:w2-D"
      }
    ],
    "retryHint": "Halve the whole litres first, then halve the tenths, and add the two halves together.",
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:w2-A",
        "description": "Chose \\(1.4\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(3\\) litres to \\(1\\) and threw away the leftover litre, then halved the \\(8\\) tenths to \\(4\\) tenths, \\(1 + 0.4 = 1.4\\).",
        "remediation": "The leftover litre adds \\(0.5\\), so tomorrow takes \\(1.9\\) litres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:w2-C",
        "description": "Chose \\(2.3\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(3\\) litres to \\(1.5\\) and copied the \\(8\\) tenths down without halving them, \\(1.5 + 0.8 = 2.3\\).",
        "remediation": "Halving the tenths too gives \\(1.9\\) litres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:w2-D",
        "description": "Chose \\(3.4\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(8\\) tenths to \\(4\\) tenths and left the \\(3\\) whole litres standing, \\(3 + 0.4 = 3.4\\).",
        "remediation": "The litres are halved as well: \\(1.9\\) litres."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "S",
    "question": "The long jump tape runs from \\(0\\) m to \\(5\\) m. Which of these jumps lands between the \\(3\\) m and \\(4\\) m marks?",
    "options": [
      {
        "text": "\\(2.9\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.9\\) metres. Rounded the jump to \\(3\\) m first and then counted the rounded value as lying inside the gap. The tape reads \\(2.9\\) m, which sits below the \\(3\\) m mark, between \\(2\\) m and \\(3\\) m.",
        "misconceptionId": "G4-ROUND:w3-A"
      },
      {
        "text": "\\(4.05\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.05\\) metres. Read the \\(05\\) in \\(4.05\\) m as a small amount taken off, placing the jump just under the \\(4\\) m mark. Those digits are added on, so \\(4.05\\) m lies above \\(4\\) m.",
        "misconceptionId": "G4-OTHER:w3-B"
      },
      {
        "text": "\\(3.4\\) metres",
        "correct": true,
        "feedback": "Correct. \\(3.4\\) m has \\(3\\) whole metres and \\(4\\) tenths more, so it lands past the \\(3\\) m mark and short of the \\(4\\) m mark."
      },
      {
        "text": "\\(4.3\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.3\\) metres. Picked the jump whose two digits, \\(4\\) and \\(3\\), match the two marks named in the question. The whole number in front of the point gives the mark below, and for \\(4.3\\) m that mark is \\(4\\) m.",
        "misconceptionId": "G4-DECPLACE:w3-D"
      }
    ],
    "retryHint": "Look at the whole number in front of the point: it has to be \\(3\\).",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w3-A",
        "description": "Chose \\(2.9\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded the jump to \\(3\\) m first and then counted the rounded value as lying inside the gap.",
        "remediation": "The tape reads \\(2.9\\) m, which sits below the \\(3\\) m mark, between \\(2\\) m and \\(3\\) m."
      },
      {
        "misconceptionId": "G4-OTHER:w3-B",
        "description": "Chose \\(4.05\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Read the \\(05\\) in \\(4.05\\) m as a small amount taken off, placing the jump just under the \\(4\\) m mark.",
        "remediation": "Those digits are added on, so \\(4.05\\) m lies above \\(4\\) m."
      },
      {
        "misconceptionId": "G4-DECPLACE:w3-D",
        "description": "Chose \\(4.3\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Picked the jump whose two digits, \\(4\\) and \\(3\\), match the two marks named in the question.",
        "remediation": "The whole number in front of the point gives the mark below, and for \\(4.3\\) m that mark is \\(4\\) m."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "tier": "S",
    "question": "At a book fair, \\(70\\) books were on one table and \\(10\\%\\) of them were sold before lunch. How many books were sold?",
    "options": [
      {
        "text": "\\(10\\) books",
        "correct": false,
        "feedback": "Chose \\(10\\) books. Counted the \\(10\\) in front of the percent sign as a number of books; \\(10\\%\\) means \\(10\\) books in every hundred, which is a tenth of the table.",
        "misconceptionId": "G4-PERCENT:w4-A"
      },
      {
        "text": "\\(60\\) books",
        "correct": false,
        "feedback": "Chose \\(60\\) books. Took \\(10\\) away from the \\(70\\) books, as if \\(10\\%\\) meant ten books off the table; \\(10\\%\\) is one tenth of the \\(70\\) books.",
        "misconceptionId": "G4-PERCENT:w4-B"
      },
      {
        "text": "\\(63\\) books",
        "correct": false,
        "feedback": "Chose \\(63\\) books. Gave the books still unsold on the table; the question asks how many were sold, which is one tenth of the \\(70\\).",
        "misconceptionId": "G4-DECPLACE:w4-C"
      },
      {
        "text": "\\(7\\) books",
        "correct": true,
        "feedback": "Correct. \\(10\\%\\) is \\(10\\) in every \\(100\\), which is a tenth, and a tenth of \\(70\\) books is \\(7\\) books."
      }
    ],
    "retryHint": "\\(10\\%\\) is one tenth. Split the books on the table into ten equal groups and take one group.",
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:w4-A",
        "description": "Chose \\(10\\) books",
        "rootCause": "Percentage Read as a Plain Number — Counted the \\(10\\) in front of the percent sign as a number of books; \\(10\\%\\) means \\(10\\) books in every hundred, which is a tenth of the table.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:w4-B",
        "description": "Chose \\(60\\) books",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\) away from the \\(70\\) books, as if \\(10\\%\\) meant ten books off the table; \\(10\\%\\) is one tenth of the \\(70\\) books.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-DECPLACE:w4-C",
        "description": "Chose \\(63\\) books",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Gave the books still unsold on the table; the question asks how many were sold, which is one tenth of the \\(70\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "tier": "S",
    "question": "A ribbon is exactly \\(1\\) metre long. Meera snips off \\(0.45\\) metres. How long is the ribbon now?",
    "options": [
      {
        "text": "\\(0.95\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.95\\) metres. Read the snipped piece as \\(0.05\\) metres, five hundredths rather than forty-five, so almost nothing came off the metre.",
        "misconceptionId": "G4-DECALIGN:w5-A"
      },
      {
        "text": "\\(0.6\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.6\\) metres. Took away only the \\(4\\) tenths of the snipped piece and left its \\(5\\) hundredths on the ribbon, giving \\(1 − 0.4\\).",
        "misconceptionId": "G4-DECALIGN:w5-B"
      },
      {
        "text": "\\(0.65\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.65\\) metres. Paired the \\(4\\) tenths with \\(6\\) tenths to fill the metre and then copied the \\(5\\) hundredths down beside them, so the hundredths were added back.",
        "misconceptionId": "G4-HALFDOUBLE:w5-C"
      },
      {
        "text": "\\(0.55\\) metres",
        "correct": true,
        "feedback": "Correct. One metre is \\(100\\) hundredths, and \\(100 − 45 = 55\\) hundredths, so \\(0.55\\) metres of ribbon is left."
      }
    ],
    "retryHint": "Think of the metre as \\(100\\) hundredths, then take away the \\(45\\) hundredths that were snipped off.",
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:w5-A",
        "description": "Chose \\(0.95\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Read the snipped piece as \\(0.05\\) metres, five hundredths rather than forty-five, so almost nothing came off the metre.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECALIGN:w5-B",
        "description": "Chose \\(0.6\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Took away only the \\(4\\) tenths of the snipped piece and left its \\(5\\) hundredths on the ribbon, giving \\(1 − 0.4\\).",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:w5-C",
        "description": "Chose \\(0.65\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Paired the \\(4\\) tenths with \\(6\\) tenths to fill the metre and then copied the \\(5\\) hundredths down beside them, so the hundredths were added back.",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "tier": "S",
    "question": "A nursery plants \\(3\\) lemon saplings for every \\(5\\) rose saplings. How many lemon saplings go with \\(10\\) rose saplings?",
    "options": [
      {
        "text": "\\(8\\) lemon saplings",
        "correct": false,
        "feedback": "Chose \\(8\\) lemon saplings. Added \\(5\\) to the \\(3\\) lemon saplings because the rose saplings went up by \\(5\\). The two sides double together, giving \\(6\\) lemon saplings.",
        "misconceptionId": "G4-RATIO:w6-A"
      },
      {
        "text": "\\(6\\) lemon saplings",
        "correct": true,
        "feedback": "Correct. \\(10\\) rose saplings is twice \\(5\\) rose saplings, so the lemon saplings double to \\(3 × 2 = 6\\)."
      },
      {
        "text": "\\(15\\) lemon saplings",
        "correct": false,
        "feedback": "Chose \\(15\\) lemon saplings. Multiplied the \\(3\\) lemon saplings by \\(5\\), the rose number inside the pattern, instead of doubling. Doubling gives \\(6\\) lemon saplings.",
        "misconceptionId": "G4-RATIO:w6-C"
      },
      {
        "text": "\\(30\\) lemon saplings",
        "correct": false,
        "feedback": "Chose \\(30\\) lemon saplings. Multiplied the \\(3\\) lemon saplings by \\(10\\), the rose saplings planted, instead of by \\(2\\). Ten rose saplings is twice five, so \\(6\\) lemon saplings go with them.",
        "misconceptionId": "G4-RATIO:w6-D"
      }
    ],
    "retryHint": "Ask how many times \\(5\\) rose saplings go into \\(10\\) rose saplings, then do the same to the lemon saplings.",
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:w6-A",
        "description": "Chose \\(8\\) lemon saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(5\\) to the \\(3\\) lemon saplings because the rose saplings went up by \\(5\\).",
        "remediation": "The two sides double together, giving \\(6\\) lemon saplings."
      },
      {
        "misconceptionId": "G4-RATIO:w6-C",
        "description": "Chose \\(15\\) lemon saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the \\(3\\) lemon saplings by \\(5\\), the rose number inside the pattern, instead of doubling.",
        "remediation": "Doubling gives \\(6\\) lemon saplings."
      },
      {
        "misconceptionId": "G4-RATIO:w6-D",
        "description": "Chose \\(30\\) lemon saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the \\(3\\) lemon saplings by \\(10\\), the rose saplings planted, instead of by \\(2\\).",
        "remediation": "Ten rose saplings is twice five, so \\(6\\) lemon saplings go with them."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "tier": "S",
    "question": "A rain-gauge card reads \\(0.3\\) millimetres. How many hundredths of a millimetre is that?",
    "options": [
      {
        "text": "thirty hundredths of a millimetre",
        "correct": true,
        "feedback": "Correct. One tenth is ten hundredths, so three tenths is three lots of ten hundredths, which is thirty hundredths of a millimetre."
      },
      {
        "text": "three hundredths of a millimetre",
        "correct": false,
        "feedback": "Chose three hundredths of a millimetre. Kept the digit and renamed its column, but three tenths of rain is ten times three hundredths.",
        "misconceptionId": "G4-DECPLACE:w7-B"
      },
      {
        "text": "ten hundredths of a millimetre",
        "correct": false,
        "feedback": "Chose ten hundredths of a millimetre. Counted the hundredths in one tenth and stopped there, leaving the card's other two tenths out.",
        "misconceptionId": "G4-DECPLACE:w7-C"
      },
      {
        "text": "three hundred hundredths of a millimetre",
        "correct": false,
        "feedback": "Chose three hundred hundredths of a millimetre. Shifted the digits two columns instead of one while changing tenths into hundredths.",
        "misconceptionId": "G4-DECPLACE:w7-D"
      }
    ],
    "retryHint": "Work out how many hundredths make one tenth, then count that many for every tenth the card shows.",
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:w7-B",
        "description": "Chose three hundredths of a millimetre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Kept the digit and renamed its column, but three tenths of rain is ten times three hundredths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:w7-C",
        "description": "Chose ten hundredths of a millimetre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the hundredths in one tenth and stopped there, leaving the card's other two tenths out.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:w7-D",
        "description": "Chose three hundred hundredths of a millimetre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Shifted the digits two columns instead of one while changing tenths into hundredths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "tier": "S",
    "question": "One tin is \\(0.3\\) full and another is \\(35\\%\\) full. Which holds more paint, and how do you know?",
    "options": [
      {
        "text": "The \\(0.3\\) tin, because tenths are bigger than hundredths",
        "correct": false,
        "feedback": "Chose the \\(0.3\\) tin. Compared the names of the places rather than the sizes, letting any count of tenths beat any count of hundredths. \\(0.3\\) is \\(30\\) hundredths, under \\(35\\) hundredths.",
        "misconceptionId": "G4-DECPLACE:w8-A"
      },
      {
        "text": "The \\(35\\%\\) tin, because \\(35\\) is a bigger number than \\(3\\)",
        "correct": false,
        "feedback": "Chose the \\(35\\%\\) tin on the wrong ground. Judged \\(35\\) against \\(3\\) as whole numbers, a test that would also rank \\(35\\%\\) above \\(0.4\\). Writing \\(0.3\\) as \\(30\\) hundredths is what settles it.",
        "misconceptionId": "G4-PERCENT:w8-B"
      },
      {
        "text": "The \\(35\\%\\) tin, because \\(35\\) hundredths beat \\(30\\) hundredths",
        "correct": true,
        "feedback": "Correct. \\(0.3\\) is \\(30\\) hundredths and \\(35\\%\\) is \\(35\\) hundredths, so the \\(35\\%\\) tin holds more."
      },
      {
        "text": "They hold the same, because \\(0.3\\) is another way of writing \\(35\\%\\)",
        "correct": false,
        "feedback": "Chose that they hold the same. Rewrote \\(35\\%\\) as \\(0.35\\) and then dropped the \\(5\\), which made it look like \\(0.3\\). The two tins differ by \\(5\\) hundredths.",
        "misconceptionId": "G4-PERCENT:w8-D"
      }
    ],
    "retryHint": "Write both amounts as hundredths of a tin before you decide which is larger.",
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:w8-A",
        "description": "Chose The \\(0.3\\) tin, because tenths are bigger than hundredths",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Compared the names of the places rather than the sizes, letting any count of tenths beat any count of hundredths.",
        "remediation": "\\(0.3\\) is \\(30\\) hundredths, under \\(35\\) hundredths."
      },
      {
        "misconceptionId": "G4-PERCENT:w8-B",
        "description": "Chose The \\(35\\%\\) tin, because \\(35\\) is a bigger number than \\(3\\)",
        "rootCause": "Percentage Read as a Plain Number — Judged \\(35\\) against \\(3\\) as whole numbers, a test that would also rank \\(35\\%\\) above \\(0.4\\).",
        "remediation": "Writing \\(0.3\\) as \\(30\\) hundredths is what settles it."
      },
      {
        "misconceptionId": "G4-PERCENT:w8-D",
        "description": "Chose They hold the same, because \\(0.3\\) is another way of writing \\(35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Rewrote \\(35\\%\\) as \\(0.35\\) and then dropped the \\(5\\), which made it look like \\(0.3\\).",
        "remediation": "The two tins differ by \\(5\\) hundredths."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "tier": "S",
    "question": "A bus ticket shows \\(20.75\\) kilometres. Which digit stands in the tenths place?",
    "options": [
      {
        "text": "the \\(0\\)",
        "correct": false,
        "feedback": "Chose the \\(0\\). Counted one column to the left of the point instead of one to the right, where the \\(0\\) counts whole kilometres.",
        "misconceptionId": "G4-DECALIGN:d1-A"
      },
      {
        "text": "the \\(5\\)",
        "correct": false,
        "feedback": "Chose the \\(5\\). Counted the columns from the ticket's right-hand end, so the last digit was named the tenths; it sits in the hundredths column.",
        "misconceptionId": "G4-DECCOMPARE:d1-B"
      },
      {
        "text": "the \\(2\\)",
        "correct": false,
        "feedback": "Chose the \\(2\\). Took the digit printed first, reading the ticket as if it were a whole number; the \\(2\\) stands in the tens column.",
        "misconceptionId": "G4-DECPLACE:d1-C"
      },
      {
        "text": "the \\(7\\)",
        "correct": true,
        "feedback": "Correct. Counting rightwards from the point, the first column is the tenths, and the \\(7\\) stands there."
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:d1-A",
        "description": "Chose the \\(0\\)",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted one column to the left of the point instead of one to the right, where the \\(0\\) counts whole kilometres.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d1-B",
        "description": "Chose the \\(5\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Counted the columns from the ticket's right-hand end, so the last digit was named the tenths; it sits in the hundredths column.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-DECPLACE:d1-C",
        "description": "Chose the \\(2\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the digit printed first, reading the ticket as if it were a whole number; the \\(2\\) stands in the tens column.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "tier": "S",
    "question": "Each reel holds \\(2.35\\) metres of piping cord. A double hem needs two reels. How much cord is that?",
    "options": [
      {
        "text": "\\(4.7\\) metres",
        "correct": true,
        "feedback": "Correct. Two lots of \\(2\\) metres make \\(4\\), and two lots of \\(35\\) hundredths make \\(70\\) hundredths, so \\(2.35 × 2 = 4.7\\)."
      },
      {
        "text": "\\(4.35\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.35\\) metres. Doubled the \\(2\\) whole metres to \\(4\\) and copied the \\(35\\) hundredths down unchanged, \\(4 + 0.35 = 4.35\\). The hundredths double as well: \\(4.7\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:d2-B"
      },
      {
        "text": "\\(4.6\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.6\\) metres. Doubled the \\(2.3\\) and left the \\(5\\) hundredths out of the doubling, \\(2.3 × 2 = 4.6\\). Those \\(5\\) hundredths double to \\(10\\) hundredths, giving \\(4.7\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:d2-C"
      },
      {
        "text": "\\(2.7\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.7\\) metres. Doubled the \\(35\\) hundredths to \\(70\\) hundredths and left the \\(2\\) whole metres standing, \\(2 + 0.7 = 2.7\\). The metres double too, so a double hem takes \\(4.7\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:d2-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d2-B",
        "description": "Chose \\(4.35\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(2\\) whole metres to \\(4\\) and copied the \\(35\\) hundredths down unchanged, \\(4 + 0.35 = 4.35\\).",
        "remediation": "The hundredths double as well: \\(4.7\\) metres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d2-C",
        "description": "Chose \\(4.6\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(2.3\\) and left the \\(5\\) hundredths out of the doubling, \\(2.3 × 2 = 4.6\\).",
        "remediation": "Those \\(5\\) hundredths double to \\(10\\) hundredths, giving \\(4.7\\) metres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d2-D",
        "description": "Chose \\(2.7\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(35\\) hundredths to \\(70\\) hundredths and left the \\(2\\) whole metres standing, \\(2 + 0.7 = 2.7\\).",
        "remediation": "The metres double too, so a double hem takes \\(4.7\\) metres."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "T",
    "question": "Imran listed four parcels in this order: \\(6.9\\) kg, \\(6.75\\) kg, \\(6.7\\) kg, \\(6.08\\) kg. Which statement about his list is true?",
    "options": [
      {
        "text": "The \\(6.08\\) kg parcel belongs at the front of the list.",
        "correct": false,
        "feedback": "Chose the \\(6.08\\) kg parcel for the front. Read \\(08\\) as the largest amount after any point and moved that parcel to the heavy end. Written with two places the masses are \\(6.90\\), \\(6.75\\), \\(6.70\\) and \\(6.08\\), so \\(6.08\\) kg is the lightest.",
        "misconceptionId": "G4-SHIFT10:d3-A"
      },
      {
        "text": "The parcels already run from \\(6.9\\) kg down to \\(6.08\\) kg in order.",
        "correct": true,
        "feedback": "Correct. As hundredths the masses read \\(690\\), \\(675\\), \\(670\\) and \\(608\\), which falls from heaviest to lightest exactly as Imran wrote it."
      },
      {
        "text": "The \\(6.9\\) kg parcel belongs at the end of the list.",
        "correct": false,
        "feedback": "Chose the \\(6.9\\) kg parcel for the end. Took the shortest numeral in the list as the lightest parcel and sent it to the bottom. Nine tenths is \\(90\\) hundredths, the largest part of all, so \\(6.9\\) kg belongs first.",
        "misconceptionId": "G4-DECCOMPARE:d3-C"
      },
      {
        "text": "The \\(6.75\\) kg parcel belongs after the \\(6.7\\) kg parcel.",
        "correct": false,
        "feedback": "Chose the \\(6.75\\) kg parcel for later in the list. Judged \\(75\\) hundredths to be less than \\(7\\) tenths because \\(7\\) tenths is written with fewer digits. Seven tenths is \\(70\\) hundredths, so \\(6.75\\) kg is heavier and already stands in the right place.",
        "misconceptionId": "G4-DECCOMPARE:d3-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHIFT10:d3-A",
        "description": "Chose The \\(6.08\\) kg parcel belongs at the front of the list.",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Read \\(08\\) as the largest amount after any point and moved that parcel to the heavy end.",
        "remediation": "Written with two places the masses are \\(6.90\\), \\(6.75\\), \\(6.70\\) and \\(6.08\\), so \\(6.08\\) kg is the lightest."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d3-C",
        "description": "Chose The \\(6.9\\) kg parcel belongs at the end of the list.",
        "rootCause": "Decimals Compared as Whole Numbers — Took the shortest numeral in the list as the lightest parcel and sent it to the bottom.",
        "remediation": "Nine tenths is \\(90\\) hundredths, the largest part of all, so \\(6.9\\) kg belongs first."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d3-D",
        "description": "Chose The \\(6.75\\) kg parcel belongs after the \\(6.7\\) kg parcel.",
        "rootCause": "Decimals Compared as Whole Numbers — Judged \\(75\\) hundredths to be less than \\(7\\) tenths because \\(7\\) tenths is written with fewer digits.",
        "remediation": "Seven tenths is \\(70\\) hundredths, so \\(6.75\\) kg is heavier and already stands in the right place."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "tier": "H",
    "question": "At the fair, \\(25\\%\\) of a stall's takings came from books, \\(\\frac{1}{10}\\) from juice, the rest from food. What percentage came from food?",
    "options": [
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Added the books' \\(25\\%\\) to the juice's \\(10\\%\\) and gave the two shares together; the food's share is the part of the takings left over.",
        "misconceptionId": "G4-PERCENT:d4-A"
      },
      {
        "text": "\\(74\\%\\)",
        "correct": false,
        "feedback": "Chose \\(74\\%\\). Read \\(\\frac{1}{10}\\) as \\(1\\%\\) and took \\(25\\%\\) and \\(1\\%\\) from the whole takings; \\(\\frac{1}{10}\\) is \\(10\\) hundredths, which is \\(10\\%\\).",
        "misconceptionId": "G4-PERCENT:d4-B"
      },
      {
        "text": "\\(65\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{10}\\) is \\(10\\%\\), so books and juice take \\(25\\% + 10\\% = 35\\%\\), and the food is \\(100\\% − 35\\% = 65\\%\\)."
      },
      {
        "text": "\\(75\\%\\)",
        "correct": false,
        "feedback": "Chose \\(75\\%\\). Took only the books' \\(25\\%\\) from the whole takings and left the juice's share in with the food; both named shares come off.",
        "misconceptionId": "G4-PERCENT:d4-D"
      }
    ],
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d4-A",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the books' \\(25\\%\\) to the juice's \\(10\\%\\) and gave the two shares together; the food's share is the part of the takings left over.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d4-B",
        "description": "Chose \\(74\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(\\frac{1}{10}\\) as \\(1\\%\\) and took \\(25\\%\\) and \\(1\\%\\) from the whole takings; \\(\\frac{1}{10}\\) is \\(10\\) hundredths, which is \\(10\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d4-D",
        "description": "Chose \\(75\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took only the books' \\(25\\%\\) from the whole takings and left the juice's share in with the food; both named shares come off.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "tier": "C",
    "question": "Latha's dal weighs \\(1.8\\) kg. Her rice weighs \\(2.35\\) kg more than the dal. What is the mass of both together?",
    "options": [
      {
        "text": "\\(3.6\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3.6\\) kilograms. Treated the rice and the dal as equal and doubled \\(1.8\\), which puts the \\(2.35\\) kg difference nowhere in the working.",
        "misconceptionId": "G4-HALFDOUBLE:d5-A"
      },
      {
        "text": "\\(5.95\\) kilograms",
        "correct": true,
        "feedback": "Correct. The rice is \\(1.8 + 2.35 = 4.15\\) kg, so together they weigh \\(4.15 + 1.8 = 5.95\\) kilograms."
      },
      {
        "text": "\\(4.15\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(4.15\\) kilograms. Worked out the rice rightly as \\(1.8 + 2.35\\) and stopped there, so the dal itself was never added in.",
        "misconceptionId": "G4-INCOMPLETE:d5-C"
      },
      {
        "text": "\\(6.5\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6.5\\) kilograms. Counted the \\(2.35\\) kg difference twice, \\(2.35 + 2.35 + 1.8\\), instead of once to find the rice and then adding the dal.",
        "misconceptionId": "G4-WRONGOP:d5-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d5-A",
        "description": "Chose \\(3.6\\) kilograms",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Treated the rice and the dal as equal and doubled \\(1.8\\), which puts the \\(2.35\\) kg difference nowhere in the working.",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-C",
        "description": "Chose \\(4.15\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out the rice rightly as \\(1.8 + 2.35\\) and stopped there, so the dal itself was never added in.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:d5-D",
        "description": "Chose \\(6.5\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Counted the \\(2.35\\) kg difference twice, \\(2.35 + 2.35 + 1.8\\), instead of once to find the rice and then adding the dal.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "tier": "T",
    "question": "A quarter of Nita's \\(8\\) litres of blue is left, and a quarter of her \\(12\\) litres of white. How much of each is left?",
    "options": [
      {
        "text": "\\(2\\) litres of blue and \\(2\\) of white",
        "correct": false,
        "feedback": "Chose \\(2\\) litres of blue and \\(2\\) of white. Worked out a quarter of the \\(8\\) litres of blue and carried that same \\(2\\) litres over to the white. A quarter of \\(12\\) litres is \\(3\\) litres, not \\(2\\).",
        "misconceptionId": "G4-CARRY:d6-A"
      },
      {
        "text": "\\(6\\) litres of blue and \\(9\\) of white",
        "correct": false,
        "feedback": "Chose \\(6\\) litres of blue and \\(9\\) of white. Worked out the three quarters that have been used up rather than the quarter still left. The quarters left are \\(2\\) litres and \\(3\\) litres.",
        "misconceptionId": "G4-WRONGQ:d6-B"
      },
      {
        "text": "\\(4\\) litres of blue and \\(6\\) of white",
        "correct": false,
        "feedback": "Chose \\(4\\) litres of blue and \\(6\\) of white. Halved each amount instead of taking a quarter of it. Quarters of \\(8\\) and \\(12\\) are \\(2\\) litres and \\(3\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:d6-C"
      },
      {
        "text": "\\(2\\) litres of blue and \\(3\\) of white",
        "correct": true,
        "feedback": "Correct. A quarter of \\(8\\) is \\(2\\) litres and a quarter of \\(12\\) is \\(3\\) litres, so the same fraction leaves different amounts."
      }
    ],
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d6-A",
        "description": "Chose \\(2\\) litres of blue and \\(2\\) of white",
        "rootCause": "Carry Missed or Doubled When Adding — Worked out a quarter of the \\(8\\) litres of blue and carried that same \\(2\\) litres over to the white.",
        "remediation": "A quarter of \\(12\\) litres is \\(3\\) litres, not \\(2\\)."
      },
      {
        "misconceptionId": "G4-WRONGQ:d6-B",
        "description": "Chose \\(6\\) litres of blue and \\(9\\) of white",
        "rootCause": "Wrong Value Reported — Worked out the three quarters that have been used up rather than the quarter still left.",
        "remediation": "The quarters left are \\(2\\) litres and \\(3\\) litres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d6-C",
        "description": "Chose \\(4\\) litres of blue and \\(6\\) of white",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved each amount instead of taking a quarter of it.",
        "remediation": "Quarters of \\(8\\) and \\(12\\) are \\(2\\) litres and \\(3\\) litres."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "tier": "S",
    "question": "A seed packet reads \\(7.26\\) grams. Which is worth more, the \\(2\\) or the \\(6\\), and why?",
    "options": [
      {
        "text": "The \\(2\\), because it sits in the tenths column.",
        "correct": true,
        "feedback": "Correct. The \\(2\\) is in the tenths column, worth \\(0.2\\) grams, and the \\(6\\) is in the hundredths column, worth \\(0.06\\) grams."
      },
      {
        "text": "The \\(6\\), because \\(6\\) is the bigger digit.",
        "correct": false,
        "feedback": "Chose the \\(6\\) for being the bigger digit. Compared the digits and left their columns out of it, but \\(0.06\\) grams of seeds is less than \\(0.2\\) grams.",
        "misconceptionId": "G4-DECCOMPARE:d7-B"
      },
      {
        "text": "The \\(6\\), because it is the last digit in the reading.",
        "correct": false,
        "feedback": "Chose the \\(6\\) for coming last. Took the last digit printed as the largest, as in a whole number's ones column; after the point the columns shrink rightwards.",
        "misconceptionId": "G4-DECCOMPARE:d7-C"
      },
      {
        "text": "They are worth the same, because both digits come after the point.",
        "correct": false,
        "feedback": "Chose that the two digits are worth the same. Treated every digit after the point as one kind of part, but a tenth is ten hundredths.",
        "misconceptionId": "G4-DECPLACE:d7-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d7-B",
        "description": "Chose The \\(6\\), because \\(6\\) is the bigger digit.",
        "rootCause": "Decimals Compared as Whole Numbers — Compared the digits and left their columns out of it, but \\(0.06\\) grams of seeds is less than \\(0.2\\) grams.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d7-C",
        "description": "Chose The \\(6\\), because it is the last digit in the reading.",
        "rootCause": "Decimals Compared as Whole Numbers — Took the last digit printed as the largest, as in a whole number's ones column; after the point the columns shrink rightwards.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-DECPLACE:d7-D",
        "description": "Chose They are worth the same, because both digits come after the point.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Treated every digit after the point as one kind of part, but a tenth is ten hundredths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "tier": "C",
    "question": "A brick weighs \\(2.8\\) kilograms. A barrow takes \\(10\\) bricks and the mason wheels \\(3\\) barrows. How much does he move?",
    "options": [
      {
        "text": "\\(28\\) kilograms of bricks",
        "correct": false,
        "feedback": "Chose \\(28\\) kilograms of bricks. Weighed one barrow of \\(10\\) bricks, \\(2.8 × 10 = 28\\), and stopped before the \\(3\\) barrows. Three barrows come to \\(84\\) kilograms.",
        "misconceptionId": "G4-OTHER:d8-A"
      },
      {
        "text": "\\(840\\) kilograms of bricks",
        "correct": false,
        "feedback": "Chose \\(840\\) kilograms of bricks. Moved the digits of \\(2.8\\) two places to the left for the \\(10\\) bricks, making a barrow \\(280\\) kilograms, and then tripled that. One place gives \\(28\\), so he moves \\(84\\) kilograms.",
        "misconceptionId": "G4-SHIFT10:d8-B"
      },
      {
        "text": "\\(84\\) kilograms of bricks",
        "correct": true,
        "feedback": "Correct. One barrow holds \\(2.8 × 10 = 28\\) kilograms, and three barrows are \\(28 × 3 = 84\\)."
      },
      {
        "text": "\\(64\\) kilograms of bricks",
        "correct": false,
        "feedback": "Chose \\(64\\) kilograms of bricks. Multiplied \\(28\\) by \\(3\\) but left out the \\(2\\) tens carried from \\(24\\), writing \\(64\\) in place of \\(84\\). With the carry the mason moves \\(84\\) kilograms.",
        "misconceptionId": "G4-CARRY:d8-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d8-A",
        "description": "Chose \\(28\\) kilograms of bricks",
        "rootCause": "Not Yet Grouped (Grade 4) — Weighed one barrow of \\(10\\) bricks, \\(2.8 × 10 = 28\\), and stopped before the \\(3\\) barrows.",
        "remediation": "Three barrows come to \\(84\\) kilograms."
      },
      {
        "misconceptionId": "G4-SHIFT10:d8-B",
        "description": "Chose \\(840\\) kilograms of bricks",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the digits of \\(2.8\\) two places to the left for the \\(10\\) bricks, making a barrow \\(280\\) kilograms, and then tripled that.",
        "remediation": "One place gives \\(28\\), so he moves \\(84\\) kilograms."
      },
      {
        "misconceptionId": "G4-CARRY:d8-D",
        "description": "Chose \\(64\\) kilograms of bricks",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(28\\) by \\(3\\) but left out the \\(2\\) tens carried from \\(24\\), writing \\(64\\) in place of \\(84\\).",
        "remediation": "With the carry the mason moves \\(84\\) kilograms."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "H",
    "question": "A weather chart's column shows \\(5.6\\) mm, \\(5.45\\) mm, \\(5.5\\) mm and \\(4.95\\) mm. How many of these readings round to \\(5\\) whole millimetres?",
    "options": [
      {
        "text": "\\(0\\) readings",
        "correct": false,
        "feedback": "Chose \\(0\\) readings. Rounded each reading to the nearest ten millimetres instead of the nearest whole one, giving \\(10\\), \\(10\\), \\(10\\) and \\(0\\), so nothing landed on \\(5\\). Rounding to the nearest whole millimetre gives \\(6\\), \\(5\\), \\(6\\) and \\(5\\).",
        "misconceptionId": "G4-ROUND:d9-A"
      },
      {
        "text": "\\(2\\) readings",
        "correct": true,
        "feedback": "Correct. The four readings round to \\(6\\), \\(5\\), \\(6\\) and \\(5\\), so \\(5.45\\) mm and \\(4.95\\) mm are the two that give \\(5\\) whole millimetres."
      },
      {
        "text": "\\(3\\) readings",
        "correct": false,
        "feedback": "Chose \\(3\\) readings. Sent the halfway reading \\(5.5\\) mm down to \\(5\\) mm and added it to the two that really do give \\(5\\). An exactly halfway reading rounds up, so \\(5.5\\) mm counts as \\(6\\) mm.",
        "misconceptionId": "G4-DECROUND:d9-C"
      },
      {
        "text": "\\(4\\) readings",
        "correct": false,
        "feedback": "Chose \\(4\\) readings. Cut the digits after the point off \\(5.6\\) mm and also pushed \\(5.5\\) mm down, so every reading seemed to give \\(5\\). Dropping digits is not rounding: \\(5.6\\) mm goes up to \\(6\\) mm and \\(5.5\\) mm up to \\(6\\) mm too.",
        "misconceptionId": "G4-DECROUND:d9-D"
      }
    ],
    "backward": "Rounding to the nearest ten, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d9-A",
        "description": "Chose \\(0\\) readings",
        "rootCause": "Rounding or Significant Figures Error — Rounded each reading to the nearest ten millimetres instead of the nearest whole one, giving \\(10\\), \\(10\\), \\(10\\) and \\(0\\), so nothing landed on \\(5\\).",
        "remediation": "Rounding to the nearest whole millimetre gives \\(6\\), \\(5\\), \\(6\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G4-DECROUND:d9-C",
        "description": "Chose \\(3\\) readings",
        "rootCause": "Rounded to the Wrong Whole Number — Sent the halfway reading \\(5.5\\) mm down to \\(5\\) mm and added it to the two that really do give \\(5\\).",
        "remediation": "An exactly halfway reading rounds up, so \\(5.5\\) mm counts as \\(6\\) mm."
      },
      {
        "misconceptionId": "G4-DECROUND:d9-D",
        "description": "Chose \\(4\\) readings",
        "rootCause": "Rounded to the Wrong Whole Number — Cut the digits after the point off \\(5.6\\) mm and also pushed \\(5.5\\) mm down, so every reading seemed to give \\(5\\).",
        "remediation": "Dropping digits is not rounding: \\(5.6\\) mm goes up to \\(6\\) mm and \\(5.5\\) mm up to \\(6\\) mm too."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "tier": "T",
    "question": "One library shelf holds \\(60\\) books and \\(40\\%\\) are atlases. Another holds \\(80\\) books and \\(30\\%\\) are atlases. How many atlases are on each shelf?",
    "options": [
      {
        "text": "\\(24\\) on the first shelf and \\(24\\) on the second",
        "correct": true,
        "feedback": "Correct. A tenth of \\(60\\) is \\(6\\), so \\(40\\%\\) is \\(4 × 6 = 24\\); a tenth of \\(80\\) is \\(8\\), so \\(30\\%\\) is \\(3 × 8 = 24\\)."
      },
      {
        "text": "\\(24\\) on the first shelf and \\(8\\) on the second",
        "correct": false,
        "feedback": "Chose \\(24\\) on the first shelf and \\(8\\) on the second. Took \\(30\\%\\) of the second shelf as one tenth, \\(8\\) books, after finding the first shelf's \\(24\\) correctly; three tenths of \\(80\\) is \\(24\\).",
        "misconceptionId": "G4-PERCENT:d10-B"
      },
      {
        "text": "\\(6\\) on the first shelf and \\(8\\) on the second",
        "correct": false,
        "feedback": "Chose \\(6\\) on the first shelf and \\(8\\) on the second. Stopped at one tenth of each shelf, \\(6\\) books and \\(8\\) books, without taking the \\(4\\) tenths and \\(3\\) tenths asked for.",
        "misconceptionId": "G4-DECPLACE:d10-C"
      },
      {
        "text": "\\(40\\) on the first shelf and \\(30\\) on the second",
        "correct": false,
        "feedback": "Chose \\(40\\) on the first shelf and \\(30\\) on the second. Counted the percentages as numbers of books; \\(40\\%\\) of \\(60\\) books is \\(24\\) and \\(30\\%\\) of \\(80\\) books is also \\(24\\).",
        "misconceptionId": "G4-PERCENT:d10-D"
      }
    ],
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d10-B",
        "description": "Chose \\(24\\) on the first shelf and \\(8\\) on the second",
        "rootCause": "Percentage Read as a Plain Number — Took \\(30\\%\\) of the second shelf as one tenth, \\(8\\) books, after finding the first shelf's \\(24\\) correctly; three tenths of \\(80\\) is \\(24\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-DECPLACE:d10-C",
        "description": "Chose \\(6\\) on the first shelf and \\(8\\) on the second",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Stopped at one tenth of each shelf, \\(6\\) books and \\(8\\) books, without taking the \\(4\\) tenths and \\(3\\) tenths asked for.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-PERCENT:d10-D",
        "description": "Chose \\(40\\) on the first shelf and \\(30\\) on the second",
        "rootCause": "Percentage Read as a Plain Number — Counted the percentages as numbers of books; \\(40\\%\\) of \\(60\\) books is \\(24\\) and \\(30\\%\\) of \\(80\\) books is also \\(24\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "tier": "C",
    "question": "A roll holds \\(10\\) metres of cloth. Meera cuts \\(3.65\\) m for a kurta and \\(2.8\\) m for a blouse. How much is left?",
    "options": [
      {
        "text": "\\(6.45\\) metres",
        "correct": false,
        "feedback": "Chose \\(6.45\\) metres. Gave the length cut off the roll in place of the length still on it, which answers one step short of the question.",
        "misconceptionId": "G4-OTHER:d11-A"
      },
      {
        "text": "\\(4.27\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.27\\) metres. Read the blouse cut as \\(2.08\\) m, its \\(8\\) dropped into the hundredths place, so the cuts totalled \\(5.73\\) m rather than \\(6.45\\) m.",
        "misconceptionId": "G4-DECALIGN:d11-B"
      },
      {
        "text": "\\(4.35\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.35\\) metres. Took the cuts off one at a time, \\(10 − 3.65 = 6.35\\), and then removed only the whole \\(2\\) m of the blouse cut.",
        "misconceptionId": "G4-SHIFT10:d11-C"
      },
      {
        "text": "\\(3.55\\) metres",
        "correct": true,
        "feedback": "Correct. The two cuts are \\(3.65 + 2.8 = 6.45\\), so \\(10 − 6.45 = 3.55\\) metres stays on the roll."
      }
    ],
    "backward": "Pairs that make \\(10\\), from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d11-A",
        "description": "Chose \\(6.45\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Gave the length cut off the roll in place of the length still on it, which answers one step short of the question.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-DECALIGN:d11-B",
        "description": "Chose \\(4.27\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Read the blouse cut as \\(2.08\\) m, its \\(8\\) dropped into the hundredths place, so the cuts totalled \\(5.73\\) m rather than \\(6.45\\) m.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-SHIFT10:d11-C",
        "description": "Chose \\(4.35\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Took the cuts off one at a time, \\(10 − 3.65 = 6.35\\), and then removed only the whole \\(2\\) m of the blouse cut.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "tier": "S",
    "question": "Upma for \\(12\\) guests takes \\(6\\) cups of rava. Geeta used \\(2\\) cups of rava. How many guests did she cook for?",
    "options": [
      {
        "text": "\\(3\\) guests",
        "correct": false,
        "feedback": "Chose \\(3\\) guests. Divided the \\(6\\) cups by the \\(2\\) cups used and reported that \\(3\\) as a number of guests. The \\(3\\) is how many times the rava was cut down, so the guests are \\(12 ÷ 3 = 4\\).",
        "misconceptionId": "G4-RATIO:d12-A"
      },
      {
        "text": "\\(10\\) guests",
        "correct": false,
        "feedback": "Chose \\(10\\) guests. Subtracted \\(2\\) from the \\(12\\) guests, treating \\(2\\) cups of rava as \\(2\\) guests. Cups and guests scale together, so a third of \\(12\\) guests is \\(4\\).",
        "misconceptionId": "G4-RATIO:d12-B"
      },
      {
        "text": "\\(4\\) guests",
        "correct": true,
        "feedback": "Correct. \\(2\\) cups is a third of \\(6\\) cups, so the guests fall to a third as well: \\(12 ÷ 3 = 4\\) guests."
      },
      {
        "text": "\\(24\\) guests",
        "correct": false,
        "feedback": "Chose \\(24\\) guests. Multiplied the \\(12\\) guests by the \\(2\\) cups used instead of dividing by \\(3\\). Less rava means fewer guests, and a third of \\(12\\) is \\(4\\).",
        "misconceptionId": "G4-RATIO:d12-D"
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d12-A",
        "description": "Chose \\(3\\) guests",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided the \\(6\\) cups by the \\(2\\) cups used and reported that \\(3\\) as a number of guests.",
        "remediation": "The \\(3\\) is how many times the rava was cut down, so the guests are \\(12 ÷ 3 = 4\\)."
      },
      {
        "misconceptionId": "G4-RATIO:d12-B",
        "description": "Chose \\(10\\) guests",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted \\(2\\) from the \\(12\\) guests, treating \\(2\\) cups of rava as \\(2\\) guests.",
        "remediation": "Cups and guests scale together, so a third of \\(12\\) guests is \\(4\\)."
      },
      {
        "misconceptionId": "G4-RATIO:d12-D",
        "description": "Chose \\(24\\) guests",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the \\(12\\) guests by the \\(2\\) cups used instead of dividing by \\(3\\).",
        "remediation": "Less rava means fewer guests, and a third of \\(12\\) is \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "tier": "H",
    "question": "A bus ticket's distance lies between \\(10\\) and \\(11\\) kilometres. Its tenths column is empty and its \\(7\\) is worth seven hundredths. What is it?",
    "options": [
      {
        "text": "\\(10.7\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(10.7\\) kilometres. Left the empty tenths column out of the writing, so the \\(7\\) slid along into the column beside the point.",
        "misconceptionId": "G4-DECPLACE:d13-A"
      },
      {
        "text": "\\(10.77\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(10.77\\) kilometres. Filled the empty tenths column with a \\(7\\) as well, instead of leaving a zero to hold it.",
        "misconceptionId": "G4-DECPLACE:d13-B"
      },
      {
        "text": "\\(10.07\\) kilometres",
        "correct": true,
        "feedback": "Correct. Ten whole kilometres go in front of the point, a zero holds the empty tenths column and the \\(7\\) fills the hundredths: \\(10.07\\) kilometres."
      },
      {
        "text": "\\(11.07\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(11.07\\) kilometres. Took \\(11\\), the distance the ticket stays below, for the whole-number part of the reading.",
        "misconceptionId": "G4-OTHER:d13-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d13-A",
        "description": "Chose \\(10.7\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Left the empty tenths column out of the writing, so the \\(7\\) slid along into the column beside the point.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d13-B",
        "description": "Chose \\(10.77\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Filled the empty tenths column with a \\(7\\) as well, instead of leaving a zero to hold it.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-OTHER:d13-D",
        "description": "Chose \\(11.07\\) kilometres",
        "rootCause": "Not Yet Grouped (Grade 4) — Took \\(11\\), the distance the ticket stays below, for the whole-number part of the reading.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "tier": "T",
    "question": "A small bottle holds \\(0.45\\) litres. A crate holds \\(10\\) bottles and a pallet holds \\(10\\) crates. How much juice is on a pallet?",
    "options": [
      {
        "text": "\\(45\\) litres of juice",
        "correct": true,
        "feedback": "Correct. Ten bottles make a crate of \\(0.45 × 10 = 4.5\\) litres, and ten crates make \\(4.5 × 10 = 45\\)."
      },
      {
        "text": "\\(9\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(9\\) litres of juice. Added the \\(10\\) bottles and the \\(10\\) crates to make \\(20\\) and scaled by that, \\(0.45 × 20 = 9\\). Ten lots of ten lots is a hundred, so a pallet holds \\(45\\) litres.",
        "misconceptionId": "G4-RATIO:d14-B"
      },
      {
        "text": "\\(4.5\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(4.5\\) litres of juice. Moved the digits one place to the left and stopped, \\(0.45 × 10 = 4.5\\), which fills one crate and not the pallet. The ten crates need a second place: \\(45\\) litres.",
        "misconceptionId": "G4-SHIFT10:d14-C"
      },
      {
        "text": "\\(50\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(50\\) litres of juice. Rounded the bottle's \\(0.45\\) litres up to \\(0.5\\) before scaling, \\(0.5 × 100 = 50\\). Scaling the exact \\(0.45\\) litres gives \\(45\\) litres.",
        "misconceptionId": "G4-RATIO:d14-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d14-B",
        "description": "Chose \\(9\\) litres of juice",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the \\(10\\) bottles and the \\(10\\) crates to make \\(20\\) and scaled by that, \\(0.45 × 20 = 9\\).",
        "remediation": "Ten lots of ten lots is a hundred, so a pallet holds \\(45\\) litres."
      },
      {
        "misconceptionId": "G4-SHIFT10:d14-C",
        "description": "Chose \\(4.5\\) litres of juice",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the digits one place to the left and stopped, \\(0.45 × 10 = 4.5\\), which fills one crate and not the pallet.",
        "remediation": "The ten crates need a second place: \\(45\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:d14-D",
        "description": "Chose \\(50\\) litres of juice",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Rounded the bottle's \\(0.45\\) litres up to \\(0.5\\) before scaling, \\(0.5 × 100 = 50\\).",
        "remediation": "Scaling the exact \\(0.45\\) litres gives \\(45\\) litres."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "C",
    "question": "On a number line marked in hundredths, which value is more than \\(0.35\\) but less than \\(0.4\\)?",
    "options": [
      {
        "text": "\\(0.34\\)",
        "correct": false,
        "feedback": "Chose \\(0.34\\). Tested the value against \\(0.3\\) rather than against \\(0.35\\), found it larger, and counted it as inside. As hundredths, \\(34\\) is below \\(35\\), so \\(0.34\\) sits just outside the lower end.",
        "misconceptionId": "G4-WRONGQ:d15-A"
      },
      {
        "text": "\\(0.42\\)",
        "correct": false,
        "feedback": "Chose \\(0.42\\). Judged \\(0.4\\) to be greater than \\(0.42\\) because tenths are the bigger kind of part, so \\(0.42\\) looked as if it fell inside. Four tenths is \\(40\\) hundredths, and \\(42\\) hundredths is beyond the upper end.",
        "misconceptionId": "G4-DECPLACE:d15-B"
      },
      {
        "text": "\\(0.4\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\). Counted the mark at the upper end as a value sitting between the two marks. The \\(0.4\\) mark is one of the ends, not a point in the gap; the value in the gap is \\(0.37\\).",
        "misconceptionId": "G4-COUNT:d15-C"
      },
      {
        "text": "\\(0.37\\)",
        "correct": true,
        "feedback": "Correct. As hundredths the ends are \\(35\\) and \\(40\\), and \\(37\\) lies between them, so \\(0.37\\) is the value inside."
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d15-A",
        "description": "Chose \\(0.34\\)",
        "rootCause": "Wrong Value Reported — Tested the value against \\(0.3\\) rather than against \\(0.35\\), found it larger, and counted it as inside.",
        "remediation": "As hundredths, \\(34\\) is below \\(35\\), so \\(0.34\\) sits just outside the lower end."
      },
      {
        "misconceptionId": "G4-DECPLACE:d15-B",
        "description": "Chose \\(0.42\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Judged \\(0.4\\) to be greater than \\(0.42\\) because tenths are the bigger kind of part, so \\(0.42\\) looked as if it fell inside.",
        "remediation": "Four tenths is \\(40\\) hundredths, and \\(42\\) hundredths is beyond the upper end."
      },
      {
        "misconceptionId": "G4-COUNT:d15-C",
        "description": "Chose \\(0.4\\)",
        "rootCause": "Counting Off-By-One — Counted the mark at the upper end as a value sitting between the two marks.",
        "remediation": "The \\(0.4\\) mark is one of the ends, not a point in the gap; the value in the gap is \\(0.37\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "tier": "S",
    "question": "A stall's takings sheet shows that \\(\\frac{72}{100}\\) of one day's takings came from food. What percentage of the takings came from food?",
    "options": [
      {
        "text": "\\(70\\%\\)",
        "correct": false,
        "feedback": "Chose \\(70\\%\\). Rounded the \\(72\\) hundredths to the nearest ten hundredths before writing the percentage; every hundredth on the sheet counts.",
        "misconceptionId": "G4-PERCENT:d16-A"
      },
      {
        "text": "\\(72\\%\\)",
        "correct": true,
        "feedback": "Correct. A percentage counts hundredths, and \\(\\frac{72}{100}\\) is \\(72\\) hundredths, so \\(72\\%\\)."
      },
      {
        "text": "\\(28\\%\\)",
        "correct": false,
        "feedback": "Chose \\(28\\%\\). Took the food's \\(72\\) hundredths from the whole and gave the share that came from everything else; the food's own share is what is asked for.",
        "misconceptionId": "G4-DECPLACE:d16-C"
      },
      {
        "text": "\\(7.2\\%\\)",
        "correct": false,
        "feedback": "Chose \\(7.2\\%\\). Moved the digits one place instead of two after writing \\(\\frac{72}{100}\\) as the decimal \\(0.72\\); \\(72\\) hundredths of the takings is \\(72\\%\\).",
        "misconceptionId": "G4-PERCENT:d16-D"
      }
    ],
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d16-A",
        "description": "Chose \\(70\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Rounded the \\(72\\) hundredths to the nearest ten hundredths before writing the percentage; every hundredth on the sheet counts.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-DECPLACE:d16-C",
        "description": "Chose \\(28\\%\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the food's \\(72\\) hundredths from the whole and gave the share that came from everything else; the food's own share is what is asked for.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-PERCENT:d16-D",
        "description": "Chose \\(7.2\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Moved the digits one place instead of two after writing \\(\\frac{72}{100}\\) as the decimal \\(0.72\\); \\(72\\) hundredths of the takings is \\(72\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "tier": "H",
    "question": "Ravi's plank is \\(9.6\\) metres. He cuts \\(1.6\\) m, \\(2.45\\) m, and a third shelf as long as those two together. How much plank remains?",
    "options": [
      {
        "text": "\\(1.5\\) metres",
        "correct": true,
        "feedback": "Correct. The third shelf is \\(1.6 + 2.45 = 4.05\\), the three shelves take \\(4.05 + 4.05 = 8.1\\), so \\(9.6 − 8.1 = 1.5\\) metres remains."
      },
      {
        "text": "\\(1.55\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.55\\) metres. Made the third shelf \\(4\\) m by leaving the \\(5\\) hundredths of \\(2.45\\) out of it, so the shelves took \\(8.05\\) m of the plank.",
        "misconceptionId": "G4-DECPLACE:d17-B"
      },
      {
        "text": "\\(5.55\\) metres",
        "correct": false,
        "feedback": "Chose \\(5.55\\) metres. Cut the first two shelves only, \\(1.6 + 2.45 = 4.05\\), and left the third shelf out of the subtraction \\(9.6 − 4.05\\).",
        "misconceptionId": "G4-INCOMPLETE:d17-C"
      },
      {
        "text": "\\(8.1\\) metres",
        "correct": false,
        "feedback": "Chose \\(8.1\\) metres. Added the three shelf lengths and gave that total, which is how much plank was used up, not how much is still uncut.",
        "misconceptionId": "G4-WRONGQ:d17-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d17-B",
        "description": "Chose \\(1.55\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Made the third shelf \\(4\\) m by leaving the \\(5\\) hundredths of \\(2.45\\) out of it, so the shelves took \\(8.05\\) m of the plank.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d17-C",
        "description": "Chose \\(5.55\\) metres",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Cut the first two shelves only, \\(1.6 + 2.45 = 4.05\\), and left the third shelf out of the subtraction \\(9.6 − 4.05\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGQ:d17-D",
        "description": "Chose \\(8.1\\) metres",
        "rootCause": "Wrong Value Reported — Added the three shelf lengths and gave that total, which is how much plank was used up, not how much is still uncut.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "tier": "H",
    "question": "Each nursery bed takes \\(3\\) rose and \\(2\\) lemon saplings. Asha plants \\(10\\) beds, and \\(20\\%\\) of the saplings wilt. How many stay healthy?",
    "options": [
      {
        "text": "\\(24\\) saplings",
        "correct": false,
        "feedback": "Chose \\(24\\) saplings. Scaled the rose saplings only, \\(3 × 10 = 30\\), and took a fifth of those away. Each bed holds \\(5\\) saplings, so \\(50\\) are planted and \\(40\\) stay healthy.",
        "misconceptionId": "G4-RATIO:d18-A"
      },
      {
        "text": "\\(30\\) saplings",
        "correct": false,
        "feedback": "Chose \\(30\\) saplings. Read the \\(20\\%\\) as \\(20\\) saplings and took \\(20\\) off the \\(50\\) planted. \\(20\\%\\) of \\(50\\) is \\(10\\) saplings, which leaves \\(40\\) healthy.",
        "misconceptionId": "G4-PERCENT:d18-B"
      },
      {
        "text": "\\(40\\) saplings",
        "correct": true,
        "feedback": "Correct. Each bed takes \\(3 + 2 = 5\\) saplings, so \\(10\\) beds take \\(50\\). A fifth of \\(50\\) is \\(10\\) that wilt, leaving \\(50 − 10 = 40\\) saplings."
      },
      {
        "text": "\\(48\\) saplings",
        "correct": false,
        "feedback": "Chose \\(48\\) saplings. Took \\(20\\%\\) of the \\(10\\) beds, which is \\(2\\), and removed \\(2\\) saplings from the \\(50\\). The percentage belongs to the \\(50\\) saplings, so \\(10\\) wilt and \\(40\\) stay healthy.",
        "misconceptionId": "G4-PERCENT:d18-D"
      }
    ],
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d18-A",
        "description": "Chose \\(24\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Scaled the rose saplings only, \\(3 × 10 = 30\\), and took a fifth of those away.",
        "remediation": "Each bed holds \\(5\\) saplings, so \\(50\\) are planted and \\(40\\) stay healthy."
      },
      {
        "misconceptionId": "G4-PERCENT:d18-B",
        "description": "Chose \\(30\\) saplings",
        "rootCause": "Percentage Read as a Plain Number — Read the \\(20\\%\\) as \\(20\\) saplings and took \\(20\\) off the \\(50\\) planted.",
        "remediation": "\\(20\\%\\) of \\(50\\) is \\(10\\) saplings, which leaves \\(40\\) healthy."
      },
      {
        "misconceptionId": "G4-PERCENT:d18-D",
        "description": "Chose \\(48\\) saplings",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) of the \\(10\\) beds, which is \\(2\\), and removed \\(2\\) saplings from the \\(50\\).",
        "remediation": "The percentage belongs to the \\(50\\) saplings, so \\(10\\) wilt and \\(40\\) stay healthy."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "tier": "H",
    "question": "Four parcels weigh \\(4.5\\) kg, \\(4.45\\) kg, \\(5.4\\) kg and \\(4.08\\) kg. Which list shows those rounding to \\(4\\) whole kilograms, lightest first?",
    "options": [
      {
        "text": "\\(4.5\\) kg, \\(4.08\\) kg, \\(4.45\\) kg",
        "correct": false,
        "feedback": "Chose the list starting \\(4.5\\) kg. Counted every mass with a \\(4\\) in front of the point as rounding to \\(4\\) kg, then ordered them by the digits after the point read as whole numbers, \\(5\\), \\(08\\) and \\(45\\). As hundredths those are \\(50\\), \\(08\\) and \\(45\\), and \\(4.5\\) kg does not round to \\(4\\) kg at all.",
        "misconceptionId": "G4-ROUND:d19-A"
      },
      {
        "text": "\\(4.08\\) kg, \\(4.45\\) kg, \\(4.5\\) kg",
        "correct": false,
        "feedback": "Chose the list of three ending \\(4.5\\) kg. Sent the halfway mass \\(4.5\\) kg down to \\(4\\) kg and so let a third parcel into the list. An exactly halfway mass rounds up, which puts \\(4.5\\) kg at \\(5\\) kg.",
        "misconceptionId": "G4-DECROUND:d19-B"
      },
      {
        "text": "\\(4.45\\) kg, \\(4.08\\) kg",
        "correct": false,
        "feedback": "Chose the pair starting \\(4.45\\) kg. Picked the right two parcels but wrote them heaviest first, the opposite of what the question asks. As hundredths, \\(408\\) is less than \\(445\\), so \\(4.08\\) kg leads.",
        "misconceptionId": "G4-DECCOMPARE:d19-C"
      },
      {
        "text": "\\(4.08\\) kg, \\(4.45\\) kg",
        "correct": true,
        "feedback": "Correct. The masses round to \\(5\\), \\(4\\), \\(5\\) and \\(4\\), so \\(4.45\\) kg and \\(4.08\\) kg qualify, and as hundredths \\(408\\) comes before \\(445\\)."
      }
    ],
    "backward": "Rounding to the nearest ten, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d19-A",
        "description": "Chose \\(4.5\\) kg, \\(4.08\\) kg, \\(4.45\\) kg",
        "rootCause": "Rounding or Significant Figures Error — Counted every mass with a \\(4\\) in front of the point as rounding to \\(4\\) kg, then ordered them by the digits after the point read as whole numbers, \\(5\\), \\(08\\) and \\(45\\).",
        "remediation": "As hundredths those are \\(50\\), \\(08\\) and \\(45\\), and \\(4.5\\) kg does not round to \\(4\\) kg at all."
      },
      {
        "misconceptionId": "G4-DECROUND:d19-B",
        "description": "Chose \\(4.08\\) kg, \\(4.45\\) kg, \\(4.5\\) kg",
        "rootCause": "Rounded to the Wrong Whole Number — Sent the halfway mass \\(4.5\\) kg down to \\(4\\) kg and so let a third parcel into the list.",
        "remediation": "An exactly halfway mass rounds up, which puts \\(4.5\\) kg at \\(5\\) kg."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d19-C",
        "description": "Chose \\(4.45\\) kg, \\(4.08\\) kg",
        "rootCause": "Decimals Compared as Whole Numbers — Picked the right two parcels but wrote them heaviest first, the opposite of what the question asks.",
        "remediation": "As hundredths, \\(408\\) is less than \\(445\\), so \\(4.08\\) kg leads."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "tier": "H",
    "question": "A school garden has \\(100\\) squares. Beans were planted in \\(0.22\\) of them, mint in \\(\\frac{1}{4}\\) and chillies in \\(20\\%\\). What percentage is bare?",
    "options": [
      {
        "text": "\\(67\\%\\)",
        "correct": false,
        "feedback": "Chose \\(67\\%\\). Added the three planted shares and gave that total; the question asks for the bare part, which is what is left of the whole garden.",
        "misconceptionId": "G4-WRONGQ:d20-A"
      },
      {
        "text": "\\(33\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(0.22\\) is \\(22\\%\\) and \\(\\frac{1}{4}\\) is \\(25\\%\\), so the planted part is \\(22\\% + 25\\% + 20\\% = 67\\%\\), leaving \\(100\\% − 67\\% = 33\\%\\) bare."
      },
      {
        "text": "\\(53\\%\\)",
        "correct": false,
        "feedback": "Chose \\(53\\%\\). Took the beans' \\(22\\%\\) and the mint's \\(25\\%\\) off the whole garden but left the chillies' \\(20\\%\\) planted in; all three crops come off.",
        "misconceptionId": "G4-PERCENT:d20-C"
      },
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Rounded \\(0.22\\) down to \\(0.2\\) and counted the beans as \\(20\\%\\); \\(0.22\\) is \\(22\\) hundredths, so the beans take \\(22\\%\\) of the squares.",
        "misconceptionId": "G4-PERCENT:d20-D"
      }
    ],
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d20-A",
        "description": "Chose \\(67\\%\\)",
        "rootCause": "Wrong Value Reported — Added the three planted shares and gave that total; the question asks for the bare part, which is what is left of the whole garden.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-PERCENT:d20-C",
        "description": "Chose \\(53\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the beans' \\(22\\%\\) and the mint's \\(25\\%\\) off the whole garden but left the chillies' \\(20\\%\\) planted in; all three crops come off.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d20-D",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Rounded \\(0.22\\) down to \\(0.2\\) and counted the beans as \\(20\\%\\); \\(0.22\\) is \\(22\\) hundredths, so the beans take \\(22\\%\\) of the squares.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Nita's sack holds \\(8.6\\) kg. She adds \\(1.35\\) kg and \\(2.5\\) kg of rice, then dal as heavy as both together. How much space remains?",
    "options": [
      {
        "text": "\\(1.8\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.8\\) kilograms. Read the second rice bag as \\(2.05\\) kg, so the dal weighed \\(3.4\\) kg and the sack was filled to \\(6.8\\) kg rather than \\(7.7\\) kg.",
        "misconceptionId": "G4-DECALIGN:r1-A"
      },
      {
        "text": "\\(1.1\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.1\\) kilograms. Worked out \\(8.6 − 7.7\\) by taking the smaller digit from the larger in each column, \\(8 − 7 = 1\\) and \\(7 − 6 = 1\\) tenth, with no exchange.",
        "misconceptionId": "G4-BORROW:r1-B"
      },
      {
        "text": "\\(0.9\\) kilograms",
        "correct": true,
        "feedback": "Correct. The dal weighs \\(1.35 + 2.5 = 3.85\\) kg, the sack now holds \\(3.85 + 3.85 = 7.7\\) kg, so \\(8.6 − 7.7 = 0.9\\) kilograms of space remains."
      },
      {
        "text": "\\(2.25\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2.25\\) kilograms. Took the dal to be as heavy as the larger rice bag alone, \\(2.5\\) kg, so the sack was filled to only \\(6.35\\) kg.",
        "misconceptionId": "G4-INCOMPLETE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the plank left after three shelves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:r1-A",
        "description": "Chose \\(1.8\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Read the second rice bag as \\(2.05\\) kg, so the dal weighed \\(3.4\\) kg and the sack was filled to \\(6.8\\) kg rather than \\(7.7\\) kg.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-BORROW:r1-B",
        "description": "Chose \\(1.1\\) kilograms",
        "rootCause": "Borrowing Error in Subtraction — Worked out \\(8.6 − 7.7\\) by taking the smaller digit from the larger in each column, \\(8 − 7 = 1\\) and \\(7 − 6 = 1\\) tenth, with no exchange.",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r1-D",
        "description": "Chose \\(2.25\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the dal to be as heavy as the larger rice bag alone, \\(2.5\\) kg, so the sack was filled to only \\(6.35\\) kg.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Dev cooks \\(1\\) cup of sambar and \\(2\\) of rice for each of \\(20\\) guests. \\(10\\%\\) is left over. How many cups are eaten?",
    "options": [
      {
        "text": "\\(6\\) cups",
        "correct": false,
        "feedback": "Chose \\(6\\) cups. Worked out the tenth that is left over and handed that in as the amount eaten. The \\(6\\) cups left come off the \\(60\\) cooked, so \\(54\\) cups are eaten.",
        "misconceptionId": "G4-DECPLACE:r2-A"
      },
      {
        "text": "\\(30\\) cups",
        "correct": false,
        "feedback": "Chose \\(30\\) cups. Multiplied the \\(3\\) cups a guest by \\(10\\) rather than by the \\(20\\) guests, and left the \\(10\\%\\) step aside. Twenty guests take \\(60\\) cups, of which \\(54\\) are eaten.",
        "misconceptionId": "G4-PERCENT:r2-B"
      },
      {
        "text": "\\(58\\) cups",
        "correct": false,
        "feedback": "Chose \\(58\\) cups. Took \\(10\\%\\) of the \\(20\\) guests, which is \\(2\\), and removed \\(2\\) cups from the \\(60\\). The \\(10\\%\\) belongs to the \\(60\\) cups, so \\(6\\) are left and \\(54\\) are eaten.",
        "misconceptionId": "G4-PERCENT:r2-C"
      },
      {
        "text": "\\(54\\) cups",
        "correct": true,
        "feedback": "Correct. Dev cooks \\(1 + 2 = 3\\) cups a guest, so \\(20\\) guests need \\(60\\) cups. A tenth of \\(60\\) is \\(6\\) cups left over, so \\(60 − 6 = 54\\) cups are eaten."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking a percentage off a scaled nursery planting.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:r2-A",
        "description": "Chose \\(6\\) cups",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Worked out the tenth that is left over and handed that in as the amount eaten.",
        "remediation": "The \\(6\\) cups left come off the \\(60\\) cooked, so \\(54\\) cups are eaten."
      },
      {
        "misconceptionId": "G4-PERCENT:r2-B",
        "description": "Chose \\(30\\) cups",
        "rootCause": "Percentage Read as a Plain Number — Multiplied the \\(3\\) cups a guest by \\(10\\) rather than by the \\(20\\) guests, and left the \\(10\\%\\) step aside.",
        "remediation": "Twenty guests take \\(60\\) cups, of which \\(54\\) are eaten."
      },
      {
        "misconceptionId": "G4-PERCENT:r2-C",
        "description": "Chose \\(58\\) cups",
        "rootCause": "Percentage Read as a Plain Number — Took \\(10\\%\\) of the \\(20\\) guests, which is \\(2\\), and removed \\(2\\) cups from the \\(60\\).",
        "remediation": "The \\(10\\%\\) belongs to the \\(60\\) cups, so \\(6\\) are left and \\(54\\) are eaten."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "On four days rain fell: \\(7.5\\) mm, \\(6.55\\) mm, \\(7.08\\) mm, \\(6.4\\) mm. Which list shows those rounding to \\(7\\) whole millimetres, driest first?",
    "options": [
      {
        "text": "\\(6.55\\) mm, \\(7.08\\) mm",
        "correct": true,
        "feedback": "Correct. The readings round to \\(8\\), \\(7\\), \\(7\\) and \\(6\\), so \\(6.55\\) mm and \\(7.08\\) mm qualify, and \\(6.55\\) mm is the drier of the two."
      },
      {
        "text": "\\(6.4\\) mm, \\(6.55\\) mm, \\(7.08\\) mm",
        "correct": false,
        "feedback": "Chose the list of three starting \\(6.4\\) mm. Lifted every reading in the sixes up to the next whole millimetre, so \\(6.4\\) mm was let into the list. Four tenths is under a half, so \\(6.4\\) mm rounds down to \\(6\\) mm.",
        "misconceptionId": "G4-DECROUND:r3-B"
      },
      {
        "text": "\\(6.55\\) mm, \\(7.08\\) mm, \\(7.5\\) mm",
        "correct": false,
        "feedback": "Chose the list of three ending \\(7.5\\) mm. Took the halfway reading \\(7.5\\) mm down to \\(7\\) mm and counted it among the qualifying days. A reading exactly halfway rounds up, so \\(7.5\\) mm gives \\(8\\) mm.",
        "misconceptionId": "G4-DECROUND:r3-C"
      },
      {
        "text": "\\(7.08\\) mm, \\(7.5\\) mm",
        "correct": false,
        "feedback": "Chose the pair \\(7.08\\) mm and \\(7.5\\) mm. Kept only the whole millimetres standing in front of each point, which made both of those readings look like \\(7\\) mm. Rounded properly, \\(7.5\\) mm goes up to \\(8\\) mm, and the qualifying pair is \\(6.55\\) mm with \\(7.08\\) mm.",
        "misconceptionId": "G4-DECROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the parcels that round to a whole number of kilograms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECROUND:r3-B",
        "description": "Chose \\(6.4\\) mm, \\(6.55\\) mm, \\(7.08\\) mm",
        "rootCause": "Rounded to the Wrong Whole Number — Lifted every reading in the sixes up to the next whole millimetre, so \\(6.4\\) mm was let into the list.",
        "remediation": "Four tenths is under a half, so \\(6.4\\) mm rounds down to \\(6\\) mm."
      },
      {
        "misconceptionId": "G4-DECROUND:r3-C",
        "description": "Chose \\(6.55\\) mm, \\(7.08\\) mm, \\(7.5\\) mm",
        "rootCause": "Rounded to the Wrong Whole Number — Took the halfway reading \\(7.5\\) mm down to \\(7\\) mm and counted it among the qualifying days.",
        "remediation": "A reading exactly halfway rounds up, so \\(7.5\\) mm gives \\(8\\) mm."
      },
      {
        "misconceptionId": "G4-DECROUND:r3-D",
        "description": "Chose \\(7.08\\) mm, \\(7.5\\) mm",
        "rootCause": "Rounded to the Wrong Whole Number — Kept only the whole millimetres standing in front of each point, which made both of those readings look like \\(7\\) mm.",
        "remediation": "Rounded properly, \\(7.5\\) mm goes up to \\(8\\) mm, and the qualifying pair is \\(6.55\\) mm with \\(7.08\\) mm."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Rekha listed four jumps shortest first: \\(2.08\\) m, \\(2.5\\) m, \\(2.45\\) m, \\(2.6\\) m. Which two jumps should swap places?",
    "options": [
      {
        "text": "\\(2.08\\) m and \\(2.5\\) m",
        "correct": false,
        "feedback": "Chose \\(2.08\\) m and \\(2.5\\) m. Let the zero in \\(2.08\\) m fall away, read the jump as \\(2.8\\) m, and so wanted it moved up past \\(2.5\\) m. The zero empties the tenths place, which makes \\(2.08\\) m the shortest jump and already first.",
        "misconceptionId": "G4-DECCOMPARE:r4-A"
      },
      {
        "text": "\\(2.5\\) m and \\(2.45\\) m",
        "correct": true,
        "feedback": "Correct. As hundredths the list reads \\(208\\), \\(250\\), \\(245\\), \\(260\\), so \\(2.5\\) m and \\(2.45\\) m are the pair out of order."
      },
      {
        "text": "\\(2.45\\) m and \\(2.6\\) m",
        "correct": false,
        "feedback": "Chose \\(2.45\\) m and \\(2.6\\) m. Judged \\(45\\) hundredths to be more than \\(6\\) tenths because \\(45\\) is the larger number to read. Six tenths is \\(60\\) hundredths, so \\(2.6\\) m is longer and correctly placed last.",
        "misconceptionId": "G4-DECPLACE:r4-C"
      },
      {
        "text": "\\(2.08\\) m and \\(2.6\\) m",
        "correct": false,
        "feedback": "Chose \\(2.08\\) m and \\(2.6\\) m. Read \"shortest first\" as \"longest first\" and swapped the two ends of the list. The list does start at the short end; the fault lies in the middle pair.",
        "misconceptionId": "G4-DECCOMPARE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a list of parcels ordered by mass.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:r4-A",
        "description": "Chose \\(2.08\\) m and \\(2.5\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — Let the zero in \\(2.08\\) m fall away, read the jump as \\(2.8\\) m, and so wanted it moved up past \\(2.5\\) m.",
        "remediation": "The zero empties the tenths place, which makes \\(2.08\\) m the shortest jump and already first."
      },
      {
        "misconceptionId": "G4-DECPLACE:r4-C",
        "description": "Chose \\(2.45\\) m and \\(2.6\\) m",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Judged \\(45\\) hundredths to be more than \\(6\\) tenths because \\(45\\) is the larger number to read.",
        "remediation": "Six tenths is \\(60\\) hundredths, so \\(2.6\\) m is longer and correctly placed last."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r4-D",
        "description": "Chose \\(2.08\\) m and \\(2.6\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — Read \"shortest first\" as \"longest first\" and swapped the two ends of the list.",
        "remediation": "The list does start at the short end; the fault lies in the middle pair."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "In a school garden, \\(35\\%\\) of the squares hold beans and \\(\\frac{1}{5}\\) hold mint. The rest hold chillies. What percentage holds chillies?",
    "options": [
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). Gave the mint's share of the garden; the chillies hold what is left once the beans and the mint have been counted.",
        "misconceptionId": "G4-COUNT:r5-A"
      },
      {
        "text": "\\(55\\%\\)",
        "correct": false,
        "feedback": "Chose \\(55\\%\\). Added the beans' \\(35\\%\\) to the mint's \\(20\\%\\) and gave the two shares together instead of the part left over for chillies.",
        "misconceptionId": "G4-PERCENT:r5-B"
      },
      {
        "text": "\\(40\\%\\)",
        "correct": false,
        "feedback": "Chose \\(40\\%\\). Took \\(\\frac{1}{5}\\) to be a quarter, \\(25\\%\\), and subtracted \\(35\\%\\) and \\(25\\%\\) from the whole garden; a fifth of the squares is \\(20\\%\\).",
        "misconceptionId": "G4-PERCENT:r5-C"
      },
      {
        "text": "\\(45\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(\\frac{1}{5}\\) is \\(20\\%\\), so beans and mint hold \\(35\\% + 20\\% = 55\\%\\), and the chillies hold \\(100\\% − 55\\% = 45\\%\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the share of a stall's takings left for food.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r5-A",
        "description": "Chose \\(20\\%\\)",
        "rootCause": "Counting Off-By-One — Gave the mint's share of the garden; the chillies hold what is left once the beans and the mint have been counted.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-PERCENT:r5-B",
        "description": "Chose \\(55\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the beans' \\(35\\%\\) to the mint's \\(20\\%\\) and gave the two shares together instead of the part left over for chillies.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:r5-C",
        "description": "Chose \\(40\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(\\frac{1}{5}\\) to be a quarter, \\(25\\%\\), and subtracted \\(35\\%\\) and \\(25\\%\\) from the whole garden; a fifth of the squares is \\(20\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Dev has \\(12\\) cups of rice and \\(20\\) cups of sambar. He serves \\(25\\%\\) of each. How much of each does he serve?",
    "options": [
      {
        "text": "\\(3\\) cups of rice and \\(3\\) of sambar",
        "correct": false,
        "feedback": "Chose \\(3\\) cups of rice and \\(3\\) of sambar. Found \\(25\\%\\) of the rice and served the same \\(3\\) cups of sambar as well, as though one quarter gave one amount. A quarter of \\(20\\) cups is \\(5\\).",
        "misconceptionId": "G4-PERCENT:r6-A"
      },
      {
        "text": "\\(3\\) cups of rice and \\(5\\) of sambar",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) of \\(12\\) cups is \\(3\\) cups of rice, and \\(25\\%\\) of \\(20\\) cups is \\(5\\) cups of sambar."
      },
      {
        "text": "\\(4\\) cups of rice and \\(4\\) of sambar",
        "correct": false,
        "feedback": "Chose \\(4\\) cups of rice and \\(4\\) of sambar. Added the two amounts to \\(32\\) cups, took \\(25\\%\\) of that to get \\(8\\) cups, then split the \\(8\\) evenly between the dishes. Each dish needs its own quarter.",
        "misconceptionId": "G4-PERCENT:r6-C"
      },
      {
        "text": "\\(5\\) cups of rice and \\(3\\) of sambar",
        "correct": false,
        "feedback": "Chose \\(5\\) cups of rice and \\(3\\) of sambar. Took \\(25\\%\\) of the \\(20\\) cups for the rice and \\(25\\%\\) of the \\(12\\) cups for the sambar, pairing each quarter with the wrong dish. Rice gives \\(3\\) cups and sambar \\(5\\).",
        "misconceptionId": "G4-PERCENT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a quarter of two different paint amounts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:r6-A",
        "description": "Chose \\(3\\) cups of rice and \\(3\\) of sambar",
        "rootCause": "Percentage Read as a Plain Number — Found \\(25\\%\\) of the rice and served the same \\(3\\) cups of sambar as well, as though one quarter gave one amount.",
        "remediation": "A quarter of \\(20\\) cups is \\(5\\)."
      },
      {
        "misconceptionId": "G4-PERCENT:r6-C",
        "description": "Chose \\(4\\) cups of rice and \\(4\\) of sambar",
        "rootCause": "Percentage Read as a Plain Number — Added the two amounts to \\(32\\) cups, took \\(25\\%\\) of that to get \\(8\\) cups, then split the \\(8\\) evenly between the dishes.",
        "remediation": "Each dish needs its own quarter."
      },
      {
        "misconceptionId": "G4-PERCENT:r6-D",
        "description": "Chose \\(5\\) cups of rice and \\(3\\) of sambar",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) of the \\(20\\) cups for the rice and \\(25\\%\\) of the \\(12\\) cups for the sambar, pairing each quarter with the wrong dish.",
        "remediation": "Rice gives \\(3\\) cups and sambar \\(5\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Parcels weigh \\(3.5\\) kg, \\(2.95\\) kg, \\(3.45\\) kg and \\(3.4\\) kg. The clerk rounds each to the nearest whole kilogram. How many become \\(3\\) kg?",
    "options": [
      {
        "text": "\\(3\\) parcels",
        "correct": true,
        "feedback": "Correct. The masses round to \\(4\\), \\(3\\), \\(3\\) and \\(3\\), so three parcels are written as \\(3\\) kg and only \\(3.5\\) kg becomes \\(4\\) kg."
      },
      {
        "text": "\\(2\\) parcels",
        "correct": false,
        "feedback": "Chose \\(2\\) parcels. Stopped \\(2.95\\) kg short of the next whole kilogram, keeping the \\(2\\) already written rather than carrying the hundredths up into a new whole, so only \\(3.45\\) kg and \\(3.4\\) kg were counted. Ninety-five hundredths is past a half, so \\(2.95\\) kg becomes \\(3\\) kg.",
        "misconceptionId": "G4-DECROUND:r7-B"
      },
      {
        "text": "\\(1\\) parcel",
        "correct": false,
        "feedback": "Chose \\(1\\) parcel. Looked for the single parcel closest to \\(3\\) kg, which is \\(2.95\\) kg, instead of counting every parcel the clerk writes as \\(3\\) kg. Three of the four masses round to \\(3\\) kg, not just the nearest one.",
        "misconceptionId": "G4-WRONGOP:r7-C"
      },
      {
        "text": "\\(4\\) parcels",
        "correct": false,
        "feedback": "Chose \\(4\\) parcels. Sent the halfway mass \\(3.5\\) kg down to \\(3\\) kg and so counted all four parcels. An exactly halfway mass rounds up, which makes \\(3.5\\) kg into \\(4\\) kg.",
        "misconceptionId": "G4-DECROUND:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting the rainfall readings that round to a whole millimetre.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECROUND:r7-B",
        "description": "Chose \\(2\\) parcels",
        "rootCause": "Rounded to the Wrong Whole Number — Stopped \\(2.95\\) kg short of the next whole kilogram, keeping the \\(2\\) already written rather than carrying the hundredths up into a new whole, so only \\(3.45\\) kg and \\(3.4\\) kg were counted.",
        "remediation": "Ninety-five hundredths is past a half, so \\(2.95\\) kg becomes \\(3\\) kg."
      },
      {
        "misconceptionId": "G4-WRONGOP:r7-C",
        "description": "Chose \\(1\\) parcel",
        "rootCause": "Wrong Operation Substituted — Looked for the single parcel closest to \\(3\\) kg, which is \\(2.95\\) kg, instead of counting every parcel the clerk writes as \\(3\\) kg.",
        "remediation": "Three of the four masses round to \\(3\\) kg, not just the nearest one."
      },
      {
        "misconceptionId": "G4-DECROUND:r7-D",
        "description": "Chose \\(4\\) parcels",
        "rootCause": "Rounded to the Wrong Whole Number — Sent the halfway mass \\(3.5\\) kg down to \\(3\\) kg and so counted all four parcels.",
        "remediation": "An exactly halfway mass rounds up, which makes \\(3.5\\) kg into \\(4\\) kg."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "One fair stall took ₹ \\(60\\) and gave away \\(25\\%\\). Another took ₹ \\(50\\) and gave away \\(30\\%\\). How much did each give away?",
    "options": [
      {
        "text": "₹ \\(25\\) from the first stall and ₹ \\(30\\) from the second",
        "correct": false,
        "feedback": "Chose ₹ \\(25\\) from the first stall and ₹ \\(30\\) from the second. Counted the percentages as rupees; \\(25\\%\\) of ₹ \\(60\\) is ₹ \\(15\\) and \\(30\\%\\) of ₹ \\(50\\) is ₹ \\(15\\) as well.",
        "misconceptionId": "G4-PERCENT:r8-A"
      },
      {
        "text": "₹ \\(45\\) from the first stall and ₹ \\(35\\) from the second",
        "correct": false,
        "feedback": "Chose ₹ \\(45\\) from the first stall and ₹ \\(35\\) from the second. Gave what each stall kept rather than what it gave away; the amounts given away are a quarter of ₹ \\(60\\) and \\(3\\) tenths of ₹ \\(50\\).",
        "misconceptionId": "G4-DECPLACE:r8-B"
      },
      {
        "text": "₹ \\(15\\) from the first stall and ₹ \\(15\\) from the second",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) of ₹ \\(60\\) is a quarter, ₹ \\(15\\); \\(30\\%\\) of ₹ \\(50\\) is \\(3\\) tenths, ₹ \\(15\\); so each stall gave away ₹ \\(15\\)."
      },
      {
        "text": "₹ \\(30\\) from the first stall and ₹ \\(15\\) from the second",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\) from the first stall and ₹ \\(15\\) from the second. Halved the first stall's ₹ \\(60\\) instead of taking a quarter of it; \\(25\\%\\) is a quarter, so that stall gave ₹ \\(15\\).",
        "misconceptionId": "G4-PERCENT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the atlases on two library shelves.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:r8-A",
        "description": "Chose ₹ \\(25\\) from the first stall and ₹ \\(30\\) from the second",
        "rootCause": "Percentage Read as a Plain Number — Counted the percentages as rupees; \\(25\\%\\) of ₹ \\(60\\) is ₹ \\(15\\) and \\(30\\%\\) of ₹ \\(50\\) is ₹ \\(15\\) as well.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-DECPLACE:r8-B",
        "description": "Chose ₹ \\(45\\) from the first stall and ₹ \\(35\\) from the second",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Gave what each stall kept rather than what it gave away; the amounts given away are a quarter of ₹ \\(60\\) and \\(3\\) tenths of ₹ \\(50\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-PERCENT:r8-D",
        "description": "Chose ₹ \\(30\\) from the first stall and ₹ \\(15\\) from the second",
        "rootCause": "Percentage Read as a Plain Number — Halved the first stall's ₹ \\(60\\) instead of taking a quarter of it; \\(25\\%\\) is a quarter, so that stall gave ₹ \\(15\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A seed packet's mass has nine tenths and an empty hundredths column. It is more than \\(2\\) grams but under \\(3\\). What is it?",
    "options": [
      {
        "text": "\\(2.09\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(2.09\\) grams of seeds. Wrote the \\(9\\) into the hundredths column, the very column the packet leaves empty, and put a zero in the tenths.",
        "misconceptionId": "G4-DECPLACE:r9-A"
      },
      {
        "text": "\\(2.9\\) grams of seeds",
        "correct": true,
        "feedback": "Correct. More than \\(2\\) grams but under \\(3\\) puts \\(2\\) in the ones column, nine tenths follows the point and the hundredths column stays empty: \\(2.9\\) grams of seeds."
      },
      {
        "text": "\\(9.2\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(9.2\\) grams of seeds. Set the \\(9\\) in front of the point and the \\(2\\) behind it, swapping the whole grams and the tenths.",
        "misconceptionId": "G4-DECPLACE:r9-C"
      },
      {
        "text": "\\(2.99\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(2.99\\) grams of seeds. Filled the empty hundredths column with a \\(9\\) as well, instead of leaving it empty.",
        "misconceptionId": "G4-DECPLACE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a bus ticket's place-value clues.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:r9-A",
        "description": "Chose \\(2.09\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the \\(9\\) into the hundredths column, the very column the packet leaves empty, and put a zero in the tenths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r9-C",
        "description": "Chose \\(9.2\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Set the \\(9\\) in front of the point and the \\(2\\) behind it, swapping the whole grams and the tenths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r9-D",
        "description": "Chose \\(2.99\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Filled the empty hundredths column with a \\(9\\) as well, instead of leaving it empty.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A hollow brick weighs \\(2.75\\) kilograms. A stack holds \\(10\\) bricks and the yard holds \\(10\\) stacks. What does the yard's load weigh?",
    "options": [
      {
        "text": "\\(2750\\) kilograms of bricks",
        "correct": false,
        "feedback": "Chose \\(2750\\) kilograms of bricks. Moved the stack's \\(27.5\\) kilograms two places to the left for the \\(10\\) stacks instead of one, \\(27.5 × 100 = 2750\\), which counts a hundred stacks. Ten stacks weigh \\(275\\) kilograms.",
        "misconceptionId": "G4-SHIFT10:r10-A"
      },
      {
        "text": "\\(270\\) kilograms of bricks",
        "correct": false,
        "feedback": "Chose \\(270\\) kilograms of bricks. Dropped the \\(5\\) hundredths from each brick and scaled \\(2.7\\) instead, \\(2.7 × 100 = 270\\). Those hundredths come to \\(5\\) kilograms over a hundred bricks: \\(275\\) kilograms.",
        "misconceptionId": "G4-RATIO:r10-B"
      },
      {
        "text": "\\(275\\) kilograms of bricks",
        "correct": true,
        "feedback": "Correct. A stack weighs \\(2.75 × 10 = 27.5\\) kilograms, and ten stacks weigh \\(27.5 × 10 = 275\\)."
      },
      {
        "text": "\\(300\\) kilograms of bricks",
        "correct": false,
        "feedback": "Chose \\(300\\) kilograms of bricks. Rounded each brick's \\(2.75\\) kilograms up to \\(3\\) before scaling, \\(3 × 100 = 300\\). Scaling the weight as it stands gives \\(275\\) kilograms.",
        "misconceptionId": "G4-RATIO:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the juice on a pallet of crates.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHIFT10:r10-A",
        "description": "Chose \\(2750\\) kilograms of bricks",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the stack's \\(27.5\\) kilograms two places to the left for the \\(10\\) stacks instead of one, \\(27.5 × 100 = 2750\\), which counts a hundred stacks.",
        "remediation": "Ten stacks weigh \\(275\\) kilograms."
      },
      {
        "misconceptionId": "G4-RATIO:r10-B",
        "description": "Chose \\(270\\) kilograms of bricks",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Dropped the \\(5\\) hundredths from each brick and scaled \\(2.7\\) instead, \\(2.7 × 100 = 270\\).",
        "remediation": "Those hundredths come to \\(5\\) kilograms over a hundred bricks: \\(275\\) kilograms."
      },
      {
        "misconceptionId": "G4-RATIO:r10-D",
        "description": "Chose \\(300\\) kilograms of bricks",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Rounded each brick's \\(2.75\\) kilograms up to \\(3\\) before scaling, \\(3 × 100 = 300\\).",
        "remediation": "Scaling the weight as it stands gives \\(275\\) kilograms."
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
  title: "Decimals, Percentages and Ratio — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 40-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every decimals, percentages and ratio cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 40 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 2400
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
