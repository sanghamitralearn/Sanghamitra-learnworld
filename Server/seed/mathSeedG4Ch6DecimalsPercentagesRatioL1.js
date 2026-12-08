// Decimals, Percentages and Ratio — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch06-decimals-percentages-ratio-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch6DecimalsPercentagesRatioL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-6-decimals-percentages-ratio";
const CHAPTER_NAME = "Decimals, Percentages and Ratio";
const LEVEL = 1;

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
    "question": "Monday's rain-gauge card at school shows \\(2.7\\) millimetres of rain. What is the \\(7\\) in that reading worth?",
    "options": [
      {
        "text": "two tenths of a millimetre",
        "correct": false,
        "feedback": "Chose two tenths of a millimetre. Counted the columns from the left-hand end of the reading, so the \\(2\\) took the name of the tenths digit. The \\(2\\) means two whole millimetres.",
        "misconceptionId": "G4-DECPLACE:w1-A"
      },
      {
        "text": "seven hundredths of a millimetre",
        "correct": false,
        "feedback": "Chose seven hundredths of a millimetre. Named the first column after the point hundredths; that column is the tenths, and hundredths lie one place further right.",
        "misconceptionId": "G4-SHIFT10:w1-B"
      },
      {
        "text": "seven tenths of a millimetre",
        "correct": true,
        "feedback": "Correct. The \\(7\\) stands in the first column after the point, the tenths column, so it is worth seven tenths of a millimetre."
      },
      {
        "text": "seven whole millimetres",
        "correct": false,
        "feedback": "Chose seven whole millimetres. Read the card as though no point were printed, which drops the \\(7\\) into the ones column. The point holds the \\(7\\) in the tenths column.",
        "misconceptionId": "G4-DECPLACE:w1-D"
      }
    ],
    "retryHint": "Name the columns aloud from the point going right, tenths then hundredths, and find which one holds the \\(7\\).",
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:w1-A",
        "description": "Chose two tenths of a millimetre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the columns from the left-hand end of the reading, so the \\(2\\) took the name of the tenths digit.",
        "remediation": "The \\(2\\) means two whole millimetres."
      },
      {
        "misconceptionId": "G4-SHIFT10:w1-B",
        "description": "Chose seven hundredths of a millimetre",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Named the first column after the point hundredths; that column is the tenths, and hundredths lie one place further right.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G4-DECPLACE:w1-D",
        "description": "Chose seven whole millimetres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the card as though no point were printed, which drops the \\(7\\) into the ones column.",
        "remediation": "The point holds the \\(7\\) in the tenths column."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A juice stall fills \\(10\\) bottles from a drum, each holding \\(0.6\\) litres. How much juice comes out of the drum?",
    "options": [
      {
        "text": "\\(0.60\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(0.60\\) litres of juice. Annexed a zero to the end of \\(0.6\\) instead of moving the digit, and \\(0.60\\) is still six tenths, which is one bottle. Moving the \\(6\\) one place to the left gives \\(6\\) litres.",
        "misconceptionId": "G4-SHIFT10:w2-A"
      },
      {
        "text": "\\(6\\) litres of juice",
        "correct": true,
        "feedback": "Correct. Multiplying by \\(10\\) moves each digit one place to the left, so \\(6\\) tenths become \\(6\\) units: \\(0.6 × 10 = 6\\)."
      },
      {
        "text": "\\(60\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(60\\) litres of juice. Moved the \\(6\\) two places to the left, which multiplies by \\(100\\) and fills a hundred bottles. Ten bottles need one place only: \\(6\\) litres.",
        "misconceptionId": "G4-SHIFT10:w2-C"
      },
      {
        "text": "\\(10.6\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(10.6\\) litres of juice. Added the \\(10\\) bottles to one bottle's \\(0.6\\) litres, \\(0.6 + 10 = 10.6\\), instead of taking ten lots of \\(0.6\\) litres. Ten lots make \\(6\\) litres.",
        "misconceptionId": "G4-SHIFT10:w2-D"
      }
    ],
    "retryHint": "Write \\(0.6\\) in a place value chart, slide the digit one column to the left, and read the column it lands in.",
    "backward": "Multiplying and dividing by \\(10\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHIFT10:w2-A",
        "description": "Chose \\(0.60\\) litres of juice",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Annexed a zero to the end of \\(0.6\\) instead of moving the digit, and \\(0.60\\) is still six tenths, which is one bottle.",
        "remediation": "Moving the \\(6\\) one place to the left gives \\(6\\) litres."
      },
      {
        "misconceptionId": "G4-SHIFT10:w2-C",
        "description": "Chose \\(60\\) litres of juice",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the \\(6\\) two places to the left, which multiplies by \\(100\\) and fills a hundred bottles.",
        "remediation": "Ten bottles need one place only: \\(6\\) litres."
      },
      {
        "misconceptionId": "G4-SHIFT10:w2-D",
        "description": "Chose \\(10.6\\) litres of juice",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the \\(10\\) bottles to one bottle's \\(0.6\\) litres, \\(0.6 + 10 = 10.6\\), instead of taking ten lots of \\(0.6\\) litres.",
        "remediation": "Ten lots make \\(6\\) litres."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "The weather chart shows \\(6.2\\) mm of rain on Friday. Rounded to the nearest whole millimetre, what is Friday's rainfall?",
    "options": [
      {
        "text": "\\(6\\) millimetres of rain",
        "correct": true,
        "feedback": "Correct. The digit after the point is \\(2\\), which is less than \\(5\\), so \\(6.2\\) mm stays at \\(6\\) whole millimetres."
      },
      {
        "text": "\\(2\\) millimetres of rain",
        "correct": false,
        "feedback": "Chose \\(2\\) millimetres of rain. Took the digit after the point by itself and gave it as the whole number, so the \\(2\\) became the answer. That \\(2\\) names two tenths, not two whole millimetres; \\(6.2\\) mm is nearest \\(6\\) mm.",
        "misconceptionId": "G4-DECROUND:w3-B"
      },
      {
        "text": "\\(7\\) millimetres of rain",
        "correct": false,
        "feedback": "Chose \\(7\\) millimetres of rain. Rounded up simply because a digit follows the point, instead of checking whether that digit reaches \\(5\\). Two tenths is less than a half, so the reading stays at \\(6\\) mm.",
        "misconceptionId": "G4-ROUND:w3-C"
      },
      {
        "text": "\\(10\\) millimetres of rain",
        "correct": false,
        "feedback": "Chose \\(10\\) millimetres of rain. Rounded to the nearest ten millimetres, as with whole numbers, which carries \\(6.2\\) mm up to \\(10\\) mm. The question asks for the nearest whole millimetre, and that is \\(6\\) mm.",
        "misconceptionId": "G4-ROUND:w3-D"
      }
    ],
    "retryHint": "Look only at the digit just after the point and ask whether it reaches \\(5\\).",
    "backward": "Rounding to the nearest ten, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECROUND:w3-B",
        "description": "Chose \\(2\\) millimetres of rain",
        "rootCause": "Rounded to the Wrong Whole Number — Took the digit after the point by itself and gave it as the whole number, so the \\(2\\) became the answer.",
        "remediation": "That \\(2\\) names two tenths, not two whole millimetres; \\(6.2\\) mm is nearest \\(6\\) mm."
      },
      {
        "misconceptionId": "G4-ROUND:w3-C",
        "description": "Chose \\(7\\) millimetres of rain",
        "rootCause": "Rounding or Significant Figures Error — Rounded up simply because a digit follows the point, instead of checking whether that digit reaches \\(5\\).",
        "remediation": "Two tenths is less than a half, so the reading stays at \\(6\\) mm."
      },
      {
        "misconceptionId": "G4-ROUND:w3-D",
        "description": "Chose \\(10\\) millimetres of rain",
        "rootCause": "Rounding or Significant Figures Error — Rounded to the nearest ten millimetres, as with whole numbers, which carries \\(6.2\\) mm up to \\(10\\) mm.",
        "remediation": "The question asks for the nearest whole millimetre, and that is \\(6\\) mm."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A school garden is marked in \\(100\\) equal squares. Tomato plants fill \\(55\\) of the squares. What percentage of the garden has tomato plants?",
    "options": [
      {
        "text": "\\(45\\%\\)",
        "correct": false,
        "feedback": "Chose \\(45\\%\\). Took the \\(55\\) planted squares away from the \\(100\\) and gave the rest of the garden; the question asks for the planted part, which is \\(55\\) squares in every hundred.",
        "misconceptionId": "G4-PERCENT:w4-A"
      },
      {
        "text": "\\(5.5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(5.5\\%\\). Moved the digits one place instead of two after writing the \\(55\\) squares as the decimal \\(0.55\\); \\(0.55\\) is \\(55\\) hundredths, so \\(55\\%\\).",
        "misconceptionId": "G4-PERCENT:w4-B"
      },
      {
        "text": "\\(50\\%\\)",
        "correct": false,
        "feedback": "Chose \\(50\\%\\). Rounded the \\(55\\) squares to the nearest ten squares before writing the percentage; a percentage counts every single square, so \\(55\\) squares give \\(55\\%\\).",
        "misconceptionId": "G4-PERCENT:w4-C"
      },
      {
        "text": "\\(55\\%\\)",
        "correct": true,
        "feedback": "Correct. Each square is one part in every hundred, so \\(55\\) squares are \\(55\\) hundredths of the garden, which is \\(55\\%\\)."
      }
    ],
    "retryHint": "One square out of the hundred is one percent. Count the squares the tomato plants fill.",
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:w4-A",
        "description": "Chose \\(45\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(55\\) planted squares away from the \\(100\\) and gave the rest of the garden; the question asks for the planted part, which is \\(55\\) squares in every hundred.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:w4-B",
        "description": "Chose \\(5.5\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Moved the digits one place instead of two after writing the \\(55\\) squares as the decimal \\(0.55\\); \\(0.55\\) is \\(55\\) hundredths, so \\(55\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:w4-C",
        "description": "Chose \\(50\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Rounded the \\(55\\) squares to the nearest ten squares before writing the percentage; a percentage counts every single square, so \\(55\\) squares give \\(55\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Asha buys a bag of rice weighing \\(2.6\\) kg and a bag of dal weighing \\(1.2\\) kg. What do they weigh together?",
    "options": [
      {
        "text": "\\(1.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.4\\) kilograms. Subtracted the dal from the rice, \\(2.6 − 1.2\\), when the word together asks for the two masses joined, not the gap between them.",
        "misconceptionId": "G4-WRONGQ:w5-A"
      },
      {
        "text": "\\(3.8\\) kilograms",
        "correct": true,
        "feedback": "Correct. Line up the points: \\(6\\) tenths + \\(2\\) tenths = \\(8\\) tenths and \\(2 + 1 = 3\\), so \\(2.6 + 1.2 = 3.8\\) kilograms."
      },
      {
        "text": "\\(3.0\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3.0\\) kilograms. Added the whole kilograms, \\(2 + 1 = 3\\), and left both tenths out of the column, so \\(6\\) tenths and \\(2\\) tenths were never counted.",
        "misconceptionId": "G4-DECALIGN:w5-C"
      },
      {
        "text": "\\(2.8\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2.8\\) kilograms. Counted on only the \\(2\\) tenths of the dal and left its whole kilogram out, so \\(2.6 + 0.2\\) was worked out.",
        "misconceptionId": "G4-DECALIGN:w5-D"
      }
    ],
    "retryHint": "Write the two masses one under the other with the points in a line, then add the tenths before the whole kilograms.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:w5-A",
        "description": "Chose \\(1.4\\) kilograms",
        "rootCause": "Wrong Value Reported — Subtracted the dal from the rice, \\(2.6 − 1.2\\), when the word together asks for the two masses joined, not the gap between them.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-DECALIGN:w5-C",
        "description": "Chose \\(3.0\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added the whole kilograms, \\(2 + 1 = 3\\), and left both tenths out of the column, so \\(6\\) tenths and \\(2\\) tenths were never counted.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECALIGN:w5-D",
        "description": "Chose \\(2.8\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted on only the \\(2\\) tenths of the dal and left its whole kilogram out, so \\(2.6 + 0.2\\) was worked out.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Six equal rows in a nursery bed hold \\(24\\) saplings in all. How many saplings do \\(3\\) of those rows hold?",
    "options": [
      {
        "text": "\\(4\\) saplings",
        "correct": false,
        "feedback": "Chose \\(4\\) saplings. Divided \\(24\\) by the \\(6\\) rows to find one row's share and stopped there, before taking \\(3\\) rows. One row holds \\(4\\), so \\(3\\) rows hold \\(4 × 3 = 12\\) saplings.",
        "misconceptionId": "G4-RATIO:w6-A"
      },
      {
        "text": "\\(8\\) saplings",
        "correct": false,
        "feedback": "Chose \\(8\\) saplings. Divided \\(24\\) by \\(3\\), the new number of rows, instead of by \\(2\\), the number of times \\(3\\) rows go into \\(6\\) rows. Halving \\(24\\) gives \\(12\\) saplings.",
        "misconceptionId": "G4-RATIO:w6-B"
      },
      {
        "text": "\\(12\\) saplings",
        "correct": true,
        "feedback": "Correct. \\(3\\) rows is half of \\(6\\) rows, so halve the saplings: \\(24 ÷ 2 = 12\\) saplings."
      },
      {
        "text": "\\(21\\) saplings",
        "correct": false,
        "feedback": "Chose \\(21\\) saplings. Subtracted \\(3\\) from \\(24\\), treating three fewer rows as three fewer saplings; rows and saplings do not trade one for one. Half of \\(6\\) rows means half of \\(24\\), which is \\(12\\) saplings.",
        "misconceptionId": "G4-RATIO:w6-D"
      }
    ],
    "retryHint": "Ask how many times \\(3\\) rows go into \\(6\\) rows, then do the same thing to the \\(24\\) saplings.",
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:w6-A",
        "description": "Chose \\(4\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(24\\) by the \\(6\\) rows to find one row's share and stopped there, before taking \\(3\\) rows.",
        "remediation": "One row holds \\(4\\), so \\(3\\) rows hold \\(4 × 3 = 12\\) saplings."
      },
      {
        "misconceptionId": "G4-RATIO:w6-B",
        "description": "Chose \\(8\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(24\\) by \\(3\\), the new number of rows, instead of by \\(2\\), the number of times \\(3\\) rows go into \\(6\\) rows.",
        "remediation": "Halving \\(24\\) gives \\(12\\) saplings."
      },
      {
        "misconceptionId": "G4-RATIO:w6-D",
        "description": "Chose \\(21\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted \\(3\\) from \\(24\\), treating three fewer rows as three fewer saplings; rows and saplings do not trade one for one.",
        "remediation": "Half of \\(6\\) rows means half of \\(24\\), which is \\(12\\) saplings."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A seed packet gives its mass in words: five whole grams and four tenths of a gram. Which decimal says that?",
    "options": [
      {
        "text": "\\(0.54\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(0.54\\) grams of seeds. Pushed both digits past the point, turning the five whole grams into five tenths. Whole grams belong in front of the point.",
        "misconceptionId": "G4-DECPLACE:w7-A"
      },
      {
        "text": "\\(4.5\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(4.5\\) grams of seeds. Swapped the two parts, writing the tenths digit in front of the point. Whole grams are said first, so the \\(5\\) is written first.",
        "misconceptionId": "G4-DECPLACE:w7-B"
      },
      {
        "text": "\\(5.04\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(5.04\\) grams of seeds. Wrote the \\(4\\) into the hundredths column and left the tenths column standing empty. Four tenths goes in the column next to the point.",
        "misconceptionId": "G4-HALFDOUBLE:w7-C"
      },
      {
        "text": "\\(5.4\\) grams of seeds",
        "correct": true,
        "feedback": "Correct. Five whole grams go in front of the point and four tenths into the first column after it, giving \\(5.4\\) grams of seeds."
      }
    ],
    "retryHint": "Decide which words give whole grams and which give tenths, then write one column at a time.",
    "backward": "Reading and writing numbers, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:w7-A",
        "description": "Chose \\(0.54\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Pushed both digits past the point, turning the five whole grams into five tenths.",
        "remediation": "Whole grams belong in front of the point."
      },
      {
        "misconceptionId": "G4-DECPLACE:w7-B",
        "description": "Chose \\(4.5\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Swapped the two parts, writing the tenths digit in front of the point.",
        "remediation": "Whole grams are said first, so the \\(5\\) is written first."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:w7-C",
        "description": "Chose \\(5.04\\) grams of seeds",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Wrote the \\(4\\) into the hundredths column and left the tenths column standing empty.",
        "remediation": "Four tenths goes in the column next to the point."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A mason stacks bricks \\(1.4\\) metres high beside the wall. He wants the stack twice as high. How high will it be?",
    "options": [
      {
        "text": "\\(2.8\\) metres",
        "correct": true,
        "feedback": "Correct. Doubling is multiplying by \\(2\\): two lots of \\(1\\) metre make \\(2\\), and two lots of \\(4\\) tenths make \\(8\\) tenths, so \\(1.4 × 2 = 2.8\\)."
      },
      {
        "text": "\\(1.8\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.8\\) metres. Doubled the \\(4\\) tenths to \\(8\\) tenths and left the \\(1\\) whole metre standing, \\(1 + 0.8 = 1.8\\). The whole metre doubles too, so the stack reaches \\(2.8\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:w8-B"
      },
      {
        "text": "\\(2.4\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.4\\) metres. Doubled the \\(1\\) whole metre to \\(2\\) and copied the \\(4\\) tenths down unchanged, \\(2 + 0.4 = 2.4\\). The tenths are doubled as well, which takes the stack to \\(2.8\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:w8-C"
      },
      {
        "text": "\\(4.2\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.2\\) metres. Counted three stacks, the first one and two more, \\(1.4 × 3 = 4.2\\). Twice as high means two lots altogether, which is \\(2.8\\) metres.",
        "misconceptionId": "G4-COUNT:w8-D"
      }
    ],
    "retryHint": "Double the whole metres first, then double the tenths, and put the two doubles together.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:w8-B",
        "description": "Chose \\(1.8\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(4\\) tenths to \\(8\\) tenths and left the \\(1\\) whole metre standing, \\(1 + 0.8 = 1.8\\).",
        "remediation": "The whole metre doubles too, so the stack reaches \\(2.8\\) metres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:w8-C",
        "description": "Chose \\(2.4\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(1\\) whole metre to \\(2\\) and copied the \\(4\\) tenths down unchanged, \\(2 + 0.4 = 2.4\\).",
        "remediation": "The tenths are doubled as well, which takes the stack to \\(2.8\\) metres."
      },
      {
        "misconceptionId": "G4-COUNT:w8-D",
        "description": "Chose \\(4.2\\) metres",
        "rootCause": "Counting Off-By-One — Counted three stacks, the first one and two more, \\(1.4 × 3 = 4.2\\).",
        "remediation": "Twice as high means two lots altogether, which is \\(2.8\\) metres."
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
    "question": "The shop window label says a tin of oil holds four whole litres and six hundredths of a litre. Which decimal is printed?",
    "options": [
      {
        "text": "\\(4.6\\) litres of oil",
        "correct": false,
        "feedback": "Chose \\(4.6\\) litres of oil. Wrote the \\(6\\) into the tenths column, so nothing was left to hold the empty tenths place. Six hundredths needs two places after the point.",
        "misconceptionId": "G4-DECPLACE:d1-A"
      },
      {
        "text": "\\(4.06\\) litres of oil",
        "correct": true,
        "feedback": "Correct. Four whole litres go in front of the point, a zero holds the empty tenths column and the \\(6\\) fills the hundredths column: \\(4.06\\) litres of oil."
      },
      {
        "text": "\\(6.04\\) litres of oil",
        "correct": false,
        "feedback": "Chose \\(6.04\\) litres of oil. Exchanged the two parts, setting the hundredths digit in front of the point and the whole litres behind it.",
        "misconceptionId": "G4-DECPLACE:d1-C"
      },
      {
        "text": "\\(0.46\\) litres of oil",
        "correct": false,
        "feedback": "Chose \\(0.46\\) litres of oil. Slid the whole litres past the point, so four litres became four tenths and the tin shrank to under one litre.",
        "misconceptionId": "G4-DECPLACE:d1-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d1-A",
        "description": "Chose \\(4.6\\) litres of oil",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the \\(6\\) into the tenths column, so nothing was left to hold the empty tenths place.",
        "remediation": "Six hundredths needs two places after the point."
      },
      {
        "misconceptionId": "G4-DECPLACE:d1-C",
        "description": "Chose \\(6.04\\) litres of oil",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Exchanged the two parts, setting the hundredths digit in front of the point and the whole litres behind it.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d1-D",
        "description": "Chose \\(0.46\\) litres of oil",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Slid the whole litres past the point, so four litres became four tenths and the tin shrank to under one litre.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A tailor orders \\(10\\) reels of gold thread for a border. Each reel holds \\(2.5\\) metres. How much thread is that?",
    "options": [
      {
        "text": "\\(2.50\\) metres of gold thread",
        "correct": false,
        "feedback": "Chose \\(2.50\\) metres of gold thread. Annexed a zero to \\(2.5\\) rather than moving its digits, so the answer is one reel written again. Moving both digits one place gives \\(25\\) metres.",
        "misconceptionId": "G4-SHIFT10:d2-A"
      },
      {
        "text": "\\(0.25\\) metres of gold thread",
        "correct": false,
        "feedback": "Chose \\(0.25\\) metres of gold thread. Slid the digits one place to the right, which divides by \\(10\\) instead of multiplying by it. Ten reels hold more than one reel, \\(2.5 × 10 = 25\\) metres.",
        "misconceptionId": "G4-SHIFT10:d2-B"
      },
      {
        "text": "\\(20\\) metres of gold thread",
        "correct": false,
        "feedback": "Chose \\(20\\) metres of gold thread. Multiplied only the \\(2\\) whole metres by \\(10\\) and dropped the \\(5\\) tenths, \\(2 × 10 = 20\\). The tenths are ordered too, so the shop gets \\(25\\) metres.",
        "misconceptionId": "G4-SHIFT10:d2-C"
      },
      {
        "text": "\\(25\\) metres of gold thread",
        "correct": true,
        "feedback": "Correct. Each digit moves one place to the left, so \\(2\\) units become \\(2\\) tens and \\(5\\) tenths become \\(5\\) units: \\(2.5 × 10 = 25\\)."
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHIFT10:d2-A",
        "description": "Chose \\(2.50\\) metres of gold thread",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Annexed a zero to \\(2.5\\) rather than moving its digits, so the answer is one reel written again.",
        "remediation": "Moving both digits one place gives \\(25\\) metres."
      },
      {
        "misconceptionId": "G4-SHIFT10:d2-B",
        "description": "Chose \\(0.25\\) metres of gold thread",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Slid the digits one place to the right, which divides by \\(10\\) instead of multiplying by it.",
        "remediation": "Ten reels hold more than one reel, \\(2.5 × 10 = 25\\) metres."
      },
      {
        "misconceptionId": "G4-SHIFT10:d2-C",
        "description": "Chose \\(20\\) metres of gold thread",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied only the \\(2\\) whole metres by \\(10\\) and dropped the \\(5\\) tenths, \\(2 × 10 = 20\\).",
        "remediation": "The tenths are ordered too, so the shop gets \\(25\\) metres."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A weather chart's rainfall column reads: Monday \\(3.2\\) mm, Tuesday \\(3.5\\) mm, Wednesday \\(2.9\\) mm, Thursday \\(2.1\\) mm. What was the wettest day's rainfall?",
    "options": [
      {
        "text": "\\(2.9\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(2.9\\) millimetres. Compared the digits after the point only, where \\(9\\) beats \\(5\\), \\(2\\) and \\(1\\), and left the whole millimetres out of the comparison. Wednesday has \\(2\\) whole millimetres and Tuesday has \\(3\\), so Tuesday is wetter.",
        "misconceptionId": "G4-DECCOMPARE:d3-A"
      },
      {
        "text": "\\(3.2\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(3.2\\) millimetres. Compared the whole millimetres only, found \\(3\\) on both Monday and Tuesday, and took the first of those two days. With the whole millimetres equal, the tenths decide: \\(5\\) tenths beats \\(2\\) tenths.",
        "misconceptionId": "G4-DECCOMPARE:d3-B"
      },
      {
        "text": "\\(3.5\\) millimetres",
        "correct": true,
        "feedback": "Correct. Monday and Tuesday both have \\(3\\) whole millimetres, and \\(5\\) tenths beats \\(2\\) tenths, so Tuesday's \\(3.5\\) mm is the wettest."
      },
      {
        "text": "\\(6.7\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(6.7\\) millimetres. Added the two largest readings, \\(3.2\\) mm and \\(3.5\\) mm, instead of naming the single wettest day. The question asks for one day's rainfall, and Tuesday's \\(3.5\\) mm is the largest reading.",
        "misconceptionId": "G4-WRONGOP:d3-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d3-A",
        "description": "Chose \\(2.9\\) millimetres",
        "rootCause": "Decimals Compared as Whole Numbers — Compared the digits after the point only, where \\(9\\) beats \\(5\\), \\(2\\) and \\(1\\), and left the whole millimetres out of the comparison.",
        "remediation": "Wednesday has \\(2\\) whole millimetres and Tuesday has \\(3\\), so Tuesday is wetter."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d3-B",
        "description": "Chose \\(3.2\\) millimetres",
        "rootCause": "Decimals Compared as Whole Numbers — Compared the whole millimetres only, found \\(3\\) on both Monday and Tuesday, and took the first of those two days.",
        "remediation": "With the whole millimetres equal, the tenths decide: \\(5\\) tenths beats \\(2\\) tenths."
      },
      {
        "misconceptionId": "G4-WRONGOP:d3-D",
        "description": "Chose \\(6.7\\) millimetres",
        "rootCause": "Wrong Operation Substituted — Added the two largest readings, \\(3.2\\) mm and \\(3.5\\) mm, instead of naming the single wettest day.",
        "remediation": "The question asks for one day's rainfall, and Tuesday's \\(3.5\\) mm is the largest reading."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A library shelf holds \\(90\\) books. Half of them are poetry books. What percentage of the books on the shelf are poetry books?",
    "options": [
      {
        "text": "\\(50\\%\\)",
        "correct": true,
        "feedback": "Correct. A half is \\(50\\) parts in every hundred, so half the shelf is \\(50\\%\\); here that is \\(45\\) of the \\(90\\) books."
      },
      {
        "text": "\\(45\\%\\)",
        "correct": false,
        "feedback": "Chose \\(45\\%\\). Halved the \\(90\\) books to \\(45\\) and wrote that count of books as the percentage; a half of anything is \\(50\\) parts in every hundred.",
        "misconceptionId": "G4-PERCENT:d4-B"
      },
      {
        "text": "\\(2\\%\\)",
        "correct": false,
        "feedback": "Chose \\(2\\%\\). Took the \\(2\\) from the word “half”, as if it named two hundredths, and wrote it as the percentage; the \\(2\\) only says the shelf is split into two equal parts, and one part is \\(50\\%\\).",
        "misconceptionId": "G4-PERCENT:d4-C"
      },
      {
        "text": "\\(5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(5\\%\\). Wrote a half as the decimal \\(0.5\\) and then put a percent sign on the \\(5\\), which says five hundredths; a half is \\(50\\) hundredths of the shelf.",
        "misconceptionId": "G4-PERCENT:d4-D"
      }
    ],
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d4-B",
        "description": "Chose \\(45\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Halved the \\(90\\) books to \\(45\\) and wrote that count of books as the percentage; a half of anything is \\(50\\) parts in every hundred.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d4-C",
        "description": "Chose \\(2\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(2\\) from the word “half”, as if it named two hundredths, and wrote it as the percentage; the \\(2\\) only says the shelf is split into two equal parts, and one part is \\(50\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d4-D",
        "description": "Chose \\(5\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote a half as the decimal \\(0.5\\) and then put a percent sign on the \\(5\\), which says five hundredths; a half is \\(50\\) hundredths of the shelf.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Meera needs \\(3.1\\) metres of ribbon for a frock. She has already cut \\(1.4\\) metres. How much more ribbon must she cut?",
    "options": [
      {
        "text": "\\(1.6\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.6\\) metres. Dropped the \\(1\\) tenth from \\(3.1\\) and worked out \\(3 − 1.4\\) instead, so the answer is one tenth short of the ribbon she still needs.",
        "misconceptionId": "G4-DECPLACE:d5-A"
      },
      {
        "text": "\\(2.3\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.3\\) metres. Took the smaller digit from the larger in each column, \\(4 − 1 = 3\\) tenths and \\(3 − 1 = 2\\) wholes, rather than exchanging a whole to make the tenths subtraction possible.",
        "misconceptionId": "G4-BORROW:d5-B"
      },
      {
        "text": "\\(2.0\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.0\\) metres. Rounded both lengths to the nearest whole metre first and worked out \\(3 − 1\\), which throws away the very tenths this question turns on.",
        "misconceptionId": "G4-ROUND:d5-C"
      },
      {
        "text": "\\(1.7\\) metres",
        "correct": true,
        "feedback": "Correct. Exchange a whole metre for ten tenths: \\(3.1\\) is \\(2\\) and \\(11\\) tenths, \\(11 − 4 = 7\\) tenths and \\(2 − 1 = 1\\), so \\(3.1 − 1.4 = 1.7\\) metres."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d5-A",
        "description": "Chose \\(1.6\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Dropped the \\(1\\) tenth from \\(3.1\\) and worked out \\(3 − 1.4\\) instead, so the answer is one tenth short of the ribbon she still needs.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-BORROW:d5-B",
        "description": "Chose \\(2.3\\) metres",
        "rootCause": "Borrowing Error in Subtraction — Took the smaller digit from the larger in each column, \\(4 − 1 = 3\\) tenths and \\(3 − 1 = 2\\) wholes, rather than exchanging a whole to make the tenths subtraction possible.",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G4-ROUND:d5-C",
        "description": "Chose \\(2.0\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded both lengths to the nearest whole metre first and worked out \\(3 − 1\\), which throws away the very tenths this question turns on.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Ravi needs \\(30\\) litres of paint for \\(6\\) walls of the same size. How many litres does he need for \\(2\\) walls?",
    "options": [
      {
        "text": "\\(5\\) litres",
        "correct": false,
        "feedback": "Chose \\(5\\) litres. Divided \\(30\\) litres by the \\(6\\) walls to get one wall's share and gave that, though two walls are to be painted. Two walls take \\(5 × 2 = 10\\) litres.",
        "misconceptionId": "G4-RATIO:d6-A"
      },
      {
        "text": "\\(10\\) litres",
        "correct": true,
        "feedback": "Correct. \\(2\\) walls is a third of \\(6\\) walls, so \\(30 ÷ 3 = 10\\) litres."
      },
      {
        "text": "\\(15\\) litres",
        "correct": false,
        "feedback": "Chose \\(15\\) litres. Halved the \\(30\\) litres, reading \\(2\\) walls out of \\(6\\) as half the job instead of a third of it. A third of \\(30\\) litres is \\(10\\) litres.",
        "misconceptionId": "G4-RATIO:d6-C"
      },
      {
        "text": "\\(26\\) litres",
        "correct": false,
        "feedback": "Chose \\(26\\) litres. Subtracted \\(4\\) from \\(30\\), treating the four walls he is not painting as \\(4\\) litres less paint. Paint goes down in the same proportion as walls, to \\(10\\) litres.",
        "misconceptionId": "G4-RATIO:d6-D"
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d6-A",
        "description": "Chose \\(5\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(30\\) litres by the \\(6\\) walls to get one wall's share and gave that, though two walls are to be painted.",
        "remediation": "Two walls take \\(5 × 2 = 10\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:d6-C",
        "description": "Chose \\(15\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Halved the \\(30\\) litres, reading \\(2\\) walls out of \\(6\\) as half the job instead of a third of it.",
        "remediation": "A third of \\(30\\) litres is \\(10\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:d6-D",
        "description": "Chose \\(26\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted \\(4\\) from \\(30\\), treating the four walls he is not painting as \\(4\\) litres less paint.",
        "remediation": "Paint goes down in the same proportion as walls, to \\(10\\) litres."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A bus ticket shows the trip as \\(8.4\\) kilometres. What is the \\(8\\) in that reading worth?",
    "options": [
      {
        "text": "eight whole kilometres",
        "correct": true,
        "feedback": "Correct. The \\(8\\) stands in the ones column, in front of the point, so it is worth eight whole kilometres."
      },
      {
        "text": "eight hundredths of a kilometre",
        "correct": false,
        "feedback": "Chose eight hundredths of a kilometre. Looked for the hundredths on the wrong side of the point and found the \\(8\\) there; hundredths lie two columns to the right of it.",
        "misconceptionId": "G4-DECPLACE:d7-B"
      },
      {
        "text": "eight tenths of a kilometre",
        "correct": false,
        "feedback": "Chose eight tenths of a kilometre. Read a digit standing in front of the point as though it stood after it, where tenths are written. The \\(8\\) is in the ones column.",
        "misconceptionId": "G4-HALFDOUBLE:d7-C"
      },
      {
        "text": "four whole kilometres",
        "correct": false,
        "feedback": "Chose four whole kilometres. Took the digit after the point for the whole number, reading the ticket from its right-hand end. The \\(4\\) is four tenths.",
        "misconceptionId": "G4-DECPLACE:d7-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d7-B",
        "description": "Chose eight hundredths of a kilometre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Looked for the hundredths on the wrong side of the point and found the \\(8\\) there; hundredths lie two columns to the right of it.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d7-C",
        "description": "Chose eight tenths of a kilometre",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Read a digit standing in front of the point as though it stood after it, where tenths are written.",
        "remediation": "The \\(8\\) is in the ones column."
      },
      {
        "misconceptionId": "G4-DECPLACE:d7-D",
        "description": "Chose four whole kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the digit after the point for the whole number, reading the ticket from its right-hand end.",
        "remediation": "The \\(4\\) is four tenths."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "Each box in the store holds \\(10.4\\) kilograms of thread. The lorry takes \\(10\\) boxes. What does that thread weigh?",
    "options": [
      {
        "text": "\\(1040\\) kilograms of thread",
        "correct": false,
        "feedback": "Chose \\(1040\\) kilograms of thread. Moved every digit two places to the left, multiplying by \\(100\\), which is the weight of a hundred boxes. Ten boxes need one place: \\(104\\) kilograms.",
        "misconceptionId": "G4-SHIFT10:d8-A"
      },
      {
        "text": "\\(10.40\\) kilograms of thread",
        "correct": false,
        "feedback": "Chose \\(10.40\\) kilograms of thread. Annexed a zero after the \\(4\\) instead of moving the digits, which leaves one box's weight unchanged. Ten boxes weigh \\(104\\) kilograms.",
        "misconceptionId": "G4-SHIFT10:d8-B"
      },
      {
        "text": "\\(104\\) kilograms of thread",
        "correct": true,
        "feedback": "Correct. Every digit moves one place to the left, so \\(1\\) ten becomes \\(1\\) hundred, \\(0\\) units become \\(0\\) tens and \\(4\\) tenths become \\(4\\) units: \\(10.4 × 10 = 104\\)."
      },
      {
        "text": "\\(100.4\\) kilograms of thread",
        "correct": false,
        "feedback": "Chose \\(100.4\\) kilograms of thread. Multiplied the \\(10\\) whole kilograms by \\(10\\) and copied the \\(4\\) tenths down, \\(100 + 0.4 = 100.4\\). The \\(4\\) tenths become \\(4\\) units, giving \\(104\\) kilograms.",
        "misconceptionId": "G4-SHIFT10:d8-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHIFT10:d8-A",
        "description": "Chose \\(1040\\) kilograms of thread",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved every digit two places to the left, multiplying by \\(100\\), which is the weight of a hundred boxes.",
        "remediation": "Ten boxes need one place: \\(104\\) kilograms."
      },
      {
        "misconceptionId": "G4-SHIFT10:d8-B",
        "description": "Chose \\(10.40\\) kilograms of thread",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Annexed a zero after the \\(4\\) instead of moving the digits, which leaves one box's weight unchanged.",
        "remediation": "Ten boxes weigh \\(104\\) kilograms."
      },
      {
        "misconceptionId": "G4-SHIFT10:d8-D",
        "description": "Chose \\(100.4\\) kilograms of thread",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied the \\(10\\) whole kilograms by \\(10\\) and copied the \\(4\\) tenths down, \\(100 + 0.4 = 100.4\\).",
        "remediation": "The \\(4\\) tenths become \\(4\\) units, giving \\(104\\) kilograms."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A parcel weighs \\(4.3\\) kg on the post-office scales. To the nearest whole kilogram, how heavy is this parcel?",
    "options": [
      {
        "text": "\\(3\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3\\) kilograms. Lifted the digit that follows the point out of the number and offered it alone, so the \\(3\\) of \\(4.3\\) kg became the whole mass. Three tenths of a kilogram is not three kilograms; \\(4.3\\) kg rounds to \\(4\\) kg.",
        "misconceptionId": "G4-DECROUND:d9-A"
      },
      {
        "text": "\\(5\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(5\\) kilograms. Rounded up to the next whole kilogram without testing the \\(3\\) tenths against \\(5\\) tenths. Three tenths is under a half, so the parcel counts as \\(4\\) kg.",
        "misconceptionId": "G4-ROUND:d9-B"
      },
      {
        "text": "\\(4\\) kilograms",
        "correct": true,
        "feedback": "Correct. The digit after the point is \\(3\\), which is less than \\(5\\), so \\(4.3\\) kg rounds down to \\(4\\) whole kilograms."
      },
      {
        "text": "\\(7\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(7\\) kilograms. Added the whole kilograms and the digit after the point, \\(4\\) and \\(3\\), giving a total rather than a rounded mass. Rounding keeps a mass close to where it started, so \\(4.3\\) kg becomes \\(4\\) kg.",
        "misconceptionId": "G4-ROUND:d9-D"
      }
    ],
    "backward": "Rounding to the nearest ten, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECROUND:d9-A",
        "description": "Chose \\(3\\) kilograms",
        "rootCause": "Rounded to the Wrong Whole Number — Lifted the digit that follows the point out of the number and offered it alone, so the \\(3\\) of \\(4.3\\) kg became the whole mass.",
        "remediation": "Three tenths of a kilogram is not three kilograms; \\(4.3\\) kg rounds to \\(4\\) kg."
      },
      {
        "misconceptionId": "G4-ROUND:d9-B",
        "description": "Chose \\(5\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded up to the next whole kilogram without testing the \\(3\\) tenths against \\(5\\) tenths.",
        "remediation": "Three tenths is under a half, so the parcel counts as \\(4\\) kg."
      },
      {
        "misconceptionId": "G4-ROUND:d9-D",
        "description": "Chose \\(7\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Added the whole kilograms and the digit after the point, \\(4\\) and \\(3\\), giving a total rather than a rounded mass.",
        "remediation": "Rounding keeps a mass close to where it started, so \\(4.3\\) kg becomes \\(4\\) kg."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A teacher writes that \\(0.35\\) of a school garden's \\(100\\) squares are dug over. What percentage of the garden is dug over?",
    "options": [
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Used only the tenths digit of \\(0.35\\) and read three tenths as the answer; the \\(5\\) hundredths count too, so \\(0.35\\) is \\(35\\) hundredths.",
        "misconceptionId": "G4-DECPLACE:d10-A"
      },
      {
        "text": "\\(0.35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.35\\%\\). Added a percent sign to \\(0.35\\) without changing the number, which says \\(35\\) hundredths of one percent; \\(35\\) hundredths of the garden is \\(35\\%\\).",
        "misconceptionId": "G4-PERCENT:d10-B"
      },
      {
        "text": "\\(65\\%\\)",
        "correct": false,
        "feedback": "Chose \\(65\\%\\). Took \\(0.35\\) away from the whole garden and gave the part that is not dug over; the dug part is \\(35\\) hundredths of the garden.",
        "misconceptionId": "G4-DECPLACE:d10-C"
      },
      {
        "text": "\\(35\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(0.35\\) is \\(35\\) hundredths, and a percentage counts hundredths, so \\(0.35\\) of the garden is \\(35\\%\\)."
      }
    ],
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d10-A",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used only the tenths digit of \\(0.35\\) and read three tenths as the answer; the \\(5\\) hundredths count too, so \\(0.35\\) is \\(35\\) hundredths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-PERCENT:d10-B",
        "description": "Chose \\(0.35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added a percent sign to \\(0.35\\) without changing the number, which says \\(35\\) hundredths of one percent; \\(35\\) hundredths of the garden is \\(35\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-DECPLACE:d10-C",
        "description": "Chose \\(65\\%\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took \\(0.35\\) away from the whole garden and gave the part that is not dug over; the dug part is \\(35\\) hundredths of the garden.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A plank is \\(3.7\\) metres long. Ravi saws off a piece \\(1.2\\) metres long. How long is the plank now?",
    "options": [
      {
        "text": "\\(2.7\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.7\\) metres. Subtracted the whole metres, \\(3 − 1 = 2\\), and copied the \\(7\\) tenths straight down, so the \\(2\\) tenths of the sawn piece never came off.",
        "misconceptionId": "G4-HALFDOUBLE:d11-A"
      },
      {
        "text": "\\(2.5\\) metres",
        "correct": true,
        "feedback": "Correct. The tenths need no exchange: \\(7 − 2 = 5\\) tenths and \\(3 − 1 = 2\\) whole metres, so \\(3.7 − 1.2 = 2.5\\) metres. Check it by adding back: \\(2.5 + 1.2 = 3.7\\)."
      },
      {
        "text": "\\(3.5\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.5\\) metres. Took away only the \\(2\\) tenths of the sawn piece and left its whole metre standing on the plank, giving \\(3.7 − 0.2\\).",
        "misconceptionId": "G4-HALFDOUBLE:d11-C"
      },
      {
        "text": "\\(3.58\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.58\\) metres. Read the sawn piece as \\(0.12\\) metres, one place to the right of \\(1.2\\), so only \\(12\\) hundredths of a metre were removed.",
        "misconceptionId": "G4-SHIFT10:d11-D"
      }
    ],
    "backward": "Checking by the inverse, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d11-A",
        "description": "Chose \\(2.7\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Subtracted the whole metres, \\(3 − 1 = 2\\), and copied the \\(7\\) tenths straight down, so the \\(2\\) tenths of the sawn piece never came off.",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d11-C",
        "description": "Chose \\(3.5\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Took away only the \\(2\\) tenths of the sawn piece and left its whole metre standing on the plank, giving \\(3.7 − 0.2\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G4-SHIFT10:d11-D",
        "description": "Chose \\(3.58\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Read the sawn piece as \\(0.12\\) metres, one place to the right of \\(1.2\\), so only \\(12\\) hundredths of a metre were removed.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Upma for \\(12\\) guests takes \\(4.5\\) cups of rava. Latha makes upma for \\(6\\) guests. How many cups of rava does she take?",
    "options": [
      {
        "text": "\\(2.25\\) cups",
        "correct": true,
        "feedback": "Correct. \\(6\\) guests is half of \\(12\\) guests, so halve the rava: \\(4.5 ÷ 2 = 2.25\\) cups."
      },
      {
        "text": "\\(2.2\\) cups",
        "correct": false,
        "feedback": "Chose \\(2.2\\) cups. Halved \\(45\\) tenths to \\(22\\) tenths with one tenth over, then dropped the spare tenth instead of writing it as \\(5\\) hundredths. Half of \\(4.5\\) is \\(2.25\\) cups.",
        "misconceptionId": "G4-HALFDOUBLE:d12-B"
      },
      {
        "text": "\\(2.5\\) cups",
        "correct": false,
        "feedback": "Chose \\(2.5\\) cups. Halved the \\(4\\) whole cups to \\(2\\) and copied the \\(5\\) tenths across unchanged. The tenths must be halved as well, giving \\(2.25\\) cups.",
        "misconceptionId": "G4-HALFDOUBLE:d12-C"
      },
      {
        "text": "\\(4.25\\) cups",
        "correct": false,
        "feedback": "Chose \\(4.25\\) cups. Halved only the \\(5\\) tenths, to \\(25\\) hundredths, and left the \\(4\\) whole cups standing. Halving the whole cups too gives \\(2.25\\) cups.",
        "misconceptionId": "G4-HALFDOUBLE:d12-D"
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d12-B",
        "description": "Chose \\(2.2\\) cups",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved \\(45\\) tenths to \\(22\\) tenths with one tenth over, then dropped the spare tenth instead of writing it as \\(5\\) hundredths.",
        "remediation": "Half of \\(4.5\\) is \\(2.25\\) cups."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d12-C",
        "description": "Chose \\(2.5\\) cups",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(4\\) whole cups to \\(2\\) and copied the \\(5\\) tenths across unchanged.",
        "remediation": "The tenths must be halved as well, giving \\(2.25\\) cups."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d12-D",
        "description": "Chose \\(4.25\\) cups",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved only the \\(5\\) tenths, to \\(25\\) hundredths, and left the \\(4\\) whole cups standing.",
        "remediation": "Halving the whole cups too gives \\(2.25\\) cups."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A shop window label reads \\(12.05\\) litres for a drum of juice. What is the \\(5\\) in that reading worth?",
    "options": [
      {
        "text": "five tenths of a litre",
        "correct": false,
        "feedback": "Chose five tenths of a litre. Named the column beside the point without noticing the zero already filling it; that zero shows no tenths, and the \\(5\\) sits one column further right.",
        "misconceptionId": "G4-DECPLACE:d13-A"
      },
      {
        "text": "two hundredths of a litre",
        "correct": false,
        "feedback": "Chose two hundredths of a litre. Took the digit lying just left of the point for the hundredths digit; that \\(2\\) counts two whole litres, and the hundredths sit to the right.",
        "misconceptionId": "G4-DECPLACE:d13-B"
      },
      {
        "text": "five whole litres",
        "correct": false,
        "feedback": "Chose five whole litres. Read the label with the point left out, which drops the \\(5\\) into the ones column. The point fixes the \\(5\\) two columns after it.",
        "misconceptionId": "G4-DECPLACE:d13-C"
      },
      {
        "text": "five hundredths of a litre",
        "correct": true,
        "feedback": "Correct. The zero fills the tenths column, so the \\(5\\) stands in the next column along, the hundredths: five hundredths of a litre."
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d13-A",
        "description": "Chose five tenths of a litre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Named the column beside the point without noticing the zero already filling it; that zero shows no tenths, and the \\(5\\) sits one column further right.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d13-B",
        "description": "Chose two hundredths of a litre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the digit lying just left of the point for the hundredths digit; that \\(2\\) counts two whole litres, and the hundredths sit to the right.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d13-C",
        "description": "Chose five whole litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the label with the point left out, which drops the \\(5\\) into the ones column.",
        "remediation": "The point fixes the \\(5\\) two columns after it."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "Each bottle filled from the drum holds \\(2.4\\) litres. A party bottle holds twice as much. How much does the party bottle hold?",
    "options": [
      {
        "text": "\\(4.4\\) litres",
        "correct": false,
        "feedback": "Chose \\(4.4\\) litres. Doubled the \\(2\\) whole litres to \\(4\\) and copied the \\(4\\) tenths down unchanged, \\(4 + 0.4 = 4.4\\). Doubling the tenths as well gives \\(4.8\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:d14-A"
      },
      {
        "text": "\\(4.8\\) litres",
        "correct": true,
        "feedback": "Correct. Two lots of \\(2\\) litres make \\(4\\), and two lots of \\(4\\) tenths make \\(8\\) tenths, so \\(2.4 × 2 = 4.8\\)."
      },
      {
        "text": "\\(4.08\\) litres",
        "correct": false,
        "feedback": "Chose \\(4.08\\) litres. Doubled the \\(4\\) tenths to \\(8\\) but wrote the \\(8\\) in the hundredths column, \\(4 + 0.08 = 4.08\\). Eight tenths belong in the first column after the point: \\(4.8\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:d14-C"
      },
      {
        "text": "\\(7.2\\) litres",
        "correct": false,
        "feedback": "Chose \\(7.2\\) litres. Multiplied by \\(3\\), counting the first bottle and two more, \\(2.4 × 3 = 7.2\\). Twice as much is two lots, which is \\(4.8\\) litres.",
        "misconceptionId": "G4-COUNT:d14-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d14-A",
        "description": "Chose \\(4.4\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(2\\) whole litres to \\(4\\) and copied the \\(4\\) tenths down unchanged, \\(4 + 0.4 = 4.4\\).",
        "remediation": "Doubling the tenths as well gives \\(4.8\\) litres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d14-C",
        "description": "Chose \\(4.08\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(4\\) tenths to \\(8\\) but wrote the \\(8\\) in the hundredths column, \\(4 + 0.08 = 4.08\\).",
        "remediation": "Eight tenths belong in the first column after the point: \\(4.8\\) litres."
      },
      {
        "misconceptionId": "G4-COUNT:d14-D",
        "description": "Chose \\(7.2\\) litres",
        "rootCause": "Counting Off-By-One — Multiplied by \\(3\\), counting the first bottle and two more, \\(2.4 × 3 = 7.2\\).",
        "remediation": "Twice as much is two lots, which is \\(4.8\\) litres."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A parcel weighs \\(12.4\\) kg. The counter clerk writes its mass to the nearest whole kilogram. What does the clerk write?",
    "options": [
      {
        "text": "\\(12\\) kilograms",
        "correct": true,
        "feedback": "Correct. The digit after the point is \\(4\\), which is less than \\(5\\), so \\(12.4\\) kg is written as \\(12\\) whole kilograms."
      },
      {
        "text": "\\(10\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(10\\) kilograms. Rounded the mass to the nearest ten kilograms rather than to the nearest whole kilogram, so \\(12.4\\) kg was pulled down to \\(10\\) kg. The nearest whole kilogram to \\(12.4\\) kg is \\(12\\) kg.",
        "misconceptionId": "G4-ROUND:d15-B"
      },
      {
        "text": "\\(13\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(13\\) kilograms. Pushed the mass up to the next whole kilogram because something follows the point, without weighing \\(4\\) tenths against a half. Four tenths is under a half, so the clerk writes \\(12\\) kg.",
        "misconceptionId": "G4-DECROUND:d15-C"
      },
      {
        "text": "\\(16\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(16\\) kilograms. Added the \\(12\\) whole kilograms to the \\(4\\) that follows the point, which gives a sum rather than a rounded mass. Rounding \\(12.4\\) kg leaves it at \\(12\\) kg.",
        "misconceptionId": "G4-ROUND:d15-D"
      }
    ],
    "backward": "Rounding to the nearest ten, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d15-B",
        "description": "Chose \\(10\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded the mass to the nearest ten kilograms rather than to the nearest whole kilogram, so \\(12.4\\) kg was pulled down to \\(10\\) kg.",
        "remediation": "The nearest whole kilogram to \\(12.4\\) kg is \\(12\\) kg."
      },
      {
        "misconceptionId": "G4-DECROUND:d15-C",
        "description": "Chose \\(13\\) kilograms",
        "rootCause": "Rounded to the Wrong Whole Number — Pushed the mass up to the next whole kilogram because something follows the point, without weighing \\(4\\) tenths against a half.",
        "remediation": "Four tenths is under a half, so the clerk writes \\(12\\) kg."
      },
      {
        "misconceptionId": "G4-ROUND:d15-D",
        "description": "Chose \\(16\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Added the \\(12\\) whole kilograms to the \\(4\\) that follows the point, which gives a sum rather than a rounded mass.",
        "remediation": "Rounding \\(12.4\\) kg leaves it at \\(12\\) kg."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "Out of every ₹ \\(100\\) that a school shop takes, ₹ \\(36\\) comes from pencils. What percentage of the takings comes from pencils?",
    "options": [
      {
        "text": "\\(64\\%\\)",
        "correct": false,
        "feedback": "Chose \\(64\\%\\). Took the pencils' ₹ \\(36\\) from the ₹ \\(100\\) and gave the share that comes from everything else; the pencils' own share is \\(36\\) rupees in every hundred.",
        "misconceptionId": "G4-PERCENT:d16-A"
      },
      {
        "text": "\\(3.6\\%\\)",
        "correct": false,
        "feedback": "Chose \\(3.6\\%\\). Shifted the digits one place rather than two when turning ₹ \\(36\\) in every ₹ \\(100\\) into a percentage; \\(36\\) hundredths of the takings is \\(36\\%\\).",
        "misconceptionId": "G4-PERCENT:d16-B"
      },
      {
        "text": "\\(36\\%\\)",
        "correct": true,
        "feedback": "Correct. A percentage counts parts in every hundred, so ₹ \\(36\\) in every ₹ \\(100\\) is \\(36\\%\\)."
      },
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Counted only the whole tens of rupees, reading ₹ \\(36\\) as ₹ \\(30\\) in every ₹ \\(100\\); the six extra rupees count as well, so the share is \\(36\\%\\).",
        "misconceptionId": "G4-PERCENT:d16-D"
      }
    ],
    "backward": "Halves, tenths and hundredths as fractions, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d16-A",
        "description": "Chose \\(64\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the pencils' ₹ \\(36\\) from the ₹ \\(100\\) and gave the share that comes from everything else; the pencils' own share is \\(36\\) rupees in every hundred.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d16-B",
        "description": "Chose \\(3.6\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Shifted the digits one place rather than two when turning ₹ \\(36\\) in every ₹ \\(100\\) into a percentage; \\(36\\) hundredths of the takings is \\(36\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d16-D",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Counted only the whole tens of rupees, reading ₹ \\(36\\) as ₹ \\(30\\) in every ₹ \\(100\\); the six extra rupees count as well, so the share is \\(36\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A bag of rice weighs \\(2.5\\) kg and a packet of dal weighs \\(1.35\\) kg. What is their total mass?",
    "options": [
      {
        "text": "\\(3.40\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3.40\\) kilograms. Added the digits after the two points as whole numbers, \\(5 + 35 = 40\\), and wrote \\(40\\) hundredths beside \\(2 + 1\\), which treats the \\(5\\) of \\(2.5\\) as \\(5\\) hundredths.",
        "misconceptionId": "G4-DECCOMPARE:d17-A"
      },
      {
        "text": "\\(3.8\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3.8\\) kilograms. Added only the \\(1.3\\) kg of the dal packet and left its \\(5\\) hundredths out of the column, so \\(2.5 + 1.3 = 3.8\\) was the total given.",
        "misconceptionId": "G4-DECALIGN:d17-B"
      },
      {
        "text": "\\(3.9\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3.9\\) kilograms. Rounded the dal packet up to \\(1.4\\) kg before adding, which moves the total \\(5\\) hundredths of a kilogram above the true mass.",
        "misconceptionId": "G4-ROUND:d17-C"
      },
      {
        "text": "\\(3.85\\) kilograms",
        "correct": true,
        "feedback": "Correct. Write \\(2.5\\) as \\(2.50\\) so both masses have two places: \\(50 + 35 = 85\\) hundredths and \\(2 + 1 = 3\\), so \\(2.5 + 1.35 = 3.85\\) kilograms."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d17-A",
        "description": "Chose \\(3.40\\) kilograms",
        "rootCause": "Decimals Compared as Whole Numbers — Added the digits after the two points as whole numbers, \\(5 + 35 = 40\\), and wrote \\(40\\) hundredths beside \\(2 + 1\\), which treats the \\(5\\) of \\(2.5\\) as \\(5\\) hundredths.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-DECALIGN:d17-B",
        "description": "Chose \\(3.8\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added only the \\(1.3\\) kg of the dal packet and left its \\(5\\) hundredths out of the column, so \\(2.5 + 1.3 = 3.8\\) was the total given.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-ROUND:d17-C",
        "description": "Chose \\(3.9\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded the dal packet up to \\(1.4\\) kg before adding, which moves the total \\(5\\) hundredths of a kilogram above the true mass.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "A nursery bed of \\(8\\) equal patches holds \\(96\\) saplings. Omar digs up the saplings in \\(2\\) patches. How many does he dig up?",
    "options": [
      {
        "text": "\\(16\\) saplings",
        "correct": false,
        "feedback": "Chose \\(16\\) saplings. Divided \\(96\\) by \\(6\\), the number of patches he leaves standing, instead of by \\(4\\). Two patches out of eight is a quarter, so \\(96 ÷ 4 = 24\\) saplings.",
        "misconceptionId": "G4-RATIO:d18-A"
      },
      {
        "text": "\\(48\\) saplings",
        "correct": false,
        "feedback": "Chose \\(48\\) saplings. Halved the \\(96\\) saplings, reading \\(2\\) patches out of \\(8\\) as half the bed rather than a quarter of it. A quarter of \\(96\\) is \\(24\\) saplings.",
        "misconceptionId": "G4-RATIO:d18-B"
      },
      {
        "text": "\\(24\\) saplings",
        "correct": true,
        "feedback": "Correct. \\(2\\) patches is a quarter of \\(8\\) patches, so \\(96 ÷ 4 = 24\\) saplings."
      },
      {
        "text": "\\(90\\) saplings",
        "correct": false,
        "feedback": "Chose \\(90\\) saplings. Subtracted \\(6\\) from \\(96\\), treating the \\(6\\) untouched patches as \\(6\\) saplings. Patches and saplings are different things; the answer is \\(96 ÷ 4 = 24\\) saplings.",
        "misconceptionId": "G4-RATIO:d18-D"
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d18-A",
        "description": "Chose \\(16\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(96\\) by \\(6\\), the number of patches he leaves standing, instead of by \\(4\\).",
        "remediation": "Two patches out of eight is a quarter, so \\(96 ÷ 4 = 24\\) saplings."
      },
      {
        "misconceptionId": "G4-RATIO:d18-B",
        "description": "Chose \\(48\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Halved the \\(96\\) saplings, reading \\(2\\) patches out of \\(8\\) as half the bed rather than a quarter of it.",
        "remediation": "A quarter of \\(96\\) is \\(24\\) saplings."
      },
      {
        "misconceptionId": "G4-RATIO:d18-D",
        "description": "Chose \\(90\\) saplings",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted \\(6\\) from \\(96\\), treating the \\(6\\) untouched patches as \\(6\\) saplings.",
        "remediation": "Patches and saplings are different things; the answer is \\(96 ÷ 4 = 24\\) saplings."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "Friday's rain-gauge card reads \\(0.26\\) millimetres. Which words say that reading?",
    "options": [
      {
        "text": "two hundredths and six tenths of a millimetre",
        "correct": false,
        "feedback": "Chose two hundredths and six tenths of a millimetre. Read the two digits after the point from right to left, which exchanges the columns they sit in.",
        "misconceptionId": "G4-DECPLACE:d19-A"
      },
      {
        "text": "two tenths and six hundredths of a millimetre",
        "correct": true,
        "feedback": "Correct. The \\(2\\) stands in the tenths column and the \\(6\\) in the hundredths column, so the card reads two tenths and six hundredths of a millimetre."
      },
      {
        "text": "twenty-six tenths of a millimetre",
        "correct": false,
        "feedback": "Chose twenty-six tenths of a millimetre. Called both digits after the point tenths and read them as one number, which gives \\(2.6\\) millimetres, ten times the card's fall of rain.",
        "misconceptionId": "G4-DECPLACE:d19-C"
      },
      {
        "text": "two whole millimetres and six hundredths of a millimetre",
        "correct": false,
        "feedback": "Chose two whole millimetres and six hundredths of a millimetre. Passed over the zero in front of the point and read the \\(2\\) as whole millimetres, leaving the \\(6\\) where it was.",
        "misconceptionId": "G4-DECCOMPARE:d19-D"
      }
    ],
    "backward": "Reading and writing numbers, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d19-A",
        "description": "Chose two hundredths and six tenths of a millimetre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the two digits after the point from right to left, which exchanges the columns they sit in.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d19-C",
        "description": "Chose twenty-six tenths of a millimetre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Called both digits after the point tenths and read them as one number, which gives \\(2.6\\) millimetres, ten times the card's fall of rain.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d19-D",
        "description": "Chose two whole millimetres and six hundredths of a millimetre",
        "rootCause": "Decimals Compared as Whole Numbers — Passed over the zero in front of the point and read the \\(2\\) as whole millimetres, leaving the \\(6\\) where it was.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A mason lays a brick path \\(1.36\\) metres long. He doubles its length to reach the gate. How long is the path then?",
    "options": [
      {
        "text": "\\(2.72\\) metres",
        "correct": true,
        "feedback": "Correct. Two lots of \\(1\\) metre make \\(2\\), two lots of \\(3\\) tenths make \\(6\\) tenths and two lots of \\(6\\) hundredths make \\(12\\) hundredths, which carry a tenth: \\(1.36 × 2 = 2.72\\)."
      },
      {
        "text": "\\(2.36\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.36\\) metres. Doubled the \\(1\\) whole metre to \\(2\\) and copied the \\(36\\) hundredths down unchanged, \\(2 + 0.36 = 2.36\\). The hundredths double as well: \\(2.72\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:d20-B"
      },
      {
        "text": "\\(2.62\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.62\\) metres. Doubled the \\(6\\) hundredths to \\(12\\) hundredths, wrote the \\(2\\) and lost the tenth it carries, so the tenths stayed at \\(6\\). Carrying that tenth gives \\(2.72\\) metres.",
        "misconceptionId": "G4-CARRY:d20-C"
      },
      {
        "text": "\\(4.08\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.08\\) metres. Multiplied the path by \\(3\\) instead of \\(2\\), \\(1.36 × 3 = 4.08\\), which is the old path and two new ones. Doubling lays one new one: \\(2.72\\) metres.",
        "misconceptionId": "G4-DECPLACE:d20-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d20-B",
        "description": "Chose \\(2.36\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(1\\) whole metre to \\(2\\) and copied the \\(36\\) hundredths down unchanged, \\(2 + 0.36 = 2.36\\).",
        "remediation": "The hundredths double as well: \\(2.72\\) metres."
      },
      {
        "misconceptionId": "G4-CARRY:d20-C",
        "description": "Chose \\(2.62\\) metres",
        "rootCause": "Carry Missed or Doubled When Adding — Doubled the \\(6\\) hundredths to \\(12\\) hundredths, wrote the \\(2\\) and lost the tenth it carries, so the tenths stayed at \\(6\\).",
        "remediation": "Carrying that tenth gives \\(2.72\\) metres."
      },
      {
        "misconceptionId": "G4-DECPLACE:d20-D",
        "description": "Chose \\(4.08\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Multiplied the path by \\(3\\) instead of \\(2\\), \\(1.36 × 3 = 4.08\\), which is the old path and two new ones.",
        "remediation": "Doubling lays one new one: \\(2.72\\) metres."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Ravi jumped \\(3.2\\) m, Nita \\(2.9\\) m and Hema \\(3.4\\) m. Who jumped the furthest, and why?",
    "options": [
      {
        "text": "Ravi, because he and Hema both jumped \\(3\\) whole metres and Ravi is named first.",
        "correct": false,
        "feedback": "Chose Ravi. Compared the whole metres only, found \\(3\\) for Ravi and \\(3\\) for Hema, and settled the tie by taking the name written first. With the whole metres equal, the tenths decide: \\(4\\) tenths beats \\(2\\) tenths, so Hema jumped further.",
        "misconceptionId": "G4-DECCOMPARE:d21-A"
      },
      {
        "text": "Nita, because \\(9\\) tenths is the biggest part after the point.",
        "correct": false,
        "feedback": "Chose Nita. Compared the digits after the point and took the largest, \\(9\\), without looking at the whole metres in front of it. Nita cleared only \\(2\\) whole metres, so hers is the shortest of the three jumps.",
        "misconceptionId": "G4-DECCOMPARE:d21-B"
      },
      {
        "text": "Hema, because \\(3.4\\) m is more than \\(3.2\\) m, and both are more than \\(2.9\\) m.",
        "correct": true,
        "feedback": "Correct. Ravi and Hema both cleared \\(3\\) whole metres, and \\(4\\) tenths beats \\(2\\) tenths, so Hema's \\(3.4\\) m is furthest."
      },
      {
        "text": "All three the same, because each jump rounds to \\(3\\) whole metres.",
        "correct": false,
        "feedback": "Chose all three the same. Rounded every jump to the nearest whole metre first, getting \\(3\\) m, \\(3\\) m and \\(3\\) m, which hides the differences the question asks about. Compared as they stand, the jumps are \\(3.4\\) m, then \\(3.2\\) m, then \\(2.9\\) m.",
        "misconceptionId": "G4-ROUND:d21-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d21-A",
        "description": "Chose Ravi, because he and Hema both jumped \\(3\\) whole metres and Ravi is named first.",
        "rootCause": "Decimals Compared as Whole Numbers — Compared the whole metres only, found \\(3\\) for Ravi and \\(3\\) for Hema, and settled the tie by taking the name written first.",
        "remediation": "With the whole metres equal, the tenths decide: \\(4\\) tenths beats \\(2\\) tenths, so Hema jumped further."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d21-B",
        "description": "Chose Nita, because \\(9\\) tenths is the biggest part after the point.",
        "rootCause": "Decimals Compared as Whole Numbers — Compared the digits after the point and took the largest, \\(9\\), without looking at the whole metres in front of it.",
        "remediation": "Nita cleared only \\(2\\) whole metres, so hers is the shortest of the three jumps."
      },
      {
        "misconceptionId": "G4-ROUND:d21-D",
        "description": "Chose All three the same, because each jump rounds to \\(3\\) whole metres.",
        "rootCause": "Rounding or Significant Figures Error — Rounded every jump to the nearest whole metre first, getting \\(3\\) m, \\(3\\) m and \\(3\\) m, which hides the differences the question asks about.",
        "remediation": "Compared as they stand, the jumps are \\(3.4\\) m, then \\(3.2\\) m, then \\(2.9\\) m."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A fair fruit stall took ₹ \\(80\\) in its first hour. Bananas brought in \\(50\\%\\) of that. How much did bananas bring in?",
    "options": [
      {
        "text": "₹ \\(30\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(30\\). Subtracted \\(50\\) from the ₹ \\(80\\) taken, as if \\(50\\%\\) meant taking fifty rupees away; \\(50\\%\\) means a half of the takings.",
        "misconceptionId": "G4-PERCENT:d22-A"
      },
      {
        "text": "₹ \\(50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(50\\). Counted the \\(50\\) in front of the percent sign as rupees; a percentage is a part in every hundred, so \\(50\\%\\) of ₹ \\(80\\) is half of it.",
        "misconceptionId": "G4-PERCENT:d22-B"
      },
      {
        "text": "₹ \\(20\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(20\\). Halved the ₹ \\(80\\) twice and so took a quarter of the takings instead of a half; one halving is all that \\(50\\%\\) asks for.",
        "misconceptionId": "G4-PERCENT:d22-C"
      },
      {
        "text": "₹ \\(40\\)",
        "correct": true,
        "feedback": "Correct. \\(50\\%\\) is \\(50\\) parts in every \\(100\\), which is a half, and half of ₹ \\(80\\) is ₹ \\(40\\)."
      }
    ],
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d22-A",
        "description": "Chose ₹ \\(30\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(50\\) from the ₹ \\(80\\) taken, as if \\(50\\%\\) meant taking fifty rupees away; \\(50\\%\\) means a half of the takings.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d22-B",
        "description": "Chose ₹ \\(50\\)",
        "rootCause": "Percentage Read as a Plain Number — Counted the \\(50\\) in front of the percent sign as rupees; a percentage is a part in every hundred, so \\(50\\%\\) of ₹ \\(80\\) is half of it.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d22-C",
        "description": "Chose ₹ \\(20\\)",
        "rootCause": "Percentage Read as a Plain Number — Halved the ₹ \\(80\\) twice and so took a quarter of the takings instead of a half; one halving is all that \\(50\\%\\) asks for.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Meera cuts \\(0.3\\) metres from a ribbon exactly \\(1\\) metre long. How long is the piece that is left?",
    "options": [
      {
        "text": "\\(0.7\\) metres",
        "correct": true,
        "feedback": "Correct. One metre is \\(10\\) tenths, and \\(3\\) tenths and \\(7\\) tenths make \\(10\\) tenths, so \\(1 − 0.3 = 0.7\\) metres of ribbon is left."
      },
      {
        "text": "\\(0.07\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.07\\) metres. Paired the \\(3\\) with \\(7\\) to make ten, which is the right pair, but wrote that \\(7\\) in the hundredths column instead of the tenths column.",
        "misconceptionId": "G4-DECPLACE:d23-B"
      },
      {
        "text": "\\(0.8\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.8\\) metres. Counted the tenth marks from \\(0.3\\) up to \\(1\\) and counted the \\(0.3\\) mark itself as well, giving eight tenths where the ribbon has seven.",
        "misconceptionId": "G4-DECPLACE:d23-C"
      },
      {
        "text": "\\(0.97\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.97\\) metres. Read the cut as \\(3\\) hundredths rather than \\(3\\) tenths and took \\(0.03\\) from the metre, which leaves nearly the whole ribbon.",
        "misconceptionId": "G4-DECPLACE:d23-D"
      }
    ],
    "backward": "Pairs that make \\(10\\), from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d23-B",
        "description": "Chose \\(0.07\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Paired the \\(3\\) with \\(7\\) to make ten, which is the right pair, but wrote that \\(7\\) in the hundredths column instead of the tenths column.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d23-C",
        "description": "Chose \\(0.8\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the tenth marks from \\(0.3\\) up to \\(1\\) and counted the \\(0.3\\) mark itself as well, giving eight tenths where the ribbon has seven.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d23-D",
        "description": "Chose \\(0.97\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the cut as \\(3\\) hundredths rather than \\(3\\) tenths and took \\(0.03\\) from the metre, which leaves nearly the whole ribbon.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "A painter uses \\(9\\) litres of white paint for \\(10\\) wall panels. How many litres does she use for \\(2\\) panels?",
    "options": [
      {
        "text": "\\(0.9\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.9\\) litres. Divided \\(9\\) litres by the \\(10\\) panels to get one panel's share and gave that, when two panels are being painted. Two panels take \\(0.9 × 2 = 1.8\\) litres.",
        "misconceptionId": "G4-RATIO:d24-A"
      },
      {
        "text": "\\(1.8\\) litres",
        "correct": true,
        "feedback": "Correct. \\(2\\) panels is a fifth of \\(10\\) panels, so \\(9 ÷ 5 = 1.8\\) litres."
      },
      {
        "text": "\\(2.25\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.25\\) litres. Halved \\(9\\) litres twice, to \\(4.5\\) and then to \\(2.25\\), instead of dividing by \\(5\\). Two panels out of ten is a fifth, giving \\(1.8\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:d24-C"
      },
      {
        "text": "\\(7.2\\) litres",
        "correct": false,
        "feedback": "Chose \\(7.2\\) litres. Multiplied one panel's \\(0.9\\) litres by \\(8\\), the panels she is not painting, instead of by the \\(2\\) she is. The \\(2\\) panels take \\(1.8\\) litres.",
        "misconceptionId": "G4-RATIO:d24-D"
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d24-A",
        "description": "Chose \\(0.9\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(9\\) litres by the \\(10\\) panels to get one panel's share and gave that, when two panels are being painted.",
        "remediation": "Two panels take \\(0.9 × 2 = 1.8\\) litres."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:d24-C",
        "description": "Chose \\(2.25\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved \\(9\\) litres twice, to \\(4.5\\) and then to \\(2.25\\), instead of dividing by \\(5\\).",
        "remediation": "Two panels out of ten is a fifth, giving \\(1.8\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:d24-D",
        "description": "Chose \\(7.2\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied one panel's \\(0.9\\) litres by \\(8\\), the panels she is not painting, instead of by the \\(2\\) she is.",
        "remediation": "The \\(2\\) panels take \\(1.8\\) litres."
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
    "question": "A bus ticket is printed in words: three tenths and five hundredths of a kilometre. Which decimal is that?",
    "options": [
      {
        "text": "\\(3.5\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(3.5\\) kilometres. Treated the three tenths as three whole kilometres and wrote the \\(5\\) after the point, which makes the trip ten times as long.",
        "misconceptionId": "G4-DECPLACE:r1-A"
      },
      {
        "text": "\\(0.53\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(0.53\\) kilometres. Wrote the hundredths digit beside the point and the tenths digit behind it, exchanging the two columns.",
        "misconceptionId": "G4-DECPLACE:r1-B"
      },
      {
        "text": "\\(0.8\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(0.8\\) kilometres. Added the \\(3\\) and the \\(5\\) as though both counted tenths, giving eight tenths; tenths and hundredths cannot be added as one column.",
        "misconceptionId": "G4-DECPLACE:r1-C"
      },
      {
        "text": "\\(0.35\\) kilometres",
        "correct": true,
        "feedback": "Correct. A zero goes in the ones column, the \\(3\\) fills the tenths column and the \\(5\\) the hundredths column: \\(0.35\\) kilometres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a shop window label's words as a decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:r1-A",
        "description": "Chose \\(3.5\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Treated the three tenths as three whole kilometres and wrote the \\(5\\) after the point, which makes the trip ten times as long.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r1-B",
        "description": "Chose \\(0.53\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the hundredths digit beside the point and the tenths digit behind it, exchanging the two columns.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r1-C",
        "description": "Chose \\(0.8\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added the \\(3\\) and the \\(5\\) as though both counted tenths, giving eight tenths; tenths and hundredths cannot be added as one column.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A supplier sends \\(10\\) drums of juice to the stall. Each drum holds \\(20.6\\) litres. How much juice arrives?",
    "options": [
      {
        "text": "\\(26\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(26\\) litres of juice. Moved only the \\(6\\) tenths one place to the left, to \\(6\\) units, and left the \\(20\\) litres standing as they were, \\(20 + 6 = 26\\). Every digit moves, which brings \\(206\\) litres.",
        "misconceptionId": "G4-SHIFT10:r2-A"
      },
      {
        "text": "\\(206\\) litres of juice",
        "correct": true,
        "feedback": "Correct. Each digit moves one place to the left, so \\(2\\) tens become \\(2\\) hundreds and \\(6\\) tenths become \\(6\\) units: \\(20.6 × 10 = 206\\)."
      },
      {
        "text": "\\(200.6\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(200.6\\) litres of juice. Multiplied the \\(20\\) whole litres by \\(10\\) and copied the \\(6\\) tenths down, \\(200 + 0.6 = 200.6\\). The \\(6\\) tenths become \\(6\\) units, giving \\(206\\) litres.",
        "misconceptionId": "G4-SHIFT10:r2-C"
      },
      {
        "text": "\\(30.6\\) litres of juice",
        "correct": false,
        "feedback": "Chose \\(30.6\\) litres of juice. Added the \\(10\\) drums to one drum's \\(20.6\\) litres, \\(20.6 + 10 = 30.6\\), instead of taking ten lots. Ten lots come to \\(206\\) litres.",
        "misconceptionId": "G4-SHIFT10:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the weight of ten boxes of thread.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHIFT10:r2-A",
        "description": "Chose \\(26\\) litres of juice",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved only the \\(6\\) tenths one place to the left, to \\(6\\) units, and left the \\(20\\) litres standing as they were, \\(20 + 6 = 26\\).",
        "remediation": "Every digit moves, which brings \\(206\\) litres."
      },
      {
        "misconceptionId": "G4-SHIFT10:r2-C",
        "description": "Chose \\(200.6\\) litres of juice",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied the \\(20\\) whole litres by \\(10\\) and copied the \\(6\\) tenths down, \\(200 + 0.6 = 200.6\\).",
        "remediation": "The \\(6\\) tenths become \\(6\\) units, giving \\(206\\) litres."
      },
      {
        "misconceptionId": "G4-SHIFT10:r2-D",
        "description": "Chose \\(30.6\\) litres of juice",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added the \\(10\\) drums to one drum's \\(20.6\\) litres, \\(20.6 + 10 = 30.6\\), instead of taking ten lots.",
        "remediation": "Ten lots come to \\(206\\) litres."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Four parcels sit on the counter: \\(7.3\\) kg, \\(6.8\\) kg, \\(7.1\\) kg and \\(6.9\\) kg. What is the mass of the heaviest parcel?",
    "options": [
      {
        "text": "\\(7.3\\) kilograms",
        "correct": true,
        "feedback": "Correct. Of the four masses, two have \\(7\\) whole kilograms, and \\(3\\) tenths beats \\(1\\) tenth, so \\(7.3\\) kg is the heaviest."
      },
      {
        "text": "\\(6.9\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6.9\\) kilograms. Judged the masses by the digit after the point, where \\(9\\) is the largest, and skipped the whole kilograms. Two parcels carry \\(7\\) whole kilograms, so neither \\(6.9\\) kg nor \\(6.8\\) kg can be heaviest.",
        "misconceptionId": "G4-DECCOMPARE:r3-B"
      },
      {
        "text": "\\(6.8\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6.8\\) kilograms. Found the lightest parcel on the counter rather than the heaviest, since \\(6.8\\) kg is the least of the four masses. Read the other way round, the four masses give \\(7.3\\) kg as the heaviest.",
        "misconceptionId": "G4-DECCOMPARE:r3-C"
      },
      {
        "text": "\\(7.9\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(7.9\\) kilograms. Built an answer from the largest whole number on the counter and the largest digit after any point, pairing the \\(7\\) with the \\(9\\). A mass has to be one of the four listed, and \\(7.9\\) kg is not among them.",
        "misconceptionId": "G4-DECCOMPARE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the rainfall readings on a weather chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:r3-B",
        "description": "Chose \\(6.9\\) kilograms",
        "rootCause": "Decimals Compared as Whole Numbers — Judged the masses by the digit after the point, where \\(9\\) is the largest, and skipped the whole kilograms.",
        "remediation": "Two parcels carry \\(7\\) whole kilograms, so neither \\(6.9\\) kg nor \\(6.8\\) kg can be heaviest."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r3-C",
        "description": "Chose \\(6.8\\) kilograms",
        "rootCause": "Decimals Compared as Whole Numbers — Found the lightest parcel on the counter rather than the heaviest, since \\(6.8\\) kg is the least of the four masses.",
        "remediation": "Read the other way round, the four masses give \\(7.3\\) kg as the heaviest."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r3-D",
        "description": "Chose \\(7.9\\) kilograms",
        "rootCause": "Decimals Compared as Whole Numbers — Built an answer from the largest whole number on the counter and the largest digit after any point, pairing the \\(7\\) with the \\(9\\).",
        "remediation": "A mass has to be one of the four listed, and \\(7.9\\) kg is not among them."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A librarian records that \\(0.08\\) of the books on one shelf are atlases. What percentage of the books on that shelf are atlases?",
    "options": [
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). Moved the digits of \\(0.08\\) one place instead of two and so read eight hundredths as eight tenths; two places give \\(8\\%\\).",
        "misconceptionId": "G4-PERCENT:r4-A"
      },
      {
        "text": "\\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\). Rounded \\(0.08\\) up to \\(0.1\\) before changing it into a percentage and so gave a tenth of the shelf; \\(0.08\\) is eight hundredths exactly.",
        "misconceptionId": "G4-PERCENT:r4-B"
      },
      {
        "text": "\\(8\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(0.08\\) is \\(8\\) hundredths, and a percentage counts hundredths, so \\(0.08\\) of the shelf is \\(8\\%\\)."
      },
      {
        "text": "\\(0.08\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.08\\%\\). Kept the digits of \\(0.08\\) and put a percent sign after them, which says eight hundredths of one percent; the atlases are eight hundredths of the shelf.",
        "misconceptionId": "G4-PERCENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a decimal part of a garden as a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:r4-A",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Moved the digits of \\(0.08\\) one place instead of two and so read eight hundredths as eight tenths; two places give \\(8\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:r4-B",
        "description": "Chose \\(10\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Rounded \\(0.08\\) up to \\(0.1\\) before changing it into a percentage and so gave a tenth of the shelf; \\(0.08\\) is eight hundredths exactly.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:r4-D",
        "description": "Chose \\(0.08\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Kept the digits of \\(0.08\\) and put a percent sign after them, which says eight hundredths of one percent; the atlases are eight hundredths of the shelf.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Asha has \\(1.8\\) kg of dal at home. A feast will use \\(3.4\\) kg. How much more dal must she buy?",
    "options": [
      {
        "text": "\\(1.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.4\\) kilograms. Counted on from \\(1.8\\) to \\(2\\) and then from \\(2\\) to \\(3.4\\), but wrote down the second jump alone and let the \\(0.2\\) jump go unrecorded.",
        "misconceptionId": "G4-DECALIGN:r5-A"
      },
      {
        "text": "\\(1.6\\) kilograms",
        "correct": true,
        "feedback": "Correct. Count on: \\(1.8\\) to \\(2\\) is \\(0.2\\) and \\(2\\) to \\(3.4\\) is \\(1.4\\), so she must buy \\(0.2 + 1.4 = 1.6\\) kilograms."
      },
      {
        "text": "\\(2.32\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2.32\\) kilograms. Read the dal at home as \\(1.08\\) kg, one and eight hundredths, so \\(3.4 − 1.08\\) was worked out in place of \\(3.4 − 1.8\\).",
        "misconceptionId": "G4-DECALIGN:r5-C"
      },
      {
        "text": "\\(2.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2.4\\) kilograms. Took away the whole kilogram of the \\(1.8\\) kg and stopped before its \\(8\\) tenths, so the answer given was \\(3.4 − 1\\).",
        "misconceptionId": "G4-DECALIGN:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the extra ribbon a frock needed.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:r5-A",
        "description": "Chose \\(1.4\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted on from \\(1.8\\) to \\(2\\) and then from \\(2\\) to \\(3.4\\), but wrote down the second jump alone and let the \\(0.2\\) jump go unrecorded.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECALIGN:r5-C",
        "description": "Chose \\(2.32\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Read the dal at home as \\(1.08\\) kg, one and eight hundredths, so \\(3.4 − 1.08\\) was worked out in place of \\(3.4 − 1.8\\).",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECALIGN:r5-D",
        "description": "Chose \\(2.4\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Took away the whole kilogram of the \\(1.8\\) kg and stopped before its \\(8\\) tenths, so the answer given was \\(3.4 − 1\\).",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Painting \\(6\\) panels takes \\(7.5\\) litres of blue paint. Imran paints \\(3\\) of the panels. How many litres of blue does he take?",
    "options": [
      {
        "text": "\\(1.25\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.25\\) litres. Divided \\(7.5\\) litres by the \\(6\\) panels to reach one panel's share and gave that for three panels. Three panels take \\(1.25 × 3 = 3.75\\) litres.",
        "misconceptionId": "G4-RATIO:r6-A"
      },
      {
        "text": "\\(2.5\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.5\\) litres. Divided \\(7.5\\) litres by \\(3\\), the new number of panels, instead of by \\(2\\). Three panels is half of six, so halving gives \\(3.75\\) litres.",
        "misconceptionId": "G4-RATIO:r6-B"
      },
      {
        "text": "\\(4.5\\) litres",
        "correct": false,
        "feedback": "Chose \\(4.5\\) litres. Took \\(3\\) off the \\(7.5\\) litres, swapping a count of panels for a count of litres. Halving the \\(7.5\\) litres is what three panels out of six calls for, giving \\(3.75\\) litres.",
        "misconceptionId": "G4-RATIO:r6-C"
      },
      {
        "text": "\\(3.75\\) litres",
        "correct": true,
        "feedback": "Correct. \\(3\\) panels is half of \\(6\\) panels, so halve the blue: \\(7.5 ÷ 2 = 3.75\\) litres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for halving a recipe amount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:r6-A",
        "description": "Chose \\(1.25\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(7.5\\) litres by the \\(6\\) panels to reach one panel's share and gave that for three panels.",
        "remediation": "Three panels take \\(1.25 × 3 = 3.75\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:r6-B",
        "description": "Chose \\(2.5\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(7.5\\) litres by \\(3\\), the new number of panels, instead of by \\(2\\).",
        "remediation": "Three panels is half of six, so halving gives \\(3.75\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:r6-C",
        "description": "Chose \\(4.5\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took \\(3\\) off the \\(7.5\\) litres, swapping a count of panels for a count of litres.",
        "remediation": "Halving the \\(7.5\\) litres is what three panels out of six calls for, giving \\(3.75\\) litres."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "The mass on a seed packet is \\(3.08\\) grams. How much is the \\(8\\) in it worth?",
    "options": [
      {
        "text": "eight tenths of a gram",
        "correct": false,
        "feedback": "Chose eight tenths of a gram. Closed up the gap by dropping the zero, which brings the \\(8\\) next to the point. That zero holds the tenths column and cannot be taken out.",
        "misconceptionId": "G4-DECPLACE:r7-A"
      },
      {
        "text": "eight whole grams",
        "correct": false,
        "feedback": "Chose eight whole grams. Read the packet as a whole number, ignoring the point, so the \\(8\\) landed in the ones column and grew to eight grams.",
        "misconceptionId": "G4-DECPLACE:r7-B"
      },
      {
        "text": "eight hundredths of a gram",
        "correct": true,
        "feedback": "Correct. The zero fills the tenths column, so the \\(8\\) stands in the hundredths column and is worth eight hundredths of a gram."
      },
      {
        "text": "three tenths of a gram",
        "correct": false,
        "feedback": "Chose three tenths of a gram. Began counting the columns at the left-hand end of the packet, so the \\(3\\) took the name of the tenths digit. The \\(3\\) means three whole grams.",
        "misconceptionId": "G4-DECPLACE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the \\(5\\) on a shop window label.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:r7-A",
        "description": "Chose eight tenths of a gram",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Closed up the gap by dropping the zero, which brings the \\(8\\) next to the point.",
        "remediation": "That zero holds the tenths column and cannot be taken out."
      },
      {
        "misconceptionId": "G4-DECPLACE:r7-B",
        "description": "Chose eight whole grams",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the packet as a whole number, ignoring the point, so the \\(8\\) landed in the ones column and grew to eight grams.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r7-D",
        "description": "Chose three tenths of a gram",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Began counting the columns at the left-hand end of the packet, so the \\(3\\) took the name of the tenths digit.",
        "remediation": "The \\(3\\) means three whole grams."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A reel holds \\(2.48\\) metres of cord. The two sleeves of a frock need twice that length. How much cord is that?",
    "options": [
      {
        "text": "\\(4.96\\) metres",
        "correct": true,
        "feedback": "Correct. Two lots of \\(2.48\\) are \\(4\\) metres, \\(8\\) tenths and \\(16\\) hundredths, and the \\(16\\) hundredths carry a tenth: \\(2.48 × 2 = 4.96\\)."
      },
      {
        "text": "\\(2.96\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.96\\) metres. Doubled the \\(48\\) hundredths to \\(96\\) hundredths and left the \\(2\\) whole metres standing, \\(2 + 0.96 = 2.96\\). The whole metres double too: \\(4.96\\) metres.",
        "misconceptionId": "G4-HALFDOUBLE:r8-B"
      },
      {
        "text": "\\(4.48\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.48\\) metres. Added \\(2\\) metres to the reel's length instead of taking two lots of it, \\(2.48 + 2 = 4.48\\). Two lots give \\(4.96\\) metres.",
        "misconceptionId": "G4-WRONGOP:r8-C"
      },
      {
        "text": "\\(4.86\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.86\\) metres. Doubled the \\(8\\) hundredths to \\(16\\) hundredths, wrote the \\(6\\) and dropped the tenth it carries, leaving \\(8\\) tenths. With that tenth the cord measures \\(4.96\\) metres.",
        "misconceptionId": "G4-CARRY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for doubling the length of a brick path.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:r8-B",
        "description": "Chose \\(2.96\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the \\(48\\) hundredths to \\(96\\) hundredths and left the \\(2\\) whole metres standing, \\(2 + 0.96 = 2.96\\).",
        "remediation": "The whole metres double too: \\(4.96\\) metres."
      },
      {
        "misconceptionId": "G4-WRONGOP:r8-C",
        "description": "Chose \\(4.48\\) metres",
        "rootCause": "Wrong Operation Substituted — Added \\(2\\) metres to the reel's length instead of taking two lots of it, \\(2.48 + 2 = 4.48\\).",
        "remediation": "Two lots give \\(4.96\\) metres."
      },
      {
        "misconceptionId": "G4-CARRY:r8-D",
        "description": "Chose \\(4.86\\) metres",
        "rootCause": "Carry Missed or Doubled When Adding — Doubled the \\(8\\) hundredths to \\(16\\) hundredths, wrote the \\(6\\) and dropped the tenth it carries, leaving \\(8\\) tenths.",
        "remediation": "With that tenth the cord measures \\(4.96\\) metres."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "The long jump run-up measures \\(23.8\\) m. Rounded to the nearest whole metre, how long is the run-up?",
    "options": [
      {
        "text": "\\(8\\) metres",
        "correct": false,
        "feedback": "Chose \\(8\\) metres. Reported the digit that follows the point on its own, so the \\(8\\) became the answer and the \\(23\\) whole metres were left out. Eight tenths of a metre is part of the length, not the length; the run-up rounds to \\(24\\) m.",
        "misconceptionId": "G4-DECROUND:r9-A"
      },
      {
        "text": "\\(20\\) metres",
        "correct": false,
        "feedback": "Chose \\(20\\) metres. Used the digit in front of the point to decide, and since \\(3\\) is less than \\(5\\) the \\(23\\) was taken down to \\(20\\). The deciding digit sits after the point, and \\(8\\) tenths carries the length up to \\(24\\) m.",
        "misconceptionId": "G4-DECROUND:r9-B"
      },
      {
        "text": "\\(24\\) metres",
        "correct": true,
        "feedback": "Correct. The digit after the point is \\(8\\), which is \\(5\\) or more, so \\(23.8\\) m rounds up to \\(24\\) whole metres."
      },
      {
        "text": "\\(23\\) metres",
        "correct": false,
        "feedback": "Chose \\(23\\) metres. Dropped the \\(8\\) tenths instead of rounding, keeping only the whole metres already written. Eight tenths is more than a half, so the run-up is nearer \\(24\\) m than \\(23\\) m.",
        "misconceptionId": "G4-ROUND:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a parcel's mass to the nearest whole kilogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECROUND:r9-A",
        "description": "Chose \\(8\\) metres",
        "rootCause": "Rounded to the Wrong Whole Number — Reported the digit that follows the point on its own, so the \\(8\\) became the answer and the \\(23\\) whole metres were left out.",
        "remediation": "Eight tenths of a metre is part of the length, not the length; the run-up rounds to \\(24\\) m."
      },
      {
        "misconceptionId": "G4-DECROUND:r9-B",
        "description": "Chose \\(20\\) metres",
        "rootCause": "Rounded to the Wrong Whole Number — Used the digit in front of the point to decide, and since \\(3\\) is less than \\(5\\) the \\(23\\) was taken down to \\(20\\).",
        "remediation": "The deciding digit sits after the point, and \\(8\\) tenths carries the length up to \\(24\\) m."
      },
      {
        "misconceptionId": "G4-ROUND:r9-D",
        "description": "Chose \\(23\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Dropped the \\(8\\) tenths instead of rounding, keeping only the whole metres already written.",
        "remediation": "Eight tenths is more than a half, so the run-up is nearer \\(24\\) m than \\(23\\) m."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A library shelf holds \\(64\\) books, and \\(50\\%\\) of them are storybooks. How many storybooks are on the shelf?",
    "options": [
      {
        "text": "\\(25\\) books",
        "correct": false,
        "feedback": "Chose \\(25\\) books. Halved the \\(50\\) in front of the percent sign instead of halving the \\(64\\) books; \\(50\\%\\) asks for half of the shelf, not half of the \\(50\\).",
        "misconceptionId": "G4-PERCENT:r10-A"
      },
      {
        "text": "\\(32\\) books",
        "correct": true,
        "feedback": "Correct. \\(50\\%\\) is a half, and half of \\(64\\) books is \\(32\\) books."
      },
      {
        "text": "\\(34\\) books",
        "correct": false,
        "feedback": "Chose \\(34\\) books. Halved only the \\(6\\) tens of \\(64\\) and left the \\(4\\) ones standing, giving \\(34\\); halving the whole number gives \\(32\\).",
        "misconceptionId": "G4-HALFDOUBLE:r10-C"
      },
      {
        "text": "\\(50\\) books",
        "correct": false,
        "feedback": "Chose \\(50\\) books. Counted the \\(50\\) of \\(50\\%\\) as a number of books; the \\(50\\) means \\(50\\) books in every hundred, which is half of this shelf of \\(64\\).",
        "misconceptionId": "G4-PERCENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(50\\%\\) of a fruit stall's takings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:r10-A",
        "description": "Chose \\(25\\) books",
        "rootCause": "Percentage Read as a Plain Number — Halved the \\(50\\) in front of the percent sign instead of halving the \\(64\\) books; \\(50\\%\\) asks for half of the shelf, not half of the \\(50\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:r10-C",
        "description": "Chose \\(34\\) books",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved only the \\(6\\) tens of \\(64\\) and left the \\(4\\) ones standing, giving \\(34\\); halving the whole number gives \\(32\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G4-PERCENT:r10-D",
        "description": "Chose \\(50\\) books",
        "rootCause": "Percentage Read as a Plain Number — Counted the \\(50\\) of \\(50\\%\\) as a number of books; the \\(50\\) means \\(50\\) books in every hundred, which is half of this shelf of \\(64\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Ravi glues a plank \\(1.45\\) metres long to a plank \\(2.2\\) metres long. What is the length of the glued plank?",
    "options": [
      {
        "text": "\\(1.67\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.67\\) metres. Read the second plank as \\(0.22\\) metres, its two twos taken as tenths and hundredths, so \\(1.45 + 0.22\\) was added.",
        "misconceptionId": "G4-DECALIGN:r11-A"
      },
      {
        "text": "\\(3.45\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.45\\) metres. Added the whole \\(2\\) metres of the second plank and left its \\(2\\) tenths out, so the glued plank came out \\(2\\) tenths too short.",
        "misconceptionId": "G4-DECALIGN:r11-B"
      },
      {
        "text": "\\(4.65\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.65\\) metres. Carried \\(1\\) into the whole metres although the tenths made only \\(6\\) tenths, counting \\(1 + 2 + 1 = 4\\) whole metres when nothing needed carrying.",
        "misconceptionId": "G4-CARRY:r11-C"
      },
      {
        "text": "\\(3.65\\) metres",
        "correct": true,
        "feedback": "Correct. Write \\(2.2\\) as \\(2.20\\), then \\(45 + 20 = 65\\) hundredths and \\(1 + 2 = 3\\), so \\(1.45 + 2.2 = 3.65\\) metres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for totalling a bag of rice and a packet of dal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:r11-A",
        "description": "Chose \\(1.67\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Read the second plank as \\(0.22\\) metres, its two twos taken as tenths and hundredths, so \\(1.45 + 0.22\\) was added.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECALIGN:r11-B",
        "description": "Chose \\(3.45\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added the whole \\(2\\) metres of the second plank and left its \\(2\\) tenths out, so the glued plank came out \\(2\\) tenths too short.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-CARRY:r11-C",
        "description": "Chose \\(4.65\\) metres",
        "rootCause": "Carry Missed or Doubled When Adding — Carried \\(1\\) into the whole metres although the tenths made only \\(6\\) tenths, counting \\(1 + 2 + 1 = 4\\) whole metres when nothing needed carrying.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Rekha mixes \\(6\\) litres of plant feed for \\(8\\) nursery beds. She feeds just \\(2\\) of those beds. How much feed is that?",
    "options": [
      {
        "text": "\\(1.5\\) litres",
        "correct": true,
        "feedback": "Correct. \\(2\\) beds is a quarter of \\(8\\) beds, so \\(6 ÷ 4 = 1.5\\) litres."
      },
      {
        "text": "\\(0.75\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.75\\) litres. Divided \\(6\\) litres by the \\(8\\) beds to settle one bed's share and offered that for two beds. Two beds take \\(0.75 × 2 = 1.5\\) litres.",
        "misconceptionId": "G4-RATIO:r12-B"
      },
      {
        "text": "\\(1.2\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.2\\) litres. Divided \\(6\\) litres by \\(5\\), treating \\(2\\) beds out of \\(8\\) as a fifth of the beds instead of a quarter. A quarter of \\(6\\) litres is \\(1.5\\) litres.",
        "misconceptionId": "G4-RATIO:r12-C"
      },
      {
        "text": "\\(0.6\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.6\\) litres. Took a tenth of the \\(6\\) litres, reading the \\(2\\) beds as \\(2\\) out of \\(10\\) rather than \\(2\\) out of \\(8\\). Two beds out of eight is a quarter, so \\(6 ÷ 4 = 1.5\\) litres.",
        "misconceptionId": "G4-RATIO:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for scaling paint down to fewer panels.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:r12-B",
        "description": "Chose \\(0.75\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(6\\) litres by the \\(8\\) beds to settle one bed's share and offered that for two beds.",
        "remediation": "Two beds take \\(0.75 × 2 = 1.5\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:r12-C",
        "description": "Chose \\(1.2\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(6\\) litres by \\(5\\), treating \\(2\\) beds out of \\(8\\) as a fifth of the beds instead of a quarter.",
        "remediation": "A quarter of \\(6\\) litres is \\(1.5\\) litres."
      },
      {
        "misconceptionId": "G4-RATIO:r12-D",
        "description": "Chose \\(0.6\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took a tenth of the \\(6\\) litres, reading the \\(2\\) beds as \\(2\\) out of \\(10\\) rather than \\(2\\) out of \\(8\\).",
        "remediation": "Two beds out of eight is a quarter, so \\(6 ÷ 4 = 1.5\\) litres."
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
  title: "Decimals, Percentages and Ratio — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Decimal place value, comparing, ordering and rounding, adding and subtracting decimals, multiplying and dividing by 10 and 100, percentages and equivalence, and ratio and mixed problems — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: decimal place value, comparing and ordering and rounding decimals, adding and subtracting decimals, multiplying and dividing by 10 and 100, percentages and the equivalence of decimals, fractions and percentages, and ratio. Write your working on paper before you choose. A decimal is written like 3.6 or 4.05: the digits after the point are tenths, then hundredths. A percentage like 45% means 45 in every 100. A ratio is written like 2 : 3.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
