// Decimals, Percentages and Ratio — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch06-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch6DecimalsPercentagesRatioL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-6-decimals-percentages-ratio";
const CHAPTER_NAME = "Decimals, Percentages and Ratio";
const LEVEL = 3;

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
    "question": "Four bus tickets each show a \\(0\\) in the distance. On which ticket can the \\(0\\) be rubbed out without changing the distance?",
    "options": [
      {
        "text": "\\(60.4\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(60.4\\) kilometres. Picked a zero from among the whole-number digits, where it looked like a mere filler; it holds the ones column, and the trip shrinks to \\(6.4\\) kilometres.",
        "misconceptionId": "G4-DECPLACE:w1-A"
      },
      {
        "text": "\\(6.04\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(6.04\\) kilometres. Judged that a zero written after the point can always go; this one holds the tenths column, so the ticket would become \\(6.4\\) kilometres.",
        "misconceptionId": "G4-DECPLACE:w1-B"
      },
      {
        "text": "\\(6.40\\) kilometres",
        "correct": true,
        "feedback": "Correct. This zero stands after the last digit that counts, so rubbing it out leaves \\(6.4\\) kilometres, the same distance."
      },
      {
        "text": "\\(4.05\\) kilometres",
        "correct": false,
        "feedback": "Chose \\(4.05\\) kilometres. Checked only that the \\(4\\) and the \\(5\\) kept their order once the zero went, not which column each landed in; \\(4.5\\) kilometres is the longer trip.",
        "misconceptionId": "G4-DECCOMPARE:w1-D"
      }
    ],
    "retryHint": "Rub out each zero in turn, read the new number aloud, and check whether the other digits keep their own columns.",
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:w1-A",
        "description": "Chose \\(60.4\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Picked a zero from among the whole-number digits, where it looked like a mere filler; it holds the ones column, and the trip shrinks to \\(6.4\\) kilometres.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:w1-B",
        "description": "Chose \\(6.04\\) kilometres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Judged that a zero written after the point can always go; this one holds the tenths column, so the ticket would become \\(6.4\\) kilometres.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:w1-D",
        "description": "Chose \\(4.05\\) kilometres",
        "rootCause": "Decimals Compared as Whole Numbers — Checked only that the \\(4\\) and the \\(5\\) kept their order once the zero went, not which column each landed in; \\(4.5\\) kilometres is the longer trip.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "The stall pours \\(2.7\\) litres into each of \\(4\\) bottles for the morning round. How much juice is that?",
    "options": [
      {
        "text": "\\(8.8\\) litres",
        "correct": false,
        "feedback": "Chose \\(8.8\\) litres. Multiplied \\(27\\) by \\(4\\) but left out the \\(2\\) tens carried from \\(28\\), writing \\(88\\) in place of \\(108\\), which reads as \\(8.8\\) litres. With the carry the four bottles take \\(10.8\\) litres.",
        "misconceptionId": "G4-CARRY:w2-A"
      },
      {
        "text": "\\(1.08\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.08\\) litres. Multiplied \\(27\\) by \\(4\\) to get \\(108\\) and then put the point two places from the right. Only one digit stands after the point in \\(2.7\\), so the answer is \\(10.8\\) litres.",
        "misconceptionId": "G4-SHIFT10:w2-B"
      },
      {
        "text": "\\(6.7\\) litres",
        "correct": false,
        "feedback": "Chose \\(6.7\\) litres. Added the \\(4\\) bottles to one bottle's \\(2.7\\) litres, \\(2.7 + 4 = 6.7\\), instead of taking four lots of \\(2.7\\) litres. Four lots make \\(10.8\\) litres.",
        "misconceptionId": "G4-WRONGOP:w2-C"
      },
      {
        "text": "\\(10.8\\) litres",
        "correct": true,
        "feedback": "Correct. Four lots of \\(2\\) litres make \\(8\\), and four lots of \\(7\\) tenths make \\(28\\) tenths, which is \\(2.8\\), so \\(2.7 × 4 = 10.8\\)."
      }
    ],
    "retryHint": "Multiply \\(27\\) by \\(4\\) first, then put the point back so that one digit stands after it.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:w2-A",
        "description": "Chose \\(8.8\\) litres",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(27\\) by \\(4\\) but left out the \\(2\\) tens carried from \\(28\\), writing \\(88\\) in place of \\(108\\), which reads as \\(8.8\\) litres.",
        "remediation": "With the carry the four bottles take \\(10.8\\) litres."
      },
      {
        "misconceptionId": "G4-SHIFT10:w2-B",
        "description": "Chose \\(1.08\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied \\(27\\) by \\(4\\) to get \\(108\\) and then put the point two places from the right.",
        "remediation": "Only one digit stands after the point in \\(2.7\\), so the answer is \\(10.8\\) litres."
      },
      {
        "misconceptionId": "G4-WRONGOP:w2-C",
        "description": "Chose \\(6.7\\) litres",
        "rootCause": "Wrong Operation Substituted — Added the \\(4\\) bottles to one bottle's \\(2.7\\) litres, \\(2.7 + 4 = 6.7\\), instead of taking four lots of \\(2.7\\) litres.",
        "remediation": "Four lots make \\(10.8\\) litres."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Four parcels weigh \\(6.4\\) kg, \\(7.6\\) kg, \\(7.4\\) kg and \\(8.2\\) kg. Which parcel rounds to \\(7\\) whole kilograms?",
    "options": [
      {
        "text": "\\(7.4\\) kilograms",
        "correct": true,
        "feedback": "Correct. The digit after the point is \\(4\\), which is less than \\(5\\), so \\(7.4\\) kg rounds down to \\(7\\) whole kilograms."
      },
      {
        "text": "\\(6.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6.4\\) kilograms. Rounded every mass up to the next whole kilogram, which lifts \\(6.4\\) kg to \\(7\\) kg. Four tenths is under a half, so \\(6.4\\) kg rounds down to \\(6\\) kg.",
        "misconceptionId": "G4-ROUND:w3-B"
      },
      {
        "text": "\\(7.6\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(7.6\\) kilograms. Kept the whole kilograms standing in front of the point and threw the rest away, so \\(7.6\\) kg looked like \\(7\\) kg. Six tenths is more than a half, so \\(7.6\\) kg rounds up to \\(8\\) kg.",
        "misconceptionId": "G4-DECROUND:w3-C"
      },
      {
        "text": "\\(8.2\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(8.2\\) kilograms. Took a mass down by a whole kilogram whenever the digit after the point is under \\(5\\), so \\(8.2\\) kg became \\(7\\) kg. Rounding down means keeping the \\(8\\) that is already there, so \\(8.2\\) kg rounds to \\(8\\) kg.",
        "misconceptionId": "G4-DECROUND:w3-D"
      }
    ],
    "retryHint": "Round each mass to the nearest whole kilogram in turn until one of them gives \\(7\\).",
    "backward": "Rounding to the nearest ten, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:w3-B",
        "description": "Chose \\(6.4\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded every mass up to the next whole kilogram, which lifts \\(6.4\\) kg to \\(7\\) kg.",
        "remediation": "Four tenths is under a half, so \\(6.4\\) kg rounds down to \\(6\\) kg."
      },
      {
        "misconceptionId": "G4-DECROUND:w3-C",
        "description": "Chose \\(7.6\\) kilograms",
        "rootCause": "Rounded to the Wrong Whole Number — Kept the whole kilograms standing in front of the point and threw the rest away, so \\(7.6\\) kg looked like \\(7\\) kg.",
        "remediation": "Six tenths is more than a half, so \\(7.6\\) kg rounds up to \\(8\\) kg."
      },
      {
        "misconceptionId": "G4-DECROUND:w3-D",
        "description": "Chose \\(8.2\\) kilograms",
        "rootCause": "Rounded to the Wrong Whole Number — Took a mass down by a whole kilogram whenever the digit after the point is under \\(5\\), so \\(8.2\\) kg became \\(7\\) kg.",
        "remediation": "Rounding down means keeping the \\(8\\) that is already there, so \\(8.2\\) kg rounds to \\(8\\) kg."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A school garden is marked in \\(100\\) equal squares, and beans fill \\(70\\) of them. Which row describes the beans' part of the garden?",
    "options": [
      {
        "text": "\\(0.07\\), \\(\\frac{7}{100}\\) and \\(7\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.07\\), \\(\\frac{7}{100}\\) and \\(7\\%\\). Counted each row of ten squares as one square and so turned the \\(70\\) squares into \\(7\\) hundredths; \\(70\\) squares in \\(100\\) are \\(7\\) tenths.",
        "misconceptionId": "G4-RATIO:w4-A"
      },
      {
        "text": "\\(0.7\\), \\(\\frac{7}{10}\\) and \\(70\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(70\\) of the \\(100\\) squares is \\(\\frac{70}{100}\\), which is \\(\\frac{7}{10}\\), and \\(7\\) tenths is \\(0.7\\) and \\(70\\%\\)."
      },
      {
        "text": "\\(0.3\\), \\(\\frac{3}{10}\\) and \\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.3\\), \\(\\frac{3}{10}\\) and \\(30\\%\\). Gave the \\(30\\) squares that have no beans, written in all three forms; the beans fill the other \\(70\\) squares.",
        "misconceptionId": "G4-PERCENT:w4-C"
      },
      {
        "text": "\\(0.7\\), \\(\\frac{7}{10}\\) and \\(7\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.7\\), \\(\\frac{7}{10}\\) and \\(7\\%\\). Wrote the numerator \\(7\\) with a percent sign after changing the \\(70\\) squares into \\(0.7\\) and \\(\\frac{7}{10}\\) correctly; \\(7\\) tenths is \\(70\\) hundredths.",
        "misconceptionId": "G4-PERCENT:w4-D"
      }
    ],
    "retryHint": "Write the beans' squares as a fraction out of \\(100\\) first, then say how many tenths that is.",
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:w4-A",
        "description": "Chose \\(0.07\\), \\(\\frac{7}{100}\\) and \\(7\\%\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Counted each row of ten squares as one square and so turned the \\(70\\) squares into \\(7\\) hundredths; \\(70\\) squares in \\(100\\) are \\(7\\) tenths.",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G4-PERCENT:w4-C",
        "description": "Chose \\(0.3\\), \\(\\frac{3}{10}\\) and \\(30\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the \\(30\\) squares that have no beans, written in all three forms; the beans fill the other \\(70\\) squares.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:w4-D",
        "description": "Chose \\(0.7\\), \\(\\frac{7}{10}\\) and \\(7\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote the numerator \\(7\\) with a percent sign after changing the \\(70\\) squares into \\(0.7\\) and \\(\\frac{7}{10}\\) correctly; \\(7\\) tenths is \\(70\\) hundredths.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "One plank is \\(3.2\\) metres long and another is \\(2.6\\) metres long. How much longer is the first plank?",
    "options": [
      {
        "text": "\\(0.4\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.4\\) metres. Counted on from \\(2.6\\) to \\(3\\) and stopped at the whole metre, leaving out the last \\(0.2\\) that reaches \\(3.2\\).",
        "misconceptionId": "G4-DECALIGN:w5-A"
      },
      {
        "text": "\\(0.42\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.42\\) metres. Counted both jumps, \\(0.4\\) and then \\(0.2\\), but joined them as \\(4\\) tenths and \\(2\\) hundredths instead of adding them into \\(6\\) tenths.",
        "misconceptionId": "G4-DECPLACE:w5-B"
      },
      {
        "text": "\\(0.6\\) metres",
        "correct": true,
        "feedback": "Correct. Count on from \\(2.6\\), where \\(0.4\\) reaches \\(3\\) and \\(0.2\\) more reaches \\(3.2\\), so the first plank is \\(0.4 + 0.2 = 0.6\\) metres longer."
      },
      {
        "text": "\\(1.4\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.4\\) metres. Took the smaller digit from the larger in each column, \\(6 − 2 = 4\\) tenths and \\(3 − 2 = 1\\) whole, in place of exchanging a whole metre.",
        "misconceptionId": "G4-BORROW:w5-D"
      }
    ],
    "retryHint": "Count on from \\(2.6\\) to the next whole metre first, then carry on to \\(3.2\\) and add your two jumps.",
    "backward": "The number line, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:w5-A",
        "description": "Chose \\(0.4\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Counted on from \\(2.6\\) to \\(3\\) and stopped at the whole metre, leaving out the last \\(0.2\\) that reaches \\(3.2\\).",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECPLACE:w5-B",
        "description": "Chose \\(0.42\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted both jumps, \\(0.4\\) and then \\(0.2\\), but joined them as \\(4\\) tenths and \\(2\\) hundredths instead of adding them into \\(6\\) tenths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-BORROW:w5-D",
        "description": "Chose \\(1.4\\) metres",
        "rootCause": "Borrowing Error in Subtraction — Took the smaller digit from the larger in each column, \\(6 − 2 = 4\\) tenths and \\(3 − 2 = 1\\) whole, in place of exchanging a whole metre.",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A tin is \\(0.4\\) full. Another is \\(4\\%\\) full. A third is \\(\\frac{2}{5}\\) full. Which two hold the same amount?",
    "options": [
      {
        "text": "The \\(0.4\\) tin and the \\(4\\%\\) tin",
        "correct": false,
        "feedback": "Chose the \\(0.4\\) tin and the \\(4\\%\\) tin. Read \\(0.4\\) as \\(4\\%\\), matching the single digit \\(4\\) in each, instead of as \\(40\\%\\). \\(0.4\\) is \\(40\\) hundredths, ten times as much as \\(4\\%\\).",
        "misconceptionId": "G4-PERCENT:w6-A"
      },
      {
        "text": "The \\(4\\%\\) tin and the \\(\\frac{2}{5}\\) tin",
        "correct": false,
        "feedback": "Chose the \\(4\\%\\) tin and the \\(\\frac{2}{5}\\) tin. Used the denominator \\(5\\) as the percentage, calling \\(\\frac{2}{5}\\) \\(5\\%\\), then paired it with the nearby \\(4\\%\\) tin. \\(\\frac{2}{5}\\) is \\(40\\) hundredths.",
        "misconceptionId": "G4-PERCENT:w6-B"
      },
      {
        "text": "All three hold the same amount",
        "correct": false,
        "feedback": "Chose all three. Read \\(4\\%\\) as \\(4\\) tenths and \\(\\frac{2}{5}\\) as \\(4\\) tenths too, so every tin looked like \\(0.4\\). Only the \\(0.4\\) tin and the \\(\\frac{2}{5}\\) tin are \\(40\\) hundredths; \\(4\\%\\) is \\(4\\) hundredths.",
        "misconceptionId": "G4-PERCENT:w6-C"
      },
      {
        "text": "The \\(0.4\\) tin and the \\(\\frac{2}{5}\\) tin",
        "correct": true,
        "feedback": "Correct. \\(0.4\\) is \\(40\\) hundredths and \\(\\frac{2}{5}\\) is also \\(40\\) hundredths, while \\(4\\%\\) is only \\(4\\) hundredths."
      }
    ],
    "retryHint": "Write each of the three amounts as hundredths of a tin, then look for the pair that matches.",
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:w6-A",
        "description": "Chose The \\(0.4\\) tin and the \\(4\\%\\) tin",
        "rootCause": "Percentage Read as a Plain Number — Read \\(0.4\\) as \\(4\\%\\), matching the single digit \\(4\\) in each, instead of as \\(40\\%\\).",
        "remediation": "\\(0.4\\) is \\(40\\) hundredths, ten times as much as \\(4\\%\\)."
      },
      {
        "misconceptionId": "G4-PERCENT:w6-B",
        "description": "Chose The \\(4\\%\\) tin and the \\(\\frac{2}{5}\\) tin",
        "rootCause": "Percentage Read as a Plain Number — Used the denominator \\(5\\) as the percentage, calling \\(\\frac{2}{5}\\) \\(5\\%\\), then paired it with the nearby \\(4\\%\\) tin.",
        "remediation": "\\(\\frac{2}{5}\\) is \\(40\\) hundredths."
      },
      {
        "misconceptionId": "G4-PERCENT:w6-C",
        "description": "Chose All three hold the same amount",
        "rootCause": "Percentage Read as a Plain Number — Read \\(4\\%\\) as \\(4\\) tenths and \\(\\frac{2}{5}\\) as \\(4\\) tenths too, so every tin looked like \\(0.4\\).",
        "remediation": "Only the \\(0.4\\) tin and the \\(\\frac{2}{5}\\) tin are \\(40\\) hundredths; \\(4\\%\\) is \\(4\\) hundredths."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Latha weighs two bags of rice, \\(1.6\\) kg and \\(0.9\\) kg, and a bag of dal, \\(2.45\\) kg. What is the total mass?",
    "options": [
      {
        "text": "\\(4.95\\) kilograms",
        "correct": true,
        "feedback": "Correct. Add the rice first, \\(1.6 + 0.9 = 2.5\\), then the dal, \\(2.5 + 2.45 = 4.95\\) kilograms."
      },
      {
        "text": "\\(4.14\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(4.14\\) kilograms. Read the second rice bag as \\(0.09\\) kg, nine hundredths where nine tenths belong, so \\(1.6 + 0.09 + 2.45\\) was added.",
        "misconceptionId": "G4-DECALIGN:w7-B"
      },
      {
        "text": "\\(4.05\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(4.05\\) kilograms. Added the dal to the first bag of rice only, \\(1.6 + 2.45\\), and left the \\(0.9\\) kg bag out of the weighing.",
        "misconceptionId": "G4-INCOMPLETE:w7-C"
      },
      {
        "text": "\\(5.0\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(5.0\\) kilograms. Rounded the dal up to \\(2.5\\) kg before adding, so the total came out \\(5\\) hundredths of a kilogram above the true mass.",
        "misconceptionId": "G4-ROUND:w7-D"
      }
    ],
    "retryHint": "Add the two rice bags first, then add the dal, keeping all three points in one column.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:w7-B",
        "description": "Chose \\(4.14\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Read the second rice bag as \\(0.09\\) kg, nine hundredths where nine tenths belong, so \\(1.6 + 0.09 + 2.45\\) was added.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w7-C",
        "description": "Chose \\(4.05\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the dal to the first bag of rice only, \\(1.6 + 2.45\\), and left the \\(0.9\\) kg bag out of the weighing.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-ROUND:w7-D",
        "description": "Chose \\(5.0\\) kilograms",
        "rootCause": "Rounding or Significant Figures Error — Rounded the dal up to \\(2.5\\) kg before adding, so the total came out \\(5\\) hundredths of a kilogram above the true mass.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Each nursery bed needs \\(9\\) saplings. Asha plants \\(4\\) beds from her \\(56\\) saplings. She gives away \\(25\\%\\) of the rest. How many is that?",
    "options": [
      {
        "text": "\\(14\\) saplings",
        "correct": false,
        "feedback": "Chose \\(14\\) saplings. Took \\(25\\%\\) of the whole \\(56\\) saplings instead of \\(25\\%\\) of the \\(20\\) that are left after planting. A quarter of \\(20\\) is \\(5\\) saplings.",
        "misconceptionId": "G4-PERCENT:w8-A"
      },
      {
        "text": "\\(5\\) saplings",
        "correct": true,
        "feedback": "Correct. The \\(4\\) beds take \\(9 × 4 = 36\\) saplings, leaving \\(56 − 36 = 20\\). A quarter of \\(20\\) is \\(5\\) saplings."
      },
      {
        "text": "\\(15\\) saplings",
        "correct": false,
        "feedback": "Chose \\(15\\) saplings. Worked out the three quarters she keeps rather than the quarter she gives away. The quarter given away is \\(5\\) saplings.",
        "misconceptionId": "G4-WRONGQ:w8-C"
      },
      {
        "text": "\\(20\\) saplings",
        "correct": false,
        "feedback": "Chose \\(20\\) saplings. Subtracted the \\(36\\) planted from \\(56\\) and offered the whole remainder as the gift, with the \\(25\\%\\) step still to do. A quarter of \\(20\\) is \\(5\\) saplings.",
        "misconceptionId": "G4-PERCENT:w8-D"
      }
    ],
    "retryHint": "Work out how many saplings are left once the beds are planted, then find a quarter of that number.",
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:w8-A",
        "description": "Chose \\(14\\) saplings",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) of the whole \\(56\\) saplings instead of \\(25\\%\\) of the \\(20\\) that are left after planting.",
        "remediation": "A quarter of \\(20\\) is \\(5\\) saplings."
      },
      {
        "misconceptionId": "G4-WRONGQ:w8-C",
        "description": "Chose \\(15\\) saplings",
        "rootCause": "Wrong Value Reported — Worked out the three quarters she keeps rather than the quarter she gives away.",
        "remediation": "The quarter given away is \\(5\\) saplings."
      },
      {
        "misconceptionId": "G4-PERCENT:w8-D",
        "description": "Chose \\(20\\) saplings",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the \\(36\\) planted from \\(56\\) and offered the whole remainder as the gift, with the \\(25\\%\\) step still to do.",
        "remediation": "A quarter of \\(20\\) is \\(5\\) saplings."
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
    "question": "Monday's rain-gauge card reads \\(3.05\\) millimetres. On Tuesday's card the \\(5\\) is worth ten times as much, the \\(3\\) unchanged. What does Tuesday read?",
    "options": [
      {
        "text": "\\(3.55\\) millimetres of rain",
        "correct": false,
        "feedback": "Chose \\(3.55\\) millimetres of rain. Wrote a \\(5\\) into the tenths column and left the old \\(5\\) standing in the hundredths column, counting it twice.",
        "misconceptionId": "G4-HALFDOUBLE:d1-A"
      },
      {
        "text": "\\(3.5\\) millimetres of rain",
        "correct": true,
        "feedback": "Correct. The \\(5\\) is five hundredths; ten times five hundredths is five tenths, so with three whole millimetres Tuesday reads \\(3.5\\) millimetres of rain."
      },
      {
        "text": "\\(3.15\\) millimetres of rain",
        "correct": false,
        "feedback": "Chose \\(3.15\\) millimetres of rain. Added ten hundredths to Monday's reading instead of making the \\(5\\) worth ten times as much.",
        "misconceptionId": "G4-DECPLACE:d1-C"
      },
      {
        "text": "\\(30.5\\) millimetres of rain",
        "correct": false,
        "feedback": "Chose \\(30.5\\) millimetres of rain. Moved every digit one column to the left, which makes the whole reading ten times bigger, not just the \\(5\\).",
        "misconceptionId": "G4-SHIFT10:d1-D"
      }
    ],
    "backward": "Multiplying and dividing by \\(10\\), from Chapter 1.) (fw: in Chapter 11 a value like this is read off a graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d1-A",
        "description": "Chose \\(3.55\\) millimetres of rain",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Wrote a \\(5\\) into the tenths column and left the old \\(5\\) standing in the hundredths column, counting it twice.",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G4-DECPLACE:d1-C",
        "description": "Chose \\(3.15\\) millimetres of rain",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Added ten hundredths to Monday's reading instead of making the \\(5\\) worth ten times as much.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-SHIFT10:d1-D",
        "description": "Chose \\(30.5\\) millimetres of rain",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved every digit one column to the left, which makes the whole reading ten times bigger, not just the \\(5\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A tailor shared \\(25.2\\) metres of thread equally between \\(7\\) cushion covers and wrote \\(3.6\\) metres for each. Which multiplication checks her answer?",
    "options": [
      {
        "text": "\\(3.6 × 7 = 25.2\\)",
        "correct": true,
        "feedback": "Correct. Multiplication undoes division, so \\(7\\) covers of \\(3.6\\) metres must give back the thread she started with: \\(3.6 × 7 = 25.2\\)."
      },
      {
        "text": "\\(0.36 × 7 = 2.52\\)",
        "correct": false,
        "feedback": "Chose \\(0.36 × 7 = 2.52\\). Slid the digits of \\(3.6\\) one place to the right before multiplying, which checks a share of \\(0.36\\) metres. Her share is \\(3.6\\) metres, so the check is \\(3.6 × 7 = 25.2\\).",
        "misconceptionId": "G4-SHIFT10:d2-B"
      },
      {
        "text": "\\(25.2 × 3.6 = 90.72\\)",
        "correct": false,
        "feedback": "Chose \\(25.2 × 3.6 = 90.72\\). Multiplied the two lengths together, pairing the whole thread with one cover's share instead of pairing the share with the \\(7\\) covers. The check is \\(3.6 × 7 = 25.2\\).",
        "misconceptionId": "G4-WRONGOP:d2-C"
      },
      {
        "text": "\\(36 × 7 = 252\\)",
        "correct": false,
        "feedback": "Chose \\(36 × 7 = 252\\). Dropped the point from \\(3.6\\) and multiplied whole numbers, which checks a share of \\(36\\) metres. One cover has \\(3.6\\) metres, so \\(3.6 × 7 = 25.2\\) is the check.",
        "misconceptionId": "G4-DECPLACE:d2-D"
      }
    ],
    "backward": "Checking by the inverse, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SHIFT10:d2-B",
        "description": "Chose \\(0.36 × 7 = 2.52\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Slid the digits of \\(3.6\\) one place to the right before multiplying, which checks a share of \\(0.36\\) metres.",
        "remediation": "Her share is \\(3.6\\) metres, so the check is \\(3.6 × 7 = 25.2\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d2-C",
        "description": "Chose \\(25.2 × 3.6 = 90.72\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the two lengths together, pairing the whole thread with one cover's share instead of pairing the share with the \\(7\\) covers.",
        "remediation": "The check is \\(3.6 × 7 = 25.2\\)."
      },
      {
        "misconceptionId": "G4-DECPLACE:d2-D",
        "description": "Chose \\(36 × 7 = 252\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Dropped the point from \\(3.6\\) and multiplied whole numbers, which checks a share of \\(36\\) metres.",
        "remediation": "One cover has \\(3.6\\) metres, so \\(3.6 × 7 = 25.2\\) is the check."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "A parcel weighs \\(7.5\\) kg. The post office rounds every mass to the nearest whole kilogram. What mass is charged, and why?",
    "options": [
      {
        "text": "\\(7\\) kilograms, because \\(7.5\\) kg is closer to \\(7\\) kg than to \\(8\\) kg.",
        "correct": false,
        "feedback": "Chose \\(7\\) kilograms with the nearer-to-\\(7\\) reason. Measured the gap down to the whole number in front of the point and called it the shorter one. The gaps are equal, \\(5\\) tenths each way, so nearness cannot decide and the halfway rule sends it up to \\(8\\) kg.",
        "misconceptionId": "G4-DECCOMPARE:d3-A"
      },
      {
        "text": "\\(7\\) kilograms, because a mass is rounded up only when the digit after the point is more than \\(5\\).",
        "correct": false,
        "feedback": "Chose \\(7\\) kilograms with the more-than-\\(5\\) reason. Applied a rule that rounds up only above \\(5\\) tenths, which leaves the exact half going down. The rule is \\(5\\) tenths or more goes up, so \\(7.5\\) kg is charged as \\(8\\) kg.",
        "misconceptionId": "G4-ROUND:d3-B"
      },
      {
        "text": "\\(8\\) kilograms, because any mass above \\(7\\) kg is charged as \\(8\\) kg.",
        "correct": false,
        "feedback": "Chose \\(8\\) kilograms with the above-\\(7\\) reason. Sent every mass past \\(7\\) kg up to the next whole kilogram, which would also charge \\(7.2\\) kg as \\(8\\) kg. Only masses of \\(7.5\\) kg or more are charged as \\(8\\) kg.",
        "misconceptionId": "G4-DECROUND:d3-C"
      },
      {
        "text": "\\(8\\) kilograms, because \\(7.5\\) kg sits exactly halfway and a halfway mass is rounded up.",
        "correct": true,
        "feedback": "Correct. \\(7.5\\) kg lies exactly halfway between \\(7\\) kg and \\(8\\) kg, and a halfway mass is rounded up, so \\(8\\) kg is charged."
      }
    ],
    "backward": "Rounding to the nearest ten, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d3-A",
        "description": "Chose \\(7\\) kilograms, because \\(7.5\\) kg is closer to \\(7\\) kg than to \\(8\\) kg.",
        "rootCause": "Decimals Compared as Whole Numbers — Measured the gap down to the whole number in front of the point and called it the shorter one.",
        "remediation": "The gaps are equal, \\(5\\) tenths each way, so nearness cannot decide and the halfway rule sends it up to \\(8\\) kg."
      },
      {
        "misconceptionId": "G4-ROUND:d3-B",
        "description": "Chose \\(7\\) kilograms, because a mass is rounded up only when the digit after the point is more than \\(5\\).",
        "rootCause": "Rounding or Significant Figures Error — Applied a rule that rounds up only above \\(5\\) tenths, which leaves the exact half going down.",
        "remediation": "The rule is \\(5\\) tenths or more goes up, so \\(7.5\\) kg is charged as \\(8\\) kg."
      },
      {
        "misconceptionId": "G4-DECROUND:d3-C",
        "description": "Chose \\(8\\) kilograms, because any mass above \\(7\\) kg is charged as \\(8\\) kg.",
        "rootCause": "Rounded to the Wrong Whole Number — Sent every mass past \\(7\\) kg up to the next whole kilogram, which would also charge \\(7.2\\) kg as \\(8\\) kg.",
        "remediation": "Only masses of \\(7.5\\) kg or more are charged as \\(8\\) kg."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "\\(20\\%\\) of the books on a library shelf are atlases, and the shelf holds \\(15\\) atlases. How many books are on the shelf?",
    "options": [
      {
        "text": "\\(35\\) books",
        "correct": false,
        "feedback": "Chose \\(35\\) books. Added the \\(20\\) of \\(20\\%\\) to the \\(15\\) atlases; the \\(20\\%\\) says the atlases are one fifth of the shelf, so five fifths have to be built up.",
        "misconceptionId": "G4-PERCENT:d4-A"
      },
      {
        "text": "\\(150\\) books",
        "correct": false,
        "feedback": "Chose \\(150\\) books. Read \\(20\\%\\) as a tenth and multiplied the \\(15\\) atlases by \\(10\\); \\(20\\%\\) is \\(20\\) in every \\(100\\), which is one fifth.",
        "misconceptionId": "G4-PERCENT:d4-B"
      },
      {
        "text": "\\(75\\) books",
        "correct": true,
        "feedback": "Correct. \\(20\\%\\) is \\(20\\) in every \\(100\\), which is one fifth, so the \\(15\\) atlases are a fifth of the shelf and the shelf holds \\(5 × 15 = 75\\) books."
      },
      {
        "text": "\\(60\\) books",
        "correct": false,
        "feedback": "Chose \\(60\\) books. Multiplied the \\(15\\) atlases by \\(4\\) to count the four fifths that are not atlases and gave that as the whole shelf; all five fifths make the shelf.",
        "misconceptionId": "G4-COUNT:d4-D"
      }
    ],
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d4-A",
        "description": "Chose \\(35\\) books",
        "rootCause": "Percentage Read as a Plain Number — Added the \\(20\\) of \\(20\\%\\) to the \\(15\\) atlases; the \\(20\\%\\) says the atlases are one fifth of the shelf, so five fifths have to be built up.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d4-B",
        "description": "Chose \\(150\\) books",
        "rootCause": "Percentage Read as a Plain Number — Read \\(20\\%\\) as a tenth and multiplied the \\(15\\) atlases by \\(10\\); \\(20\\%\\) is \\(20\\) in every \\(100\\), which is one fifth.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-COUNT:d4-D",
        "description": "Chose \\(60\\) books",
        "rootCause": "Counting Off-By-One — Multiplied the \\(15\\) atlases by \\(4\\) to count the four fifths that are not atlases and gave that as the whole shelf; all five fifths make the shelf.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Hema's bag takes \\(3\\) kg. She puts in \\(1.35\\) kg of rice and \\(0.8\\) kg of dal, then removes \\(0.45\\) kg. How much more fits?",
    "options": [
      {
        "text": "\\(0.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(0.4\\) kilograms. Added the \\(0.45\\) kg instead of removing it, putting \\(2.6\\) kg in the bag, so the space came out as \\(3 − 2.6\\).",
        "misconceptionId": "G4-WRONGOP:d5-A"
      },
      {
        "text": "\\(0.85\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(0.85\\) kilograms. Added the rice and the dal to make \\(2.15\\) kg and measured the space from there, so the \\(0.45\\) kg taken back out was never credited.",
        "misconceptionId": "G4-INCOMPLETE:d5-B"
      },
      {
        "text": "\\(1.3\\) kilograms",
        "correct": true,
        "feedback": "Correct. \\(1.35 + 0.8 = 2.15\\), then \\(2.15 − 0.45 = 1.7\\) kg is in the bag, so \\(3 − 1.7 = 1.3\\) kilograms more fits."
      },
      {
        "text": "\\(1.25\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.25\\) kilograms. Took away only \\(0.4\\) kg of the \\(0.45\\) kg removed, leaving \\(1.75\\) kg in the bag instead of \\(1.7\\) kg.",
        "misconceptionId": "G4-DECALIGN:d5-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "In Chapter 7 a reading like this is converted into grams.",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d5-A",
        "description": "Chose \\(0.4\\) kilograms",
        "rootCause": "Wrong Operation Substituted — Added the \\(0.45\\) kg instead of removing it, putting \\(2.6\\) kg in the bag, so the space came out as \\(3 − 2.6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d5-B",
        "description": "Chose \\(0.85\\) kilograms",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the rice and the dal to make \\(2.15\\) kg and measured the space from there, so the \\(0.45\\) kg taken back out was never credited.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-DECALIGN:d5-D",
        "description": "Chose \\(1.25\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Took away only \\(0.4\\) kg of the \\(0.45\\) kg removed, leaving \\(1.75\\) kg in the bag instead of \\(1.7\\) kg.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "For \\(6\\) guests upma takes \\(3\\) cups of rava and \\(12\\) cashews. Latha has \\(8\\) cups and \\(28\\) cashews for \\(15\\) guests. Which runs short?",
    "options": [
      {
        "text": "The cashews, by \\(2\\) cashews",
        "correct": true,
        "feedback": "Correct. \\(15\\) guests is \\(2.5\\) times \\(6\\) guests, so she needs \\(7.5\\) cups of rava and \\(30\\) cashews. The \\(8\\) cups are enough; the cashews are \\(2\\) short."
      },
      {
        "text": "Neither runs short",
        "correct": false,
        "feedback": "Chose neither. Doubled both amounts, reading \\(15\\) guests as twice \\(6\\) guests, which asks for \\(6\\) cups and \\(24\\) cashews and fits the store. The factor is \\(2.5\\), so \\(30\\) cashews are wanted and only \\(28\\) are there.",
        "misconceptionId": "G4-RATIO:d6-B"
      },
      {
        "text": "The rava, by \\(4\\) cups",
        "correct": false,
        "feedback": "Chose the rava. Added \\(9\\) to each amount because \\(15\\) guests is \\(9\\) more than \\(6\\) guests, which makes the rava \\(12\\) cups against the \\(8\\) she has. Scaling by \\(2.5\\) needs only \\(7.5\\) cups.",
        "misconceptionId": "G4-RATIO:d6-C"
      },
      {
        "text": "Both run short",
        "correct": false,
        "feedback": "Chose both. Rounded the factor \\(2.5\\) up to \\(3\\), asking for \\(9\\) cups and \\(36\\) cashews, so both looked short. At the true factor the rava fits and only the cashews fall \\(2\\) behind.",
        "misconceptionId": "G4-RATIO:d6-D"
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d6-B",
        "description": "Chose Neither runs short",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Doubled both amounts, reading \\(15\\) guests as twice \\(6\\) guests, which asks for \\(6\\) cups and \\(24\\) cashews and fits the store.",
        "remediation": "The factor is \\(2.5\\), so \\(30\\) cashews are wanted and only \\(28\\) are there."
      },
      {
        "misconceptionId": "G4-RATIO:d6-C",
        "description": "Chose The rava, by \\(4\\) cups",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(9\\) to each amount because \\(15\\) guests is \\(9\\) more than \\(6\\) guests, which makes the rava \\(12\\) cups against the \\(8\\) she has.",
        "remediation": "Scaling by \\(2.5\\) needs only \\(7.5\\) cups."
      },
      {
        "misconceptionId": "G4-RATIO:d6-D",
        "description": "Chose Both run short",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Rounded the factor \\(2.5\\) up to \\(3\\), asking for \\(9\\) cups and \\(36\\) cashews, so both looked short.",
        "remediation": "At the true factor the rava fits and only the cashews fall \\(2\\) behind."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A shop label reads \\(4.44\\) litres. Which statement about the three fours on the label is true?",
    "options": [
      {
        "text": "All three fours are worth the same, because the digit is the same.",
        "correct": false,
        "feedback": "Chose that all three fours are worth the same. Judged worth by the digit alone, but worth comes from the column: here \\(4\\) litres, \\(0.4\\) litres and \\(0.04\\) litres.",
        "misconceptionId": "G4-DECPLACE:d7-A"
      },
      {
        "text": "Each \\(4\\) is worth ten times the \\(4\\) on its right.",
        "correct": true,
        "feedback": "Correct. The fours fill the ones, tenths and hundredths columns, worth \\(4\\), \\(0.4\\) and \\(0.04\\) litres, and each column is ten times the one on its right."
      },
      {
        "text": "Each \\(4\\) is worth ten times the \\(4\\) on its left.",
        "correct": false,
        "feedback": "Chose that each \\(4\\) is worth ten times the \\(4\\) on its left. Read the columns as growing towards the right, which makes the last \\(4\\) the largest; columns grow towards the left.",
        "misconceptionId": "G4-DECPLACE:d7-C"
      },
      {
        "text": "Each \\(4\\) is worth one hundred times the \\(4\\) on its right.",
        "correct": false,
        "feedback": "Chose that each \\(4\\) is worth one hundred times the \\(4\\) on its right. Counted two column steps between neighbours, but ones, tenths and hundredths are one step apart.",
        "misconceptionId": "G4-DECPLACE:d7-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d7-A",
        "description": "Chose All three fours are worth the same, because the digit is the same.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Judged worth by the digit alone, but worth comes from the column: here \\(4\\) litres, \\(0.4\\) litres and \\(0.04\\) litres.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d7-C",
        "description": "Chose Each \\(4\\) is worth ten times the \\(4\\) on its left.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the columns as growing towards the right, which makes the last \\(4\\) the largest; columns grow towards the left.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d7-D",
        "description": "Chose Each \\(4\\) is worth one hundred times the \\(4\\) on its right.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted two column steps between neighbours, but ones, tenths and hundredths are one step apart.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "One brick weighs \\(2.4\\) kilograms. A row takes \\(8\\) bricks and the wall has \\(10\\) rows. What does the wall weigh?",
    "options": [
      {
        "text": "\\(19.2\\) kilograms of bricks",
        "correct": false,
        "feedback": "Chose \\(19.2\\) kilograms of bricks. Weighed one row of \\(8\\) bricks, \\(2.4 × 8 = 19.2\\), and stopped before the \\(10\\) rows. Ten rows weigh ten times as much: \\(192\\) kilograms.",
        "misconceptionId": "G4-RATIO:d8-A"
      },
      {
        "text": "\\(162\\) kilograms of bricks",
        "correct": false,
        "feedback": "Chose \\(162\\) kilograms of bricks. Multiplied \\(24\\) by \\(8\\) but left out the \\(3\\) tens carried from \\(32\\), so a row came to \\(16.2\\) kilograms and ten rows to \\(162\\). With the carry the wall weighs \\(192\\) kilograms.",
        "misconceptionId": "G4-RATIO:d8-B"
      },
      {
        "text": "\\(1920\\) kilograms of bricks",
        "correct": false,
        "feedback": "Chose \\(1920\\) kilograms of bricks. Moved the row's \\(19.2\\) kilograms two places to the left, multiplying by \\(100\\), which builds a hundred rows. Ten rows need one place: \\(192\\) kilograms.",
        "misconceptionId": "G4-RATIO:d8-C"
      },
      {
        "text": "\\(192\\) kilograms of bricks",
        "correct": true,
        "feedback": "Correct. One row weighs \\(2.4 × 8 = 19.2\\) kilograms, and for ten rows each digit moves one place to the left: \\(19.2 × 10 = 192\\)."
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.) (fw: in Chapter 7 a reading like this is converted into grams.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:d8-A",
        "description": "Chose \\(19.2\\) kilograms of bricks",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Weighed one row of \\(8\\) bricks, \\(2.4 × 8 = 19.2\\), and stopped before the \\(10\\) rows.",
        "remediation": "Ten rows weigh ten times as much: \\(192\\) kilograms."
      },
      {
        "misconceptionId": "G4-RATIO:d8-B",
        "description": "Chose \\(162\\) kilograms of bricks",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied \\(24\\) by \\(8\\) but left out the \\(3\\) tens carried from \\(32\\), so a row came to \\(16.2\\) kilograms and ten rows to \\(162\\).",
        "remediation": "With the carry the wall weighs \\(192\\) kilograms."
      },
      {
        "misconceptionId": "G4-RATIO:d8-C",
        "description": "Chose \\(1920\\) kilograms of bricks",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Moved the row's \\(19.2\\) kilograms two places to the left, multiplying by \\(100\\), which builds a hundred rows.",
        "remediation": "Ten rows need one place: \\(192\\) kilograms."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "The weather chart shows \\(9.45\\) mm, \\(8.25\\) mm, \\(9.5\\) mm and \\(9.6\\) mm of rain. Which reading rounds to \\(9\\) whole millimetres?",
    "options": [
      {
        "text": "\\(8.25\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(8.25\\) millimetres. Carried every reading up to the next whole millimetre whatever followed the point, so \\(8.25\\) mm became \\(9\\) mm. Two tenths and five hundredths is well under a half, so \\(8.25\\) mm rounds to \\(8\\) mm.",
        "misconceptionId": "G4-DECROUND:d9-A"
      },
      {
        "text": "\\(9.6\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(9.6\\) millimetres. Kept only the whole millimetres written before the point, so \\(9.6\\) mm was read as \\(9\\) mm. Six tenths is past the halfway mark, so \\(9.6\\) mm rounds up to \\(10\\) mm.",
        "misconceptionId": "G4-DECROUND:d9-B"
      },
      {
        "text": "\\(9.5\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(9.5\\) millimetres. Sent the halfway reading down to the smaller whole number, so \\(9.5\\) mm was taken to \\(9\\) mm. A reading exactly halfway rounds up, which makes \\(9.5\\) mm into \\(10\\) mm.",
        "misconceptionId": "G4-DECROUND:d9-C"
      },
      {
        "text": "\\(9.45\\) millimetres",
        "correct": true,
        "feedback": "Correct. \\(9.45\\) mm has \\(4\\) tenths, which is less than \\(5\\) tenths, so it rounds down to \\(9\\) whole millimetres."
      }
    ],
    "backward": "Rounding to the nearest ten, from Chapter 1.",
    "forward": "In Chapter 11 a value like this is read off a graph.",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECROUND:d9-A",
        "description": "Chose \\(8.25\\) millimetres",
        "rootCause": "Rounded to the Wrong Whole Number — Carried every reading up to the next whole millimetre whatever followed the point, so \\(8.25\\) mm became \\(9\\) mm.",
        "remediation": "Two tenths and five hundredths is well under a half, so \\(8.25\\) mm rounds to \\(8\\) mm."
      },
      {
        "misconceptionId": "G4-DECROUND:d9-B",
        "description": "Chose \\(9.6\\) millimetres",
        "rootCause": "Rounded to the Wrong Whole Number — Kept only the whole millimetres written before the point, so \\(9.6\\) mm was read as \\(9\\) mm.",
        "remediation": "Six tenths is past the halfway mark, so \\(9.6\\) mm rounds up to \\(10\\) mm."
      },
      {
        "misconceptionId": "G4-DECROUND:d9-C",
        "description": "Chose \\(9.5\\) millimetres",
        "rootCause": "Rounded to the Wrong Whole Number — Sent the halfway reading down to the smaller whole number, so \\(9.5\\) mm was taken to \\(9\\) mm.",
        "remediation": "A reading exactly halfway rounds up, which makes \\(9.5\\) mm into \\(10\\) mm."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A stall's record shows that \\(0.6\\) of one day's takings came before noon. Which fraction and percentage describe the same part?",
    "options": [
      {
        "text": "\\(\\frac{6}{10}\\) and \\(6\\%\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{10}\\) and \\(6\\%\\). Kept the fraction as six tenths but wrote its numerator \\(6\\) with a percent sign; six tenths is \\(60\\) parts in every hundred.",
        "misconceptionId": "G4-PERCENT:d10-A"
      },
      {
        "text": "\\(\\frac{6}{100}\\) and \\(6\\%\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{6}{100}\\) and \\(6\\%\\). Put the \\(6\\) in the hundredths place because a percentage counts hundredths, which gives six hundredths; \\(0.6\\) is six tenths.",
        "misconceptionId": "G4-PERCENT:d10-B"
      },
      {
        "text": "\\(\\frac{6}{10}\\) and \\(60\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(0.6\\) is \\(6\\) tenths, so \\(\\frac{6}{10}\\), and \\(6\\) tenths is \\(60\\) hundredths, so \\(60\\%\\)."
      },
      {
        "text": "\\(\\frac{4}{10}\\) and \\(40\\%\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{10}\\) and \\(40\\%\\). Gave the part of the takings that came after noon; the \\(0.6\\) in the record is the part that came before noon.",
        "misconceptionId": "G4-PERCENT:d10-D"
      }
    ],
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d10-A",
        "description": "Chose \\(\\frac{6}{10}\\) and \\(6\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Kept the fraction as six tenths but wrote its numerator \\(6\\) with a percent sign; six tenths is \\(60\\) parts in every hundred.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d10-B",
        "description": "Chose \\(\\frac{6}{100}\\) and \\(6\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Put the \\(6\\) in the hundredths place because a percentage counts hundredths, which gives six hundredths; \\(0.6\\) is six tenths.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d10-D",
        "description": "Chose \\(\\frac{4}{10}\\) and \\(40\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the part of the takings that came after noon; the \\(0.6\\) in the record is the part that came before noon.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "The rice bags weigh \\(1.6\\) kg and \\(2.45\\) kg, the dal bags \\(1.75\\) kg and \\(1.5\\) kg. How much heavier is all the rice?",
    "options": [
      {
        "text": "\\(0.8\\) kilograms",
        "correct": true,
        "feedback": "Correct. Rice: \\(1.6 + 2.45 = 4.05\\). Dal: \\(1.75 + 1.5 = 3.25\\). The rice is \\(4.05 − 3.25 = 0.8\\) kilograms heavier."
      },
      {
        "text": "\\(0.7\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(0.7\\) kilograms. Compared the heaviest rice bag with the heaviest dal bag, \\(2.45 − 1.75\\), rather than comparing the two totals.",
        "misconceptionId": "G4-WRONGQ:d11-B"
      },
      {
        "text": "\\(1.2\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.2\\) kilograms. Subtracted \\(3.25\\) from \\(4.05\\) by taking the smaller tenths digit from the larger, \\(2 − 0 = 2\\), with no exchange of a whole kilogram.",
        "misconceptionId": "G4-DECPLACE:d11-C"
      },
      {
        "text": "\\(1.25\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.25\\) kilograms. Added the second dal bag as \\(1.05\\) kg, its \\(5\\) read as hundredths, so the dal weighed \\(2.8\\) kg and the gap looked wider.",
        "misconceptionId": "G4-DECALIGN:d11-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:d11-B",
        "description": "Chose \\(0.7\\) kilograms",
        "rootCause": "Wrong Value Reported — Compared the heaviest rice bag with the heaviest dal bag, \\(2.45 − 1.75\\), rather than comparing the two totals.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G4-DECPLACE:d11-C",
        "description": "Chose \\(1.2\\) kilograms",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Subtracted \\(3.25\\) from \\(4.05\\) by taking the smaller tenths digit from the larger, \\(2 − 0 = 2\\), with no exchange of a whole kilogram.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECALIGN:d11-D",
        "description": "Chose \\(1.25\\) kilograms",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added the second dal bag as \\(1.05\\) kg, its \\(5\\) read as hundredths, so the dal weighed \\(2.8\\) kg and the gap looked wider.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "Three paint tins are left \\(0.6\\) full, \\(50\\%\\) full and \\(\\frac{7}{10}\\) full. Which order puts them from least full to most full?",
    "options": [
      {
        "text": "\\(0.6\\), \\(50\\%\\), \\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(0.6\\), \\(50\\%\\), \\(\\frac{7}{10}\\). Read \\(0.6\\) as \\(6\\) hundredths, which sits below \\(50\\) hundredths, so that tin was put first. \\(0.6\\) is \\(60\\) hundredths, between \\(50\\%\\) and \\(\\frac{7}{10}\\).",
        "misconceptionId": "G4-DECPLACE:d12-A"
      },
      {
        "text": "\\(50\\%\\), \\(0.6\\), \\(\\frac{7}{10}\\)",
        "correct": true,
        "feedback": "Correct. \\(0.6\\) is \\(60\\) hundredths and \\(\\frac{7}{10}\\) is \\(70\\) hundredths, so \\(50\\%\\) comes first, then \\(0.6\\), then \\(\\frac{7}{10}\\)."
      },
      {
        "text": "\\(0.6\\), \\(\\frac{7}{10}\\), \\(50\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.6\\), \\(\\frac{7}{10}\\), \\(50\\%\\). Put \\(50\\%\\) last because \\(50\\) is the largest numeral printed on the three tins. \\(50\\%\\) is \\(50\\) hundredths, the smallest of the three amounts.",
        "misconceptionId": "G4-PERCENT:d12-C"
      },
      {
        "text": "\\(\\frac{7}{10}\\), \\(50\\%\\), \\(0.6\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\), \\(50\\%\\), \\(0.6\\). Read \\(\\frac{7}{10}\\) as \\(7\\%\\), which dropped it below \\(50\\%\\), and left \\(0.6\\) at the top as \\(60\\%\\). \\(\\frac{7}{10}\\) is \\(70\\) hundredths, so it is the fullest tin.",
        "misconceptionId": "G4-PERCENT:d12-D"
      }
    ],
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d12-A",
        "description": "Chose \\(0.6\\), \\(50\\%\\), \\(\\frac{7}{10}\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(0.6\\) as \\(6\\) hundredths, which sits below \\(50\\) hundredths, so that tin was put first.",
        "remediation": "\\(0.6\\) is \\(60\\) hundredths, between \\(50\\%\\) and \\(\\frac{7}{10}\\)."
      },
      {
        "misconceptionId": "G4-PERCENT:d12-C",
        "description": "Chose \\(0.6\\), \\(\\frac{7}{10}\\), \\(50\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Put \\(50\\%\\) last because \\(50\\) is the largest numeral printed on the three tins.",
        "remediation": "\\(50\\%\\) is \\(50\\) hundredths, the smallest of the three amounts."
      },
      {
        "misconceptionId": "G4-PERCENT:d12-D",
        "description": "Chose \\(\\frac{7}{10}\\), \\(50\\%\\), \\(0.6\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(\\frac{7}{10}\\) as \\(7\\%\\), which dropped it below \\(50\\%\\), and left \\(0.6\\) at the top as \\(60\\%\\).",
        "remediation": "\\(\\frac{7}{10}\\) is \\(70\\) hundredths, so it is the fullest tin."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A seed packet's mass has \\(4\\) in the tenths place and \\(7\\) in the hundredths place, and is under \\(1\\) gram. What is it?",
    "options": [
      {
        "text": "\\(0.07\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(0.07\\) grams of seeds. Filled the hundredths column with the \\(7\\) and left a zero in the tenths column, so the four tenths were never written.",
        "misconceptionId": "G4-DECPLACE:d13-A"
      },
      {
        "text": "\\(0.74\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(0.74\\) grams of seeds. Exchanged the two clues, setting the \\(7\\) in the tenths column and the \\(4\\) in the hundredths column.",
        "misconceptionId": "G4-DECPLACE:d13-B"
      },
      {
        "text": "\\(0.47\\) grams of seeds",
        "correct": true,
        "feedback": "Correct. Under one gram puts a zero in the ones column, the \\(4\\) goes into the tenths column and the \\(7\\) into the hundredths: \\(0.47\\) grams of seeds."
      },
      {
        "text": "\\(0.4\\) grams of seeds",
        "correct": false,
        "feedback": "Chose \\(0.4\\) grams of seeds. Stopped at the tenths clue and left the hundredths column unfilled, so the \\(7\\) never reached the packet.",
        "misconceptionId": "G4-DECPLACE:d13-D"
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d13-A",
        "description": "Chose \\(0.07\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Filled the hundredths column with the \\(7\\) and left a zero in the tenths column, so the four tenths were never written.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d13-B",
        "description": "Chose \\(0.74\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Exchanged the two clues, setting the \\(7\\) in the tenths column and the \\(4\\) in the hundredths column.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d13-D",
        "description": "Chose \\(0.4\\) grams of seeds",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Stopped at the tenths clue and left the hundredths column unfilled, so the \\(7\\) never reached the packet.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "The drum fills \\(4\\) bottles, each holding \\(2.9\\) litres. The stall sells half this juice before noon. How much does it sell?",
    "options": [
      {
        "text": "\\(5.3\\) litres",
        "correct": false,
        "feedback": "Chose \\(5.3\\) litres. Halved the \\(11.6\\) litres by halving the \\(11\\) to \\(5\\), dropping the leftover litre, and halving the \\(6\\) tenths, \\(5 + 0.3 = 5.3\\). That litre adds \\(0.5\\), so the stall sells \\(5.8\\) litres.",
        "misconceptionId": "G4-HALFDOUBLE:d14-A"
      },
      {
        "text": "\\(5.8\\) litres",
        "correct": true,
        "feedback": "Correct. The four bottles hold \\(2.9 × 4 = 11.6\\) litres, and half of \\(11.6\\) is \\(5.8\\)."
      },
      {
        "text": "\\(11.6\\) litres",
        "correct": false,
        "feedback": "Chose \\(11.6\\) litres. Multiplied \\(2.9\\) by the \\(4\\) bottles, \\(2.9 × 4 = 11.6\\), and sold all of it rather than half of it. Half of \\(11.6\\) litres is \\(5.8\\) litres.",
        "misconceptionId": "G4-WRONGQ:d14-C"
      },
      {
        "text": "\\(4.3\\) litres",
        "correct": false,
        "feedback": "Chose \\(4.3\\) litres. Multiplied \\(29\\) by \\(4\\) but left out the \\(3\\) tens carried from \\(36\\), taking the juice as \\(8.6\\) litres in place of \\(11.6\\), and then halved it. With the carry, half the juice is \\(5.8\\) litres.",
        "misconceptionId": "G4-CARRY:d14-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d14-A",
        "description": "Chose \\(5.3\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(11.6\\) litres by halving the \\(11\\) to \\(5\\), dropping the leftover litre, and halving the \\(6\\) tenths, \\(5 + 0.3 = 5.3\\).",
        "remediation": "That litre adds \\(0.5\\), so the stall sells \\(5.8\\) litres."
      },
      {
        "misconceptionId": "G4-WRONGQ:d14-C",
        "description": "Chose \\(11.6\\) litres",
        "rootCause": "Wrong Value Reported — Multiplied \\(2.9\\) by the \\(4\\) bottles, \\(2.9 × 4 = 11.6\\), and sold all of it rather than half of it.",
        "remediation": "Half of \\(11.6\\) litres is \\(5.8\\) litres."
      },
      {
        "misconceptionId": "G4-CARRY:d14-D",
        "description": "Chose \\(4.3\\) litres",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(29\\) by \\(4\\) but left out the \\(3\\) tens carried from \\(36\\), taking the juice as \\(8.6\\) litres in place of \\(11.6\\), and then halved it.",
        "remediation": "With the carry, half the juice is \\(5.8\\) litres."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Mira's long jump rounds to \\(3\\) whole metres and is shorter than Vikram's jump of \\(2.8\\) m. How long could Mira's jump be?",
    "options": [
      {
        "text": "\\(2.6\\) metres",
        "correct": true,
        "feedback": "Correct. Jumps from \\(2.5\\) m up to \\(3.49\\) m round to \\(3\\) m, and \\(2.6\\) m is the only option in that band that is also under \\(2.8\\) m."
      },
      {
        "text": "\\(2.45\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.45\\) metres. Rounded \\(2.45\\) m twice over, lifting it to \\(2.5\\) m and then on to \\(3\\) m. Rounded once to the nearest whole metre, \\(2.45\\) m has \\(4\\) tenths and goes down to \\(2\\) m, so it fails the first condition.",
        "misconceptionId": "G4-ROUND:d15-B"
      },
      {
        "text": "\\(2.9\\) metres",
        "correct": false,
        "feedback": "Chose \\(2.9\\) metres. Checked only that \\(2.9\\) m rounds to \\(3\\) m and stopped there, leaving out the condition that Mira jumped less than \\(2.8\\) m. Nine tenths is more than \\(8\\) tenths, so \\(2.9\\) m is too long.",
        "misconceptionId": "G4-ROUND:d15-C"
      },
      {
        "text": "\\(3.4\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.4\\) metres. Took any jump that already begins with \\(3\\) whole metres, reading the \\(3\\) in \\(3.4\\) m as the rounded answer. A jump of \\(3.4\\) m is longer than Vikram's \\(2.8\\) m, so it breaks the second condition.",
        "misconceptionId": "G4-ROUND:d15-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:d15-B",
        "description": "Chose \\(2.45\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(2.45\\) m twice over, lifting it to \\(2.5\\) m and then on to \\(3\\) m.",
        "remediation": "Rounded once to the nearest whole metre, \\(2.45\\) m has \\(4\\) tenths and goes down to \\(2\\) m, so it fails the first condition."
      },
      {
        "misconceptionId": "G4-ROUND:d15-C",
        "description": "Chose \\(2.9\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Checked only that \\(2.9\\) m rounds to \\(3\\) m and stopped there, leaving out the condition that Mira jumped less than \\(2.8\\) m.",
        "remediation": "Nine tenths is more than \\(8\\) tenths, so \\(2.9\\) m is too long."
      },
      {
        "misconceptionId": "G4-ROUND:d15-D",
        "description": "Chose \\(3.4\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Took any jump that already begins with \\(3\\) whole metres, reading the \\(3\\) in \\(3.4\\) m as the rounded answer.",
        "remediation": "A jump of \\(3.4\\) m is longer than Vikram's \\(2.8\\) m, so it breaks the second condition."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A school garden has \\(100\\) squares. Beans fill \\(0.4\\) of it, tomatoes \\(24\\%\\), chillies \\(\\frac{1}{10}\\) and onions \\(\\frac{1}{4}\\). Which crop fills the most squares?",
    "options": [
      {
        "text": "the tomatoes",
        "correct": false,
        "feedback": "Chose the tomatoes. Picked \\(24\\%\\) because \\(24\\) is the biggest number among the four parts; written as squares the crops are \\(40\\), \\(24\\), \\(10\\) and \\(25\\).",
        "misconceptionId": "G4-PERCENT:d16-A"
      },
      {
        "text": "the chillies",
        "correct": false,
        "feedback": "Chose the chillies. Picked \\(\\frac{1}{10}\\) because \\(10\\) is the biggest number under a line; \\(\\frac{1}{10}\\) of the garden is \\(10\\) squares, while \\(0.4\\) of it is \\(40\\) squares.",
        "misconceptionId": "G4-DECCOMPARE:d16-B"
      },
      {
        "text": "the onions",
        "correct": false,
        "feedback": "Chose the onions. Used the rule that the smaller the number under the line the bigger the part, which picks \\(\\frac{1}{4}\\); a quarter of the garden is \\(25\\) squares.",
        "misconceptionId": "G4-COMPARE:d16-C"
      },
      {
        "text": "the beans",
        "correct": true,
        "feedback": "Correct. In squares out of \\(100\\) the crops are beans \\(40\\), tomatoes \\(24\\), chillies \\(10\\) and onions \\(25\\), so the beans fill the most."
      }
    ],
    "backward": "Equivalence, from Chapter 5.",
    "forward": "In Chapter 11 a value like this is read off a graph.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d16-A",
        "description": "Chose the tomatoes",
        "rootCause": "Percentage Read as a Plain Number — Picked \\(24\\%\\) because \\(24\\) is the biggest number among the four parts; written as squares the crops are \\(40\\), \\(24\\), \\(10\\) and \\(25\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:d16-B",
        "description": "Chose the chillies",
        "rootCause": "Decimals Compared as Whole Numbers — Picked \\(\\frac{1}{10}\\) because \\(10\\) is the biggest number under a line; \\(\\frac{1}{10}\\) of the garden is \\(10\\) squares, while \\(0.4\\) of it is \\(40\\) squares.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-COMPARE:d16-C",
        "description": "Chose the onions",
        "rootCause": "Values Not Actually Compared — Used the rule that the smaller the number under the line the bigger the part, which picks \\(\\frac{1}{4}\\); a quarter of the garden is \\(25\\) squares.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Meera cut \\(2.6\\) metres of cloth from a roll, then a piece \\(0.8\\) metres longer. \\(4.15\\) metres is left. How long was the roll?",
    "options": [
      {
        "text": "\\(10.15\\) metres",
        "correct": true,
        "feedback": "Correct. The second piece is \\(2.6 + 0.8 = 3.4\\), the two cuts make \\(2.6 + 3.4 = 6\\), and the roll was \\(6 + 4.15 = 10.15\\) metres."
      },
      {
        "text": "\\(7.55\\) metres",
        "correct": false,
        "feedback": "Chose \\(7.55\\) metres. Took the second piece to be \\(0.8\\) metres, when \\(0.8\\) is only how much longer it is, giving \\(2.6 + 0.8 + 4.15\\).",
        "misconceptionId": "G4-DECCOMPARE:d17-B"
      },
      {
        "text": "\\(6.75\\) metres",
        "correct": false,
        "feedback": "Chose \\(6.75\\) metres. Added the first cut to what is left, \\(2.6 + 4.15\\), so the second piece of cloth never went back onto the roll.",
        "misconceptionId": "G4-OTHER:d17-C"
      },
      {
        "text": "\\(10.95\\) metres",
        "correct": false,
        "feedback": "Chose \\(10.95\\) metres. Counted the \\(0.8\\) metres twice, once to lengthen the second piece and once more at the end, so the roll came out \\(0.8\\) too long.",
        "misconceptionId": "G4-COUNT:d17-D"
      }
    ],
    "backward": "Checking by the inverse, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d17-B",
        "description": "Chose \\(7.55\\) metres",
        "rootCause": "Decimals Compared as Whole Numbers — Took the second piece to be \\(0.8\\) metres, when \\(0.8\\) is only how much longer it is, giving \\(2.6 + 0.8 + 4.15\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-OTHER:d17-C",
        "description": "Chose \\(6.75\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the first cut to what is left, \\(2.6 + 4.15\\), so the second piece of cloth never went back onto the roll.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-COUNT:d17-D",
        "description": "Chose \\(10.95\\) metres",
        "rootCause": "Counting Off-By-One — Counted the \\(0.8\\) metres twice, once to lengthen the second piece and once more at the end, so the roll came out \\(0.8\\) too long.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Nita mixes \\(3\\) litres blue with \\(2\\) litres white, doubles it, then adds \\(3\\) litres of white. What is the ratio of blue to white?",
    "options": [
      {
        "text": "\\(3 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 5\\). Poured the extra \\(3\\) litres of white into the first mix without doubling anything, giving \\(3\\) litres of blue to \\(5\\) of white. After doubling there are \\(6\\) litres of blue.",
        "misconceptionId": "G4-HALFDOUBLE:d18-A"
      },
      {
        "text": "\\(6 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(6 : 4\\). Doubled both amounts correctly but left the extra \\(3\\) litres of white out of the ratio. With them the white reaches \\(7\\) litres, so the ratio is \\(6 : 7\\).",
        "misconceptionId": "G4-RATIO:d18-B"
      },
      {
        "text": "\\(7 : 6\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 6\\). Wrote the white amount before the blue amount, so the two parts of the ratio changed places. Blue first gives \\(6 : 7\\).",
        "misconceptionId": "G4-RATIO:d18-C"
      },
      {
        "text": "\\(6 : 7\\)",
        "correct": true,
        "feedback": "Correct. Doubling gives \\(6\\) litres of blue and \\(4\\) of white, and the extra \\(3\\) litres take the white to \\(7\\), so blue to white is \\(6 : 7\\)."
      }
    ],
    "backward": "Simple ratio, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:d18-A",
        "description": "Chose \\(3 : 5\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Poured the extra \\(3\\) litres of white into the first mix without doubling anything, giving \\(3\\) litres of blue to \\(5\\) of white.",
        "remediation": "After doubling there are \\(6\\) litres of blue."
      },
      {
        "misconceptionId": "G4-RATIO:d18-B",
        "description": "Chose \\(6 : 4\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Doubled both amounts correctly but left the extra \\(3\\) litres of white out of the ratio.",
        "remediation": "With them the white reaches \\(7\\) litres, so the ratio is \\(6 : 7\\)."
      },
      {
        "misconceptionId": "G4-RATIO:d18-C",
        "description": "Chose \\(7 : 6\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Wrote the white amount before the blue amount, so the two parts of the ratio changed places.",
        "remediation": "Blue first gives \\(6 : 7\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "One bus ticket shows \\(0.6\\) kilometres and another shows \\(0.06\\) kilometres. Which statement about the two sixes is true?",
    "options": [
      {
        "text": "The \\(6\\) on the second ticket is worth ten times the \\(6\\) on the first.",
        "correct": false,
        "feedback": "Chose that the second ticket's \\(6\\) is worth ten times the first. Took the longer numeral for the bigger number, but \\(0.06\\) has an empty tenths column and is the shorter trip.",
        "misconceptionId": "G4-DECCOMPARE:d19-A"
      },
      {
        "text": "The \\(6\\) on the first ticket is worth ten times the \\(6\\) on the second.",
        "correct": true,
        "feedback": "Correct. The first \\(6\\) is in the tenths column, worth \\(0.6\\) kilometres, and the second is in the hundredths column, worth \\(0.06\\), a tenth as much."
      },
      {
        "text": "Both sixes are worth six tenths of a kilometre.",
        "correct": false,
        "feedback": "Chose that both sixes are worth six tenths of a kilometre. Named the column beside the point on both tickets, which holds for the first but passes over the zero filling the tenths on the second.",
        "misconceptionId": "G4-DECPLACE:d19-C"
      },
      {
        "text": "The \\(6\\) on the first ticket is worth one hundred times the \\(6\\) on the second.",
        "correct": false,
        "feedback": "Chose that the first ticket's \\(6\\) is worth one hundred times the second. Counted two column steps from tenths to hundredths, yet those two columns are neighbours.",
        "misconceptionId": "G4-DECPLACE:d19-D"
      }
    ],
    "backward": "Comparing whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d19-A",
        "description": "Chose The \\(6\\) on the second ticket is worth ten times the \\(6\\) on the first.",
        "rootCause": "Decimals Compared as Whole Numbers — Took the longer numeral for the bigger number, but \\(0.06\\) has an empty tenths column and is the shorter trip.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-DECPLACE:d19-C",
        "description": "Chose Both sixes are worth six tenths of a kilometre.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Named the column beside the point on both tickets, which holds for the first but passes over the zero filling the tenths on the second.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:d19-D",
        "description": "Chose The \\(6\\) on the first ticket is worth one hundred times the \\(6\\) on the second.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted two column steps from tenths to hundredths, yet those two columns are neighbours.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "Nine bricks from one stack weigh \\(22.5\\) kilograms, so the mason says each brick weighs \\(2.5\\) kilograms. Which multiplication checks this?",
    "options": [
      {
        "text": "\\(25 × 9 = 225\\)",
        "correct": false,
        "feedback": "Chose \\(25 × 9 = 225\\). Dropped the point from \\(2.5\\) and multiplied whole numbers, which checks bricks of \\(25\\) kilograms each. A brick of \\(2.5\\) kilograms needs \\(2.5 × 9 = 22.5\\).",
        "misconceptionId": "G4-DECPLACE:d20-A"
      },
      {
        "text": "\\(22.5 × 9 = 202.5\\)",
        "correct": false,
        "feedback": "Chose \\(22.5 × 9 = 202.5\\). Multiplied the stack's \\(22.5\\) kilograms by the \\(9\\) bricks, which weighs nine such stacks instead of testing one brick. The check is \\(2.5 × 9 = 22.5\\).",
        "misconceptionId": "G4-WRONGOP:d20-B"
      },
      {
        "text": "\\(2.5 × 9 = 22.5\\)",
        "correct": true,
        "feedback": "Correct. Nine bricks of \\(2.5\\) kilograms must give back the weight he started from, because multiplying undoes dividing: \\(2.5 × 9 = 22.5\\)."
      },
      {
        "text": "\\(2.5 × 10 = 25\\)",
        "correct": false,
        "feedback": "Chose \\(2.5 × 10 = 25\\). Multiplied the brick's weight by \\(10\\) out of habit, but it was \\(9\\) bricks that were weighed, so the check multiplies \\(2.5\\) by \\(9\\).",
        "misconceptionId": "G4-WRONGOP:d20-D"
      }
    ],
    "backward": "Checking by the inverse, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:d20-A",
        "description": "Chose \\(25 × 9 = 225\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Dropped the point from \\(2.5\\) and multiplied whole numbers, which checks bricks of \\(25\\) kilograms each.",
        "remediation": "A brick of \\(2.5\\) kilograms needs \\(2.5 × 9 = 22.5\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d20-B",
        "description": "Chose \\(22.5 × 9 = 202.5\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the stack's \\(22.5\\) kilograms by the \\(9\\) bricks, which weighs nine such stacks instead of testing one brick.",
        "remediation": "The check is \\(2.5 × 9 = 22.5\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d20-D",
        "description": "Chose \\(2.5 × 10 = 25\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the brick's weight by \\(10\\) out of habit, but it was \\(9\\) bricks that were weighed, so the check multiplies \\(2.5\\) by \\(9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Saturday's rain was \\(4.5\\) mm and Sunday's \\(4.45\\) mm. Neha says both days round to \\(5\\) whole millimetres. Is she right, and why?",
    "options": [
      {
        "text": "No, because \\(4.5\\) mm rounds to \\(4\\) mm while \\(4.45\\) mm rounds to \\(5\\) mm.",
        "correct": false,
        "feedback": "Chose the answer swapping the two readings. Sent the halfway reading \\(4.5\\) mm down to \\(4\\) mm and read Sunday's \\(45\\) hundredths as past a half, lifting \\(4.45\\) mm to \\(5\\) mm. A halfway reading goes up and \\(4\\) tenths goes down, which is the other way round.",
        "misconceptionId": "G4-DECROUND:d21-A"
      },
      {
        "text": "No, because \\(4.45\\) mm rounds to \\(4\\) mm while \\(4.5\\) mm rounds to \\(5\\) mm.",
        "correct": true,
        "feedback": "Correct. \\(4.5\\) mm is exactly halfway and rounds up to \\(5\\) mm, but \\(4.45\\) mm has \\(4\\) tenths and rounds down to \\(4\\) mm, so Neha is wrong."
      },
      {
        "text": "Yes, because \\(4.45\\) mm rounds up to \\(4.5\\) mm and then to \\(5\\) mm.",
        "correct": false,
        "feedback": "Chose yes on the rounded-twice reason. Rounded \\(4.45\\) mm to one place first, reaching \\(4.5\\) mm, and then rounded that up to \\(5\\) mm. Rounding in two goes turns \\(4\\) tenths into \\(5\\) tenths; one go from \\(4.45\\) mm gives \\(4\\) mm.",
        "misconceptionId": "G4-ROUND:d21-C"
      },
      {
        "text": "Yes, because both readings are nearer \\(5\\) mm than \\(4\\) mm.",
        "correct": false,
        "feedback": "Chose yes on the nearer-to-\\(5\\) reason. Judged Sunday's rain by how large its digits after the point look, counting \\(4.45\\) mm as near enough to \\(5\\) mm. It is \\(45\\) hundredths above \\(4\\) mm and \\(55\\) hundredths below \\(5\\) mm, so it is nearer \\(4\\) mm.",
        "misconceptionId": "G4-DECROUND:d21-D"
      }
    ],
    "backward": "Rounding to the nearest ten, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECROUND:d21-A",
        "description": "Chose No, because \\(4.5\\) mm rounds to \\(4\\) mm while \\(4.45\\) mm rounds to \\(5\\) mm.",
        "rootCause": "Rounded to the Wrong Whole Number — Sent the halfway reading \\(4.5\\) mm down to \\(4\\) mm and read Sunday's \\(45\\) hundredths as past a half, lifting \\(4.45\\) mm to \\(5\\) mm.",
        "remediation": "A halfway reading goes up and \\(4\\) tenths goes down, which is the other way round."
      },
      {
        "misconceptionId": "G4-ROUND:d21-C",
        "description": "Chose Yes, because \\(4.45\\) mm rounds up to \\(4.5\\) mm and then to \\(5\\) mm.",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(4.45\\) mm to one place first, reaching \\(4.5\\) mm, and then rounded that up to \\(5\\) mm.",
        "remediation": "Rounding in two goes turns \\(4\\) tenths into \\(5\\) tenths; one go from \\(4.45\\) mm gives \\(4\\) mm."
      },
      {
        "misconceptionId": "G4-DECROUND:d21-D",
        "description": "Chose Yes, because both readings are nearer \\(5\\) mm than \\(4\\) mm.",
        "rootCause": "Rounded to the Wrong Whole Number — Judged Sunday's rain by how large its digits after the point look, counting \\(4.45\\) mm as near enough to \\(5\\) mm.",
        "remediation": "It is \\(45\\) hundredths above \\(4\\) mm and \\(55\\) hundredths below \\(5\\) mm, so it is nearer \\(4\\) mm."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A school shop took ₹ \\(50\\) at break. Pencils brought ₹ \\(15\\) and erasers \\(\\frac{3}{10}\\) of the takings. What percentage came from the two together?",
    "options": [
      {
        "text": "\\(60\\%\\)",
        "correct": true,
        "feedback": "Correct. ₹ \\(15\\) in every ₹ \\(50\\) doubles to \\(30\\) in every \\(100\\), so pencils are \\(30\\%\\); \\(\\frac{3}{10}\\) is \\(30\\%\\); together they are \\(60\\%\\)."
      },
      {
        "text": "\\(45\\%\\)",
        "correct": false,
        "feedback": "Chose \\(45\\%\\). Added the ₹ \\(15\\) to the \\(30\\) hundredths of \\(\\frac{3}{10}\\) without first changing ₹ \\(15\\) into a percentage; ₹ \\(15\\) in every ₹ \\(50\\) is \\(30\\%\\).",
        "misconceptionId": "G4-PERCENT:d22-B"
      },
      {
        "text": "\\(33\\%\\)",
        "correct": false,
        "feedback": "Chose \\(33\\%\\). Wrote \\(\\frac{3}{10}\\) as \\(3\\%\\) and added it to the pencils' \\(30\\%\\); \\(\\frac{3}{10}\\) is \\(30\\) hundredths, which is \\(30\\%\\), so the two shares make \\(60\\%\\).",
        "misconceptionId": "G4-PERCENT:d22-C"
      },
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Worked out that each of the two shares is \\(30\\%\\) and then gave one share instead of the two together; the question asks for the two together.",
        "misconceptionId": "G4-PERCENT:d22-D"
      }
    ],
    "backward": "Equivalence, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d22-B",
        "description": "Chose \\(45\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the ₹ \\(15\\) to the \\(30\\) hundredths of \\(\\frac{3}{10}\\) without first changing ₹ \\(15\\) into a percentage; ₹ \\(15\\) in every ₹ \\(50\\) is \\(30\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d22-C",
        "description": "Chose \\(33\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(\\frac{3}{10}\\) as \\(3\\%\\) and added it to the pencils' \\(30\\%\\); \\(\\frac{3}{10}\\) is \\(30\\) hundredths, which is \\(30\\%\\), so the two shares make \\(60\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:d22-D",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked out that each of the two shares is \\(30\\%\\) and then gave one share instead of the two together; the question asks for the two together.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Two planks together measure \\(10\\) metres. One is \\(4.6\\) metres. A third plank is \\(0.85\\) m shorter than the longer plank. How long is it?",
    "options": [
      {
        "text": "\\(3.75\\) metres",
        "correct": false,
        "feedback": "Chose \\(3.75\\) metres. Took the \\(0.85\\) m off the \\(4.6\\) m plank, the shorter of the pair, so \\(4.6 − 0.85\\) was worked out in place of \\(5.4 − 0.85\\).",
        "misconceptionId": "G4-DECCOMPARE:d23-A"
      },
      {
        "text": "\\(4.5\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.5\\) metres. Rounded the \\(0.85\\) m up to \\(0.9\\) m before subtracting, which makes the third plank \\(5\\) hundredths of a metre too short.",
        "misconceptionId": "G4-ROUND:d23-B"
      },
      {
        "text": "\\(4.55\\) metres",
        "correct": true,
        "feedback": "Correct. The longer plank is \\(10 − 4.6 = 5.4\\), and the third is \\(5.4 − 0.85 = 4.55\\) metres."
      },
      {
        "text": "\\(5.45\\) metres",
        "correct": false,
        "feedback": "Chose \\(5.45\\) metres. Subtracted \\(0.85\\) from \\(5.4\\) by taking the smaller digit from the larger in each column, \\(8 − 4 = 4\\) tenths and \\(5 − 0 = 5\\) hundredths.",
        "misconceptionId": "G4-BORROW:d23-D"
      }
    ],
    "backward": "Pairs that make \\(10\\), from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECCOMPARE:d23-A",
        "description": "Chose \\(3.75\\) metres",
        "rootCause": "Decimals Compared as Whole Numbers — Took the \\(0.85\\) m off the \\(4.6\\) m plank, the shorter of the pair, so \\(4.6 − 0.85\\) was worked out in place of \\(5.4 − 0.85\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-ROUND:d23-B",
        "description": "Chose \\(4.5\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded the \\(0.85\\) m up to \\(0.9\\) m before subtracting, which makes the third plank \\(5\\) hundredths of a metre too short.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G4-BORROW:d23-D",
        "description": "Chose \\(5.45\\) metres",
        "rootCause": "Borrowing Error in Subtraction — Subtracted \\(0.85\\) from \\(5.4\\) by taking the smaller digit from the larger in each column, \\(8 − 4 = 4\\) tenths and \\(5 − 0 = 5\\) hundredths.",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Each of \\(6\\) nursery beds takes \\(1.5\\) kilograms of compost. Sand is \\(20\\%\\) of the compost and leaf mould \\(10\\%\\). How many kilograms are neither?",
    "options": [
      {
        "text": "\\(2.7\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2.7\\) kilograms. Put the two percentages together as \\(30\\%\\) and gave that share of the \\(9\\) kilograms, which is the sand and leaf mould rather than what is left. The rest is \\(6.3\\) kilograms.",
        "misconceptionId": "G4-PERCENT:d24-A"
      },
      {
        "text": "\\(5.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(5.4\\) kilograms. Took \\(20\\%\\) away twice, once for the sand and once again for the leaf mould, which is only \\(10\\%\\). Taking \\(1.8\\) and then \\(0.9\\) leaves \\(6.3\\) kilograms.",
        "misconceptionId": "G4-PERCENT:d24-B"
      },
      {
        "text": "\\(7.2\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(7.2\\) kilograms. Took the \\(20\\%\\) of sand off the \\(9\\) kilograms and left the leaf mould sitting in the answer. The leaf mould is another \\(0.9\\) kilograms, leaving \\(6.3\\).",
        "misconceptionId": "G4-PERCENT:d24-C"
      },
      {
        "text": "\\(6.3\\) kilograms",
        "correct": true,
        "feedback": "Correct. \\(6\\) beds take \\(1.5 × 6 = 9\\) kilograms. Sand is \\(1.8\\) and leaf mould \\(0.9\\), so \\(9 − 1.8 − 0.9 = 6.3\\) kilograms."
      }
    ],
    "backward": "A fraction of a quantity, from Chapter 5.",
    "forward": "In Chapter 7 a reading like this is converted into grams.",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:d24-A",
        "description": "Chose \\(2.7\\) kilograms",
        "rootCause": "Percentage Read as a Plain Number — Put the two percentages together as \\(30\\%\\) and gave that share of the \\(9\\) kilograms, which is the sand and leaf mould rather than what is left.",
        "remediation": "The rest is \\(6.3\\) kilograms."
      },
      {
        "misconceptionId": "G4-PERCENT:d24-B",
        "description": "Chose \\(5.4\\) kilograms",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) away twice, once for the sand and once again for the leaf mould, which is only \\(10\\%\\).",
        "remediation": "Taking \\(1.8\\) and then \\(0.9\\) leaves \\(6.3\\) kilograms."
      },
      {
        "misconceptionId": "G4-PERCENT:d24-C",
        "description": "Chose \\(7.2\\) kilograms",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(20\\%\\) of sand off the \\(9\\) kilograms and left the leaf mould sitting in the answer.",
        "remediation": "The leaf mould is another \\(0.9\\) kilograms, leaving \\(6.3\\)."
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
    "question": "An oil bottle's label has \\(9\\) hundredths and \\(3\\) tenths, and the reading lies between \\(2\\) and \\(3\\) litres. What is it?",
    "options": [
      {
        "text": "\\(2.93\\) litres of oil",
        "correct": false,
        "feedback": "Chose \\(2.93\\) litres of oil. Wrote the clues in the order they were read, which puts the \\(9\\) beside the point even though it counts hundredths.",
        "misconceptionId": "G4-DECPLACE:r1-A"
      },
      {
        "text": "\\(2.3\\) litres of oil",
        "correct": false,
        "feedback": "Chose \\(2.3\\) litres of oil. Used the tenths clue only and stopped, leaving the hundredths column off the label altogether.",
        "misconceptionId": "G4-DECPLACE:r1-B"
      },
      {
        "text": "\\(3.39\\) litres of oil",
        "correct": false,
        "feedback": "Chose \\(3.39\\) litres of oil. Took \\(3\\), the litres the reading stays below, for the whole-number part, keeping the tenths and hundredths clues.",
        "misconceptionId": "G4-DECPLACE:r1-C"
      },
      {
        "text": "\\(2.39\\) litres of oil",
        "correct": true,
        "feedback": "Correct. Between \\(2\\) and \\(3\\) litres puts \\(2\\) in the ones column, the \\(3\\) goes into the tenths column and the \\(9\\) into the hundredths: \\(2.39\\) litres of oil."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a seed packet's two place-value clues.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:r1-A",
        "description": "Chose \\(2.93\\) litres of oil",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the clues in the order they were read, which puts the \\(9\\) beside the point even though it counts hundredths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r1-B",
        "description": "Chose \\(2.3\\) litres of oil",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used the tenths clue only and stopped, leaving the hundredths column off the label altogether.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r1-C",
        "description": "Chose \\(3.39\\) litres of oil",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took \\(3\\), the litres the reading stays below, for the whole-number part, keeping the tenths and hundredths clues.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "Each reel holds \\(3.5\\) metres of ribbon. One bunting string needs \\(6\\) reels and the shop is making \\(10\\) strings. How much ribbon is needed?",
    "options": [
      {
        "text": "\\(180\\) metres of ribbon",
        "correct": false,
        "feedback": "Chose \\(180\\) metres of ribbon. Multiplied \\(35\\) by \\(6\\) but left out the \\(3\\) tens carried from \\(30\\), taking a string as \\(18\\) metres and ten strings as \\(180\\). With the carry the shop needs \\(210\\) metres.",
        "misconceptionId": "G4-CARRY:r2-A"
      },
      {
        "text": "\\(210\\) metres of ribbon",
        "correct": true,
        "feedback": "Correct. One string needs \\(3.5 × 6 = 21\\) metres, and for ten strings that moves one place to the left: \\(21 × 10 = 210\\)."
      },
      {
        "text": "\\(2.1\\) metres of ribbon",
        "correct": false,
        "feedback": "Chose \\(2.1\\) metres of ribbon. Divided one string's \\(21\\) metres by \\(10\\) instead of multiplying, moving the digits the wrong way for the \\(10\\) strings. Ten strings need \\(21 × 10 = 210\\) metres.",
        "misconceptionId": "G4-SHIFT10:r2-C"
      },
      {
        "text": "\\(95\\) metres of ribbon",
        "correct": false,
        "feedback": "Chose \\(95\\) metres of ribbon. Added the \\(6\\) reels to one reel's \\(3.5\\) metres, \\(3.5 + 6 = 9.5\\), and took ten strings of that. Six lots of \\(3.5\\) metres are \\(21\\) metres, so ten strings need \\(210\\) metres.",
        "misconceptionId": "G4-OTHER:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the weight of a wall of bricks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CARRY:r2-A",
        "description": "Chose \\(180\\) metres of ribbon",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(35\\) by \\(6\\) but left out the \\(3\\) tens carried from \\(30\\), taking a string as \\(18\\) metres and ten strings as \\(180\\).",
        "remediation": "With the carry the shop needs \\(210\\) metres."
      },
      {
        "misconceptionId": "G4-SHIFT10:r2-C",
        "description": "Chose \\(2.1\\) metres of ribbon",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided one string's \\(21\\) metres by \\(10\\) instead of multiplying, moving the digits the wrong way for the \\(10\\) strings.",
        "remediation": "Ten strings need \\(21 × 10 = 210\\) metres."
      },
      {
        "misconceptionId": "G4-OTHER:r2-D",
        "description": "Chose \\(95\\) metres of ribbon",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the \\(6\\) reels to one reel's \\(3.5\\) metres, \\(3.5 + 6 = 9.5\\), and took ten strings of that.",
        "remediation": "Six lots of \\(3.5\\) metres are \\(21\\) metres, so ten strings need \\(210\\) metres."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Geeta's long jump measured \\(3.5\\) m. The sports-day sheet records jumps to the nearest whole metre. What is recorded, and why?",
    "options": [
      {
        "text": "\\(3\\) metres, because the \\(3\\) in front of the point is kept and the half is dropped.",
        "correct": false,
        "feedback": "Chose \\(3\\) metres with the keep-the-whole reason. Kept the whole metres already written and let everything after the point fall away, which is not rounding at all. Half a metre reaches the halfway mark, so the jump is recorded as \\(4\\) m.",
        "misconceptionId": "G4-ROUND:r3-A"
      },
      {
        "text": "\\(4\\) metres, because every jump with a part after the point is recorded as the next whole metre.",
        "correct": false,
        "feedback": "Chose \\(4\\) metres with the next-whole-metre reason. Recorded every jump as the whole metre above it, which would also turn \\(3.2\\) m into \\(4\\) m. Only jumps of \\(3.5\\) m or more are recorded as \\(4\\) m.",
        "misconceptionId": "G4-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(4\\) metres, because \\(3.5\\) m is exactly halfway and a halfway jump is rounded up.",
        "correct": true,
        "feedback": "Correct. \\(3.5\\) m sits exactly halfway between \\(3\\) m and \\(4\\) m, and a halfway jump is rounded up, so \\(4\\) m is recorded."
      },
      {
        "text": "\\(8\\) metres, because the \\(3\\) whole metres and the \\(5\\) tenths are added together.",
        "correct": false,
        "feedback": "Chose \\(8\\) metres. Added the \\(3\\) whole metres to the \\(5\\) that follows the point, making a sum instead of a rounded length. Rounding keeps a length close to where it started, so \\(3.5\\) m becomes \\(4\\) m.",
        "misconceptionId": "G4-ROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for charging a parcel's mass to the nearest whole kilogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r3-A",
        "description": "Chose \\(3\\) metres, because the \\(3\\) in front of the point is kept and the half is dropped.",
        "rootCause": "Rounding or Significant Figures Error — Kept the whole metres already written and let everything after the point fall away, which is not rounding at all.",
        "remediation": "Half a metre reaches the halfway mark, so the jump is recorded as \\(4\\) m."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r3-B",
        "description": "Chose \\(4\\) metres, because every jump with a part after the point is recorded as the next whole metre.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Recorded every jump as the whole metre above it, which would also turn \\(3.2\\) m into \\(4\\) m.",
        "remediation": "Only jumps of \\(3.5\\) m or more are recorded as \\(4\\) m."
      },
      {
        "misconceptionId": "G4-ROUND:r3-D",
        "description": "Chose \\(8\\) metres, because the \\(3\\) whole metres and the \\(5\\) tenths are added together.",
        "rootCause": "Rounding or Significant Figures Error — Added the \\(3\\) whole metres to the \\(5\\) that follows the point, making a sum instead of a rounded length.",
        "remediation": "Rounding keeps a length close to where it started, so \\(3.5\\) m becomes \\(4\\) m."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "On a library shelf, \\(0.3\\) of the books are poetry, \\(24\\%\\) atlases, \\(\\frac{1}{4}\\) maps and \\(\\frac{1}{5}\\) songbooks. Which kind has most books?",
    "options": [
      {
        "text": "the poetry books",
        "correct": true,
        "feedback": "Correct. In books out of every \\(100\\) the kinds are poetry \\(30\\), atlases \\(24\\), maps \\(25\\) and songbooks \\(20\\), so poetry has the most."
      },
      {
        "text": "the songbooks",
        "correct": false,
        "feedback": "Chose the songbooks. Took \\(5\\) as the biggest number under the line and so thought \\(\\frac{1}{5}\\) the biggest share; a fifth is \\(20\\) books in every hundred, fewer than the \\(30\\) poetry books.",
        "misconceptionId": "G4-PERCENT:r4-B"
      },
      {
        "text": "the maps",
        "correct": false,
        "feedback": "Chose the maps. Read a quarter as four tenths and then as \\(40\\%\\); a quarter is \\(0.25\\), which is \\(25\\) books in every hundred.",
        "misconceptionId": "G4-PERCENT:r4-C"
      },
      {
        "text": "the atlases",
        "correct": false,
        "feedback": "Chose the atlases. Picked \\(24\\%\\) because a percentage counts out of \\(100\\) and \\(100\\) is bigger than the \\(4\\) and the \\(5\\) under the lines; \\(24\\) books in every hundred is fewer than \\(30\\).",
        "misconceptionId": "G4-PERCENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering four crops in a school garden.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:r4-B",
        "description": "Chose the songbooks",
        "rootCause": "Percentage Read as a Plain Number — Took \\(5\\) as the biggest number under the line and so thought \\(\\frac{1}{5}\\) the biggest share; a fifth is \\(20\\) books in every hundred, fewer than the \\(30\\) poetry books.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:r4-C",
        "description": "Chose the maps",
        "rootCause": "Percentage Read as a Plain Number — Read a quarter as four tenths and then as \\(40\\%\\); a quarter is \\(0.25\\), which is \\(25\\) books in every hundred.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:r4-D",
        "description": "Chose the atlases",
        "rootCause": "Percentage Read as a Plain Number — Picked \\(24\\%\\) because a percentage counts out of \\(100\\) and \\(100\\) is bigger than the \\(4\\) and the \\(5\\) under the lines; \\(24\\) books in every hundred is fewer than \\(30\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Two ribbons measure \\(1.45\\) m and \\(0.9\\) m. Cloth strips measure \\(1.2\\) m and \\(0.8\\) m. How much longer is the ribbon than the cloth?",
    "options": [
      {
        "text": "\\(0.35\\) metres",
        "correct": true,
        "feedback": "Correct. Ribbon: \\(1.45 + 0.9 = 2.35\\). Cloth: \\(1.2 + 0.8 = 2\\). The ribbon is \\(2.35 − 2 = 0.35\\) metres longer."
      },
      {
        "text": "\\(0.3\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.3\\) metres. Left the \\(5\\) hundredths of the \\(1.45\\) m ribbon out, so the ribbons were totalled as \\(2.3\\) m and the gap taken from there.",
        "misconceptionId": "G4-DECALIGN:r5-B"
      },
      {
        "text": "\\(0.46\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.46\\) metres. Treated the \\(0.9\\) m ribbon as \\(0.09\\) m, so the ribbons came to only \\(1.54\\) m and the cloth seemed to be the longer of the two.",
        "misconceptionId": "G4-DECCOMPARE:r5-C"
      },
      {
        "text": "\\(0.55\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.55\\) metres. Measured the cloth total against the first ribbon alone, \\(2 − 1.45\\), so the \\(0.9\\) m ribbon played no part in the comparison.",
        "misconceptionId": "G4-OTHER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two totals of rice and dal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECALIGN:r5-B",
        "description": "Chose \\(0.3\\) metres",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Left the \\(5\\) hundredths of the \\(1.45\\) m ribbon out, so the ribbons were totalled as \\(2.3\\) m and the gap taken from there.",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r5-C",
        "description": "Chose \\(0.46\\) metres",
        "rootCause": "Decimals Compared as Whole Numbers — Treated the \\(0.9\\) m ribbon as \\(0.09\\) m, so the ribbons came to only \\(1.54\\) m and the cloth seemed to be the longer of the two.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-OTHER:r5-D",
        "description": "Chose \\(0.55\\) metres",
        "rootCause": "Not Yet Grouped (Grade 4) — Measured the cloth total against the first ribbon alone, \\(2 − 1.45\\), so the \\(0.9\\) m ribbon played no part in the comparison.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "A wall needs \\(2\\) litres blue and \\(3\\) litres white. Nita has \\(9\\) litres of blue, \\(11\\) of white, and \\(4\\) walls. Which runs short?",
    "options": [
      {
        "text": "Neither runs short",
        "correct": false,
        "feedback": "Chose neither. Added \\(3\\) litres to each colour because there are \\(3\\) more walls than one, asking for \\(5\\) litres of blue and \\(6\\) of white, both in store. Four walls want \\(8\\) litres of blue and \\(12\\) of white.",
        "misconceptionId": "G4-RATIO:r6-A"
      },
      {
        "text": "The white, by \\(1\\) litre",
        "correct": true,
        "feedback": "Correct. \\(4\\) walls need \\(2 × 4 = 8\\) litres of blue and \\(3 × 4 = 12\\) of white. The \\(9\\) litres of blue are enough, and the white is \\(1\\) litre short."
      },
      {
        "text": "The blue, by \\(3\\) litres",
        "correct": false,
        "feedback": "Chose the blue. Took \\(3\\) litres a wall as the blue and \\(2\\) litres a wall as the white, swapping the two colours over. Blue is \\(2\\) litres a wall, so \\(8\\) litres are wanted and \\(9\\) are there.",
        "misconceptionId": "G4-RATIO:r6-C"
      },
      {
        "text": "Both run short",
        "correct": false,
        "feedback": "Chose both. Scaled to \\(4\\) walls and then added one more wall's paint on top, asking for \\(10\\) litres of blue and \\(15\\) of white. Four walls need \\(8\\) and \\(12\\), so only the white is short.",
        "misconceptionId": "G4-RATIO:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a scaled recipe against the store cupboard.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-RATIO:r6-A",
        "description": "Chose Neither runs short",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Added \\(3\\) litres to each colour because there are \\(3\\) more walls than one, asking for \\(5\\) litres of blue and \\(6\\) of white, both in store.",
        "remediation": "Four walls want \\(8\\) litres of blue and \\(12\\) of white."
      },
      {
        "misconceptionId": "G4-RATIO:r6-C",
        "description": "Chose The blue, by \\(3\\) litres",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Took \\(3\\) litres a wall as the blue and \\(2\\) litres a wall as the white, swapping the two colours over.",
        "remediation": "Blue is \\(2\\) litres a wall, so \\(8\\) litres are wanted and \\(9\\) are there."
      },
      {
        "misconceptionId": "G4-RATIO:r6-D",
        "description": "Chose Both run short",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Scaled to \\(4\\) walls and then added one more wall's paint on top, asking for \\(10\\) litres of blue and \\(15\\) of white.",
        "remediation": "Four walls need \\(8\\) and \\(12\\), so only the white is short."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value",
    "question": "A May rain-gauge card reads \\(0.08\\) millimetres; a June card reads \\(0.8\\) millimetres. Which statement about their eights is true?",
    "options": [
      {
        "text": "May's \\(8\\) is worth one hundredth of June's \\(8\\).",
        "correct": false,
        "feedback": "Chose that May's \\(8\\) is worth one hundredth of June's \\(8\\). Counted two steps between the tenths and hundredths columns, which are next to each other.",
        "misconceptionId": "G4-DECPLACE:r7-A"
      },
      {
        "text": "Both eights are worth eight hundredths of a millimetre.",
        "correct": false,
        "feedback": "Chose that both eights are worth eight hundredths of a millimetre. Named the hundredths column on both cards, but June's \\(8\\) stands beside the point, in the tenths.",
        "misconceptionId": "G4-DECPLACE:r7-B"
      },
      {
        "text": "May's \\(8\\) is worth one tenth of June's \\(8\\).",
        "correct": true,
        "feedback": "Correct. May's \\(8\\) is in the hundredths column, worth \\(0.08\\), and June's is in the tenths column, worth \\(0.8\\), so May's is one tenth of June's."
      },
      {
        "text": "June's \\(8\\) is worth one tenth of May's \\(8\\).",
        "correct": false,
        "feedback": "Chose that June's \\(8\\) is worth one tenth of May's \\(8\\). Took the shorter reading for the smaller one, yet \\(0.8\\) millimetres is the heavier fall of rain.",
        "misconceptionId": "G4-DECCOMPARE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the two sixes on a pair of bus tickets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DECPLACE:r7-A",
        "description": "Chose May's \\(8\\) is worth one hundredth of June's \\(8\\).",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted two steps between the tenths and hundredths columns, which are next to each other.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECPLACE:r7-B",
        "description": "Chose Both eights are worth eight hundredths of a millimetre.",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Named the hundredths column on both cards, but June's \\(8\\) stands beside the point, in the tenths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r7-D",
        "description": "Chose June's \\(8\\) is worth one tenth of May's \\(8\\).",
        "rootCause": "Decimals Compared as Whole Numbers — Took the shorter reading for the smaller one, yet \\(0.8\\) millimetres is the heavier fall of rain.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing by 10 and 100, doubling, halving",
    "question": "A brick weighs \\(2.7\\) kilograms and a barrow holds \\(5\\) bricks. The mason tips out half a barrow load. What weight is that?",
    "options": [
      {
        "text": "\\(6.25\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(6.25\\) kilograms. Halved the barrow's \\(13.5\\) kilograms by halving the \\(13\\) to \\(6\\), dropping the leftover kilogram, and halving the \\(5\\) tenths, \\(6 + 0.25 = 6.25\\). That kilogram adds another \\(0.5\\), so he tips out \\(6.75\\) kilograms.",
        "misconceptionId": "G4-HALFDOUBLE:r8-A"
      },
      {
        "text": "\\(5.4\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(5.4\\) kilograms. Halved the \\(5\\) bricks to \\(2\\) whole bricks and weighed those, \\(2.7 × 2 = 5.4\\), rather than halving the load itself. Half of \\(13.5\\) kilograms is \\(6.75\\) kilograms.",
        "misconceptionId": "G4-HALFDOUBLE:r8-B"
      },
      {
        "text": "\\(1.35\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(1.35\\) kilograms. Divided the barrow's \\(13.5\\) kilograms by \\(10\\) instead of by \\(2\\), moving the digits one place to the right. Halving \\(13.5\\) gives \\(6.75\\) kilograms.",
        "misconceptionId": "G4-SHIFT10:r8-C"
      },
      {
        "text": "\\(6.75\\) kilograms",
        "correct": true,
        "feedback": "Correct. The barrow holds \\(2.7 × 5 = 13.5\\) kilograms, and half of \\(13.5\\) is \\(6.75\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for half of four bottles of juice.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-HALFDOUBLE:r8-A",
        "description": "Chose \\(6.25\\) kilograms",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the barrow's \\(13.5\\) kilograms by halving the \\(13\\) to \\(6\\), dropping the leftover kilogram, and halving the \\(5\\) tenths, \\(6 + 0.25 = 6.25\\).",
        "remediation": "That kilogram adds another \\(0.5\\), so he tips out \\(6.75\\) kilograms."
      },
      {
        "misconceptionId": "G4-HALFDOUBLE:r8-B",
        "description": "Chose \\(5.4\\) kilograms",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(5\\) bricks to \\(2\\) whole bricks and weighed those, \\(2.7 × 2 = 5.4\\), rather than halving the load itself.",
        "remediation": "Half of \\(13.5\\) kilograms is \\(6.75\\) kilograms."
      },
      {
        "misconceptionId": "G4-SHIFT10:r8-C",
        "description": "Chose \\(1.35\\) kilograms",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided the barrow's \\(13.5\\) kilograms by \\(10\\) instead of by \\(2\\), moving the digits one place to the right.",
        "remediation": "Halving \\(13.5\\) gives \\(6.75\\) kilograms."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding",
    "question": "Vijay jumped \\(2.5\\) m and Latha \\(2.52\\) m. Vijay says both jumps round to \\(3\\) whole metres. Is he right, and why?",
    "options": [
      {
        "text": "Yes, because \\(2.5\\) m is exactly halfway and rounds up, and \\(2.52\\) m is past halfway.",
        "correct": true,
        "feedback": "Correct. \\(2.5\\) m is exactly halfway and so rounds up to \\(3\\) m, and \\(2.52\\) m is beyond halfway, so both give \\(3\\) m and Vijay is right."
      },
      {
        "text": "No, because \\(2.52\\) m rounds to \\(2.5\\) m, which is not a whole number of metres.",
        "correct": false,
        "feedback": "Chose no on the rounds-to-\\(2.5\\) reason. Rounded \\(2.52\\) m to one digit after the point rather than to a whole metre, then judged the claim against \\(2.5\\) m. Rounded to a whole metre, \\(2.52\\) m is past halfway and becomes \\(3\\) m.",
        "misconceptionId": "G4-ROUND:r9-B"
      },
      {
        "text": "No, because \\(2.5\\) m is exactly halfway, so it cannot be rounded either way.",
        "correct": false,
        "feedback": "Chose no on the cannot-be-rounded reason. Treated an exactly halfway jump as having no rounded value, so \\(2.5\\) m was left out of the count. The rule covers that case: a halfway jump is rounded up, giving \\(3\\) m.",
        "misconceptionId": "G4-ROUND:r9-C"
      },
      {
        "text": "Yes, because both jumps are between \\(2\\) m and \\(3\\) m, so both are recorded as \\(3\\) m.",
        "correct": false,
        "feedback": "Chose yes on the between-\\(2\\)-and-\\(3\\) reason. Recorded every jump lying between \\(2\\) m and \\(3\\) m as \\(3\\) m, which would also turn \\(2.1\\) m into \\(3\\) m. Only jumps of \\(2.5\\) m or more reach \\(3\\) m.",
        "misconceptionId": "G4-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim about two rainfall readings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROUND:r9-B",
        "description": "Chose No, because \\(2.52\\) m rounds to \\(2.5\\) m, which is not a whole number of metres.",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(2.52\\) m to one digit after the point rather than to a whole metre, then judged the claim against \\(2.5\\) m.",
        "remediation": "Rounded to a whole metre, \\(2.52\\) m is past halfway and becomes \\(3\\) m."
      },
      {
        "misconceptionId": "G4-ROUND:r9-C",
        "description": "Chose No, because \\(2.5\\) m is exactly halfway, so it cannot be rounded either way.",
        "rootCause": "Rounding or Significant Figures Error — Treated an exactly halfway jump as having no rounded value, so \\(2.5\\) m was left out of the count.",
        "remediation": "The rule covers that case: a halfway jump is rounded up, giving \\(3\\) m."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r9-D",
        "description": "Chose Yes, because both jumps are between \\(2\\) m and \\(3\\) m, so both are recorded as \\(3\\) m.",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Recorded every jump lying between \\(2\\) m and \\(3\\) m as \\(3\\) m, which would also turn \\(2.1\\) m into \\(3\\) m.",
        "remediation": "Only jumps of \\(2.5\\) m or more reach \\(3\\) m."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentages and equivalence",
    "question": "A school garden has \\(100\\) squares. Beans fill \\(22\\) squares and tomatoes fill \\(0.26\\) of the garden. What percentage holds beans or tomatoes?",
    "options": [
      {
        "text": "\\(52\\%\\)",
        "correct": false,
        "feedback": "Chose \\(52\\%\\). Gave the squares that hold neither crop; the two crops themselves fill \\(22\\) squares and \\(26\\) squares of the hundred.",
        "misconceptionId": "G4-PERCENT:r10-A"
      },
      {
        "text": "\\(24.6\\%\\)",
        "correct": false,
        "feedback": "Chose \\(24.6\\%\\). Changed \\(0.26\\) into \\(2.6\\%\\) by moving its digits one place instead of two, then added the beans' \\(22\\%\\); \\(0.26\\) is \\(26\\) hundredths.",
        "misconceptionId": "G4-PERCENT:r10-B"
      },
      {
        "text": "\\(48\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(22\\) squares of \\(100\\) is \\(22\\%\\), and \\(0.26\\) is \\(26\\%\\), so together they are \\(22\\% + 26\\% = 48\\%\\)."
      },
      {
        "text": "\\(28\\%\\)",
        "correct": false,
        "feedback": "Chose \\(28\\%\\). Used only the \\(6\\) of \\(0.26\\) as the tomatoes' percentage and added the beans' \\(22\\%\\); the whole of \\(0.26\\) is \\(26\\) hundredths, so \\(26\\%\\).",
        "misconceptionId": "G4-PERCENT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding a school shop's two differently written shares.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PERCENT:r10-A",
        "description": "Chose \\(52\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Gave the squares that hold neither crop; the two crops themselves fill \\(22\\) squares and \\(26\\) squares of the hundred.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:r10-B",
        "description": "Chose \\(24.6\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Changed \\(0.26\\) into \\(2.6\\%\\) by moving its digits one place instead of two, then added the beans' \\(22\\%\\); \\(0.26\\) is \\(26\\) hundredths.",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      },
      {
        "misconceptionId": "G4-PERCENT:r10-D",
        "description": "Chose \\(28\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Used only the \\(6\\) of \\(0.26\\) as the tomatoes' percentage and added the beans' \\(22\\%\\); the whole of \\(0.26\\) is \\(26\\) hundredths, so \\(26\\%\\).",
        "remediation": "A percentage counts parts in every hundred: 25% is 25/100, a quarter, so 25% of ₹80 is ₹20. Change every form to hundredths before comparing."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Ravi cut \\(1.75\\) m from a plank, then a piece \\(0.6\\) m longer. \\(3.4\\) m of plank is left. How long was the plank?",
    "options": [
      {
        "text": "\\(4.1\\) metres",
        "correct": false,
        "feedback": "Chose \\(4.1\\) metres. Added the two sawn pieces, \\(1.75 + 2.35\\), and gave that as the plank, so the \\(3.4\\) m still uncut was not counted in.",
        "misconceptionId": "G4-COUNT:r11-A"
      },
      {
        "text": "\\(7.5\\) metres",
        "correct": true,
        "feedback": "Correct. The second piece is \\(1.75 + 0.6 = 2.35\\), the cuts total \\(1.75 + 2.35 = 4.1\\), so the plank was \\(4.1 + 3.4 = 7.5\\) metres."
      },
      {
        "text": "\\(6.3\\) metres",
        "correct": false,
        "feedback": "Chose \\(6.3\\) metres. Made the second piece \\(0.6\\) m shorter than the first, \\(1.15\\) m, when the question says it is longer, giving \\(1.75 + 1.15 + 3.4\\).",
        "misconceptionId": "G4-DECCOMPARE:r11-C"
      },
      {
        "text": "\\(8.65\\) metres",
        "correct": false,
        "feedback": "Chose \\(8.65\\) metres. Took the second piece as twice the first, \\(3.5\\) m, instead of \\(0.6\\) m longer, giving \\(1.75 + 3.5 + 3.4\\).",
        "misconceptionId": "G4-DECCOMPARE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a cloth roll's length before any cuts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r11-A",
        "description": "Chose \\(4.1\\) metres",
        "rootCause": "Counting Off-By-One — Added the two sawn pieces, \\(1.75 + 2.35\\), and gave that as the plank, so the \\(3.4\\) m still uncut was not counted in.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r11-C",
        "description": "Chose \\(6.3\\) metres",
        "rootCause": "Decimals Compared as Whole Numbers — Made the second piece \\(0.6\\) m shorter than the first, \\(1.15\\) m, when the question says it is longer, giving \\(1.75 + 1.15 + 3.4\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G4-DECCOMPARE:r11-D",
        "description": "Chose \\(8.65\\) metres",
        "rootCause": "Decimals Compared as Whole Numbers — Took the second piece as twice the first, \\(3.5\\) m, instead of \\(0.6\\) m longer, giving \\(1.75 + 3.5 + 3.4\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Ratio and mixed problems",
    "question": "Nita mixes \\(1.2\\) kilograms of putty for each of \\(5\\) walls. Sand is \\(25\\%\\) and lime \\(10\\%\\) of that putty. What mass is neither?",
    "options": [
      {
        "text": "\\(2.1\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(2.1\\) kilograms. Reported the sand and lime together, \\(1.5 + 0.6 = 2.1\\) kilograms, when the question asks for the putty that is neither. That leaves \\(3.9\\) kilograms.",
        "misconceptionId": "G4-WRONGQ:r12-A"
      },
      {
        "text": "\\(3.3\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(3.3\\) kilograms. Read the lime's \\(10\\%\\) as \\(20\\%\\), so \\(1.2\\) kilograms came off instead of \\(0.6\\), giving \\(6 − 1.5 − 1.2 = 3.3\\). Lime is a tenth of the putty, \\(0.6\\) kilograms, which leaves \\(3.9\\) kilograms.",
        "misconceptionId": "G4-PERCENT:r12-B"
      },
      {
        "text": "\\(4.05\\) kilograms",
        "correct": false,
        "feedback": "Chose \\(4.05\\) kilograms. Took \\(25\\%\\) off the \\(6\\) kilograms to reach \\(4.5\\), then took \\(10\\%\\) off that \\(4.5\\) as well. Both percentages belong to the original \\(6\\) kilograms, leaving \\(3.9\\).",
        "misconceptionId": "G4-PERCENT:r12-C"
      },
      {
        "text": "\\(3.9\\) kilograms",
        "correct": true,
        "feedback": "Correct. \\(5\\) walls take \\(1.2 × 5 = 6\\) kilograms. Sand is \\(1.5\\) and lime \\(0.6\\), so \\(6 − 1.5 − 0.6 = 3.9\\) kilograms."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking two percentages off a compost mix.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGQ:r12-A",
        "description": "Chose \\(2.1\\) kilograms",
        "rootCause": "Wrong Value Reported — Reported the sand and lime together, \\(1.5 + 0.6 = 2.1\\) kilograms, when the question asks for the putty that is neither.",
        "remediation": "That leaves \\(3.9\\) kilograms."
      },
      {
        "misconceptionId": "G4-PERCENT:r12-B",
        "description": "Chose \\(3.3\\) kilograms",
        "rootCause": "Percentage Read as a Plain Number — Read the lime's \\(10\\%\\) as \\(20\\%\\), so \\(1.2\\) kilograms came off instead of \\(0.6\\), giving \\(6 − 1.5 − 1.2 = 3.3\\).",
        "remediation": "Lime is a tenth of the putty, \\(0.6\\) kilograms, which leaves \\(3.9\\) kilograms."
      },
      {
        "misconceptionId": "G4-PERCENT:r12-C",
        "description": "Chose \\(4.05\\) kilograms",
        "rootCause": "Percentage Read as a Plain Number — Took \\(25\\%\\) off the \\(6\\) kilograms to reach \\(4.5\\), then took \\(10\\%\\) off that \\(4.5\\) as well.",
        "remediation": "Both percentages belong to the original \\(6\\) kilograms, leaving \\(3.9\\)."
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
  title: "Decimals, Percentages and Ratio — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Decimal place value, comparing, ordering and rounding, adding and subtracting decimals, multiplying and dividing by 10 and 100, percentages and equivalence, and ratio and mixed problems — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working backwards from a part to the whole, ordering a value given as a decimal, a percentage and a fraction, and testing whether a statement is true. Many questions join two ideas, so write your working before you choose. It is untimed. A decimal is written like 3.6 or 4.05: the digits after the point are tenths, then hundredths. A percentage like 45% means 45 in every 100. A ratio is written like 2 : 3.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
