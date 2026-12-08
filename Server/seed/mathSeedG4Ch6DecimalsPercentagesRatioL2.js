// Decimals, Percentages and Ratio — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-decimals-percentages-ratio-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch6DecimalsPercentagesRatioL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-6-decimals-percentages-ratio";
const CHAPTER_NAME = "Decimals, Percentages and Ratio";
const LEVEL = 2;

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
    "question": "Two rain-gauge cards read \\(5.17\\) millimetres and \\(7.51\\) millimetres. In which place does the \\(1\\) sit on each card?",
    "options": [
      {
        "text": "the tenths place on both cards",
        "correct": false,
        "feedback": "Chose the tenths place on both cards. Called every digit after the point a tenth, so the \\(1\\) on the second card was named a tenth although a \\(5\\) fills that column.",
        "misconceptionId": "G4-DECPLACE:w1-A"
      },
      {
        "text": "the hundredths place on the first card and the tenths place on the second",
        "correct": false,
        "feedback": "Chose the hundredths place on the first card and the tenths place on the second. Read the pair of digits after the point from right to left on both cards, which swaps their columns.",
        "misconceptionId": "G4-DECPLACE:w1-B"
      },
      {
        "text": "the tenths place on the first card and the hundredths place on the second",
        "correct": true,
        "feedback": "Correct. On \\(5.17\\) the \\(1\\) is the first digit after the point, the tenths, and on \\(7.51\\) it is the second, the hundredths."
      },
      {
        "text": "the hundredths place on both cards",
        "correct": false,
        "feedback": "Chose the hundredths place on both cards. Named the column beside the point the hundredths, which fits the second card by luck but puts the first card's \\(1\\) one column too far right.",
        "misconceptionId": "G4-DECPLACE:w1-D"
      }
    ],
    "retryHint": "Write each card out and label the two columns after the point, tenths then hundredths, before you look for the \\(1\\).",
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:w1-A",
        "description": "Chose the tenths place on both cards",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Called every digit after the point a tenth, so the \\(1\\) on the second card was named a tenth although a \\(5\\) fills that column.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:w1-B",
        "description": "Chose the hundredths place on the first card and the tenths place on the second",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the pair of digits after the point from right to left on both cards, which swaps their columns.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:w1-D",
        "description": "Chose the hundredths place on both cards",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Named the column beside the point the hundredths, which fits the second card by luck but puts the first card's \\(1\\) one column too far right.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A tanker of \\(390\\) litres of buttermilk is poured equally into \\(100\\) bottles. How much do \\(2\\) bottles hold?",
    "options": [
      {
        "text": "\\(7.8\\) litres",
        "correct": true,
        "feedback": "Correct. Dividing by \\(100\\) moves each digit two places to the right, \\(390 ÷ 100 = 3.9\\), and two bottles hold twice that: \\(3.9 × 2 = 7.8\\)."
      },
      {
        "text": "\\(3.9\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.9\\) litres. Divided the \\(390\\) litres between the \\(100\\) bottles and stopped at one bottle, leaving the second one out. Two bottles hold \\(3.9 × 2 = 7.8\\) litres.",
        "misconceptionId": "G4-OTHER:w2-B"
      },
      {
        "text": "\\(5.9\\) litres",
        "correct": false,
        "feedback": "Chose \\(5.9\\) litres. Added \\(2\\) litres to one bottle's \\(3.9\\) litres instead of taking two lots of it, \\(3.9 + 2 = 5.9\\). Two lots hold \\(7.8\\) litres.",
        "misconceptionId": "G4-WRONGOP:w2-C"
      },
      {
        "text": "\\(0.78\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.78\\) litres. Slid the digits three places to the right, counting the zero of \\(390\\) as a place to pass, \\(390 ÷ 1000 = 0.39\\), and doubled that. Two places give \\(3.9\\) for one bottle, so two hold \\(7.8\\) litres.",
        "misconceptionId": "G4-SHIFT10:w2-D"
      }
    ],
    "retryHint": "Share the \\(390\\) litres between \\(100\\) bottles first, then put two of those bottles together.",
    "backward": "Multiplying and dividing by \\(10\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:w2-B",
        "description": "Chose \\(3.9\\) litres",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided the \\(390\\) litres between the \\(100\\) bottles and stopped at one bottle, leaving the second one out.",
        "remediation": "Two bottles hold \\(3.9 × 2 = 7.8\\) litres."
      },
      {
        "misconceptionId": "G4-WRONGOP:w2-C",
        "description": "Chose \\(5.9\\) litres",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) litres to one bottle's \\(3.9\\) litres instead of taking two lots of it, \\(3.9 + 2 = 5.9\\).",
        "remediation": "Two lots hold \\(7.8\\) litres."
      },
      {
        "misconceptionId": "G4-SHIFT10:w2-D",
        "description": "Chose \\(0.78\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Slid the digits three places to the right, counting the zero of \\(390\\) as a place to pass, \\(390 ÷ 1000 = 0.39\\), and doubled that.",
        "remediation": "Two places give \\(3.9\\) for one bottle, so two hold \\(7.8\\) litres."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Rao jumped \\(2.7\\) m, Nila \\(2.65\\) m, Omar \\(2.58\\) m and Kiran \\(2.41\\) m. Who jumped furthest, and how far?",
    "options": [
      {
        "text": "Kiran, \\(2.41\\) m",
        "correct": false,
        "feedback": "Chose Kiran. Found the shortest jump rather than the furthest, since \\(2.41\\) m is the least of the four. The question asks who went furthest, which is Rao with \\(2.7\\) m.",
        "misconceptionId": "G4-DECCOMPARE:w3-A"
      },
      {
        "text": "Nila, \\(2.65\\) m",
        "correct": false,
        "feedback": "Chose Nila. Read the digits after the point as whole numbers, \\(7\\), \\(65\\), \\(58\\) and \\(41\\), and picked the largest of those, \\(65\\). Those digits name hundredths, so \\(65\\) hundredths is less than the \\(70\\) hundredths in \\(2.7\\) m.",
        "misconceptionId": "G4-DECCOMPARE:w3-B"
      },
      {
        "text": "Omar, \\(2.58\\) m",
        "correct": false,
        "feedback": "Chose Omar. Compared only the last digit of each measurement, where \\(8\\) is the largest, and ignored everything before it. The last digit sits in the hundredths place, so it cannot decide a jump on its own.",
        "misconceptionId": "G4-DECCOMPARE:w3-C"
      },
      {
        "text": "Rao, \\(2.7\\) m",
        "correct": true,
        "feedback": "Correct. Written with two places the jumps are \\(2.70\\), \\(2.65\\), \\(2.58\\) and \\(2.41\\), so Rao's \\(2.70\\) m is furthest."
      }
    ],
    "retryHint": "Give every jump the same number of digits after the point before you compare them.",
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:w3-A",
        "description": "Chose Kiran, \\(2.41\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — Found the shortest jump rather than the furthest, since \\(2.41\\) m is the least of the four.",
        "remediation": "The question asks who went furthest, which is Rao with \\(2.7\\) m."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:w3-B",
        "description": "Chose Nila, \\(2.65\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — Read the digits after the point as whole numbers, \\(7\\), \\(65\\), \\(58\\) and \\(41\\), and picked the largest of those, \\(65\\).",
        "remediation": "Those digits name hundredths, so \\(65\\) hundredths is less than the \\(70\\) hundredths in \\(2.7\\) m."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:w3-C",
        "description": "Chose Omar, \\(2.58\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — Compared only the last digit of each measurement, where \\(8\\) is the largest, and ignored everything before it.",
        "remediation": "The last digit sits in the hundredths place, so it cannot decide a jump on its own."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "In a library's reading corner, \\(4\\) of the \\(10\\) shelves hold storybooks and \\(3\\) hold atlases. What percentage of the shelves hold storybooks?",
    "options": [
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Counted the \\(3\\) atlas shelves instead of the \\(4\\) storybook shelves; the storybook shelves are \\(4\\) of the \\(10\\), which is \\(40\\) in every hundred.",
        "misconceptionId": "G4-PERCENT:w4-A"
      },
      {
        "text": "\\(40\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\) of the \\(10\\) shelves is \\(4\\) tenths, and \\(4\\) tenths is \\(40\\) hundredths, so \\(40\\%\\)."
      },
      {
        "text": "\\(70\\%\\)",
        "correct": false,
        "feedback": "Chose \\(70\\%\\). Added the \\(4\\) storybook shelves to the \\(3\\) atlas shelves and wrote \\(7\\) of the \\(10\\) as the answer; only the storybook shelves are asked for.",
        "misconceptionId": "G4-INCOMPLETE:w4-C"
      },
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Counted the \\(6\\) shelves that do not hold storybooks; the storybook shelves themselves are \\(4\\) of the \\(10\\) shelves.",
        "misconceptionId": "G4-COUNT:w4-D"
      }
    ],
    "retryHint": "Each shelf is one tenth of the corner. Work out how many hundredths one tenth is worth.",
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:w4-A",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Counted the \\(3\\) atlas shelves instead of the \\(4\\) storybook shelves; the storybook shelves are \\(4\\) of the \\(10\\), which is \\(40\\) in every hundred.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w4-C",
        "description": "Chose \\(70\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the \\(4\\) storybook shelves to the \\(3\\) atlas shelves and wrote \\(7\\) of the \\(10\\) as the answer; only the storybook shelves are asked for.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-COUNT:w4-D",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Counting Off-By-One — Counted the \\(6\\) shelves that do not hold storybooks; the storybook shelves themselves are \\(4\\) of the \\(10\\) shelves.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A packet holds \\(0.8\\) kg of dal. Asha pours out \\(0.35\\) kg. How much dal is still in the packet?",
    "options": [
      {
        "text": "\\(0.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(0.4\\) kilograms. Rounded the \\(0.35\\) kg poured out up to \\(0.4\\) kg and took that away, which leaves \\(5\\) hundredths of a kilogram too little in the packet.",
        "misconceptionId": "G4-ROUND:w5-A"
      },
      {
        "text": "\\(0.65\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(0.65\\) kilograms. Subtracted the \\(0.35\\) kg from one whole kilogram instead of from the \\(0.8\\) kg the packet actually holds.",
        "misconceptionId": "G4-WRONGOP:w5-B"
      },
      {
        "text": "\\(0.55\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(0.55\\) kilograms. Exchanged a tenth for ten hundredths to take \\(5\\) from \\(10\\), but did not reduce the tenths from \\(8\\) to \\(7\\), so \\(8 − 3 = 5\\) tenths was recorded.",
        "misconceptionId": "G4-DECALIGN:w5-C"
      },
      {
        "text": "\\(0.45\\) kilograms",
        "correct": true,
        "feedback": "Correct. Write \\(0.8\\) as \\(0.80\\), then \\(80 − 35 = 45\\) hundredths, so \\(0.45\\) kilograms of dal is still in the packet."
      }
    ],
    "retryHint": "Write \\(0.8\\) as \\(0.80\\) so both masses have two places, then subtract the hundredths column first.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w5-A",
        "description": "Chose \\(0.4\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded the \\(0.35\\) kg poured out up to \\(0.4\\) kg and took that away, which leaves \\(5\\) hundredths of a kilogram too little in the packet.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-WRONGOP:w5-B",
        "description": "Chose \\(0.65\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Subtracted the \\(0.35\\) kg from one whole kilogram instead of from the \\(0.8\\) kg the packet actually holds.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-DECALIGN:w5-C",
        "description": "Chose \\(0.55\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Exchanged a tenth for ten hundredths to take \\(5\\) from \\(10\\), but did not reduce the tenths from \\(8\\) to \\(7\\), so \\(8 − 3 = 5\\) tenths was recorded.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Geeta's upma for \\(4\\) guests takes \\(8\\) cashews. Tonight she cooks for \\(6\\) guests. How many cashews does she need?",
    "options": [
      {
        "text": "\\(2\\) cashews",
        "correct": false,
        "feedback": "Chose \\(2\\) cashews. Divided \\(8\\) cashews by the \\(4\\) guests to get one guest's share and stopped at that, with five guests still unserved. Six guests take \\(2 × 6 = 12\\) cashews.",
        "misconceptionId": "G4-RATIO:w6-A"
      },
      {
        "text": "\\(10\\) cashews",
        "correct": false,
        "feedback": "Chose \\(10\\) cashews. Added \\(2\\) cashews because \\(6\\) guests is \\(2\\) more than \\(4\\) guests; cashews do not rise one for one with guests. One guest gets \\(2\\), so \\(6\\) guests get \\(12\\).",
        "misconceptionId": "G4-RATIO:w6-B"
      },
      {
        "text": "\\(12\\) cashews",
        "correct": true,
        "feedback": "Correct. One guest gets \\(8 ÷ 4 = 2\\) cashews, so \\(6\\) guests get \\(2 × 6 = 12\\) cashews."
      },
      {
        "text": "\\(16\\) cashews",
        "correct": false,
        "feedback": "Chose \\(16\\) cashews. Doubled the \\(8\\) cashews, taking \\(6\\) guests to be twice \\(4\\) guests. \\(6\\) guests is one and a half times \\(4\\) guests, which gives \\(12\\) cashews.",
        "misconceptionId": "G4-RATIO:w6-D"
      }
    ],
    "retryHint": "Find how many cashews one guest gets, then take that many for each of the \\(6\\) guests.",
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:w6-A",
        "description": "Chose \\(2\\) cashews",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(8\\) cashews by the \\(4\\) guests to get one guest's share and stopped at that, with five guests still unserved.",
        "remediation": "Six guests take \\(2 × 6 = 12\\) cashews."
      },
      {
        "misconceptionId": "G4-RATIO:w6-B",
        "description": "Chose \\(10\\) cashews",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(2\\) cashews because \\(6\\) guests is \\(2\\) more than \\(4\\) guests; cashews do not rise one for one with guests.",
        "remediation": "One guest gets \\(2\\), so \\(6\\) guests get \\(12\\)."
      },
      {
        "misconceptionId": "G4-RATIO:w6-D",
        "description": "Chose \\(16\\) cashews",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Doubled the \\(8\\) cashews, taking \\(6\\) guests to be twice \\(4\\) guests.",
        "remediation": "\\(6\\) guests is one and a half times \\(4\\) guests, which gives \\(12\\) cashews."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "The weather chart shows \\(3.5\\) mm, \\(3.15\\) mm, \\(3.45\\) mm and \\(3.4\\) mm of rain. Which list puts them in order, driest first?",
    "options": [
      {
        "text": "\\(3.15\\) mm, \\(3.4\\) mm, \\(3.45\\) mm, \\(3.5\\) mm",
        "correct": true,
        "feedback": "Correct. With two places each the readings are \\(3.15\\), \\(3.40\\), \\(3.45\\) and \\(3.50\\), so that is the driest-first order."
      },
      {
        "text": "\\(3.15\\) mm, \\(3.45\\) mm, \\(3.4\\) mm, \\(3.5\\) mm",
        "correct": false,
        "feedback": "Chose the list starting \\(3.15\\) mm, \\(3.45\\) mm. Compared the tenths digit alone and, with \\(3.45\\) mm and \\(3.4\\) mm both showing \\(4\\) tenths, kept the chart's own order for those two. The hundredths break that tie: \\(3.40\\) is drier than \\(3.45\\).",
        "misconceptionId": "G4-DECCOMPARE:w7-B"
      },
      {
        "text": "\\(3.4\\) mm, \\(3.5\\) mm, \\(3.15\\) mm, \\(3.45\\) mm",
        "correct": false,
        "feedback": "Chose the list starting \\(3.4\\) mm, \\(3.5\\) mm. Read the digits after the point as whole numbers, \\(5\\), \\(15\\), \\(45\\) and \\(4\\), and sorted those smallest first. Those digits are hundredths, so \\(15\\) hundredths is the smallest of the four, not the third.",
        "misconceptionId": "G4-DECCOMPARE:w7-C"
      },
      {
        "text": "\\(3.5\\) mm, \\(3.45\\) mm, \\(3.4\\) mm, \\(3.15\\) mm",
        "correct": false,
        "feedback": "Chose the list starting \\(3.5\\) mm. Ordered the readings wettest first, which is the reverse of what the question asks. Turn the list around so the smallest reading, \\(3.15\\) mm, comes first.",
        "misconceptionId": "G4-DECCOMPARE:w7-D"
      }
    ],
    "retryHint": "Write every reading with two digits after the point, then check which end the question wants first.",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:w7-B",
        "description": "Chose \\(3.15\\) mm, \\(3.45\\) mm, \\(3.4\\) mm, \\(3.5\\) mm",
        "rootCause": "Decimals Compared as Whole Numbers — \\(3.45\\) mm.",
        "remediation": "Compared the tenths digit alone and, with \\(3.45\\) mm and \\(3.4\\) mm both showing \\(4\\) tenths, kept the chart's own order for those two. The hundredths break that tie: \\(3.40\\) is drier than \\(3.45\\)."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:w7-C",
        "description": "Chose \\(3.4\\) mm, \\(3.5\\) mm, \\(3.15\\) mm, \\(3.45\\) mm",
        "rootCause": "Decimals Compared as Whole Numbers — \\(3.5\\) mm.",
        "remediation": "Read the digits after the point as whole numbers, \\(5\\), \\(15\\), \\(45\\) and \\(4\\), and sorted those smallest first. Those digits are hundredths, so \\(15\\) hundredths is the smallest of the four, not the third."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:w7-D",
        "description": "Chose \\(3.5\\) mm, \\(3.45\\) mm, \\(3.4\\) mm, \\(3.15\\) mm",
        "rootCause": "Decimals Compared as Whole Numbers — Ordered the readings wettest first, which is the reverse of what the question asks.",
        "remediation": "Turn the list around so the smallest reading, \\(3.15\\) mm, comes first."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "At the school shop, \\(25\\%\\) of the ₹ \\(80\\) taken at break time came from lemonade. How much money came from lemonade?",
    "options": [
      {
        "text": "₹ \\(25\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(25\\). Read the \\(25\\) in front of the percent sign as rupees; \\(25\\%\\) means \\(25\\) in every hundred, which is a quarter of the takings.",
        "misconceptionId": "G4-PERCENT:w8-A"
      },
      {
        "text": "₹ \\(20\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) is \\(25\\) in every \\(100\\), which is a quarter, and a quarter of ₹ \\(80\\) is ₹ \\(20\\)."
      },
      {
        "text": "₹ \\(60\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(60\\). Took the lemonade's ₹ \\(20\\) from the ₹ \\(80\\) and gave the rest of the takings; the lemonade's own share is what the question asks for.",
        "misconceptionId": "G4-WRONGQ:w8-C"
      },
      {
        "text": "₹ \\(40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(40\\). Halved the ₹ \\(80\\) once and gave a half of the takings instead of a quarter; \\(25\\%\\) is half of a half, so two halvings are needed.",
        "misconceptionId": "G4-PERCENT:w8-D"
      }
    ],
    "retryHint": "\\(25\\%\\) is \\(25\\) parts in every hundred. Say what fraction of the takings that is, then take that fraction.",
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:w8-A",
        "description": "Chose ₹ \\(25\\)",
        "rootCause": "Percentage Read as a Plain Number — Read the \\(25\\) in front of the percent sign as rupees; \\(25\\%\\) means \\(25\\) in every hundred, which is a quarter of the takings.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-WRONGQ:w8-C",
        "description": "Chose ₹ \\(60\\)",
        "rootCause": "Wrong Value Reported — Took the lemonade's ₹ \\(20\\) from the ₹ \\(80\\) and gave the rest of the takings; the lemonade's own share is what the question asks for.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-PERCENT:w8-D",
        "description": "Chose ₹ \\(40\\)",
        "rootCause": "Percentage Read as a Plain Number — Halved the ₹ \\(80\\) once and gave a half of the takings instead of a quarter; \\(25\\%\\) is half of a half, so two halvings are needed.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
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
    "question": "Four seed packets show different masses. On which packet is the \\(4\\) worth four hundredths of a gram?",
    "options": [
      {
        "text": "\\(2.4\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(2.4\\) grams of seeds. Named the column beside the point the hundredths, but the \\(4\\) standing there is four tenths, ten times four hundredths.",
        "misconceptionId": "G4-HALFDOUBLE:d1-A"
      },
      {
        "text": "\\(4.2\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(4.2\\) grams of seeds. Treated a digit in front of the point as a decimal digit; this \\(4\\) is in the ones column and counts four whole grams.",
        "misconceptionId": "G4-DECPLACE:d1-B"
      },
      {
        "text": "\\(2.04\\) grams of seeds",
        "correct": true,
        "feedback": "Correct. A zero fills the tenths column on this packet, so the \\(4\\) stands in the hundredths column and is worth four hundredths of a gram."
      },
      {
        "text": "\\(40.25\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(40.25\\) grams of seeds. Counted the columns from the left-hand end, so the leading \\(4\\) was named a hundredths digit; it stands in the tens column.",
        "misconceptionId": "G4-DECPLACE:d1-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d1-A",
        "description": "Chose \\(2.4\\) grams of seeds",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Named the column beside the point the hundredths, but the \\(4\\) standing there is four tenths, ten times four hundredths.",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G4-DECPLACE:d1-B",
        "description": "Chose \\(4.2\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Treated a digit in front of the point as a decimal digit; this \\(4\\) is in the ones column and counts four whole grams.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d1-D",
        "description": "Chose \\(40.25\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the columns from the left-hand end, so the leading \\(4\\) was named a hundredths digit; it stands in the tens column.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A shop winds \\(564\\) metres of thread equally onto \\(100\\) reels. Two tailors share one reel equally. How much does each get?",
    "options": [
      {
        "text": "\\(2.32\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.32\\) metres. Halved the \\(5\\) whole metres to \\(2\\) and threw away the leftover metre, then halved the \\(64\\) hundredths to \\(32\\), \\(2 + 0.32 = 2.32\\). The leftover metre is worth \\(50\\) hundredths more, so each tailor gets \\(2.82\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:d2-A"
      },
      {
        "text": "\\(2.82\\) metres",
        "correct": true,
        "feedback": "Correct. \\(564 ÷ 100 = 5.64\\) on one reel, and half of \\(5.64\\) is \\(2\\) metres and \\(82\\) hundredths: \\(5.64 ÷ 2 = 2.82\\)."
      },
      {
        "text": "\\(5.64\\) metres",
        "correct": false,
        "feedback": "Chose \\(5.64\\) metres. Divided the \\(564\\) metres between the \\(100\\) reels and stopped there, which is a whole reel and not one tailor's share. Half of \\(5.64\\) is \\(2.82\\) metres.",
        "misconceptionId": "G4-OTHER:d2-C"
      },
      {
        "text": "\\(28.2\\) metres",
        "correct": false,
        "feedback": "Chose \\(28.2\\) metres. Slid the digits one place to the right instead of two, \\(564 ÷ 10 = 56.4\\), and halved that. Dividing by \\(100\\) gives \\(5.64\\) on a reel, so each tailor gets \\(2.82\\) metres.",
        "misconceptionId": "G4-SHIFT10:d2-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d2-A",
        "description": "Chose \\(2.32\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(5\\) whole metres to \\(2\\) and threw away the leftover metre, then halved the \\(64\\) hundredths to \\(32\\), \\(2 + 0.32 = 2.32\\).",
        "remediation": "The leftover metre is worth \\(50\\) hundredths more, so each tailor gets \\(2.82\\) metres."
      },
      {
        "misconceptionId": "G4-OTHER:d2-C",
        "description": "Chose \\(5.64\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided the \\(564\\) metres between the \\(100\\) reels and stopped there, which is a whole reel and not one tailor's share.",
        "remediation": "Half of \\(5.64\\) is \\(2.82\\) metres."
      },
      {
        "misconceptionId": "G4-SHIFT10:d2-D",
        "description": "Chose \\(28.2\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Slid the digits one place to the right instead of two, \\(564 ÷ 10 = 56.4\\), and halved that.",
        "remediation": "Dividing by \\(100\\) gives \\(5.64\\) on a reel, so each tailor gets \\(2.82\\) metres."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Three parcels wait on the counter, weighing \\(4.7\\) kg, \\(4.6\\) kg and \\(4.58\\) kg. What is the mass of the heaviest parcel?",
    "options": [
      {
        "text": "\\(0.12\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(0.12\\) kilograms. Worked out how much heavier the top parcel is than the bottom one rather than naming its mass. That gap is \\(12\\) hundredths of a kilogram, while the heaviest parcel itself weighs \\(4.7\\) kg.",
        "misconceptionId": "G4-WRONGQ:d3-A"
      },
      {
        "text": "\\(4.58\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(4.58\\) kilograms. Read the digits after the point as whole numbers, \\(7\\), \\(6\\) and \\(58\\), and took the largest of them, \\(58\\). Those digits name hundredths, so the masses are \\(4.70\\), \\(4.60\\) and \\(4.58\\), and \\(4.58\\) kg is the lightest.",
        "misconceptionId": "G4-DECCOMPARE:d3-B"
      },
      {
        "text": "\\(4.6\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(4.6\\) kilograms. Gave \\(4.7\\) kg its second place by writing the \\(7\\) after a zero, as \\(4.07\\) kg, which left \\(4.6\\) kg looking like the heaviest. A second place is added at the end, so \\(4.7\\) kg becomes \\(4.70\\) kg.",
        "misconceptionId": "G4-DECALIGN:d3-C"
      },
      {
        "text": "\\(4.7\\) kilograms",
        "correct": true,
        "feedback": "Correct. With two places each the masses are \\(4.70\\), \\(4.60\\) and \\(4.58\\), so \\(4.7\\) kg is the heaviest."
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d3-A",
        "description": "Chose \\(0.12\\) kilograms",
        "rootCause": "Wrong Value Reported — Worked out how much heavier the top parcel is than the bottom one rather than naming its mass.",
        "remediation": "That gap is \\(12\\) hundredths of a kilogram, while the heaviest parcel itself weighs \\(4.7\\) kg."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d3-B",
        "description": "Chose \\(4.58\\) kilograms",
        "rootCause": "Decimals Compared as Whole Numbers — Read the digits after the point as whole numbers, \\(7\\), \\(6\\) and \\(58\\), and took the largest of them, \\(58\\).",
        "remediation": "Those digits name hundredths, so the masses are \\(4.70\\), \\(4.60\\) and \\(4.58\\), and \\(4.58\\) kg is the lightest."
      },
      {
        "misconceptionId": "G4-DECALIGN:d3-C",
        "description": "Chose \\(4.6\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Gave \\(4.7\\) kg its second place by writing the \\(7\\) after a zero, as \\(4.07\\) kg, which left \\(4.6\\) kg looking like the heaviest.",
        "remediation": "A second place is added at the end, so \\(4.7\\) kg becomes \\(4.70\\) kg."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A library shelf holds \\(80\\) books. \\(25\\%\\) of them are poetry and \\(10\\%\\) are atlases. How many more poetry books than atlases are there?",
    "options": [
      {
        "text": "\\(12\\) books",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) of \\(80\\) books is \\(20\\) and \\(10\\%\\) is \\(8\\), and \\(20 − 8\\) is \\(12\\) books."
      },
      {
        "text": "\\(20\\) books",
        "correct": false,
        "feedback": "Chose \\(20\\) books. Stopped after finding the \\(20\\) poetry books and gave that count; the \\(8\\) atlases still have to be taken off.",
        "misconceptionId": "G4-OTHER:d4-B"
      },
      {
        "text": "\\(28\\) books",
        "correct": false,
        "feedback": "Chose \\(28\\) books. Added the \\(20\\) poetry books to the \\(8\\) atlases instead of comparing them; the question asks how many more poetry books there are.",
        "misconceptionId": "G4-WRONGQ:d4-C"
      },
      {
        "text": "\\(15\\) books",
        "correct": false,
        "feedback": "Chose \\(15\\) books. Subtracted \\(10\\) from \\(25\\) and wrote the \\(15\\) percentage points as a number of books; the two shares are \\(20\\) books and \\(8\\) books.",
        "misconceptionId": "G4-PERCENT:d4-D"
      }
    ],
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d4-B",
        "description": "Chose \\(20\\) books",
        "rootCause": "Not Yet Grouped (Grade 4) — Stopped after finding the \\(20\\) poetry books and gave that count; the \\(8\\) atlases still have to be taken off.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-WRONGQ:d4-C",
        "description": "Chose \\(28\\) books",
        "rootCause": "Wrong Value Reported — Added the \\(20\\) poetry books to the \\(8\\) atlases instead of comparing them; the question asks how many more poetry books there are.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-PERCENT:d4-D",
        "description": "Chose \\(15\\) books",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(10\\) from \\(25\\) and wrote the \\(15\\) percentage points as a number of books; the two shares are \\(20\\) books and \\(8\\) books.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Meera cuts a \\(0.75\\) metre ribbon and a \\(0.6\\) metre ribbon from one roll. What is the total length she cuts?",
    "options": [
      {
        "text": "\\(0.35\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.35\\) metres. Added \\(7\\) tenths and \\(6\\) tenths to make \\(13\\) tenths, wrote the \\(3\\) tenths down and never carried the whole metre those \\(13\\) tenths contain.",
        "misconceptionId": "G4-CARRY:d5-A"
      },
      {
        "text": "\\(0.81\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.81\\) metres. Added the \\(6\\) of the second ribbon in the hundredths column, treating \\(0.6\\) metres as \\(0.06\\) metres, so \\(0.75 + 0.06\\) was the sum done.",
        "misconceptionId": "G4-DECALIGN:d5-B"
      },
      {
        "text": "\\(1.35\\) metres",
        "correct": true,
        "feedback": "Correct. Write \\(0.6\\) as \\(0.60\\), then \\(75 + 60 = 135\\) hundredths, which is one whole metre and \\(35\\) hundredths, so she cuts \\(1.35\\) metres."
      },
      {
        "text": "\\(1.3\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.3\\) metres. Added the tenths alone, \\(0.7 + 0.6\\), and dropped the \\(5\\) hundredths of the first ribbon out of the total.",
        "misconceptionId": "G4-DECPLACE:d5-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:d5-A",
        "description": "Chose \\(0.35\\) metres",
        "rootCause": "Carry Missed or Doubled When Adding — Added \\(7\\) tenths and \\(6\\) tenths to make \\(13\\) tenths, wrote the \\(3\\) tenths down and never carried the whole metre those \\(13\\) tenths contain.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G4-DECALIGN:d5-B",
        "description": "Chose \\(0.81\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added the \\(6\\) of the second ribbon in the hundredths column, treating \\(0.6\\) metres as \\(0.06\\) metres, so \\(0.75 + 0.06\\) was the sum done.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECPLACE:d5-D",
        "description": "Chose \\(1.3\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added the tenths alone, \\(0.7 + 0.6\\), and dropped the \\(5\\) hundredths of the first ribbon out of the total.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Sana mixes \\(6\\) litres of blue with \\(4\\) litres of white for \\(4\\) walls. How much more blue than white do \\(10\\) walls need?",
    "options": [
      {
        "text": "\\(2\\) litres",
        "correct": false,
        "feedback": "Chose \\(2\\) litres. Subtracted \\(4\\) from \\(6\\) and gave that gap without scaling it from \\(4\\) walls up to \\(10\\) walls. Ten walls is \\(2.5\\) times four walls, so the gap is \\(2 × 2.5 = 5\\) litres.",
        "misconceptionId": "G4-RATIO:d6-A"
      },
      {
        "text": "\\(25\\) litres",
        "correct": false,
        "feedback": "Chose \\(25\\) litres. Added the two scaled amounts, \\(15\\) litres of blue and \\(10\\) litres of white, where the question asks how much more blue there is. The difference is \\(5\\) litres.",
        "misconceptionId": "G4-RATIO:d6-B"
      },
      {
        "text": "\\(20\\) litres",
        "correct": false,
        "feedback": "Chose \\(20\\) litres. Multiplied the \\(2\\) litre gap by \\(10\\), the number of walls, instead of by the factor \\(2.5\\). The factor is \\(10 ÷ 4\\), so the gap becomes \\(5\\) litres.",
        "misconceptionId": "G4-RATIO:d6-C"
      },
      {
        "text": "\\(5\\) litres",
        "correct": true,
        "feedback": "Correct. Four walls need \\(6 − 4 = 2\\) litres more blue. \\(10\\) walls is \\(10 ÷ 4 = 2.5\\) times four walls, so \\(2 × 2.5 = 5\\) litres."
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d6-A",
        "description": "Chose \\(2\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted \\(4\\) from \\(6\\) and gave that gap without scaling it from \\(4\\) walls up to \\(10\\) walls.",
        "remediation": "Ten walls is \\(2.5\\) times four walls, so the gap is \\(2 × 2.5 = 5\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:d6-B",
        "description": "Chose \\(25\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the two scaled amounts, \\(15\\) litres of blue and \\(10\\) litres of white, where the question asks how much more blue there is.",
        "remediation": "The difference is \\(5\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:d6-C",
        "description": "Chose \\(20\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the \\(2\\) litre gap by \\(10\\), the number of walls, instead of by the factor \\(2.5\\).",
        "remediation": "The factor is \\(10 ÷ 4\\), so the gap becomes \\(5\\) litres."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A jug's scale runs from \\(4.2\\) to \\(4.3\\) litres in five equal steps. The juice stands two steps above \\(4.2\\). How much is there?",
    "options": [
      {
        "text": "\\(4.24\\) litres of juice",
        "correct": true,
        "feedback": "Correct. One tenth split into five equal steps gives two hundredths a step, so two steps above \\(4.2\\) litres reads \\(4.24\\) litres of juice."
      },
      {
        "text": "\\(4.4\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(4.4\\) litres of juice. Counted each step as one tenth, so the two steps added two tenths; the whole gap from \\(4.2\\) to \\(4.3\\) is only one tenth.",
        "misconceptionId": "G4-DECPLACE:d7-B"
      },
      {
        "text": "\\(4.26\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(4.26\\) litres of juice. Counted the two steps downwards from the \\(4.3\\) mark instead of upwards from \\(4.2\\).",
        "misconceptionId": "G4-WRONGOP:d7-C"
      },
      {
        "text": "\\(4.22\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(4.22\\) litres of juice. Counted the \\(4.2\\) mark itself as the first step, so only one step of two hundredths was added.",
        "misconceptionId": "G4-DECPLACE:d7-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d7-B",
        "description": "Chose \\(4.4\\) litres of juice",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted each step as one tenth, so the two steps added two tenths; the whole gap from \\(4.2\\) to \\(4.3\\) is only one tenth.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-WRONGOP:d7-C",
        "description": "Chose \\(4.26\\) litres of juice",
        "rootCause": "Wrong Operation Substituted — Counted the two steps downwards from the \\(4.3\\) mark instead of upwards from \\(4.2\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-DECPLACE:d7-D",
        "description": "Chose \\(4.22\\) litres of juice",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the \\(4.2\\) mark itself as the first step, so only one step of two hundredths was added.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A brick weighs \\(5.5\\) kilograms. The mason cuts one brick in half for the corner course. What does the half weigh?",
    "options": [
      {
        "text": "\\(2.8\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2.8\\) kilograms. Halved the \\(5\\) kilograms to \\(2.5\\) and then called half of \\(5\\) tenths \\(3\\) tenths, as if tenths were the smallest place, \\(2.5 + 0.3 = 2.8\\). Half of \\(5\\) tenths is \\(25\\) hundredths: \\(2.75\\) kilograms.",
        "misconceptionId": "G4-HALFDOUBLE:d8-A"
      },
      {
        "text": "\\(2.75\\) kilograms",
        "correct": true,
        "feedback": "Correct. Half of \\(5\\) kilograms is \\(2.5\\) and half of \\(5\\) tenths is \\(25\\) hundredths, so \\(5.5 ÷ 2 = 2.75\\)."
      },
      {
        "text": "\\(2.25\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2.25\\) kilograms. Halved the \\(5\\) kilograms to \\(2\\) and threw away the leftover kilogram, then halved the \\(5\\) tenths to \\(25\\) hundredths, \\(2 + 0.25 = 2.25\\). The leftover kilogram adds another \\(0.5\\), so the half weighs \\(2.75\\) kilograms.",
        "misconceptionId": "G4-HALFDOUBLE:d8-C"
      },
      {
        "text": "\\(5.25\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(5.25\\) kilograms. Halved the \\(5\\) tenths to \\(25\\) hundredths and left the \\(5\\) whole kilograms standing, \\(5 + 0.25 = 5.25\\). The kilograms are halved too: \\(2.75\\) kilograms.",
        "misconceptionId": "G4-HALFDOUBLE:d8-D"
      }
    ],
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d8-A",
        "description": "Chose \\(2.8\\) kilograms",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(5\\) kilograms to \\(2.5\\) and then called half of \\(5\\) tenths \\(3\\) tenths, as if tenths were the smallest place, \\(2.5 + 0.3 = 2.8\\).",
        "remediation": "Half of \\(5\\) tenths is \\(25\\) hundredths: \\(2.75\\) kilograms."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d8-C",
        "description": "Chose \\(2.25\\) kilograms",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(5\\) kilograms to \\(2\\) and threw away the leftover kilogram, then halved the \\(5\\) tenths to \\(25\\) hundredths, \\(2 + 0.25 = 2.25\\).",
        "remediation": "The leftover kilogram adds another \\(0.5\\), so the half weighs \\(2.75\\) kilograms."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d8-D",
        "description": "Chose \\(5.25\\) kilograms",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(5\\) tenths to \\(25\\) hundredths and left the \\(5\\) whole kilograms standing, \\(5 + 0.25 = 5.25\\).",
        "remediation": "The kilograms are halved too: \\(2.75\\) kilograms."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A rain gauge was read four times: \\(7.4\\) mm, \\(7.08\\) mm, \\(7.45\\) mm and \\(7.9\\) mm. Which list runs wettest to driest?",
    "options": [
      {
        "text": "\\(7.9\\) mm, \\(7.45\\) mm, \\(7.4\\) mm, \\(7.08\\) mm",
        "correct": true,
        "feedback": "Correct. With two places each the readings are \\(7.90\\), \\(7.45\\), \\(7.40\\) and \\(7.08\\), which is the wettest-to-driest order."
      },
      {
        "text": "\\(7.45\\) mm, \\(7.9\\) mm, \\(7.08\\) mm, \\(7.4\\) mm",
        "correct": false,
        "feedback": "Chose the list starting \\(7.45\\) mm, \\(7.9\\) mm. Read the digits after the point as whole numbers, \\(4\\), \\(08\\), \\(45\\) and \\(9\\), and put \\(45\\) at the top. As hundredths they are \\(40\\), \\(08\\), \\(45\\) and \\(90\\), so \\(7.9\\) mm leads.",
        "misconceptionId": "G4-DECCOMPARE:d9-B"
      },
      {
        "text": "\\(7.9\\) mm, \\(7.4\\) mm, \\(7.45\\) mm, \\(7.08\\) mm",
        "correct": false,
        "feedback": "Chose the list starting \\(7.9\\) mm, \\(7.4\\) mm. Compared the first digit after the point alone and, with \\(7.4\\) mm and \\(7.45\\) mm both showing \\(4\\), kept the order they were read in. The hundredths settle it: \\(7.45\\) mm is wetter than \\(7.40\\) mm.",
        "misconceptionId": "G4-DECCOMPARE:d9-C"
      },
      {
        "text": "\\(7.45\\) mm, \\(7.08\\) mm, \\(7.9\\) mm, \\(7.4\\) mm",
        "correct": false,
        "feedback": "Chose the list starting \\(7.45\\) mm, \\(7.08\\) mm. Treated every reading with two places as bigger than every reading with one place, then sorted inside each group. Places tell you nothing about size: \\(7.08\\) mm is the smallest reading of all.",
        "misconceptionId": "G4-DECCOMPARE:d9-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d9-B",
        "description": "Chose \\(7.45\\) mm, \\(7.9\\) mm, \\(7.08\\) mm, \\(7.4\\) mm",
        "rootCause": "Decimals Compared as Whole Numbers — \\(7.9\\) mm.",
        "remediation": "Read the digits after the point as whole numbers, \\(4\\), \\(08\\), \\(45\\) and \\(9\\), and put \\(45\\) at the top. As hundredths they are \\(40\\), \\(08\\), \\(45\\) and \\(90\\), so \\(7.9\\) mm leads."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d9-C",
        "description": "Chose \\(7.9\\) mm, \\(7.4\\) mm, \\(7.45\\) mm, \\(7.08\\) mm",
        "rootCause": "Decimals Compared as Whole Numbers — \\(7.4\\) mm.",
        "remediation": "Compared the first digit after the point alone and, with \\(7.4\\) mm and \\(7.45\\) mm both showing \\(4\\), kept the order they were read in. The hundredths settle it: \\(7.45\\) mm is wetter than \\(7.40\\) mm."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d9-D",
        "description": "Chose \\(7.45\\) mm, \\(7.08\\) mm, \\(7.9\\) mm, \\(7.4\\) mm",
        "rootCause": "Decimals Compared as Whole Numbers — \\(7.08\\) mm.",
        "remediation": "Treated every reading with two places as bigger than every reading with one place, then sorted inside each group. Places tell you nothing about size: \\(7.08\\) mm is the smallest reading of all."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "In a school garden, \\(44\\) of the \\(100\\) squares have been weeded. What percentage of the garden still needs weeding?",
    "options": [
      {
        "text": "\\(44\\%\\)",
        "correct": false,
        "feedback": "Chose \\(44\\%\\). Gave the squares that have already been weeded; the question asks about the squares that still need weeding, which are the other \\(56\\).",
        "misconceptionId": "G4-WRONGQ:d10-A"
      },
      {
        "text": "\\(56\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(100 − 44\\) is \\(56\\) squares still to weed, and \\(56\\) of the \\(100\\) squares is \\(56\\%\\)."
      },
      {
        "text": "\\(5.6\\%\\)",
        "correct": false,
        "feedback": "Chose \\(5.6\\%\\). Moved the digits one place instead of two after writing the \\(56\\) unweeded squares as the decimal \\(0.56\\); \\(0.56\\) of the garden is \\(56\\%\\).",
        "misconceptionId": "G4-PERCENT:d10-C"
      },
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Rounded the \\(44\\) weeded squares down to \\(40\\) before subtracting, which leaves \\(60\\) squares; subtracting the true \\(44\\) leaves \\(56\\) squares.",
        "misconceptionId": "G4-ROUND:d10-D"
      }
    ],
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d10-A",
        "description": "Chose \\(44\\%\\)",
        "rootCause": "Wrong Value Reported — Gave the squares that have already been weeded; the question asks about the squares that still need weeding, which are the other \\(56\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-PERCENT:d10-C",
        "description": "Chose \\(5.6\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Moved the digits one place instead of two after writing the \\(56\\) unweeded squares as the decimal \\(0.56\\); \\(0.56\\) of the garden is \\(56\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-ROUND:d10-D",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Rounding or Significant Figures Error — Rounded the \\(44\\) weeded squares down to \\(40\\) before subtracting, which leaves \\(60\\) squares; subtracting the true \\(44\\) leaves \\(56\\) squares.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Two planks laid end to end measure exactly \\(10\\) metres. One plank is \\(4.2\\) metres long. How long is the other plank?",
    "options": [
      {
        "text": "\\(6.8\\) metres",
        "correct": false,
        "feedback": "Chose \\(6.8\\) metres. Paired each column with ten on its own, \\(4\\) with \\(6\\) and \\(2\\) tenths with \\(8\\) tenths, which builds two planks measuring \\(11\\) metres.",
        "misconceptionId": "G4-DECPLACE:d11-A"
      },
      {
        "text": "\\(5.98\\) metres",
        "correct": false,
        "feedback": "Chose \\(5.98\\) metres. Treated the first plank as \\(4.02\\) metres, its \\(2\\) read in the hundredths place, and took \\(4.02\\) away from \\(10\\).",
        "misconceptionId": "G4-DECALIGN:d11-B"
      },
      {
        "text": "\\(6.2\\) metres",
        "correct": false,
        "feedback": "Chose \\(6.2\\) metres. Took \\(4\\) from \\(10\\) to get \\(6\\) whole metres and copied the \\(2\\) tenths across unchanged, so those tenths were never taken away.",
        "misconceptionId": "G4-HALFDOUBLE:d11-C"
      },
      {
        "text": "\\(5.8\\) metres",
        "correct": true,
        "feedback": "Correct. Count on from \\(4.2\\) to \\(5\\), which is \\(0.8\\), then from \\(5\\) to \\(10\\), which is \\(5\\), so the other plank is \\(5.8\\) metres."
      }
    ],
    "backward": "Pairs that make \\(10\\), from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d11-A",
        "description": "Chose \\(6.8\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Paired each column with ten on its own, \\(4\\) with \\(6\\) and \\(2\\) tenths with \\(8\\) tenths, which builds two planks measuring \\(11\\) metres.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECALIGN:d11-B",
        "description": "Chose \\(5.98\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Treated the first plank as \\(4.02\\) metres, its \\(2\\) read in the hundredths place, and took \\(4.02\\) away from \\(10\\).",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d11-C",
        "description": "Chose \\(6.2\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Took \\(4\\) from \\(10\\) to get \\(6\\) whole metres and copied the \\(2\\) tenths across unchanged, so those tenths were never taken away.",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "A nursery plants \\(6\\) beds using \\(18\\) trays of saplings. Omar plants \\(15\\) beds at the same rate. How many trays does he use?",
    "options": [
      {
        "text": "\\(3\\) trays",
        "correct": false,
        "feedback": "Chose \\(3\\) trays. Divided \\(18\\) trays by the \\(6\\) beds to reach one bed's \\(3\\) trays and stopped before the \\(15\\) beds were counted. Fifteen beds need \\(3 × 15 = 45\\) trays.",
        "misconceptionId": "G4-RATIO:d12-A"
      },
      {
        "text": "\\(27\\) trays",
        "correct": false,
        "feedback": "Chose \\(27\\) trays. Added \\(9\\) trays because \\(15\\) beds is \\(9\\) more than \\(6\\) beds; trays do not go up one for each extra bed. One bed takes \\(3\\) trays, so \\(15\\) beds take \\(45\\) trays.",
        "misconceptionId": "G4-RATIO:d12-B"
      },
      {
        "text": "\\(45\\) trays",
        "correct": true,
        "feedback": "Correct. One bed takes \\(18 ÷ 6 = 3\\) trays, so \\(15\\) beds take \\(3 × 15 = 45\\) trays."
      },
      {
        "text": "\\(54\\) trays",
        "correct": false,
        "feedback": "Chose \\(54\\) trays. Rounded the factor \\(2.5\\) up to \\(3\\) and multiplied the \\(18\\) trays by \\(3\\). The factor \\(15 ÷ 6\\) is exactly \\(2.5\\), and \\(18 × 2.5 = 45\\) trays.",
        "misconceptionId": "G4-RATIO:d12-D"
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d12-A",
        "description": "Chose \\(3\\) trays",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(18\\) trays by the \\(6\\) beds to reach one bed's \\(3\\) trays and stopped before the \\(15\\) beds were counted.",
        "remediation": "Fifteen beds need \\(3 × 15 = 45\\) trays."
      },
      {
        "misconceptionId": "G4-RATIO:d12-B",
        "description": "Chose \\(27\\) trays",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(9\\) trays because \\(15\\) beds is \\(9\\) more than \\(6\\) beds; trays do not go up one for each extra bed.",
        "remediation": "One bed takes \\(3\\) trays, so \\(15\\) beds take \\(45\\) trays."
      },
      {
        "misconceptionId": "G4-RATIO:d12-D",
        "description": "Chose \\(54\\) trays",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Rounded the factor \\(2.5\\) up to \\(3\\) and multiplied the \\(18\\) trays by \\(3\\).",
        "remediation": "The factor \\(15 ÷ 6\\) is exactly \\(2.5\\), and \\(18 × 2.5 = 45\\) trays."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A bus ticket shows \\(15.72\\) kilometres. Which digit stands in the tenths place, and which in the hundredths place?",
    "options": [
      {
        "text": "\\(1\\) in the tenths place and \\(5\\) in the hundredths place",
        "correct": false,
        "feedback": "Chose \\(1\\) in the tenths place and \\(5\\) in the hundredths place. Started at the ticket's left-hand end and named the first two digits printed, which stand in the tens and ones columns.",
        "misconceptionId": "G4-DECPLACE:d13-A"
      },
      {
        "text": "\\(2\\) in the tenths place and \\(7\\) in the hundredths place",
        "correct": false,
        "feedback": "Chose \\(2\\) in the tenths place and \\(7\\) in the hundredths place. Named the pair of digits after the point in reverse order, beginning with the one furthest from the point.",
        "misconceptionId": "G4-DECCOMPARE:d13-B"
      },
      {
        "text": "\\(5\\) in the tenths place and \\(1\\) in the hundredths place",
        "correct": false,
        "feedback": "Chose \\(5\\) in the tenths place and \\(1\\) in the hundredths place. Counted the columns leftwards from the point, so the whole-number digits were given the decimal names.",
        "misconceptionId": "G4-DECPLACE:d13-C"
      },
      {
        "text": "\\(7\\) in the tenths place and \\(2\\) in the hundredths place",
        "correct": true,
        "feedback": "Correct. Counting rightwards from the point, the first column is the tenths and holds the \\(7\\), the second is the hundredths and holds the \\(2\\)."
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d13-A",
        "description": "Chose \\(1\\) in the tenths place and \\(5\\) in the hundredths place",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Started at the ticket's left-hand end and named the first two digits printed, which stand in the tens and ones columns.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d13-B",
        "description": "Chose \\(2\\) in the tenths place and \\(7\\) in the hundredths place",
        "rootCause": "Decimals Compared as Whole Numbers — Named the pair of digits after the point in reverse order, beginning with the one furthest from the point.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-DECPLACE:d13-C",
        "description": "Chose \\(5\\) in the tenths place and \\(1\\) in the hundredths place",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the columns leftwards from the point, so the whole-number digits were given the decimal names.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A bottle from the drum holds \\(7.9\\) litres of syrup. Two shops share one bottle equally. How much does each shop get?",
    "options": [
      {
        "text": "\\(3.45\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.45\\) litres. Halved the \\(7\\) litres to \\(3\\) and left the odd litre out, then halved the \\(9\\) tenths to \\(45\\) hundredths, \\(3 + 0.45 = 3.45\\). That odd litre gives \\(0.5\\) more, so each shop gets \\(3.95\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:d14-A"
      },
      {
        "text": "\\(3.5\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.5\\) litres. Halved the \\(7\\) litres to \\(3.5\\) and left the \\(9\\) tenths out of the sharing altogether. Half of \\(9\\) tenths is \\(45\\) hundredths, so each share is \\(3.95\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:d14-B"
      },
      {
        "text": "\\(3.95\\) litres",
        "correct": true,
        "feedback": "Correct. Half of \\(7\\) litres is \\(3.5\\) and half of \\(9\\) tenths is \\(45\\) hundredths, so \\(7.9 ÷ 2 = 3.95\\)."
      },
      {
        "text": "\\(5.9\\) litres",
        "correct": false,
        "feedback": "Chose \\(5.9\\) litres. Subtracted \\(2\\) litres instead of sharing the syrup between the \\(2\\) shops, \\(7.9 − 2 = 5.9\\). Sharing between two halves the syrup: \\(3.95\\) litres.",
        "misconceptionId": "G4-WRONGOP:d14-D"
      }
    ],
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d14-A",
        "description": "Chose \\(3.45\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(7\\) litres to \\(3\\) and left the odd litre out, then halved the \\(9\\) tenths to \\(45\\) hundredths, \\(3 + 0.45 = 3.45\\).",
        "remediation": "That odd litre gives \\(0.5\\) more, so each shop gets \\(3.95\\) litres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d14-B",
        "description": "Chose \\(3.5\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(7\\) litres to \\(3.5\\) and left the \\(9\\) tenths out of the sharing altogether.",
        "remediation": "Half of \\(9\\) tenths is \\(45\\) hundredths, so each share is \\(3.95\\) litres."
      },
      {
        "misconceptionId": "G4-WRONGOP:d14-D",
        "description": "Chose \\(5.9\\) litres",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) litres instead of sharing the syrup between the \\(2\\) shops, \\(7.9 − 2 = 5.9\\).",
        "remediation": "Sharing between two halves the syrup: \\(3.95\\) litres."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Jai jumped \\(3.5\\) m, Priya \\(3.48\\) m, Devi \\(3.07\\) m and Arun \\(3.4\\) m. How long was the shortest jump?",
    "options": [
      {
        "text": "\\(3.07\\) metres",
        "correct": true,
        "feedback": "Correct. With two places each the jumps are \\(3.50\\), \\(3.48\\), \\(3.07\\) and \\(3.40\\), so \\(3.07\\) m is the shortest."
      },
      {
        "text": "\\(3.4\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.4\\) metres. Read the digits after the point as whole numbers, \\(5\\), \\(48\\), \\(7\\) and \\(4\\), and took the smallest of those, \\(4\\). Read as hundredths they are \\(50\\), \\(48\\), \\(07\\) and \\(40\\), so \\(3.07\\) m is the smallest jump.",
        "misconceptionId": "G4-DECCOMPARE:d15-B"
      },
      {
        "text": "\\(3.48\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.48\\) metres. Rounded every jump to the nearest whole metre, found \\(4\\), \\(3\\), \\(3\\) and \\(3\\), and took the first jump that gave \\(3\\) m. Rounding throws away the detail that separates \\(3.48\\) m from \\(3.07\\) m.",
        "misconceptionId": "G4-ROUND:d15-C"
      },
      {
        "text": "\\(3.5\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.5\\) metres. Named the longest jump rather than the shortest, since \\(3.50\\) m is the greatest of the four. Turning the comparison round gives \\(3.07\\) m as the shortest.",
        "misconceptionId": "G4-DECCOMPARE:d15-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d15-B",
        "description": "Chose \\(3.4\\) metres",
        "rootCause": "Decimals Compared as Whole Numbers — Read the digits after the point as whole numbers, \\(5\\), \\(48\\), \\(7\\) and \\(4\\), and took the smallest of those, \\(4\\).",
        "remediation": "Read as hundredths they are \\(50\\), \\(48\\), \\(07\\) and \\(40\\), so \\(3.07\\) m is the smallest jump."
      },
      {
        "misconceptionId": "G4-ROUND:d15-C",
        "description": "Chose \\(3.48\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded every jump to the nearest whole metre, found \\(4\\), \\(3\\), \\(3\\) and \\(3\\), and took the first jump that gave \\(3\\) m.",
        "remediation": "Rounding throws away the detail that separates \\(3.48\\) m from \\(3.07\\) m."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d15-D",
        "description": "Chose \\(3.5\\) metres",
        "rootCause": "Decimals Compared as Whole Numbers — Named the longest jump rather than the shortest, since \\(3.50\\) m is the greatest of the four.",
        "remediation": "Turning the comparison round gives \\(3.07\\) m as the shortest."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A fair juice stall took ₹ \\(40\\) before noon and ₹ \\(10\\) after noon. What percentage of its takings came after noon?",
    "options": [
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). Compared the ₹ \\(10\\) taken after noon with the ₹ \\(40\\) taken before noon instead of with the ₹ \\(50\\) the stall took in all; \\(10\\) out of \\(50\\) is \\(20\\) in every hundred.",
        "misconceptionId": "G4-PERCENT:d16-A"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": true,
        "feedback": "Correct. The stall took ₹ \\(40\\) + ₹ \\(10\\) = ₹ \\(50\\) in all, and ₹ \\(10\\) in every ₹ \\(50\\) is \\(20\\) in every \\(100\\), so \\(20\\%\\)."
      },
      {
        "text": "\\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\). Wrote the ₹ \\(10\\) as \\(10\\) in every \\(100\\), comparing it with ₹ \\(100\\) rather than with the ₹ \\(50\\) the stall really took.",
        "misconceptionId": "G4-PERCENT:d16-C"
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). Gave the share taken before noon, which is ₹ \\(40\\) of the ₹ \\(50\\); the ₹ \\(10\\) after noon is the share the question asks for.",
        "misconceptionId": "G4-WRONGQ:d16-D"
      }
    ],
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d16-A",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared the ₹ \\(10\\) taken after noon with the ₹ \\(40\\) taken before noon instead of with the ₹ \\(50\\) the stall took in all; \\(10\\) out of \\(50\\) is \\(20\\) in every hundred.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d16-C",
        "description": "Chose \\(10\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote the ₹ \\(10\\) as \\(10\\) in every \\(100\\), comparing it with ₹ \\(100\\) rather than with the ₹ \\(50\\) the stall really took.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-WRONGQ:d16-D",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Wrong Value Reported — Gave the share taken before noon, which is ₹ \\(40\\) of the ₹ \\(50\\); the ₹ \\(10\\) after noon is the share the question asks for.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A sack holds \\(2.4\\) kg of rice. Latha cooks \\(0.85\\) kg of it. How much rice is left in the sack?",
    "options": [
      {
        "text": "\\(1.1\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.1\\) kilograms. Counted back \\(8\\) tenths from \\(2.4\\) to reach \\(1.6\\), then counted back \\(5\\) more tenths where only \\(5\\) hundredths should have gone.",
        "misconceptionId": "G4-DECALIGN:d17-A"
      },
      {
        "text": "\\(1.5\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.5\\) kilograms. Rounded the cooked rice up to \\(0.9\\) kg and subtracted that, leaving the sack \\(5\\) hundredths of a kilogram lighter than it really is.",
        "misconceptionId": "G4-ROUND:d17-B"
      },
      {
        "text": "\\(1.65\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.65\\) kilograms. Exchanged for the hundredths column but left the tenths standing at \\(14\\) instead of \\(13\\), so \\(14 − 8 = 6\\) tenths was written.",
        "misconceptionId": "G4-HALFDOUBLE:d17-C"
      },
      {
        "text": "\\(1.55\\) kilograms",
        "correct": true,
        "feedback": "Correct. Write \\(2.4\\) as \\(2.40\\) and exchange twice: \\(10 − 5 = 5\\) hundredths, \\(13 − 8 = 5\\) tenths, \\(1 − 0 = 1\\), so \\(1.55\\) kilograms is left."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:d17-A",
        "description": "Chose \\(1.1\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted back \\(8\\) tenths from \\(2.4\\) to reach \\(1.6\\), then counted back \\(5\\) more tenths where only \\(5\\) hundredths should have gone.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-ROUND:d17-B",
        "description": "Chose \\(1.5\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded the cooked rice up to \\(0.9\\) kg and subtracted that, leaving the sack \\(5\\) hundredths of a kilogram lighter than it really is.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d17-C",
        "description": "Chose \\(1.65\\) kilograms",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Exchanged for the hundredths column but left the tenths standing at \\(14\\) instead of \\(13\\), so \\(14 − 8 = 6\\) tenths was written.",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Sambar for \\(4\\) guests takes \\(1\\) cup of dal and \\(4\\) cups of water. Dev cooks for \\(12\\) guests. How many cups does he need?",
    "options": [
      {
        "text": "\\(3\\) cups",
        "correct": false,
        "feedback": "Chose \\(3\\) cups. Tripled only the dal, \\(1 × 3 = 3\\) cups, and left the water out of the total altogether. Water must be tripled too, giving \\(3 + 12 = 15\\) cups.",
        "misconceptionId": "G4-INCOMPLETE:d18-A"
      },
      {
        "text": "\\(15\\) cups",
        "correct": true,
        "feedback": "Correct. \\(4\\) guests take \\(1 + 4 = 5\\) cups. \\(12\\) guests is \\(3\\) times \\(4\\) guests, so \\(5 × 3 = 15\\) cups."
      },
      {
        "text": "\\(13\\) cups",
        "correct": false,
        "feedback": "Chose \\(13\\) cups. Added \\(8\\) cups because \\(12\\) guests is \\(8\\) more than \\(4\\) guests; a recipe scales by multiplying, not by adding the extra guests. The total is \\(5 × 3 = 15\\) cups.",
        "misconceptionId": "G4-RATIO:d18-C"
      },
      {
        "text": "\\(5\\) cups",
        "correct": false,
        "feedback": "Chose \\(5\\) cups. Added the \\(1\\) cup and the \\(4\\) cups and answered with the amount for \\(4\\) guests, not for \\(12\\). Twelve guests is \\(3\\) times as many, so \\(5 × 3 = 15\\) cups.",
        "misconceptionId": "G4-RATIO:d18-D"
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d18-A",
        "description": "Chose \\(3\\) cups",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Tripled only the dal, \\(1 × 3 = 3\\) cups, and left the water out of the total altogether.",
        "remediation": "Water must be tripled too, giving \\(3 + 12 = 15\\) cups."
      },
      {
        "misconceptionId": "G4-RATIO:d18-C",
        "description": "Chose \\(13\\) cups",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(8\\) cups because \\(12\\) guests is \\(8\\) more than \\(4\\) guests; a recipe scales by multiplying, not by adding the extra guests.",
        "remediation": "The total is \\(5 × 3 = 15\\) cups."
      },
      {
        "misconceptionId": "G4-RATIO:d18-D",
        "description": "Chose \\(5\\) cups",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added the \\(1\\) cup and the \\(4\\) cups and answered with the amount for \\(4\\) guests, not for \\(12\\).",
        "remediation": "Twelve guests is \\(3\\) times as many, so \\(5 × 3 = 15\\) cups."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A rain-gauge card is marked at \\(1.2\\) and \\(1.3\\) millimetres with ten equal spaces. The water stands four spaces above \\(1.2\\). What does it read?",
    "options": [
      {
        "text": "\\(1.24\\) millimetres of rain",
        "correct": true,
        "feedback": "Correct. One tenth split into ten equal spaces gives one hundredth a space, so four spaces above \\(1.2\\) millimetres reads \\(1.24\\) millimetres of rain."
      },
      {
        "text": "\\(1.6\\) millimetres of rain",
        "correct": false,
        "feedback": "Chose \\(1.6\\) millimetres of rain. Counted each space as one tenth, so four spaces added four tenths; the two marks are only one tenth apart.",
        "misconceptionId": "G4-DECPLACE:d19-B"
      },
      {
        "text": "\\(1.26\\) millimetres of rain",
        "correct": false,
        "feedback": "Chose \\(1.26\\) millimetres of rain. Counted four spaces down from \\(1.3\\), measuring the water as though it fell from the top of the card.",
        "misconceptionId": "G4-COUNT:d19-C"
      },
      {
        "text": "\\(1.34\\) millimetres of rain",
        "correct": false,
        "feedback": "Chose \\(1.34\\) millimetres of rain. Added four hundredths to the wrong one of the two printed marks, taking \\(1.3\\) for the level to build on.",
        "misconceptionId": "G4-DECPLACE:d19-D"
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d19-B",
        "description": "Chose \\(1.6\\) millimetres of rain",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted each space as one tenth, so four spaces added four tenths; the two marks are only one tenth apart.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-COUNT:d19-C",
        "description": "Chose \\(1.26\\) millimetres of rain",
        "rootCause": "Counting Off-By-One — Counted four spaces down from \\(1.3\\), measuring the water as though it fell from the top of the card.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-DECPLACE:d19-D",
        "description": "Chose \\(1.34\\) millimetres of rain",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added four hundredths to the wrong one of the two printed marks, taking \\(1.3\\) for the level to build on.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A pallet of \\(100\\) identical bricks weighs \\(137\\) kilograms. The mason carries \\(2\\) bricks up the ladder. What weight does he carry?",
    "options": [
      {
        "text": "\\(1.37\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.37\\) kilograms. Divided the pallet's weight by the \\(100\\) bricks and gave one brick, leaving the second brick out. Two bricks weigh \\(1.37 × 2 = 2.74\\) kilograms.",
        "misconceptionId": "G4-OTHER:d20-A"
      },
      {
        "text": "\\(3.37\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3.37\\) kilograms. Added \\(2\\) kilograms to one brick's \\(1.37\\) kilograms instead of taking two lots of it, \\(1.37 + 2 = 3.37\\). Two lots weigh \\(2.74\\) kilograms.",
        "misconceptionId": "G4-WRONGOP:d20-B"
      },
      {
        "text": "\\(2.74\\) kilograms",
        "correct": true,
        "feedback": "Correct. \\(137 ÷ 100 = 1.37\\) for one brick, and two bricks weigh twice that: \\(1.37 × 2 = 2.74\\)."
      },
      {
        "text": "\\(27.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(27.4\\) kilograms. Slid the digits one place to the right instead of two, \\(137 ÷ 10 = 13.7\\), and doubled that. One brick weighs \\(1.37\\) kilograms, so two weigh \\(2.74\\) kilograms.",
        "misconceptionId": "G4-SHIFT10:d20-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d20-A",
        "description": "Chose \\(1.37\\) kilograms",
        "rootCause": "Not Yet Grouped (Grade 4) — Divided the pallet's weight by the \\(100\\) bricks and gave one brick, leaving the second brick out.",
        "remediation": "Two bricks weigh \\(1.37 × 2 = 2.74\\) kilograms."
      },
      {
        "misconceptionId": "G4-WRONGOP:d20-B",
        "description": "Chose \\(3.37\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) kilograms to one brick's \\(1.37\\) kilograms instead of taking two lots of it, \\(1.37 + 2 = 3.37\\).",
        "remediation": "Two lots weigh \\(2.74\\) kilograms."
      },
      {
        "misconceptionId": "G4-SHIFT10:d20-D",
        "description": "Chose \\(27.4\\) kilograms",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Slid the digits one place to the right instead of two, \\(137 ÷ 10 = 13.7\\), and doubled that.",
        "remediation": "One brick weighs \\(1.37\\) kilograms, so two weigh \\(2.74\\) kilograms."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Four parcels weigh \\(5.2\\) kg, \\(5.09\\) kg, \\(5.8\\) kg and \\(5.18\\) kg. Which list puts them in order, lightest first?",
    "options": [
      {
        "text": "\\(5.2\\) kg, \\(5.8\\) kg, \\(5.18\\) kg, \\(5.09\\) kg",
        "correct": false,
        "feedback": "Chose the list ending \\(5.18\\) kg, \\(5.09\\) kg. Compared the last digit of each mass, counting a missing hundredths digit as nothing, so \\(5.2\\) kg and \\(5.8\\) kg were placed first. Fill the empty place with a zero and compare whole numbers of hundredths instead.",
        "misconceptionId": "G4-DECCOMPARE:d21-A"
      },
      {
        "text": "\\(5.18\\) kg, \\(5.2\\) kg, \\(5.8\\) kg, \\(5.09\\) kg",
        "correct": false,
        "feedback": "Chose the list ending \\(5.09\\) kg. Dropped the zero in \\(5.09\\) kg and read the mass as \\(5.9\\) kg, which then looked like the heaviest parcel. That zero holds the tenths place, so \\(5.09\\) kg is really the lightest.",
        "misconceptionId": "G4-DECCOMPARE:d21-B"
      },
      {
        "text": "\\(5.2\\) kg, \\(5.8\\) kg, \\(5.09\\) kg, \\(5.18\\) kg",
        "correct": false,
        "feedback": "Chose the list starting \\(5.2\\) kg, \\(5.8\\) kg, \\(5.09\\) kg. Read the digits after the point as whole numbers, \\(2\\), \\(09\\), \\(8\\) and \\(18\\), and sorted those smallest first. As hundredths they are \\(20\\), \\(09\\), \\(80\\) and \\(18\\), so \\(5.09\\) kg comes first.",
        "misconceptionId": "G4-DECCOMPARE:d21-C"
      },
      {
        "text": "\\(5.09\\) kg, \\(5.18\\) kg, \\(5.2\\) kg, \\(5.8\\) kg",
        "correct": true,
        "feedback": "Correct. With two places each the masses are \\(5.09\\), \\(5.18\\), \\(5.20\\) and \\(5.80\\), which is the lightest-first order."
      }
    ],
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d21-A",
        "description": "Chose \\(5.2\\) kg, \\(5.8\\) kg, \\(5.18\\) kg, \\(5.09\\) kg",
        "rootCause": "Decimals Compared as Whole Numbers — \\(5.09\\) kg.",
        "remediation": "Compared the last digit of each mass, counting a missing hundredths digit as nothing, so \\(5.2\\) kg and \\(5.8\\) kg were placed first. Fill the empty place with a zero and compare whole numbers of hundredths instead."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d21-B",
        "description": "Chose \\(5.18\\) kg, \\(5.2\\) kg, \\(5.8\\) kg, \\(5.09\\) kg",
        "rootCause": "Decimals Compared as Whole Numbers — Dropped the zero in \\(5.09\\) kg and read the mass as \\(5.9\\) kg, which then looked like the heaviest parcel.",
        "remediation": "That zero holds the tenths place, so \\(5.09\\) kg is really the lightest."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d21-C",
        "description": "Chose \\(5.2\\) kg, \\(5.8\\) kg, \\(5.09\\) kg, \\(5.18\\) kg",
        "rootCause": "Decimals Compared as Whole Numbers — \\(5.8\\) kg, \\(5.09\\) kg.",
        "remediation": "Read the digits after the point as whole numbers, \\(2\\), \\(09\\), \\(8\\) and \\(18\\), and sorted those smallest first. As hundredths they are \\(20\\), \\(09\\), \\(80\\) and \\(18\\), so \\(5.09\\) kg comes first."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A school garden has \\(10\\) beds. Beans fill \\(6\\) beds and mint fills \\(1\\) bed. What percentage of the beds hold beans or mint?",
    "options": [
      {
        "text": "\\(7\\%\\)",
        "correct": false,
        "feedback": "Chose \\(7\\%\\). Wrote the \\(7\\) beds straight down as \\(7\\%\\); each bed is a tenth of the garden, and \\(7\\) tenths is \\(70\\) hundredths.",
        "misconceptionId": "G4-PERCENT:d22-A"
      },
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Counted only the \\(6\\) bean beds and left the mint bed out; both crops are asked for, so \\(7\\) beds of the \\(10\\).",
        "misconceptionId": "G4-RATIO:d22-B"
      },
      {
        "text": "\\(70\\%\\)",
        "correct": true,
        "feedback": "Correct. Beans and mint fill \\(6 + 1 = 7\\) of the \\(10\\) beds, and \\(7\\) tenths is \\(70\\) hundredths, so \\(70\\%\\)."
      },
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Counted the \\(3\\) beds that hold neither crop; the beds with beans or mint are the other \\(7\\) of the \\(10\\).",
        "misconceptionId": "G4-RATIO:d22-D"
      }
    ],
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d22-A",
        "description": "Chose \\(7\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote the \\(7\\) beds straight down as \\(7\\%\\); each bed is a tenth of the garden, and \\(7\\) tenths is \\(70\\) hundredths.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-RATIO:d22-B",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Counted only the \\(6\\) bean beds and left the mint bed out; both crops are asked for, so \\(7\\) beds of the \\(10\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G4-RATIO:d22-D",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Counted the \\(3\\) beds that hold neither crop; the beds with beans or mint are the other \\(7\\) of the \\(10\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A kurta needs \\(2.2\\) metres of cloth. Meera has a piece \\(1.45\\) metres long. How much more cloth must she buy?",
    "options": [
      {
        "text": "\\(0.75\\) metres",
        "correct": true,
        "feedback": "Correct. Count on from \\(1.45\\), where \\(0.55\\) reaches \\(2\\) metres and \\(0.2\\) more reaches \\(2.2\\), so she needs \\(0.55 + 0.2 = 0.75\\) metres. Adding back, \\(1.45 + 0.75 = 2.2\\)."
      },
      {
        "text": "\\(0.55\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.55\\) metres. Counted on from \\(1.45\\) as far as \\(2\\) metres and stopped at the whole number, leaving the last \\(0.2\\) metres of the kurta uncounted.",
        "misconceptionId": "G4-DECALIGN:d23-B"
      },
      {
        "text": "\\(0.8\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.8\\) metres. Treated the piece she has as \\(1.4\\) metres and left its \\(5\\) hundredths out of the subtraction, so \\(2.2 − 1.4\\) was worked out.",
        "misconceptionId": "G4-DECALIGN:d23-C"
      },
      {
        "text": "\\(1.25\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.25\\) metres. Worked down the columns taking whichever digit was smaller from the bigger one, \\(5\\) from nothing, \\(2\\) from \\(4\\) and \\(1\\) from \\(2\\), which skips both exchanges.",
        "misconceptionId": "G4-DECALIGN:d23-D"
      }
    ],
    "backward": "Checking by the inverse, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:d23-B",
        "description": "Chose \\(0.55\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted on from \\(1.45\\) as far as \\(2\\) metres and stopped at the whole number, leaving the last \\(0.2\\) metres of the kurta uncounted.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECALIGN:d23-C",
        "description": "Chose \\(0.8\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Treated the piece she has as \\(1.4\\) metres and left its \\(5\\) hundredths out of the subtraction, so \\(2.2 − 1.4\\) was worked out.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECALIGN:d23-D",
        "description": "Chose \\(1.25\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Worked down the columns taking whichever digit was smaller from the bigger one, \\(5\\) from nothing, \\(2\\) from \\(4\\) and \\(1\\) from \\(2\\), which skips both exchanges.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Nila needs \\(4.5\\) litres of blue and \\(3.5\\) litres of white for \\(6\\) panels. How many litres does she need for \\(12\\) panels?",
    "options": [
      {
        "text": "\\(8\\) litres",
        "correct": false,
        "feedback": "Chose \\(8\\) litres. Added \\(4.5\\) and \\(3.5\\) and answered with the paint for \\(6\\) panels rather than for \\(12\\). Twelve panels is twice as many, so \\(8 × 2 = 16\\) litres.",
        "misconceptionId": "G4-RATIO:d24-A"
      },
      {
        "text": "\\(16\\) litres",
        "correct": true,
        "feedback": "Correct. \\(6\\) panels take \\(4.5 + 3.5 = 8\\) litres, and \\(12\\) panels is twice \\(6\\) panels, so \\(8 × 2 = 16\\) litres."
      },
      {
        "text": "\\(14\\) litres",
        "correct": false,
        "feedback": "Chose \\(14\\) litres. Added \\(6\\) litres to the \\(8\\) litres because \\(12\\) panels is \\(6\\) more than \\(6\\) panels. Doubling the panels doubles the paint, to \\(16\\) litres.",
        "misconceptionId": "G4-RATIO:d24-C"
      },
      {
        "text": "\\(9\\) litres",
        "correct": false,
        "feedback": "Chose \\(9\\) litres. Doubled only the blue, \\(4.5 × 2 = 9\\) litres, leaving the white out of the answer. Both colours double, giving \\(9 + 7 = 16\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:d24-D"
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d24-A",
        "description": "Chose \\(8\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(4.5\\) and \\(3.5\\) and answered with the paint for \\(6\\) panels rather than for \\(12\\).",
        "remediation": "Twelve panels is twice as many, so \\(8 × 2 = 16\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:d24-C",
        "description": "Chose \\(14\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(6\\) litres to the \\(8\\) litres because \\(12\\) panels is \\(6\\) more than \\(6\\) panels.",
        "remediation": "Doubling the panels doubles the paint, to \\(16\\) litres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d24-D",
        "description": "Chose \\(9\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled only the blue, \\(4.5 × 2 = 9\\) litres, leaving the white out of the answer.",
        "remediation": "Both colours double, giving \\(9 + 7 = 16\\) litres."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A bus ticket's strip runs from \\(1.6\\) to \\(1.7\\) kilometres in five equal steps. The stop mark sits three steps along. What does it show?",
    "options": [
      {
        "text": "\\(1.9\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(1.9\\) kilometres. Counted each step as one tenth, so three steps added three tenths; the two ends of the strip are one tenth apart in all.",
        "misconceptionId": "G4-DECPLACE:r1-A"
      },
      {
        "text": "\\(1.66\\) kilometres",
        "correct": true,
        "feedback": "Correct. A tenth split into five steps gives two hundredths a step, and three steps above \\(1.6\\) is \\(1.66\\) kilometres."
      },
      {
        "text": "\\(1.68\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(1.68\\) kilometres. Counted the \\(1.6\\) mark as the first step, so four steps of two hundredths were added instead of three.",
        "misconceptionId": "G4-DECPLACE:r1-C"
      },
      {
        "text": "\\(1.63\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(1.63\\) kilometres. Wrote the number of steps straight into the hundredths column, as though three steps meant three hundredths.",
        "misconceptionId": "G4-DECPLACE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a jug's scale between two litre marks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:r1-A",
        "description": "Chose \\(1.9\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted each step as one tenth, so three steps added three tenths; the two ends of the strip are one tenth apart in all.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r1-C",
        "description": "Chose \\(1.68\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the \\(1.6\\) mark as the first step, so four steps of two hundredths were added instead of three.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r1-D",
        "description": "Chose \\(1.63\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the number of steps straight into the hundredths column, as though three steps meant three hundredths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A stack of \\(100\\) bricks weighs \\(748\\) kilograms. Each brick is cut into two equal halves for the edging. What does one half weigh?",
    "options": [
      {
        "text": "\\(3.7\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3.7\\) kilograms. Halved the \\(7.4\\) and left the \\(8\\) hundredths out of the cutting, \\(7.4 ÷ 2 = 3.7\\). Those \\(8\\) hundredths give \\(4\\) hundredths more to each half: \\(3.74\\) kilograms.",
        "misconceptionId": "G4-HALFDOUBLE:r2-A"
      },
      {
        "text": "\\(3.24\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3.24\\) kilograms. Halved the \\(7\\) kilograms to \\(3\\) and threw away the leftover kilogram, then halved the \\(48\\) hundredths to \\(24\\), \\(3 + 0.24 = 3.24\\). The leftover kilogram adds another \\(0.5\\), making each half \\(3.74\\) kilograms.",
        "misconceptionId": "G4-HALFDOUBLE:r2-B"
      },
      {
        "text": "\\(5.48\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(5.48\\) kilograms. Subtracted \\(2\\) kilograms instead of cutting the brick into two equal halves, \\(7.48 − 2 = 5.48\\). Cutting in two gives \\(3.74\\) kilograms.",
        "misconceptionId": "G4-WRONGOP:r2-C"
      },
      {
        "text": "\\(3.74\\) kilograms",
        "correct": true,
        "feedback": "Correct. \\(748 ÷ 100 = 7.48\\) for one brick, and half of \\(7.48\\) is \\(3\\) kilograms and \\(74\\) hundredths: \\(7.48 ÷ 2 = 3.74\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing one reel of thread between two tailors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:r2-A",
        "description": "Chose \\(3.7\\) kilograms",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(7.4\\) and left the \\(8\\) hundredths out of the cutting, \\(7.4 ÷ 2 = 3.7\\).",
        "remediation": "Those \\(8\\) hundredths give \\(4\\) hundredths more to each half: \\(3.74\\) kilograms."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:r2-B",
        "description": "Chose \\(3.24\\) kilograms",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(7\\) kilograms to \\(3\\) and threw away the leftover kilogram, then halved the \\(48\\) hundredths to \\(24\\), \\(3 + 0.24 = 3.24\\).",
        "remediation": "The leftover kilogram adds another \\(0.5\\), making each half \\(3.74\\) kilograms."
      },
      {
        "misconceptionId": "G4-WRONGOP:r2-C",
        "description": "Chose \\(5.48\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(2\\) kilograms instead of cutting the brick into two equal halves, \\(7.48 − 2 = 5.48\\).",
        "remediation": "Cutting in two gives \\(3.74\\) kilograms."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Four long jumps measured \\(2.6\\) m, \\(2.07\\) m, \\(2.65\\) m and \\(2.5\\) m. Which list puts them in order, longest first?",
    "options": [
      {
        "text": "\\(2.07\\) m, \\(2.65\\) m, \\(2.6\\) m, \\(2.5\\) m",
        "correct": false,
        "feedback": "Chose the list starting \\(2.07\\) m. Let the zero in \\(2.07\\) m fall away and read the jump as \\(2.7\\) m, which sent it straight to the top. The zero keeps the tenths place empty, so \\(2.07\\) m is really the shortest jump of the four.",
        "misconceptionId": "G4-DECCOMPARE:r3-A"
      },
      {
        "text": "\\(2.6\\) m, \\(2.65\\) m, \\(2.5\\) m, \\(2.07\\) m",
        "correct": false,
        "feedback": "Chose the list starting \\(2.6\\) m, \\(2.65\\) m. Rounded every jump to the nearest whole metre first, found \\(3\\) m for three of them, and left those three in the order they were measured. Rounding hides the gap between \\(2.65\\) m and \\(2.5\\) m, which is what the order depends on.",
        "misconceptionId": "G4-ROUND:r3-B"
      },
      {
        "text": "\\(2.65\\) m, \\(2.6\\) m, \\(2.5\\) m, \\(2.07\\) m",
        "correct": true,
        "feedback": "Correct. With two places each the jumps are \\(2.65\\), \\(2.60\\), \\(2.50\\) and \\(2.07\\), which is the longest-first order."
      },
      {
        "text": "\\(2.65\\) m, \\(2.07\\) m, \\(2.6\\) m, \\(2.5\\) m",
        "correct": false,
        "feedback": "Chose the list starting \\(2.65\\) m, \\(2.07\\) m. Treated the two-place jumps as the big ones because their numerals are longer, then sorted within each group. The number of places says nothing about length: \\(2.07\\) m is the shortest jump here.",
        "misconceptionId": "G4-DECCOMPARE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering four readings from a rain gauge.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:r3-A",
        "description": "Chose \\(2.07\\) m, \\(2.65\\) m, \\(2.6\\) m, \\(2.5\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — Let the zero in \\(2.07\\) m fall away and read the jump as \\(2.7\\) m, which sent it straight to the top.",
        "remediation": "The zero keeps the tenths place empty, so \\(2.07\\) m is really the shortest jump of the four."
      },
      {
        "misconceptionId": "G4-ROUND:r3-B",
        "description": "Chose \\(2.6\\) m, \\(2.65\\) m, \\(2.5\\) m, \\(2.07\\) m",
        "rootCause": "Rounding or Significant Figures Error — \\(2.65\\) m.",
        "remediation": "Rounded every jump to the nearest whole metre first, found \\(3\\) m for three of them, and left those three in the order they were measured. Rounding hides the gap between \\(2.65\\) m and \\(2.5\\) m, which is what the order depends on."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r3-D",
        "description": "Chose \\(2.65\\) m, \\(2.07\\) m, \\(2.6\\) m, \\(2.5\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — \\(2.07\\) m.",
        "remediation": "Treated the two-place jumps as the big ones because their numerals are longer, then sorted within each group. The number of places says nothing about length: \\(2.07\\) m is the shortest jump here."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A school shop took ₹ \\(80\\) one morning. Pens brought in \\(25\\%\\) of that and erasers \\(5\\%\\). How much more did pens bring in?",
    "options": [
      {
        "text": "₹ \\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(25\\%\\) of ₹ \\(80\\) is ₹ \\(20\\) and \\(5\\%\\) is ₹ \\(4\\), and ₹ \\(20\\) − ₹ \\(4\\) is ₹ \\(16\\)."
      },
      {
        "text": "₹ \\(24\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(24\\). Added the pens' ₹ \\(20\\) to the erasers' ₹ \\(4\\); the question asks how much more the pens brought in than the erasers.",
        "misconceptionId": "G4-WRONGQ:r4-B"
      },
      {
        "text": "₹ \\(4\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\). Gave the erasers' own share instead of the amount by which the pens beat it; pens brought ₹ \\(20\\) and erasers ₹ \\(4\\).",
        "misconceptionId": "G4-WRONGOP:r4-C"
      },
      {
        "text": "₹ \\(56\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(56\\). Took both shares away from the morning's ₹ \\(80\\) instead of comparing the two shares with each other; the two shares are ₹ \\(20\\) and ₹ \\(4\\).",
        "misconceptionId": "G4-WRONGOP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two percentages of one shelf of books.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r4-B",
        "description": "Chose ₹ \\(24\\)",
        "rootCause": "Wrong Value Reported — Added the pens' ₹ \\(20\\) to the erasers' ₹ \\(4\\); the question asks how much more the pens brought in than the erasers.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-WRONGOP:r4-C",
        "description": "Chose ₹ \\(4\\)",
        "rootCause": "Wrong Operation Substituted — Gave the erasers' own share instead of the amount by which the pens beat it; pens brought ₹ \\(20\\) and erasers ₹ \\(4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGOP:r4-D",
        "description": "Chose ₹ \\(56\\)",
        "rootCause": "Wrong Operation Substituted — Took both shares away from the morning's ₹ \\(80\\) instead of comparing the two shares with each other; the two shares are ₹ \\(20\\) and ₹ \\(4\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Two sacks of rice together weigh exactly \\(10\\) kilograms. One sack weighs \\(3.4\\) kg. What is the mass of the other sack?",
    "options": [
      {
        "text": "\\(6.0\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6.0\\) kilograms. Counted on from \\(3.4\\) to \\(4\\) and then from \\(4\\) to \\(10\\), but recorded the six whole kilograms only and dropped the \\(0.6\\) jump.",
        "misconceptionId": "G4-DECCOMPARE:r5-A"
      },
      {
        "text": "\\(6.6\\) kilograms",
        "correct": true,
        "feedback": "Correct. From \\(3.4\\) to \\(4\\) is \\(0.6\\) and from \\(4\\) to \\(10\\) is \\(6\\), so the other sack is \\(0.6 + 6 = 6.6\\) kilograms."
      },
      {
        "text": "\\(6.06\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6.06\\) kilograms. Counted both jumps rightly as \\(6\\) and \\(0.6\\), then wrote those \\(6\\) tenths in the hundredths column, which makes the sack lighter by \\(0.54\\) kg.",
        "misconceptionId": "G4-DECPLACE:r5-C"
      },
      {
        "text": "\\(7.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(7.4\\) kilograms. Wrote \\(10\\) as \\(10.0\\) and then took the smaller digit from the larger in each column, \\(10 − 3 = 7\\) and \\(4 − 0 = 4\\) tenths, instead of exchanging.",
        "misconceptionId": "G4-BORROW:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the second of two planks laid end to end.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:r5-A",
        "description": "Chose \\(6.0\\) kilograms",
        "rootCause": "Decimals Compared as Whole Numbers — Counted on from \\(3.4\\) to \\(4\\) and then from \\(4\\) to \\(10\\), but recorded the six whole kilograms only and dropped the \\(0.6\\) jump.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-DECPLACE:r5-C",
        "description": "Chose \\(6.06\\) kilograms",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted both jumps rightly as \\(6\\) and \\(0.6\\), then wrote those \\(6\\) tenths in the hundredths column, which makes the sack lighter by \\(0.54\\) kg.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-BORROW:r5-D",
        "description": "Chose \\(7.4\\) kilograms",
        "rootCause": "Borrowing Error in Subtraction — Wrote \\(10\\) as \\(10.0\\) and then took the smaller digit from the larger in each column, \\(10 − 3 = 7\\) and \\(4 − 0 = 4\\) tenths, instead of exchanging.",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Four nursery rows take \\(28\\) rose saplings and \\(16\\) lemon saplings. How many more rose than lemon saplings do \\(10\\) rows take?",
    "options": [
      {
        "text": "\\(30\\) saplings",
        "correct": true,
        "feedback": "Correct. Four rows need \\(28 − 16 = 12\\) more rose saplings. \\(10\\) rows is \\(2.5\\) times four rows, so \\(12 × 2.5 = 30\\) saplings."
      },
      {
        "text": "\\(18\\) saplings",
        "correct": false,
        "feedback": "Chose \\(18\\) saplings. Added \\(6\\) to the gap of \\(12\\) because \\(10\\) rows is \\(6\\) more than four rows. The gap scales by the factor \\(2.5\\), giving \\(30\\) saplings.",
        "misconceptionId": "G4-RATIO:r6-B"
      },
      {
        "text": "\\(12\\) saplings",
        "correct": false,
        "feedback": "Chose \\(12\\) saplings. Took \\(28 − 16 = 12\\) as the answer, which is the gap for four rows and not for ten. Ten rows is \\(2.5\\) times four rows, so the gap is \\(12 × 2.5 = 30\\) saplings.",
        "misconceptionId": "G4-RATIO:r6-C"
      },
      {
        "text": "\\(36\\) saplings",
        "correct": false,
        "feedback": "Chose \\(36\\) saplings. Multiplied the gap of \\(12\\) by \\(3\\), having rounded the factor \\(2.5\\) up to a whole number. Keeping the factor at \\(2.5\\) gives \\(30\\) saplings.",
        "misconceptionId": "G4-RATIO:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for scaling a paint mix up to more walls.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:r6-B",
        "description": "Chose \\(18\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(6\\) to the gap of \\(12\\) because \\(10\\) rows is \\(6\\) more than four rows.",
        "remediation": "The gap scales by the factor \\(2.5\\), giving \\(30\\) saplings."
      },
      {
        "misconceptionId": "G4-RATIO:r6-C",
        "description": "Chose \\(12\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took \\(28 − 16 = 12\\) as the answer, which is the gap for four rows and not for ten.",
        "remediation": "Ten rows is \\(2.5\\) times four rows, so the gap is \\(12 × 2.5 = 30\\) saplings."
      },
      {
        "misconceptionId": "G4-RATIO:r6-D",
        "description": "Chose \\(36\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the gap of \\(12\\) by \\(3\\), having rounded the factor \\(2.5\\) up to a whole number.",
        "remediation": "Keeping the factor at \\(2.5\\) gives \\(30\\) saplings."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A seed packet's depth scale shows \\(2.5\\) and \\(2.6\\) centimetres in ten equal spaces. The arrow sits seven spaces above \\(2.5\\). What depth is it?",
    "options": [
      {
        "text": "\\(3.2\\) centimetres deep",
        "correct": false,
        "feedback": "Chose \\(3.2\\) centimetres deep. Counted each space as one tenth, so seven spaces added seven tenths; the whole scale covers one tenth.",
        "misconceptionId": "G4-RATIO:r7-A"
      },
      {
        "text": "\\(2.75\\) centimetres deep",
        "correct": false,
        "feedback": "Chose \\(2.75\\) centimetres deep. Wrote the count of spaces into the tenths column and moved the \\(5\\) along into the hundredths column.",
        "misconceptionId": "G4-SHIFT10:r7-B"
      },
      {
        "text": "\\(2.58\\) centimetres deep",
        "correct": false,
        "feedback": "Chose \\(2.58\\) centimetres deep. Counted the \\(2.5\\) mark itself as the first space, so eight spaces were counted instead of seven.",
        "misconceptionId": "G4-WRONGOP:r7-C"
      },
      {
        "text": "\\(2.57\\) centimetres deep",
        "correct": true,
        "feedback": "Correct. A tenth split into ten spaces gives one hundredth a space, and seven spaces above \\(2.5\\) is \\(2.57\\) centimetres deep."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a rain-gauge card's spaces.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:r7-A",
        "description": "Chose \\(3.2\\) centimetres deep",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Counted each space as one tenth, so seven spaces added seven tenths; the whole scale covers one tenth.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G4-SHIFT10:r7-B",
        "description": "Chose \\(2.75\\) centimetres deep",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Wrote the count of spaces into the tenths column and moved the \\(5\\) along into the hundredths column.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G4-WRONGOP:r7-C",
        "description": "Chose \\(2.58\\) centimetres deep",
        "rootCause": "Wrong Operation Substituted — Counted the \\(2.5\\) mark itself as the first space, so eight spaces were counted instead of seven.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A reel holds \\(7.5\\) metres of ribbon. The tailor divides it equally between two frocks. How much goes on each frock?",
    "options": [
      {
        "text": "\\(0.75\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.75\\) metres. Divided the ribbon by \\(10\\) instead of by \\(2\\), \\(7.5 ÷ 10 = 0.75\\), moving the digits one place rather than halving. Halving gives \\(3.75\\) metres.",
        "misconceptionId": "G4-SHIFT10:r8-A"
      },
      {
        "text": "\\(7.25\\) metres",
        "correct": false,
        "feedback": "Chose \\(7.25\\) metres. Halved the \\(5\\) tenths to \\(25\\) hundredths and left the \\(7\\) whole metres standing, \\(7 + 0.25 = 7.25\\). The metres are divided too, so each frock takes \\(3.75\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:r8-B"
      },
      {
        "text": "\\(3.75\\) metres",
        "correct": true,
        "feedback": "Correct. Half of \\(7\\) metres is \\(3.5\\) and half of \\(5\\) tenths is \\(25\\) hundredths, so \\(7.5 ÷ 2 = 3.75\\)."
      },
      {
        "text": "\\(3.25\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.25\\) metres. Halved the \\(7\\) metres to \\(3\\) and threw away the leftover metre, then halved the \\(5\\) tenths to \\(25\\) hundredths, \\(3 + 0.25 = 3.25\\). The leftover metre adds another \\(0.5\\), so each frock gets \\(3.75\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sharing a bottle of syrup between two shops.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHIFT10:r8-A",
        "description": "Chose \\(0.75\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided the ribbon by \\(10\\) instead of by \\(2\\), \\(7.5 ÷ 10 = 0.75\\), moving the digits one place rather than halving.",
        "remediation": "Halving gives \\(3.75\\) metres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:r8-B",
        "description": "Chose \\(7.25\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(5\\) tenths to \\(25\\) hundredths and left the \\(7\\) whole metres standing, \\(7 + 0.25 = 7.25\\).",
        "remediation": "The metres are divided too, so each frock takes \\(3.75\\) metres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:r8-D",
        "description": "Chose \\(3.25\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(7\\) metres to \\(3\\) and threw away the leftover metre, then halved the \\(5\\) tenths to \\(25\\) hundredths, \\(3 + 0.25 = 3.25\\).",
        "remediation": "The leftover metre adds another \\(0.5\\), so each frock gets \\(3.75\\) metres."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "The rain chart reads: Hyderabad \\(8.3\\) mm, Warangal \\(8.25\\) mm, Nizamabad \\(8.4\\) mm, Khammam \\(8.07\\) mm. Which list names the places driest first?",
    "options": [
      {
        "text": "Hyderabad, Nizamabad, Khammam, Warangal",
        "correct": false,
        "feedback": "Chose Hyderabad first. Counted the digits in each reading and took the shorter numerals, \\(8.3\\) mm and \\(8.4\\) mm, as the smaller amounts of rain. A reading with fewer digits is not smaller: \\(8.07\\) mm is the driest of the four.",
        "misconceptionId": "G4-DECCOMPARE:r9-A"
      },
      {
        "text": "Warangal, Hyderabad, Nizamabad, Khammam",
        "correct": false,
        "feedback": "Chose Warangal first. Ignored the zero in \\(8.07\\) mm and read Khammam's rain as \\(8.7\\) mm, which sent it to the wet end. The zero fills the tenths place, so \\(8.07\\) mm is the smallest reading.",
        "misconceptionId": "G4-DECCOMPARE:r9-B"
      },
      {
        "text": "Nizamabad, Hyderabad, Warangal, Khammam",
        "correct": false,
        "feedback": "Chose Nizamabad first. Listed the places wettest first, the opposite end from the one the question names. Reverse the list so Khammam, with \\(8.07\\) mm, leads.",
        "misconceptionId": "G4-DECCOMPARE:r9-C"
      },
      {
        "text": "Khammam, Warangal, Hyderabad, Nizamabad",
        "correct": true,
        "feedback": "Correct. With two places each the readings are \\(8.07\\), \\(8.25\\), \\(8.30\\) and \\(8.40\\), so that is the driest-first order."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering the masses of four parcels.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:r9-A",
        "description": "Chose Hyderabad, Nizamabad, Khammam, Warangal",
        "rootCause": "Decimals Compared as Whole Numbers — Counted the digits in each reading and took the shorter numerals, \\(8.3\\) mm and \\(8.4\\) mm, as the smaller amounts of rain.",
        "remediation": "A reading with fewer digits is not smaller: \\(8.07\\) mm is the driest of the four."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r9-B",
        "description": "Chose Warangal, Hyderabad, Nizamabad, Khammam",
        "rootCause": "Decimals Compared as Whole Numbers — Ignored the zero in \\(8.07\\) mm and read Khammam's rain as \\(8.7\\) mm, which sent it to the wet end.",
        "remediation": "The zero fills the tenths place, so \\(8.07\\) mm is the smallest reading."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r9-C",
        "description": "Chose Nizamabad, Hyderabad, Warangal, Khammam",
        "rootCause": "Decimals Compared as Whole Numbers — Listed the places wettest first, the opposite end from the one the question names.",
        "remediation": "Reverse the list so Khammam, with \\(8.07\\) mm, leads."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A library shelf holds \\(35\\) storybooks and \\(15\\) atlases. What percentage of the books on the shelf are atlases?",
    "options": [
      {
        "text": "\\(7.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(7.5\\%\\). Halved the \\(15\\) atlases instead of doubling them when changing \\(15\\) in every \\(50\\) into hundredths; doubling both numbers gives \\(30\\) in every \\(100\\).",
        "misconceptionId": "G4-PERCENT:r10-A"
      },
      {
        "text": "\\(70\\%\\)",
        "correct": false,
        "feedback": "Chose \\(70\\%\\). Gave the storybooks' share of the shelf, which is \\(35\\) of the \\(50\\) books; the atlases make up the other \\(15\\) books.",
        "misconceptionId": "G4-PERCENT:r10-B"
      },
      {
        "text": "\\(30\\%\\)",
        "correct": true,
        "feedback": "Correct. The shelf holds \\(35 + 15 = 50\\) books, and \\(15\\) in every \\(50\\) doubles to \\(30\\) in every \\(100\\), so \\(30\\%\\)."
      },
      {
        "text": "\\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(35\\%\\). Wrote the count of \\(35\\) storybooks down as the percentage; the \\(15\\) atlases out of \\(50\\) books are what the question asks about.",
        "misconceptionId": "G4-PERCENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding what share of a juice stall's takings came after noon.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:r10-A",
        "description": "Chose \\(7.5\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Halved the \\(15\\) atlases instead of doubling them when changing \\(15\\) in every \\(50\\) into hundredths; doubling both numbers gives \\(30\\) in every \\(100\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:r10-B",
        "description": "Chose \\(70\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the storybooks' share of the shelf, which is \\(35\\) of the \\(50\\) books; the atlases make up the other \\(15\\) books.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:r10-D",
        "description": "Chose \\(35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote the count of \\(35\\) storybooks down as the percentage; the \\(15\\) atlases out of \\(50\\) books are what the question asks about.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A shelf needs a plank \\(1.6\\) metres long. Ravi's plank is \\(0.95\\) metres long. How much more plank does he need?",
    "options": [
      {
        "text": "\\(0.11\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.11\\) metres. Read the shelf length as \\(1.06\\) metres, its \\(6\\) placed in the hundredths column, so \\(1.06 − 0.95\\) was the subtraction done.",
        "misconceptionId": "G4-DECALIGN:r11-A"
      },
      {
        "text": "\\(0.65\\) metres",
        "correct": true,
        "feedback": "Correct. From \\(0.95\\) to \\(1\\) is \\(0.05\\) and from \\(1\\) to \\(1.6\\) is \\(0.6\\), so he needs \\(0.05 + 0.6 = 0.65\\) metres more."
      },
      {
        "text": "\\(0.6\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.6\\) metres. Rounded Ravi's plank up to a whole metre and subtracted that, \\(1.6 − 1\\), which hides the \\(5\\) hundredths of a metre still missing.",
        "misconceptionId": "G4-ROUND:r11-C"
      },
      {
        "text": "\\(1.05\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.05\\) metres. Subtracted the \\(0.95\\) metres from \\(2\\) metres, the next whole metre up, rather than from the \\(1.6\\) metres the shelf needs.",
        "misconceptionId": "G4-DECROUND:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the extra cloth a kurta needed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:r11-A",
        "description": "Chose \\(0.11\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Read the shelf length as \\(1.06\\) metres, its \\(6\\) placed in the hundredths column, so \\(1.06 − 0.95\\) was the subtraction done.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-ROUND:r11-C",
        "description": "Chose \\(0.6\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded Ravi's plank up to a whole metre and subtracted that, \\(1.6 − 1\\), which hides the \\(5\\) hundredths of a metre still missing.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-DECROUND:r11-D",
        "description": "Chose \\(1.05\\) metres",
        "rootCause": "Rounded to the Wrong Whole Number — Subtracted the \\(0.95\\) metres from \\(2\\) metres, the next whole metre up, rather than from the \\(1.6\\) metres the shelf needs.",
        "remediation": "Look only at the tenths digit: 5 or more rounds up, less than 5 keeps the whole number. Round once, straight to the whole number."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Painting \\(5\\) panels takes \\(3\\) litres of blue and \\(4\\) litres of white. Vijay paints \\(20\\) panels. How many litres does he need?",
    "options": [
      {
        "text": "\\(28\\) litres",
        "correct": true,
        "feedback": "Correct. \\(5\\) panels take \\(3 + 4 = 7\\) litres. \\(20\\) panels is \\(4\\) times \\(5\\) panels, so \\(7 × 4 = 28\\) litres."
      },
      {
        "text": "\\(21\\) litres",
        "correct": false,
        "feedback": "Chose \\(21\\) litres. Worked out the paint for the \\(15\\) extra panels, \\(7 ÷ 5 × 15 = 21\\) litres, rather than for all \\(20\\) panels. All \\(20\\) panels need \\(28\\) litres.",
        "misconceptionId": "G4-RATIO:r12-B"
      },
      {
        "text": "\\(16\\) litres",
        "correct": false,
        "feedback": "Chose \\(16\\) litres. Scaled the white only, \\(4 × 4 = 16\\) litres, and left the blue out of the total. Blue scales too, so the answer is \\(12 + 16 = 28\\) litres.",
        "misconceptionId": "G4-RATIO:r12-C"
      },
      {
        "text": "\\(35\\) litres",
        "correct": false,
        "feedback": "Chose \\(35\\) litres. Multiplied the \\(7\\) litres by \\(5\\), the old number of panels, instead of by the factor \\(4\\). The factor is \\(20 ÷ 5\\), so the paint comes to \\(28\\) litres.",
        "misconceptionId": "G4-RATIO:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding two recipe amounts before scaling.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:r12-B",
        "description": "Chose \\(21\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Worked out the paint for the \\(15\\) extra panels, \\(7 ÷ 5 × 15 = 21\\) litres, rather than for all \\(20\\) panels.",
        "remediation": "All \\(20\\) panels need \\(28\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:r12-C",
        "description": "Chose \\(16\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Scaled the white only, \\(4 × 4 = 16\\) litres, and left the blue out of the total.",
        "remediation": "Blue scales too, so the answer is \\(12 + 16 = 28\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:r12-D",
        "description": "Chose \\(35\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the \\(7\\) litres by \\(5\\), the old number of panels, instead of by the factor \\(4\\).",
        "remediation": "The factor is \\(20 ÷ 5\\), so the paint comes to \\(28\\) litres."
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
  title: "Decimals, Percentages and Ratio — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Decimal place value, comparing, ordering and rounding, adding and subtracting decimals, multiplying and dividing by 10 and 100, percentages and equivalence, and ratio and mixed problems — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with questions that take two steps or use two decimal places. It is untimed. Write your working on paper before you choose. A decimal is written like 3.6 or 4.05: the digits after the point are tenths, then hundredths. A percentage like 45% means 45 in every 100. A ratio is written like 2 : 3.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
