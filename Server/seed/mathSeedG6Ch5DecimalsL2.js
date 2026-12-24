// Decimals — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-decimals-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch5DecimalsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-5-decimals";
const CHAPTER_NAME = "Decimals";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Decimal place value and reading",
  "C2": "Comparing, ordering and rounding decimals",
  "C3": "Adding and subtracting decimals",
  "C4": "Multiplying and dividing decimals by powers of ten and by whole numbers",
  "C5": "Estimating, checking and easier calculations with decimals",
  "C6": "Mixed and multi-step decimal problems"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "Which length has \\(4\\) in the hundredths place?",
    "options": [
      {
        "text": "\\(4.31\\) m",
        "correct": false,
        "feedback": "Chose \\(4.31\\) m. Took the leading \\(4\\) as the hundredths because it sounds like hundreds. That \\(4\\) is in the ones place; hundredths is the second digit after the point.",
        "misconceptionId": "G6-DECPLACE:w1-A"
      },
      {
        "text": "\\(7.41\\) m",
        "correct": false,
        "feedback": "Chose \\(7.41\\) m. Counted the first digit after the point as hundredths. In \\(7.41\\) the \\(4\\) is tenths, so it does not fit.",
        "misconceptionId": "G6-DECPLACE:w1-B"
      },
      {
        "text": "\\(3.14\\) m",
        "correct": true,
        "feedback": "Correct. In \\(3.14\\) the digits after the point are \\(1\\) tenth and \\(4\\) hundredths, so \\(4\\) is in the hundredths place."
      },
      {
        "text": "\\(1.304\\) m",
        "correct": false,
        "feedback": "Chose \\(1.304\\) m. Took the last digit as the hundredths. In \\(1.304\\) the \\(4\\) is third after the point, thousandths.",
        "misconceptionId": "G6-DECCOMPARE:w1-D"
      }
    ],
    "retryHint": "List the places after the point in order, then check each length's second digit.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:w1-A",
        "description": "Chose \\(4.31\\) m",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Took the leading \\(4\\) as the hundredths because it sounds like hundreds.",
        "remediation": "That \\(4\\) is in the ones place; hundredths is the second digit after the point."
      },
      {
        "misconceptionId": "G6-DECPLACE:w1-B",
        "description": "Chose \\(7.41\\) m",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Counted the first digit after the point as hundredths.",
        "remediation": "In \\(7.41\\) the \\(4\\) is tenths, so it does not fit."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:w1-D",
        "description": "Chose \\(1.304\\) m",
        "rootCause": "Decimals Compared as Whole Numbers — Took the last digit as the hundredths.",
        "remediation": "In \\(1.304\\) the \\(4\\) is third after the point, thousandths."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A bus ticket costs ₹\\(9.35\\). What do \\(10\\) tickets cost?",
    "options": [
      {
        "text": "₹\\(93.50\\)",
        "correct": true,
        "feedback": "Correct. Each digit moves one place left: \\(9.35 × 10 = 93.5\\), which is ₹\\(93.50\\)."
      },
      {
        "text": "₹\\(19.35\\)",
        "correct": false,
        "feedback": "Chose ₹\\(19.35\\). Added \\(10\\) to the price instead of multiplying by \\(10\\): \\(9.35 + 10 = 19.35\\). Ten tickets means ten prices: \\(9.35 × 10 = 93.5\\), which is ₹\\(93.50\\).",
        "misconceptionId": "G6-SHIFT10:w2-B"
      },
      {
        "text": "₹\\(90.35\\)",
        "correct": false,
        "feedback": "Chose ₹\\(90.35\\). Multiplied only the whole part by \\(10\\) and left the \\(0.35\\) as it was: \\(9 × 10 = 90\\), so \\(90.35\\). The \\(0.35\\) moves too: \\(9.35 × 10 = 93.5\\).",
        "misconceptionId": "G6-INCOMPLETE:w2-C"
      },
      {
        "text": "₹\\(9.35\\)",
        "correct": false,
        "feedback": "Chose ₹\\(9.35\\). Gave back the price of one ticket and multiplied nothing. Ten tickets cost ten prices: \\(9.35 × 10 = 93.5\\).",
        "misconceptionId": "G6-WORKBACK:w2-D"
      }
    ],
    "retryHint": "Think of ten equal prices put together, and keep the paise in their own place.",
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:w2-B",
        "description": "Chose ₹\\(19.35\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Added \\(10\\) to the price instead of multiplying by \\(10\\): \\(9.35 + 10 = 19.35\\).",
        "remediation": "Ten tickets means ten prices: \\(9.35 × 10 = 93.5\\), which is ₹\\(93.50\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w2-C",
        "description": "Chose ₹\\(90.35\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the whole part by \\(10\\) and left the \\(0.35\\) as it was: \\(9 × 10 = 90\\), so \\(90.35\\).",
        "remediation": "The \\(0.35\\) moves too: \\(9.35 × 10 = 93.5\\)."
      },
      {
        "misconceptionId": "G6-WORKBACK:w2-D",
        "description": "Chose ₹\\(9.35\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Gave back the price of one ticket and multiplied nothing.",
        "remediation": "Ten tickets cost ten prices: \\(9.35 × 10 = 93.5\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which is longest, and why: \\(3.4\\) km; \\(3.09\\) km; \\(3.385\\) km?",
    "options": [
      {
        "text": "\\(3.385\\) km, because it has the most digits",
        "correct": false,
        "feedback": "Chose \\(3.385\\) km, because it has the most digits. Picked the number with the most digits, \\(3.385\\), but more digits does not mean greater: \\(3.385\\) is less than \\(3.400\\).",
        "misconceptionId": "G6-DECCOMPARE:w3-A"
      },
      {
        "text": "\\(3.385\\) km, because \\(385\\) is more than \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(3.385\\) km, because \\(385\\) is more than \\(4\\). Compared \\(385\\) with \\(4\\) as whole numbers, but \\(3.4\\) is \\(3.400\\) and \\(400\\) thousandths is more than \\(385\\) thousandths.",
        "misconceptionId": "G6-DECCOMPARE:w3-B"
      },
      {
        "text": "\\(3.09\\) km, because \\(9\\) is the biggest digit",
        "correct": false,
        "feedback": "Chose \\(3.09\\) km, because \\(9\\) is the biggest digit. Picked the number holding the biggest digit, \\(9\\), but that \\(9\\) is in the hundredths place, and \\(3.09\\) has \\(0\\) tenths.",
        "misconceptionId": "G6-DECPLACE:w3-C"
      },
      {
        "text": "\\(3.4\\) km, because its \\(4\\) tenths is the most",
        "correct": true,
        "feedback": "Correct. All three have \\(3\\) units, and the tenths are \\(4\\), \\(0\\) and \\(3\\), so \\(3.4\\) km is longest."
      }
    ],
    "retryHint": "Compare the whole parts first, then the digits one place at a time.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:w3-A",
        "description": "Chose \\(3.385\\) km, because it has the most digits",
        "rootCause": "Decimals Compared as Whole Numbers — Picked the number with the most digits, \\(3.385\\), but more digits does not mean greater: \\(3.385\\) is less than \\(3.400\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:w3-B",
        "description": "Chose \\(3.385\\) km, because \\(385\\) is more than \\(4\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Compared \\(385\\) with \\(4\\) as whole numbers, but \\(3.4\\) is \\(3.400\\) and \\(400\\) thousandths is more than \\(385\\) thousandths.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-DECPLACE:w3-C",
        "description": "Chose \\(3.09\\) km, because \\(9\\) is the biggest digit",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Picked the number holding the biggest digit, \\(9\\), but that \\(9\\) is in the hundredths place, and \\(3.09\\) has \\(0\\) tenths.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "About how many kilograms: \\(3.9\\) kg of apples plus \\(6.2\\) kg of pears?",
    "options": [
      {
        "text": "\\(2\\) kg",
        "correct": false,
        "feedback": "Chose \\(2\\) kg. Subtracted the nearer whole numbers, \\(6 − 4 = 2\\), instead of adding. Adding them gives \\(4 + 6 = 10\\) kg.",
        "misconceptionId": "G6-DECROUND:w4-A"
      },
      {
        "text": "\\(10\\) kg",
        "correct": true,
        "feedback": "Correct. \\(3.9\\) is about \\(4\\) and \\(6.2\\) is about \\(6\\), so \\(4 + 6 = 10\\) kg."
      },
      {
        "text": "\\(9\\) kg",
        "correct": false,
        "feedback": "Chose \\(9\\) kg. Cut off the decimal part of each weight, \\(3\\) and \\(6\\), then added: \\(3 + 6 = 9\\). The weight \\(3.9\\) is nearer \\(4\\), so \\(4 + 6 = 10\\) kg.",
        "misconceptionId": "G6-DECROUND:w4-C"
      },
      {
        "text": "\\(24\\) kg",
        "correct": false,
        "feedback": "Chose \\(24\\) kg. Multiplied the nearer whole numbers, \\(4 × 6 = 24\\), instead of adding. Adding them gives \\(4 + 6 = 10\\) kg.",
        "misconceptionId": "G6-DECROUND:w4-D"
      }
    ],
    "retryHint": "Find the whole number each weight is closest to, then combine the two.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECROUND:w4-A",
        "description": "Chose \\(2\\) kg",
        "rootCause": "Rounded to the Wrong Whole Number — Subtracted the nearer whole numbers, \\(6 − 4 = 2\\), instead of adding.",
        "remediation": "Adding them gives \\(4 + 6 = 10\\) kg."
      },
      {
        "misconceptionId": "G6-DECROUND:w4-C",
        "description": "Chose \\(9\\) kg",
        "rootCause": "Rounded to the Wrong Whole Number — Cut off the decimal part of each weight, \\(3\\) and \\(6\\), then added: \\(3 + 6 = 9\\).",
        "remediation": "The weight \\(3.9\\) is nearer \\(4\\), so \\(4 + 6 = 10\\) kg."
      },
      {
        "misconceptionId": "G6-DECROUND:w4-D",
        "description": "Chose \\(24\\) kg",
        "rootCause": "Rounded to the Wrong Whole Number — Multiplied the nearer whole numbers, \\(4 × 6 = 24\\), instead of adding.",
        "remediation": "Adding them gives \\(4 + 6 = 10\\) kg."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A shop has \\(5.8\\) kg of sugar and gets \\(4.9\\) kg more. Total?",
    "options": [
      {
        "text": "\\(10.17\\) kg",
        "correct": false,
        "feedback": "Chose \\(10.17\\) kg. Carried the \\(1\\) into the units, \\(5 + 4 + 1 = 10\\), but also wrote all \\(17\\) tenths after the point. Once the \\(1\\) is carried only \\(7\\) tenths stay.",
        "misconceptionId": "G6-CARRY:w5-A"
      },
      {
        "text": "\\(9.17\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.17\\) kg. Added the whole parts and the tenths separately, \\(5 + 4 = 9\\) and \\(8 + 9 = 17\\), and wrote them either side of the point. \\(17\\) tenths is \\(1\\) whole and \\(7\\) tenths, so the \\(1\\) carries into the units.",
        "misconceptionId": "G6-DECALIGN:w5-B"
      },
      {
        "text": "\\(9.7\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.7\\) kg. Added the tenths, \\(8 + 9 = 17\\), wrote the \\(7\\) and dropped the carried \\(1\\). That \\(1\\) is a whole kilogram, so the wholes are \\(5 + 4 + 1 = 10\\).",
        "misconceptionId": "G6-CARRY:w5-C"
      },
      {
        "text": "\\(10.7\\) kg",
        "correct": true,
        "feedback": "Correct. \\(8\\) tenths + \\(9\\) tenths = \\(17\\) tenths, which is \\(1\\) whole and \\(7\\) tenths, so \\(5 + 4 + 1 = 10\\) wholes and \\(10.7\\) kg."
      }
    ],
    "retryHint": "Add the tenths first, then the wholes, and carry any \\(10\\) tenths across the point as \\(1\\) whole.",
    "backward": "Adding and subtracting decimals using place value, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CARRY:w5-A",
        "description": "Chose \\(10.17\\) kg",
        "rootCause": "Carry Missed or Doubled When Adding — Carried the \\(1\\) into the units, \\(5 + 4 + 1 = 10\\), but also wrote all \\(17\\) tenths after the point.",
        "remediation": "Once the \\(1\\) is carried only \\(7\\) tenths stay."
      },
      {
        "misconceptionId": "G6-DECALIGN:w5-B",
        "description": "Chose \\(9.17\\) kg",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Added the whole parts and the tenths separately, \\(5 + 4 = 9\\) and \\(8 + 9 = 17\\), and wrote them either side of the point.",
        "remediation": "\\(17\\) tenths is \\(1\\) whole and \\(7\\) tenths, so the \\(1\\) carries into the units."
      },
      {
        "misconceptionId": "G6-CARRY:w5-C",
        "description": "Chose \\(9.7\\) kg",
        "rootCause": "Carry Missed or Doubled When Adding — Added the tenths, \\(8 + 9 = 17\\), wrote the \\(7\\) and dropped the carried \\(1\\).",
        "remediation": "That \\(1\\) is a whole kilogram, so the wholes are \\(5 + 4 + 1 = 10\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Pay ₹\\(60\\) for \\(3\\) equal cakes; change ₹\\(16.50\\). Price of one cake?",
    "options": [
      {
        "text": "₹\\(43.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(43.50\\). Subtracted the change from \\(60\\), \\(60 − 16.50 = 43.50\\), which is the cost of all three cakes; one cake is a third of that, \\(43.50 ÷ 3 = 14.50\\).",
        "misconceptionId": "G6-MULTISTEP:w6-A"
      },
      {
        "text": "₹\\(5.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(5.50\\). Divided the change by \\(3\\), \\(16.50 ÷ 3 = 5.50\\); the change is not shared among the cakes, so first \\(60 − 16.50 = 43.50\\) and then \\(43.50 ÷ 3 = 14.50\\).",
        "misconceptionId": "G6-OTHER:w6-B"
      },
      {
        "text": "₹\\(14.50\\)",
        "correct": true,
        "feedback": "Correct. The cakes cost \\(60 − 16.50 = 43.50\\) together, then \\(43.50 ÷ 3 = 14.50\\)."
      },
      {
        "text": "₹\\(20\\)",
        "correct": false,
        "feedback": "Chose ₹\\(20\\). Divided the ₹\\(60\\) by \\(3\\), \\(60 ÷ 3 = 20\\), ignoring that part of it came back as change; the cakes cost \\(60 − 16.50 = 43.50\\) and \\(43.50 ÷ 3 = 14.50\\).",
        "misconceptionId": "G6-INCOMPLETE:w6-D"
      }
    ],
    "retryHint": "First find what all three cakes cost together, then share that equally.",
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTISTEP:w6-A",
        "description": "Chose ₹\\(43.50\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Subtracted the change from \\(60\\), \\(60 − 16.50 = 43.50\\), which is the cost of all three cakes; one cake is a third of that, \\(43.50 ÷ 3 = 14.50\\).",
        "remediation": "List what each step finds, and check the last line answers the question: the change, the share, or the amount left."
      },
      {
        "misconceptionId": "G6-OTHER:w6-B",
        "description": "Chose ₹\\(5.50\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided the change by \\(3\\), \\(16.50 ÷ 3 = 5.50\\); the change is not shared among the cakes, so first \\(60 − 16.50 = 43.50\\) and then \\(43.50 ÷ 3 = 14.50\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w6-D",
        "description": "Chose ₹\\(20\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the ₹\\(60\\) by \\(3\\), \\(60 ÷ 3 = 20\\), ignoring that part of it came back as change; the cakes cost \\(60 − 16.50 = 43.50\\) and \\(43.50 ÷ 3 = 14.50\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Round \\(14.36\\) seconds to one decimal place.",
    "options": [
      {
        "text": "\\(14.4\\) seconds",
        "correct": true,
        "feedback": "Correct. The digit after the tenths is \\(6\\), which is \\(5\\) or more, so \\(14.3\\) goes up to \\(14.4\\) seconds."
      },
      {
        "text": "\\(14.3\\) seconds",
        "correct": false,
        "feedback": "Chose \\(14.3\\) seconds. Cut the \\(6\\) off without rounding, leaving \\(14.3\\), but \\(6\\) hundredths is \\(5\\) or more, so the \\(3\\) tenths goes up to \\(4\\).",
        "misconceptionId": "G6-ROUND:w7-B"
      },
      {
        "text": "\\(14\\) seconds",
        "correct": false,
        "feedback": "Chose \\(14\\) seconds. Rounded to a whole number instead, \\(14.36\\) to \\(14\\), but one decimal place keeps the tenths digit.",
        "misconceptionId": "G6-ROUND:w7-C"
      },
      {
        "text": "\\(14.6\\) seconds",
        "correct": false,
        "feedback": "Chose \\(14.6\\) seconds. Took the \\(6\\) as the rounded tenths digit, but the tenths digit starts as \\(3\\) and rounds up to \\(4\\).",
        "misconceptionId": "G6-ROUND:w7-D"
      }
    ],
    "retryHint": "Say which place the answer must stop at, then deal with the digit after it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:w7-B",
        "description": "Chose \\(14.3\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — Cut the \\(6\\) off without rounding, leaving \\(14.3\\), but \\(6\\) hundredths is \\(5\\) or more, so the \\(3\\) tenths goes up to \\(4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:w7-C",
        "description": "Chose \\(14\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — Rounded to a whole number instead, \\(14.36\\) to \\(14\\), but one decimal place keeps the tenths digit.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:w7-D",
        "description": "Chose \\(14.6\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — Took the \\(6\\) as the rounded tenths digit, but the tenths digit starts as \\(3\\) and rounds up to \\(4\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A \\(48\\) km trek takes \\(8\\) equal days. How far is each day?",
    "options": [
      {
        "text": "\\(40\\) km",
        "correct": false,
        "feedback": "Chose \\(40\\) km. Subtracted the number of days from the distance, \\(48 − 8 = 40\\), instead of sharing it equally. Sharing \\(48\\) km over \\(8\\) days gives \\(48 ÷ 8 = 6\\) km.",
        "misconceptionId": "G6-WRONGOP:w8-A"
      },
      {
        "text": "\\(6\\) km",
        "correct": true,
        "feedback": "Correct. Share \\(48\\) km equally over \\(8\\) days: \\(48 ÷ 8 = 6\\) km each day."
      },
      {
        "text": "\\(56\\) km",
        "correct": false,
        "feedback": "Chose \\(56\\) km. Added the number of days to the distance, \\(48 + 8 = 56\\). Sharing equally means \\(48 ÷ 8 = 6\\) km.",
        "misconceptionId": "G6-OTHER:w8-C"
      },
      {
        "text": "\\(384\\) km",
        "correct": false,
        "feedback": "Chose \\(384\\) km. Multiplied the distance by the number of days, \\(48 × 8 = 384\\). Sharing equally means \\(48 ÷ 8 = 6\\) km.",
        "misconceptionId": "G6-OTHER:w8-D"
      }
    ],
    "retryHint": "Ask how many eights make \\(48\\), or share \\(48\\) into \\(8\\) equal groups.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:w8-A",
        "description": "Chose \\(40\\) km",
        "rootCause": "Wrong Operation Substituted — Subtracted the number of days from the distance, \\(48 − 8 = 40\\), instead of sharing it equally.",
        "remediation": "Sharing \\(48\\) km over \\(8\\) days gives \\(48 ÷ 8 = 6\\) km."
      },
      {
        "misconceptionId": "G6-OTHER:w8-C",
        "description": "Chose \\(56\\) km",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the number of days to the distance, \\(48 + 8 = 56\\).",
        "remediation": "Sharing equally means \\(48 ÷ 8 = 6\\) km."
      },
      {
        "misconceptionId": "G6-OTHER:w8-D",
        "description": "Chose \\(384\\) km",
        "rootCause": "Not Yet Grouped (Grade 6) — Multiplied the distance by the number of days, \\(48 × 8 = 384\\).",
        "remediation": "Sharing equally means \\(48 ÷ 8 = 6\\) km."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "A tank holds four and seven thousandths litres. Write that as a decimal.",
    "options": [
      {
        "text": "\\(4.7\\) litres",
        "correct": false,
        "feedback": "Chose \\(4.7\\) litres. Wrote the \\(7\\) in the first place after the point, which is tenths. Seven thousandths needs two zeros before the \\(7\\) in the third place.",
        "misconceptionId": "G6-DECPLACE:d1-A"
      },
      {
        "text": "\\(4.07\\) litres",
        "correct": false,
        "feedback": "Chose \\(4.07\\) litres. Used two places after the point for thousandths, so the \\(7\\) sits in hundredths. Thousandths is the third place, so \\(4.007\\) litres.",
        "misconceptionId": "G6-SHIFT10:d1-B"
      },
      {
        "text": "\\(4.007\\) litres",
        "correct": true,
        "feedback": "Correct. Seven thousandths puts the \\(7\\) in the third place after the point, with \\(0\\) tenths and \\(0\\) hundredths, so four and seven thousandths is \\(4.007\\) litres."
      },
      {
        "text": "\\(7.004\\) litres",
        "correct": false,
        "feedback": "Chose \\(7.004\\) litres. Swapped the two parts, so the \\(7\\) became the whole number and the \\(4\\) the thousandths. The \\(4\\) is the whole number and the \\(7\\) is thousandths.",
        "misconceptionId": "G6-DECPLACE:d1-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d1-A",
        "description": "Chose \\(4.7\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the \\(7\\) in the first place after the point, which is tenths.",
        "remediation": "Seven thousandths needs two zeros before the \\(7\\) in the third place."
      },
      {
        "misconceptionId": "G6-SHIFT10:d1-B",
        "description": "Chose \\(4.07\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Used two places after the point for thousandths, so the \\(7\\) sits in hundredths.",
        "remediation": "Thousandths is the third place, so \\(4.007\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:d1-D",
        "description": "Chose \\(7.004\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Swapped the two parts, so the \\(7\\) became the whole number and the \\(4\\) the thousandths.",
        "remediation": "The \\(4\\) is the whole number and the \\(7\\) is thousandths."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Divide \\(63.4\\) litres by \\(100\\), then double the result.",
    "options": [
      {
        "text": "\\(12.68\\) litres",
        "correct": false,
        "feedback": "Chose \\(12.68\\) litres. Moved the point one place left for ÷\\(100\\): \\(63.4 ÷ 10 = 6.34\\), then doubled: \\(6.34 + 6.34 = 12.68\\). Dividing by \\(100\\) moves it two places: \\(63.4 ÷ 100 = 0.634\\).",
        "misconceptionId": "G6-SHIFT10:d2-A"
      },
      {
        "text": "\\(1.268\\) litres",
        "correct": true,
        "feedback": "Correct. Dividing by \\(100\\) moves the point two places left: \\(63.4 ÷ 100 = 0.634\\). Doubling: \\(0.634 + 0.634 = 1.268\\)."
      },
      {
        "text": "\\(126.8\\) litres",
        "correct": false,
        "feedback": "Chose \\(126.8\\) litres. Doubled \\(63.4\\) and never divided by \\(100\\): \\(63.4 + 63.4 = 126.8\\). Divide first: \\(63.4 ÷ 100 = 0.634\\), then \\(0.634 + 0.634 = 1.268\\).",
        "misconceptionId": "G6-HALFDOUBLE:d2-C"
      },
      {
        "text": "\\(0.317\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.317\\) litres. Halved the \\(0.634\\) instead of doubling it: \\(0.634 ÷ 2 = 0.317\\). Doubling adds it to itself: \\(0.634 + 0.634 = 1.268\\).",
        "misconceptionId": "G6-HALFDOUBLE:d2-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d2-A",
        "description": "Chose \\(12.68\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place left for ÷\\(100\\): \\(63.4 ÷ 10 = 6.34\\), then doubled: \\(6.34 + 6.34 = 12.68\\).",
        "remediation": "Dividing by \\(100\\) moves it two places: \\(63.4 ÷ 100 = 0.634\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d2-C",
        "description": "Chose \\(126.8\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled \\(63.4\\) and never divided by \\(100\\): \\(63.4 + 63.4 = 126.8\\).",
        "remediation": "Divide first: \\(63.4 ÷ 100 = 0.634\\), then \\(0.634 + 0.634 = 1.268\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d2-D",
        "description": "Chose \\(0.317\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the \\(0.634\\) instead of doubling it: \\(0.634 ÷ 2 = 0.317\\).",
        "remediation": "Doubling adds it to itself: \\(0.634 + 0.634 = 1.268\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Order from smallest to greatest: \\(0.6\\); \\(0.58\\); \\(0.605\\); \\(0.059\\)",
    "options": [
      {
        "text": "\\(0.605\\); \\(0.6\\); \\(0.58\\); \\(0.059\\)",
        "correct": false,
        "feedback": "Chose \\(0.605\\); \\(0.6\\); \\(0.58\\); \\(0.059\\). Put the greatest first and the smallest last, but the question asks smallest to greatest.",
        "misconceptionId": "G6-WRONGQ:d3-A"
      },
      {
        "text": "\\(0.6\\); \\(0.58\\); \\(0.059\\); \\(0.605\\)",
        "correct": false,
        "feedback": "Chose \\(0.6\\); \\(0.58\\); \\(0.059\\); \\(0.605\\). Read the digits after the point as whole numbers, \\(6\\), \\(58\\), \\(59\\) and \\(605\\), but \\(0.6\\) is \\(0.600\\), which is more than \\(0.580\\).",
        "misconceptionId": "G6-DECCOMPARE:d3-B"
      },
      {
        "text": "\\(0.059\\); \\(0.58\\); \\(0.605\\); \\(0.6\\)",
        "correct": false,
        "feedback": "Chose \\(0.059\\); \\(0.58\\); \\(0.605\\); \\(0.6\\). Ordered by the tenths digit and then put the longer \\(0.605\\) ahead of \\(0.6\\) in the tie, but \\(0.6\\) is \\(0.600\\) and \\(600\\) is less than \\(605\\).",
        "misconceptionId": "G6-DECCOMPARE:d3-C"
      },
      {
        "text": "\\(0.059\\); \\(0.58\\); \\(0.6\\); \\(0.605\\)",
        "correct": true,
        "feedback": "Correct. Write each with three places: \\(0.600\\); \\(0.580\\); \\(0.605\\); \\(0.059\\), so the order is \\(0.059\\); \\(0.58\\); \\(0.6\\); \\(0.605\\)."
      }
    ],
    "backward": "Ordering numbers with up to two decimal places, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d3-A",
        "description": "Chose \\(0.605\\); \\(0.6\\); \\(0.58\\); \\(0.059\\)",
        "rootCause": "Wrong Value Reported — Put the greatest first and the smallest last, but the question asks smallest to greatest.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d3-B",
        "description": "Chose \\(0.6\\); \\(0.58\\); \\(0.059\\); \\(0.605\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Read the digits after the point as whole numbers, \\(6\\), \\(58\\), \\(59\\) and \\(605\\), but \\(0.6\\) is \\(0.600\\), which is more than \\(0.580\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d3-C",
        "description": "Chose \\(0.059\\); \\(0.58\\); \\(0.605\\); \\(0.6\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Ordered by the tenths digit and then put the longer \\(0.605\\) ahead of \\(0.6\\) in the tie, but \\(0.6\\) is \\(0.600\\) and \\(600\\) is less than \\(605\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Estimate first. Potatoes \\(3.4\\) kg, onions \\(0.25\\) kg. Which total is reasonable?",
    "options": [
      {
        "text": "\\(3.65\\) kg",
        "correct": true,
        "feedback": "Correct. \\(0.25\\) is about \\(0.3\\), so the total is about \\(3.4 + 0.3 = 3.7\\) kg. Only \\(3.65\\) kg is close, and \\(3.4 + 0.25 = 3.65\\) kg."
      },
      {
        "text": "\\(3.29\\) kg",
        "correct": false,
        "feedback": "Chose \\(3.29\\) kg. Added the digits after the point as whole numbers, \\(4 + 25 = 29\\), and kept \\(3\\) as the whole part. That is less than \\(3.4\\) kg, which cannot be, and \\(3.4 + 0.25 = 3.65\\) kg.",
        "misconceptionId": "G6-DECCOMPARE:d4-B"
      },
      {
        "text": "\\(5.9\\) kg",
        "correct": false,
        "feedback": "Chose \\(5.9\\) kg. Read \\(0.25\\) as \\(2.5\\) and added: \\(3.4 + 2.5 = 5.9\\). The amount \\(0.25\\) is only a quarter of a kilogram, and \\(3.4 + 0.25 = 3.65\\) kg.",
        "misconceptionId": "G6-INCOMPLETE:d4-C"
      },
      {
        "text": "\\(0.59\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.59\\) kg. Lined the digits up from the right, \\(34 + 25 = 59\\), and put the point at the front. The total must be more than \\(3.4\\) kg, and \\(3.4 + 0.25 = 3.65\\) kg.",
        "misconceptionId": "G6-DECPLACE:d4-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:d4-B",
        "description": "Chose \\(3.29\\) kg",
        "rootCause": "Decimals Compared as Whole Numbers — Added the digits after the point as whole numbers, \\(4 + 25 = 29\\), and kept \\(3\\) as the whole part.",
        "remediation": "That is less than \\(3.4\\) kg, which cannot be, and \\(3.4 + 0.25 = 3.65\\) kg."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d4-C",
        "description": "Chose \\(5.9\\) kg",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read \\(0.25\\) as \\(2.5\\) and added: \\(3.4 + 2.5 = 5.9\\).",
        "remediation": "The amount \\(0.25\\) is only a quarter of a kilogram, and \\(3.4 + 0.25 = 3.65\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:d4-D",
        "description": "Chose \\(0.59\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, \\(34 + 25 = 59\\), and put the point at the front.",
        "remediation": "The total must be more than \\(3.4\\) kg, and \\(3.4 + 0.25 = 3.65\\) kg."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Subtract \\(0.75\\) litres from \\(2.5\\) litres.",
    "options": [
      {
        "text": "\\(2.25\\) litres",
        "correct": false,
        "feedback": "Chose \\(2.25\\) litres. Subtracted the smaller digit from the larger in each column, \\(2 − 0 = 2\\), \\(7 − 5 = 2\\) and \\(5 − 0 = 5\\). Each column must take the lower number from the upper one, so \\(2.50 − 0.75 = 1.75\\).",
        "misconceptionId": "G6-BORROW:d5-A"
      },
      {
        "text": "\\(3.25\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.25\\) litres. Added the two amounts, \\(2.5 + 0.75 = 3.25\\), instead of subtracting. Taking some away leaves less than \\(2.5\\) litres.",
        "misconceptionId": "G6-OPSWAP:d5-B"
      },
      {
        "text": "\\(1.75\\) litres",
        "correct": true,
        "feedback": "Correct. \\(2.5\\) is \\(2.50\\), and \\(2.50 − 0.75 = 1.75\\), borrowing across the point."
      },
      {
        "text": "\\(1.3\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.3\\) litres. Lined the digits up from the right, reading \\(2.5\\) as \\(2.05\\): \\(2.05 − 0.75 = 1.3\\). The \\(5\\) is in the tenths place, so \\(2.5\\) is \\(2.50\\) and \\(2.50 − 0.75 = 1.75\\).",
        "misconceptionId": "G6-DECPLACE:d5-D"
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:d5-A",
        "description": "Chose \\(2.25\\) litres",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column, \\(2 − 0 = 2\\), \\(7 − 5 = 2\\) and \\(5 − 0 = 5\\).",
        "remediation": "Each column must take the lower number from the upper one, so \\(2.50 − 0.75 = 1.75\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d5-B",
        "description": "Chose \\(3.25\\) litres",
        "rootCause": "Wrong Operation Substituted — Added the two amounts, \\(2.5 + 0.75 = 3.25\\), instead of subtracting.",
        "remediation": "Taking some away leaves less than \\(2.5\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:d5-D",
        "description": "Chose \\(1.3\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(2.5\\) as \\(2.05\\): \\(2.05 − 0.75 = 1.3\\).",
        "remediation": "The \\(5\\) is in the tenths place, so \\(2.5\\) is \\(2.50\\) and \\(2.50 − 0.75 = 1.75\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Six pencils cost \\(85\\) paise each. Total, in rupees?",
    "options": [
      {
        "text": "₹\\(510\\)",
        "correct": false,
        "feedback": "Chose ₹\\(510\\). Multiplied \\(6 × 85 = 510\\) and wrote rupees after it; \\(510\\) is in paise, and \\(510 ÷ 100 = 5.10\\).",
        "misconceptionId": "G6-UNITCONV:d6-A"
      },
      {
        "text": "₹\\(0.51\\)",
        "correct": false,
        "feedback": "Chose ₹\\(0.51\\). Wrote \\(85\\) paise as ₹\\(0.085\\), dividing by \\(1000\\), and multiplied \\(6 × 0.085 = 0.51\\); \\(85\\) paise is ₹\\(0.85\\), and \\(6 × 0.85 = 5.10\\).",
        "misconceptionId": "G6-UNITCONV:d6-B"
      },
      {
        "text": "₹\\(51\\)",
        "correct": false,
        "feedback": "Chose ₹\\(51\\). Wrote \\(85\\) paise as ₹\\(8.5\\), dividing by \\(10\\), and multiplied \\(6 × 8.5 = 51\\); \\(85\\) paise is ₹\\(0.85\\), and \\(6 × 0.85 = 5.10\\).",
        "misconceptionId": "G6-UNITCONV:d6-C"
      },
      {
        "text": "₹\\(5.10\\)",
        "correct": true,
        "feedback": "Correct. \\(85\\) paise is \\(85 ÷ 100 = 0.85\\) rupees, then \\(6 × 0.85 = 5.10\\)."
      }
    ],
    "backward": "Multiplying and dividing decimals mentally using place value and multiplication facts, from Stage 6, extended here beyond mental facts to a written product.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITCONV:d6-A",
        "description": "Chose ₹\\(510\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Multiplied \\(6 × 85 = 510\\) and wrote rupees after it; \\(510\\) is in paise, and \\(510 ÷ 100 = 5.10\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-UNITCONV:d6-B",
        "description": "Chose ₹\\(0.51\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Wrote \\(85\\) paise as ₹\\(0.085\\), dividing by \\(1000\\), and multiplied \\(6 × 0.085 = 0.51\\); \\(85\\) paise is ₹\\(0.85\\), and \\(6 × 0.85 = 5.10\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-UNITCONV:d6-C",
        "description": "Chose ₹\\(51\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Wrote \\(85\\) paise as ₹\\(8.5\\), dividing by \\(10\\), and multiplied \\(6 × 8.5 = 51\\); \\(85\\) paise is ₹\\(0.85\\), and \\(6 × 0.85 = 5.10\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "A rope is \\(5 + 0.2 + 0.007\\) metres long. Write that as one decimal.",
    "options": [
      {
        "text": "\\(5.207\\) metres",
        "correct": true,
        "feedback": "Correct. The \\(0.2\\) is the tenths digit and the \\(0.007\\) is the thousandths digit, with \\(0\\) in between, so \\(5 + 0.2 + 0.007\\) is \\(5.207\\) metres."
      },
      {
        "text": "\\(5.027\\) metres",
        "correct": false,
        "feedback": "Chose \\(5.027\\) metres. Put the \\(2\\) of \\(0.2\\) in the hundredths place, as if it were \\(0.02\\). The \\(2\\) is \\(2\\) tenths, in the first place after the point, so \\(5.207\\) metres.",
        "misconceptionId": "G6-DECPLACE:d7-B"
      },
      {
        "text": "\\(5.72\\) metres",
        "correct": false,
        "feedback": "Chose \\(5.72\\) metres. Wrote the small parts backwards, \\(7\\) before \\(2\\). The \\(0.2\\) comes first, in tenths, then the \\(7\\) in thousandths, so \\(5.207\\) metres.",
        "misconceptionId": "G6-DECPLACE:d7-C"
      },
      {
        "text": "\\(5.27\\) metres",
        "correct": false,
        "feedback": "Chose \\(5.27\\) metres. Closed up the gap between the parts and lost the \\(0\\) in the hundredths place. The \\(0.007\\) part needs its \\(7\\) in the third place, so \\(5.207\\) metres.",
        "misconceptionId": "G6-DECPLACE:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d7-B",
        "description": "Chose \\(5.027\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Put the \\(2\\) of \\(0.2\\) in the hundredths place, as if it were \\(0.02\\).",
        "remediation": "The \\(2\\) is \\(2\\) tenths, in the first place after the point, so \\(5.207\\) metres."
      },
      {
        "misconceptionId": "G6-DECPLACE:d7-C",
        "description": "Chose \\(5.72\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the small parts backwards, \\(7\\) before \\(2\\).",
        "remediation": "The \\(0.2\\) comes first, in tenths, then the \\(7\\) in thousandths, so \\(5.207\\) metres."
      },
      {
        "misconceptionId": "G6-DECPLACE:d7-D",
        "description": "Chose \\(5.27\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Closed up the gap between the parts and lost the \\(0\\) in the hundredths place.",
        "remediation": "The \\(0.007\\) part needs its \\(7\\) in the third place, so \\(5.207\\) metres."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Multiply \\(4.7\\) litres by \\(6\\), then double the result.",
    "options": [
      {
        "text": "\\(28.2\\) litres",
        "correct": false,
        "feedback": "Chose \\(28.2\\) litres. Multiplied \\(4.7\\) by \\(6\\) and stopped there: \\(4.7 × 6 = 28.2\\). The result is doubled as well: \\(28.2 + 28.2 = 56.4\\).",
        "misconceptionId": "G6-MULTISTEP:d8-A"
      },
      {
        "text": "\\(56.4\\) litres",
        "correct": true,
        "feedback": "Correct. Six lots of \\(4.7\\) make \\(24\\) and \\(4.2\\), so \\(4.7 × 6 = 28.2\\). Doubling: \\(28.2 + 28.2 = 56.4\\)."
      },
      {
        "text": "\\(5.64\\) litres",
        "correct": false,
        "feedback": "Chose \\(5.64\\) litres. Got the digits \\(564\\) right but put the point after the first digit. The product \\(28.2\\) is about \\(28\\), so its double is about \\(56\\): \\(28.2 + 28.2 = 56.4\\).",
        "misconceptionId": "G6-DECPLACE:d8-C"
      },
      {
        "text": "\\(48.84\\) litres",
        "correct": false,
        "feedback": "Chose \\(48.84\\) litres. Multiplied the whole part and the tenths separately with no carry: \\(6 × 4 = 24\\) and \\(6 × 7 = 42\\), written \\(24.42\\), then doubled: \\(24.42 + 24.42 = 48.84\\). The \\(42\\) tenths carry \\(4\\) whole litres: \\(4.7 × 6 = 28.2\\).",
        "misconceptionId": "G6-CARRY:d8-D"
      }
    ],
    "backward": "Multiplying and dividing decimals mentally using place value and multiplication facts, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTISTEP:d8-A",
        "description": "Chose \\(28.2\\) litres",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied \\(4.7\\) by \\(6\\) and stopped there: \\(4.7 × 6 = 28.2\\).",
        "remediation": "The result is doubled as well: \\(28.2 + 28.2 = 56.4\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d8-C",
        "description": "Chose \\(5.64\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Got the digits \\(564\\) right but put the point after the first digit.",
        "remediation": "The product \\(28.2\\) is about \\(28\\), so its double is about \\(56\\): \\(28.2 + 28.2 = 56.4\\)."
      },
      {
        "misconceptionId": "G6-CARRY:d8-D",
        "description": "Chose \\(48.84\\) litres",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied the whole part and the tenths separately with no carry: \\(6 × 4 = 24\\) and \\(6 × 7 = 42\\), written \\(24.42\\), then doubled: \\(24.42 + 24.42 = 48.84\\).",
        "remediation": "The \\(42\\) tenths carry \\(4\\) whole litres: \\(4.7 × 6 = 28.2\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Round \\(36.249\\) metres to one decimal place.",
    "options": [
      {
        "text": "\\(36.2\\) metres",
        "correct": true,
        "feedback": "Correct. The hundredths digit is \\(4\\), which is below \\(5\\), so the \\(2\\) stays: \\(36.2\\) metres."
      },
      {
        "text": "\\(36.3\\) metres",
        "correct": false,
        "feedback": "Chose \\(36.3\\) metres. Rounded \\(36.249\\) up to \\(36.25\\) and then again to \\(36.3\\), but only the hundredths digit \\(4\\) decides, so the \\(2\\) stays.",
        "misconceptionId": "G6-ROUND:d9-B"
      },
      {
        "text": "\\(36.25\\) metres",
        "correct": false,
        "feedback": "Chose \\(36.25\\) metres. Rounded to two decimal places instead of one, \\(36.249\\) to \\(36.25\\), but the question asks for one decimal place.",
        "misconceptionId": "G6-ROUND:d9-C"
      },
      {
        "text": "\\(36\\) metres",
        "correct": false,
        "feedback": "Chose \\(36\\) metres. Rounded to a whole number instead, \\(36.249\\) to \\(36\\), but one decimal place keeps the tenths digit.",
        "misconceptionId": "G6-ROUND:d9-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d9-B",
        "description": "Chose \\(36.3\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(36.249\\) up to \\(36.25\\) and then again to \\(36.3\\), but only the hundredths digit \\(4\\) decides, so the \\(2\\) stays.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d9-C",
        "description": "Chose \\(36.25\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded to two decimal places instead of one, \\(36.249\\) to \\(36.25\\), but the question asks for one decimal place.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d9-D",
        "description": "Chose \\(36\\) metres",
        "rootCause": "Rounding or Significant Figures Error — Rounded to a whole number instead, \\(36.249\\) to \\(36\\), but one decimal place keeps the tenths digit.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Round the price to whole rupees, then estimate \\(7\\) packets at ₹\\(28.75\\) each.",
    "options": [
      {
        "text": "₹\\(196\\)",
        "correct": false,
        "feedback": "Chose ₹\\(196\\). Cut off the paise, \\(28\\), then multiplied: \\(28 × 7 = 196\\). The price ₹\\(28.75\\) rounds up to ₹\\(29\\), so \\(29 × 7 =\\) ₹\\(203\\).",
        "misconceptionId": "G6-UNITCONV:d10-A"
      },
      {
        "text": "₹\\(203\\)",
        "correct": true,
        "feedback": "Correct. Round ₹\\(28.75\\) to ₹\\(29\\), then multiply: \\(29 × 7 =\\) ₹\\(203\\)."
      },
      {
        "text": "₹\\(201.25\\)",
        "correct": false,
        "feedback": "Chose ₹\\(201.25\\). Multiplied the exact price, \\(28.75 × 7 = 201.25\\), instead of rounding first. Rounding gives \\(29 × 7 =\\) ₹\\(203\\).",
        "misconceptionId": "G6-ROUND:d10-C"
      },
      {
        "text": "₹\\(36\\)",
        "correct": false,
        "feedback": "Chose ₹\\(36\\). Added the number of packets to the rounded price, \\(29 + 7 = 36\\), instead of multiplying. The estimate is \\(29 × 7 =\\) ₹\\(203\\).",
        "misconceptionId": "G6-ROUND:d10-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-UNITCONV:d10-A",
        "description": "Chose ₹\\(196\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Cut off the paise, \\(28\\), then multiplied: \\(28 × 7 = 196\\).",
        "remediation": "The price ₹\\(28.75\\) rounds up to ₹\\(29\\), so \\(29 × 7 =\\) ₹\\(203\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d10-C",
        "description": "Chose ₹\\(201.25\\)",
        "rootCause": "Rounding or Significant Figures Error — Multiplied the exact price, \\(28.75 × 7 = 201.25\\), instead of rounding first.",
        "remediation": "Rounding gives \\(29 × 7 =\\) ₹\\(203\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d10-D",
        "description": "Chose ₹\\(36\\)",
        "rootCause": "Rounding or Significant Figures Error — Added the number of packets to the rounded price, \\(29 + 7 = 36\\), instead of multiplying.",
        "remediation": "The estimate is \\(29 × 7 =\\) ₹\\(203\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Work out \\(8.3\\) kg − \\(2.9\\) kg.",
    "options": [
      {
        "text": "\\(6.6\\) kg",
        "correct": false,
        "feedback": "Chose \\(6.6\\) kg. Subtracted the smaller digit from the larger in each column, \\(8 − 2 = 6\\) and \\(9 − 3 = 6\\), with no borrowing. The \\(9\\) tenths cannot come off \\(3\\) tenths, so \\(8.3 − 2.9 = 5.4\\).",
        "misconceptionId": "G6-BORROW:d11-A"
      },
      {
        "text": "\\(5.2\\) kg",
        "correct": false,
        "feedback": "Chose \\(5.2\\) kg. Subtracted \\(3\\) from \\(8.3\\) to get \\(5.3\\), then took off \\(0.1\\) more: \\(5.3 − 0.1 = 5.2\\). Taking \\(3\\) away removes \\(0.1\\) too much, so \\(0.1\\) is added back.",
        "misconceptionId": "G6-COMPENSATE:d11-B"
      },
      {
        "text": "\\(5.3\\) kg",
        "correct": false,
        "feedback": "Chose \\(5.3\\) kg. Subtracted \\(3\\) from \\(8.3\\), \\(8.3 − 3 = 5.3\\), and stopped there. Taking \\(3\\) away removes \\(0.1\\) more than \\(2.9\\), so \\(0.1\\) is added back.",
        "misconceptionId": "G6-MULTISTEP:d11-C"
      },
      {
        "text": "\\(5.4\\) kg",
        "correct": true,
        "feedback": "Correct. \\(2.9\\) is \\(0.1\\) less than \\(3\\), so \\(8.3 − 3 = 5.3\\) and then \\(5.3 + 0.1 = 5.4\\) kg."
      }
    ],
    "backward": "Adding and subtracting near multiples of one, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:d11-A",
        "description": "Chose \\(6.6\\) kg",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column, \\(8 − 2 = 6\\) and \\(9 − 3 = 6\\), with no borrowing.",
        "remediation": "The \\(9\\) tenths cannot come off \\(3\\) tenths, so \\(8.3 − 2.9 = 5.4\\)."
      },
      {
        "misconceptionId": "G6-COMPENSATE:d11-B",
        "description": "Chose \\(5.2\\) kg",
        "rootCause": "Rounded Then Compensated Wrongly (Near Whole Numbers) — Subtracted \\(3\\) from \\(8.3\\) to get \\(5.3\\), then took off \\(0.1\\) more: \\(5.3 − 0.1 = 5.2\\).",
        "remediation": "Taking \\(3\\) away removes \\(0.1\\) too much, so \\(0.1\\) is added back."
      },
      {
        "misconceptionId": "G6-MULTISTEP:d11-C",
        "description": "Chose \\(5.3\\) kg",
        "rootCause": "Multi-Step Problem Stopped Early — Subtracted \\(3\\) from \\(8.3\\), \\(8.3 − 3 = 5.3\\), and stopped there.",
        "remediation": "Taking \\(3\\) away removes \\(0.1\\) more than \\(2.9\\), so \\(0.1\\) is added back."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Estimate \\(7\\) ropes of \\(31.9\\) m each, rounding to whole metres.",
    "options": [
      {
        "text": "\\(217\\) m",
        "correct": false,
        "feedback": "Chose \\(217\\) m. Cut \\(31.9\\) down to \\(31\\) instead of rounding, \\(7 × 31 = 217\\); \\(31.9\\) is nearer \\(32\\), so \\(7 × 32 = 224\\).",
        "misconceptionId": "G6-ROUND:d12-A"
      },
      {
        "text": "\\(223.3\\) m",
        "correct": false,
        "feedback": "Chose \\(223.3\\) m. Multiplied the exact length, \\(7 × 31.9 = 223.3\\), without rounding; the question rounds \\(31.9\\) to \\(32\\) first, and \\(7 × 32 = 224\\).",
        "misconceptionId": "G6-ROUND:d12-B"
      },
      {
        "text": "\\(224\\) m",
        "correct": true,
        "feedback": "Correct. \\(31.9\\) rounds to \\(32\\), then \\(7 × 32 = 224\\)."
      },
      {
        "text": "\\(210\\) m",
        "correct": false,
        "feedback": "Chose \\(210\\) m. Rounded \\(31.9\\) to the nearest ten, \\(30\\), and multiplied \\(7 × 30 = 210\\); whole metres means \\(32\\), and \\(7 × 32 = 224\\).",
        "misconceptionId": "G6-ROUND:d12-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d12-A",
        "description": "Chose \\(217\\) m",
        "rootCause": "Rounding or Significant Figures Error — Cut \\(31.9\\) down to \\(31\\) instead of rounding, \\(7 × 31 = 217\\); \\(31.9\\) is nearer \\(32\\), so \\(7 × 32 = 224\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d12-B",
        "description": "Chose \\(223.3\\) m",
        "rootCause": "Rounding or Significant Figures Error — Multiplied the exact length, \\(7 × 31.9 = 223.3\\), without rounding; the question rounds \\(31.9\\) to \\(32\\) first, and \\(7 × 32 = 224\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d12-D",
        "description": "Chose \\(210\\) m",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(31.9\\) to the nearest ten, \\(30\\), and multiplied \\(7 × 30 = 210\\); whole metres means \\(32\\), and \\(7 × 32 = 224\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "A price is \\(8\\) rupees and \\(5\\) paise. Write it in rupees.",
    "options": [
      {
        "text": "₹\\(8.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(8.50\\). Read \\(5\\) paise as \\(5\\) tenths of a rupee, which is \\(50\\) paise. One rupee is \\(100\\) paise, so \\(5\\) paise is \\(0.05\\) rupee and the price is ₹\\(8.05\\).",
        "misconceptionId": "G6-DECPLACE:d13-A"
      },
      {
        "text": "₹\\(85\\)",
        "correct": false,
        "feedback": "Chose ₹\\(85\\). Ran the \\(8\\) and the \\(5\\) together and lost the point. Five paise is \\(0.05\\) rupee, so the price is ₹\\(8.05\\).",
        "misconceptionId": "G6-DECPLACE:d13-B"
      },
      {
        "text": "₹\\(5.08\\)",
        "correct": false,
        "feedback": "Chose ₹\\(5.08\\). Swapped the two parts, so the paise became the rupees. The \\(8\\) rupees come first and the \\(5\\) paise go after the point, so ₹\\(8.05\\).",
        "misconceptionId": "G6-UNITCONV:d13-C"
      },
      {
        "text": "₹\\(8.05\\)",
        "correct": true,
        "feedback": "Correct. One rupee is \\(100\\) paise, so \\(5\\) paise is \\(0.05\\) rupee, and \\(8\\) rupees and \\(5\\) paise is ₹\\(8.05\\)."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d13-A",
        "description": "Chose ₹\\(8.50\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read \\(5\\) paise as \\(5\\) tenths of a rupee, which is \\(50\\) paise.",
        "remediation": "One rupee is \\(100\\) paise, so \\(5\\) paise is \\(0.05\\) rupee and the price is ₹\\(8.05\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d13-B",
        "description": "Chose ₹\\(85\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Ran the \\(8\\) and the \\(5\\) together and lost the point.",
        "remediation": "Five paise is \\(0.05\\) rupee, so the price is ₹\\(8.05\\)."
      },
      {
        "misconceptionId": "G6-UNITCONV:d13-C",
        "description": "Chose ₹\\(5.08\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Swapped the two parts, so the paise became the rupees.",
        "remediation": "The \\(8\\) rupees come first and the \\(5\\) paise go after the point, so ₹\\(8.05\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "A \\(9.6\\) metre ribbon is cut into \\(8\\) equal pieces. How long are \\(3\\) pieces?",
    "options": [
      {
        "text": "\\(1.2\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.2\\) metres. Divided \\(9.6\\) by \\(8\\) to find one piece and stopped: \\(9.6 ÷ 8 = 1.2\\). The question asks about \\(3\\) pieces: \\(1.2 + 1.2 + 1.2 = 3.6\\).",
        "misconceptionId": "G6-MULTISTEP:d14-A"
      },
      {
        "text": "\\(28.8\\) metres",
        "correct": false,
        "feedback": "Chose \\(28.8\\) metres. Multiplied \\(9.6\\) by \\(3\\) and never divided by \\(8\\): \\(9.6 × 3 = 28.8\\). Divide first: \\(9.6 ÷ 8 = 1.2\\), then \\(1.2 + 1.2 + 1.2 = 3.6\\).",
        "misconceptionId": "G6-MULTISTEP:d14-B"
      },
      {
        "text": "\\(3.6\\) metres",
        "correct": true,
        "feedback": "Correct. One piece: \\(9.6 ÷ 8 = 1.2\\). Three pieces: \\(1.2 × 3 = 3.6\\)."
      },
      {
        "text": "\\(0.4\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.4\\) metres. Divided the piece by \\(3\\) instead of multiplying by \\(3\\): \\(1.2 ÷ 3 = 0.4\\). Three pieces are longer than one: \\(1.2 + 1.2 + 1.2 = 3.6\\).",
        "misconceptionId": "G6-SHIFT10:d14-D"
      }
    ],
    "backward": "Multiplying and dividing decimals mentally using place value and multiplication facts, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTISTEP:d14-A",
        "description": "Chose \\(1.2\\) metres",
        "rootCause": "Multi-Step Problem Stopped Early — Divided \\(9.6\\) by \\(8\\) to find one piece and stopped: \\(9.6 ÷ 8 = 1.2\\).",
        "remediation": "The question asks about \\(3\\) pieces: \\(1.2 + 1.2 + 1.2 = 3.6\\)."
      },
      {
        "misconceptionId": "G6-MULTISTEP:d14-B",
        "description": "Chose \\(28.8\\) metres",
        "rootCause": "Multi-Step Problem Stopped Early — Multiplied \\(9.6\\) by \\(3\\) and never divided by \\(8\\): \\(9.6 × 3 = 28.8\\).",
        "remediation": "Divide first: \\(9.6 ÷ 8 = 1.2\\), then \\(1.2 + 1.2 + 1.2 = 3.6\\)."
      },
      {
        "misconceptionId": "G6-SHIFT10:d14-D",
        "description": "Chose \\(0.4\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided the piece by \\(3\\) instead of multiplying by \\(3\\): \\(1.2 ÷ 3 = 0.4\\).",
        "remediation": "Three pieces are longer than one: \\(1.2 + 1.2 + 1.2 = 3.6\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Is \\(7.40\\) seconds greater than \\(7.4\\) seconds, and why?",
    "options": [
      {
        "text": "No, they are equal, because \\(40\\) hundredths is \\(4\\) tenths",
        "correct": true,
        "feedback": "Correct. Write \\(7.4\\) as \\(7.40\\): \\(40\\) hundredths is the same as \\(4\\) tenths, so neither is greater."
      },
      {
        "text": "Yes, because it has more digits",
        "correct": false,
        "feedback": "Chose Yes, because it has more digits. Took the longer decimal as the greater, but the extra \\(0\\) is in the hundredths place and adds \\(0\\) hundredths.",
        "misconceptionId": "G6-DECCOMPARE:d15-B"
      },
      {
        "text": "No, because the zero on the end makes it smaller",
        "correct": false,
        "feedback": "Chose No, because the zero on the end makes it smaller. Treated the final zero as taking something away, but \\(7 + 0.4 + 0.00 = 7.4\\), so the zero changes nothing.",
        "misconceptionId": "G6-DECPLACE:d15-C"
      },
      {
        "text": "Yes, because \\(40\\) is more than \\(4\\)",
        "correct": false,
        "feedback": "Chose Yes, because \\(40\\) is more than \\(4\\). Compared \\(40\\) with \\(4\\) as whole numbers, but \\(40\\) hundredths and \\(4\\) tenths are the same amount: \\(0.40 = 0.4\\).",
        "misconceptionId": "G6-DECCOMPARE:d15-D"
      }
    ],
    "backward": "Ordering numbers with up to two decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:d15-B",
        "description": "Chose Yes, because it has more digits",
        "rootCause": "Decimals Compared as Whole Numbers — Took the longer decimal as the greater, but the extra \\(0\\) is in the hundredths place and adds \\(0\\) hundredths.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-DECPLACE:d15-C",
        "description": "Chose No, because the zero on the end makes it smaller",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Treated the final zero as taking something away, but \\(7 + 0.4 + 0.00 = 7.4\\), so the zero changes nothing.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d15-D",
        "description": "Chose Yes, because \\(40\\) is more than \\(4\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Compared \\(40\\) with \\(4\\) as whole numbers, but \\(40\\) hundredths and \\(4\\) tenths are the same amount: \\(0.40 = 0.4\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Divide to write \\(\\frac{5}{8}\\) of a metre as a decimal.",
    "options": [
      {
        "text": "\\(0.58\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.58\\) metres. Wrote the numerator and denominator, \\(5\\) and \\(8\\), as the digits after the point. Dividing gives \\(5 ÷ 8 = 0.625\\) metres.",
        "misconceptionId": "G6-DECPLACE:d16-A"
      },
      {
        "text": "\\(0.625\\) metres",
        "correct": true,
        "feedback": "Correct. Divide the top by the bottom: \\(5 ÷ 8 = 0.625\\) metres."
      },
      {
        "text": "\\(5.8\\) metres",
        "correct": false,
        "feedback": "Chose \\(5.8\\) metres. Wrote the numerator and denominator either side of a point, \\(5\\) and \\(8\\). The fraction \\(\\frac{5}{8}\\) is less than \\(1\\), so \\(5 ÷ 8 = 0.625\\) metres.",
        "misconceptionId": "G6-OTHER:d16-C"
      },
      {
        "text": "\\(0.125\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.125\\) metres. Divided \\(1\\) by \\(8\\) to get one eighth, \\(0.125\\), and stopped there. Five eighths need \\(0.125 × 5 = 0.625\\) metres.",
        "misconceptionId": "G6-MULTISTEP:d16-D"
      }
    ],
    "backward": "Converting a fraction to a decimal using division, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d16-A",
        "description": "Chose \\(0.58\\) metres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the numerator and denominator, \\(5\\) and \\(8\\), as the digits after the point.",
        "remediation": "Dividing gives \\(5 ÷ 8 = 0.625\\) metres."
      },
      {
        "misconceptionId": "G6-OTHER:d16-C",
        "description": "Chose \\(5.8\\) metres",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the numerator and denominator either side of a point, \\(5\\) and \\(8\\).",
        "remediation": "The fraction \\(\\frac{5}{8}\\) is less than \\(1\\), so \\(5 ÷ 8 = 0.625\\) metres."
      },
      {
        "misconceptionId": "G6-MULTISTEP:d16-D",
        "description": "Chose \\(0.125\\) metres",
        "rootCause": "Multi-Step Problem Stopped Early — Divided \\(1\\) by \\(8\\) to get one eighth, \\(0.125\\), and stopped there.",
        "remediation": "Five eighths need \\(0.125 × 5 = 0.625\\) metres."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Items cost ₹\\(45.50\\) and ₹\\(18.25\\). Change from ₹\\(100\\)?",
    "options": [
      {
        "text": "₹\\(63.75\\)",
        "correct": false,
        "feedback": "Chose ₹\\(63.75\\). Added the two prices, \\(45.50 + 18.25 = 63.75\\), and stopped there. That is the cost of both items, and the change is what remains of ₹\\(100\\).",
        "misconceptionId": "G6-MULTISTEP:d17-A"
      },
      {
        "text": "₹\\(37.75\\)",
        "correct": false,
        "feedback": "Chose ₹\\(37.75\\). Subtracted the rupees and paise separately, \\(100 − 63 = 37\\) and \\(0.75 − 0 = 0.75\\), with no borrow across the point. The \\(0.75\\) must come off the \\(1\\) rupee borrowed, so \\(100 − 63.75 = 36.25\\).",
        "misconceptionId": "G6-BORROW:d17-B"
      },
      {
        "text": "₹\\(36.24\\)",
        "correct": false,
        "feedback": "Chose ₹\\(36.24\\). Subtracted \\(63.75\\) from \\(99.99\\), \\(99.99 − 63.75 = 36.24\\), instead of from \\(100\\). The bill is paid with ₹\\(100\\), so the change is \\(1\\) paisa more.",
        "misconceptionId": "G6-WRONGOP:d17-C"
      },
      {
        "text": "₹\\(36.25\\)",
        "correct": true,
        "feedback": "Correct. \\(45.50 + 18.25 = 63.75\\), and \\(100 − 63.75 = 36.25\\)."
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTISTEP:d17-A",
        "description": "Chose ₹\\(63.75\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Added the two prices, \\(45.50 + 18.25 = 63.75\\), and stopped there.",
        "remediation": "That is the cost of both items, and the change is what remains of ₹\\(100\\)."
      },
      {
        "misconceptionId": "G6-BORROW:d17-B",
        "description": "Chose ₹\\(37.75\\)",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the rupees and paise separately, \\(100 − 63 = 37\\) and \\(0.75 − 0 = 0.75\\), with no borrow across the point.",
        "remediation": "The \\(0.75\\) must come off the \\(1\\) rupee borrowed, so \\(100 − 63.75 = 36.25\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d17-C",
        "description": "Chose ₹\\(36.24\\)",
        "rootCause": "Wrong Operation Substituted — Subtracted \\(63.75\\) from \\(99.99\\), \\(99.99 − 63.75 = 36.24\\), instead of from \\(100\\).",
        "remediation": "The bill is paid with ₹\\(100\\), so the change is \\(1\\) paisa more."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Check: \\(5.7 − 2.9 = 3.2\\); \\(0.6 × 10 = 6\\). Which line is wrong?",
    "options": [
      {
        "text": "the multiplication line",
        "correct": false,
        "feedback": "Chose the multiplication line. Moved the point two places, \\(0.6 × 100 = 60\\), and thought \\(6\\) was too small; ×\\(10\\) moves it one place, \\(0.6 × 10 = 6\\), so that line is right.",
        "misconceptionId": "G6-SHIFT10:d18-A"
      },
      {
        "text": "the subtraction line",
        "correct": true,
        "feedback": "Correct. \\(5.7 − 2.9 = 2.8\\), not \\(3.2\\), since \\(7\\) tenths cannot lose \\(9\\) tenths without borrowing; \\(0.6 × 10 = 6\\) is right."
      },
      {
        "text": "both lines",
        "correct": false,
        "feedback": "Chose both lines. Found the real slip, \\(5.7 − 2.9 = 2.8\\), but also distrusted \\(0.6 × 10 = 6\\) because the answer shows no point; a whole number needs none, and \\(0.6 × 10 = 6\\) is right.",
        "misconceptionId": "G6-DECPLACE:d18-C"
      },
      {
        "text": "neither line",
        "correct": false,
        "feedback": "Chose neither line. Subtracted the whole numbers and the tenths separately, \\(5 − 2 = 3\\) and \\(9 − 7 = 2\\), so \\(3.2\\) looked right; \\(7\\) tenths cannot lose \\(9\\), and \\(5.7 − 2.9 = 2.8\\).",
        "misconceptionId": "G6-DECPLACE:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d18-A",
        "description": "Chose the multiplication line",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point two places, \\(0.6 × 100 = 60\\), and thought \\(6\\) was too small; ×\\(10\\) moves it one place, \\(0.6 × 10 = 6\\), so that line is right.",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
      },
      {
        "misconceptionId": "G6-DECPLACE:d18-C",
        "description": "Chose both lines",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Found the real slip, \\(5.7 − 2.9 = 2.8\\), but also distrusted \\(0.6 × 10 = 6\\) because the answer shows no point; a whole number needs none, and \\(0.6 × 10 = 6\\) is right.",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      },
      {
        "misconceptionId": "G6-DECPLACE:d18-D",
        "description": "Chose neither line",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Subtracted the whole numbers and the tenths separately, \\(5 − 2 = 3\\) and \\(9 − 7 = 2\\), so \\(3.2\\) looked right; \\(7\\) tenths cannot lose \\(9\\), and \\(5.7 − 2.9 = 2.8\\).",
        "remediation": "After the point the first column is tenths and the second is hundredths; a 0 holds an empty column and cannot be dropped."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "A parcel weighs \\(3\\) kg \\(45\\) g. Give its mass in kilograms.",
    "options": [
      {
        "text": "\\(3.045\\) kg",
        "correct": true,
        "feedback": "Correct. One kilogram is \\(1000\\) g, so \\(45\\) g is \\(0.045\\) kg, and \\(3\\) kg \\(45\\) g is \\(3.045\\) kg."
      },
      {
        "text": "\\(3.405\\) kg",
        "correct": false,
        "feedback": "Chose \\(3.405\\) kg. Put a zero between the \\(4\\) and the \\(5\\), as if \\(45\\) g were \\(405\\) g. Forty-five grams is \\(0.045\\) kg, so \\(3.045\\) kg.",
        "misconceptionId": "G6-DECPLACE:d19-B"
      },
      {
        "text": "\\(0.345\\) kg",
        "correct": false,
        "feedback": "Chose \\(0.345\\) kg. Ran the numerals \\(3\\) and \\(45\\) together as \\(345\\) g and dropped the whole kilograms. The \\(3\\) kg stay, so the mass is \\(3.045\\) kg.",
        "misconceptionId": "G6-DECCOMPARE:d19-C"
      },
      {
        "text": "\\(3.45\\) kg",
        "correct": false,
        "feedback": "Chose \\(3.45\\) kg. Treated grams like paise or centimetres, with \\(45\\) as hundredths. One kilogram is \\(1000\\) g, so \\(45\\) g is \\(0.045\\) kg and the mass is \\(3.045\\) kg.",
        "misconceptionId": "G6-DECPLACE:d19-D"
      }
    ],
    "backward": "Using decimals with up to three places in measurement, from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:d19-B",
        "description": "Chose \\(3.405\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Put a zero between the \\(4\\) and the \\(5\\), as if \\(45\\) g were \\(405\\) g.",
        "remediation": "Forty-five grams is \\(0.045\\) kg, so \\(3.045\\) kg."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:d19-C",
        "description": "Chose \\(0.345\\) kg",
        "rootCause": "Decimals Compared as Whole Numbers — Ran the numerals \\(3\\) and \\(45\\) together as \\(345\\) g and dropped the whole kilograms.",
        "remediation": "The \\(3\\) kg stay, so the mass is \\(3.045\\) kg."
      },
      {
        "misconceptionId": "G6-DECPLACE:d19-D",
        "description": "Chose \\(3.45\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Treated grams like paise or centimetres, with \\(45\\) as hundredths.",
        "remediation": "One kilogram is \\(1000\\) g, so \\(45\\) g is \\(0.045\\) kg and the mass is \\(3.045\\) kg."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Halve \\(0.76\\) litres, then multiply the half by \\(1000\\).",
    "options": [
      {
        "text": "\\(38\\) litres",
        "correct": false,
        "feedback": "Chose \\(38\\) litres. Multiplied the half by \\(100\\) instead of \\(1000\\), moving the point two places: \\(0.38 × 100 = 38\\). Three places are needed: \\(0.38 × 1000 = 380\\).",
        "misconceptionId": "G6-SHIFT10:d20-A"
      },
      {
        "text": "\\(760\\) litres",
        "correct": false,
        "feedback": "Chose \\(760\\) litres. Multiplied \\(0.76\\) by \\(1000\\) and skipped the halving: \\(0.76 × 1000 = 760\\). Halve first: \\(0.76 ÷ 2 = 0.38\\), then \\(0.38 × 1000 = 380\\).",
        "misconceptionId": "G6-HALFDOUBLE:d20-B"
      },
      {
        "text": "\\(380\\) litres",
        "correct": true,
        "feedback": "Correct. Half of \\(0.76\\) is \\(0.76 ÷ 2 = 0.38\\). The point then moves three places right: \\(0.38 × 1000 = 380\\)."
      },
      {
        "text": "\\(330\\) litres",
        "correct": false,
        "feedback": "Chose \\(330\\) litres. Halved each digit of \\(0.76\\) on its own and dropped the remainder from the \\(7\\): \\(3\\) and \\(3\\), written \\(0.33\\), then \\(0.33 × 1000 = 330\\). Halving the whole number gives \\(0.76 ÷ 2 = 0.38\\).",
        "misconceptionId": "G6-HALFDOUBLE:d20-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6, extended here beyond \\(100\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SHIFT10:d20-A",
        "description": "Chose \\(38\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Multiplied the half by \\(100\\) instead of \\(1000\\), moving the point two places: \\(0.38 × 100 = 38\\).",
        "remediation": "Three places are needed: \\(0.38 × 1000 = 380\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d20-B",
        "description": "Chose \\(760\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Multiplied \\(0.76\\) by \\(1000\\) and skipped the halving: \\(0.76 × 1000 = 760\\).",
        "remediation": "Halve first: \\(0.76 ÷ 2 = 0.38\\), then \\(0.38 × 1000 = 380\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:d20-D",
        "description": "Chose \\(330\\) litres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved each digit of \\(0.76\\) on its own and dropped the remainder from the \\(7\\): \\(3\\) and \\(3\\), written \\(0.33\\), then \\(0.33 × 1000 = 330\\).",
        "remediation": "Halving the whole number gives \\(0.76 ÷ 2 = 0.38\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Round \\(5.865\\) seconds to two decimal places.",
    "options": [
      {
        "text": "\\(5.86\\) seconds",
        "correct": false,
        "feedback": "Chose \\(5.86\\) seconds. Rounded the halfway digit \\(5\\) down, cutting \\(5.865\\) to \\(5.86\\), but a \\(5\\) rounds up: \\(5.86 + 0.01 = 5.87\\).",
        "misconceptionId": "G6-ROUND:d21-A"
      },
      {
        "text": "\\(5.9\\) seconds",
        "correct": false,
        "feedback": "Chose \\(5.9\\) seconds. Rounded \\(5.865\\) to \\(5.87\\) and then rounded that to one place, \\(5.9\\), but the question asks for two places, so stop at \\(5.87\\).",
        "misconceptionId": "G6-ROUND:d21-B"
      },
      {
        "text": "\\(5.8\\) seconds",
        "correct": false,
        "feedback": "Chose \\(5.8\\) seconds. Cut the number after the tenths digit, keeping \\(5.8\\), but two decimal places keep the \\(6\\) as well.",
        "misconceptionId": "G6-ROUND:d21-C"
      },
      {
        "text": "\\(5.87\\) seconds",
        "correct": true,
        "feedback": "Correct. The thousandths digit is \\(5\\), so round up: \\(5.86 + 0.01 = 5.87\\) seconds."
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6, extended here beyond the nearest tenth or whole number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:d21-A",
        "description": "Chose \\(5.86\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — Rounded the halfway digit \\(5\\) down, cutting \\(5.865\\) to \\(5.86\\), but a \\(5\\) rounds up: \\(5.86 + 0.01 = 5.87\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d21-B",
        "description": "Chose \\(5.9\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — Rounded \\(5.865\\) to \\(5.87\\) and then rounded that to one place, \\(5.9\\), but the question asks for two places, so stop at \\(5.87\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:d21-C",
        "description": "Chose \\(5.8\\) seconds",
        "rootCause": "Rounding or Significant Figures Error — Cut the number after the tenths digit, keeping \\(5.8\\), but two decimal places keep the \\(6\\) as well.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "Estimate first. \\(38.4\\) m of cloth cut into \\(8\\) equal pieces. Which length is reasonable?",
    "options": [
      {
        "text": "\\(19.2\\) metres",
        "correct": false,
        "feedback": "Chose \\(19.2\\) metres. Halved \\(38.4\\) instead of dividing it by \\(8\\): \\(38.4 ÷ 2 = 19.2\\). Eight equal pieces are much shorter, and \\(38.4 ÷ 8 = 4.8\\) metres.",
        "misconceptionId": "G6-HALFDOUBLE:d22-A"
      },
      {
        "text": "\\(0.48\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.48\\) metres. Divided \\(384\\) by \\(8\\) to get \\(48\\) and put the point two places from the end instead of one. Each piece is about \\(40 ÷ 8 = 5\\) metres, and \\(38.4 ÷ 8 = 4.8\\).",
        "misconceptionId": "G6-SHIFT10:d22-B"
      },
      {
        "text": "\\(4.8\\) metres",
        "correct": true,
        "feedback": "Correct. \\(38.4\\) is about \\(40\\), and \\(40 ÷ 8 = 5\\), so each piece is about \\(5\\) metres. Only \\(4.8\\) metres is near that, and \\(38.4 ÷ 8 = 4.8\\)."
      },
      {
        "text": "\\(30.4\\) metres",
        "correct": false,
        "feedback": "Chose \\(30.4\\) metres. Subtracted the number of pieces, \\(38.4 − 8 = 30.4\\), instead of dividing. Eight equal pieces cannot each be that long, and \\(38.4 ÷ 8 = 4.8\\) metres.",
        "misconceptionId": "G6-OPSWAP:d22-D"
      }
    ],
    "backward": "Rounding a number with two decimal places to the nearest tenth or whole number, from Stage 6, extended here beyond the nearest tenth or whole number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:d22-A",
        "description": "Chose \\(19.2\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved \\(38.4\\) instead of dividing it by \\(8\\): \\(38.4 ÷ 2 = 19.2\\).",
        "remediation": "Eight equal pieces are much shorter, and \\(38.4 ÷ 8 = 4.8\\) metres."
      },
      {
        "misconceptionId": "G6-SHIFT10:d22-B",
        "description": "Chose \\(0.48\\) metres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(384\\) by \\(8\\) to get \\(48\\) and put the point two places from the end instead of one.",
        "remediation": "Each piece is about \\(40 ÷ 8 = 5\\) metres, and \\(38.4 ÷ 8 = 4.8\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d22-D",
        "description": "Chose \\(30.4\\) metres",
        "rootCause": "Wrong Operation Substituted — Subtracted the number of pieces, \\(38.4 − 8 = 30.4\\), instead of dividing.",
        "remediation": "Eight equal pieces cannot each be that long, and \\(38.4 ÷ 8 = 4.8\\) metres."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "Take \\(0.875\\) kg from \\(2.4\\) kg.",
    "options": [
      {
        "text": "\\(1.525\\) kg",
        "correct": true,
        "feedback": "Correct. \\(2.4\\) is \\(2.400\\), and \\(2.400 − 0.875 = 1.525\\), borrowing across the columns."
      },
      {
        "text": "\\(1.535\\) kg",
        "correct": false,
        "feedback": "Chose \\(1.535\\) kg. Subtracted column by column and borrowed for the thousandths, but wrote \\(10 − 7 = 3\\) in the hundredths without taking \\(1\\) off. After lending \\(1\\) the hundredths hold \\(9\\), and \\(9 − 7 = 2\\).",
        "misconceptionId": "G6-BORROW:d23-B"
      },
      {
        "text": "\\(1.129\\) kg",
        "correct": false,
        "feedback": "Chose \\(1.129\\) kg. Lined the digits up from the right, reading \\(2.4\\) as \\(2.004\\): \\(2.004 − 0.875 = 1.129\\). The \\(4\\) is in the tenths place, so \\(2.4\\) is \\(2.400\\) and \\(2.400 − 0.875 = 1.525\\).",
        "misconceptionId": "G6-DECPLACE:d23-C"
      },
      {
        "text": "\\(3.275\\) kg",
        "correct": false,
        "feedback": "Chose \\(3.275\\) kg. Added the two masses, \\(2.4 + 0.875 = 3.275\\), instead of subtracting. Taking a mass away leaves less than \\(2.4\\) kg.",
        "misconceptionId": "G6-OPSWAP:d23-D"
      }
    ],
    "backward": "Adding and subtracting numbers with different numbers of decimal places, from Stage 6, extended here beyond two decimal places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BORROW:d23-B",
        "description": "Chose \\(1.535\\) kg",
        "rootCause": "Borrowing Error in Subtraction — Subtracted column by column and borrowed for the thousandths, but wrote \\(10 − 7 = 3\\) in the hundredths without taking \\(1\\) off.",
        "remediation": "After lending \\(1\\) the hundredths hold \\(9\\), and \\(9 − 7 = 2\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:d23-C",
        "description": "Chose \\(1.129\\) kg",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(2.4\\) as \\(2.004\\): \\(2.004 − 0.875 = 1.129\\).",
        "remediation": "The \\(4\\) is in the tenths place, so \\(2.4\\) is \\(2.400\\) and \\(2.400 − 0.875 = 1.525\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:d23-D",
        "description": "Chose \\(3.275\\) kg",
        "rootCause": "Wrong Operation Substituted — Added the two masses, \\(2.4 + 0.875 = 3.275\\), instead of subtracting.",
        "remediation": "Taking a mass away leaves less than \\(2.4\\) kg."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "\\(3.6\\) m rope loses \\(45\\) cm; rest cut into \\(3\\) equal pieces. One piece, cm?",
    "options": [
      {
        "text": "\\(120\\) cm",
        "correct": false,
        "feedback": "Chose \\(120\\) cm. Divided the full \\(360\\) cm by \\(3\\), \\(360 ÷ 3 = 120\\), without taking off the \\(45\\) cm; the loss comes off first, \\(360 − 45 = 315\\), and \\(315 ÷ 3 = 105\\).",
        "misconceptionId": "G6-INCOMPLETE:d24-A"
      },
      {
        "text": "\\(105\\) cm",
        "correct": true,
        "feedback": "Correct. \\(3.6\\) m is \\(3.6 × 100 = 360\\) cm; \\(360 − 45 = 315\\); \\(315 ÷ 3 = 105\\) cm."
      },
      {
        "text": "\\(315\\) cm",
        "correct": false,
        "feedback": "Chose \\(315\\) cm. Took the \\(45\\) cm off, \\(360 − 45 = 315\\), and stopped; that is the whole remaining rope, and one of three equal pieces is \\(315 ÷ 3 = 105\\).",
        "misconceptionId": "G6-UNITCONV:d24-C"
      },
      {
        "text": "\\(75\\) cm",
        "correct": false,
        "feedback": "Chose \\(75\\) cm. Divided the full rope first, \\(360 ÷ 3 = 120\\), and then took off the whole \\(45\\), \\(120 − 45 = 75\\); the \\(45\\) cm was lost before cutting, so \\(360 − 45 = 315\\) and \\(315 ÷ 3 = 105\\).",
        "misconceptionId": "G6-WORKBACK:d24-D"
      }
    ],
    "backward": "Multiplying and dividing decimals by \\(10\\) or \\(100\\), from Stage 6.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d24-A",
        "description": "Chose \\(120\\) cm",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided the full \\(360\\) cm by \\(3\\), \\(360 ÷ 3 = 120\\), without taking off the \\(45\\) cm; the loss comes off first, \\(360 − 45 = 315\\), and \\(315 ÷ 3 = 105\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-UNITCONV:d24-C",
        "description": "Chose \\(315\\) cm",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Took the \\(45\\) cm off, \\(360 − 45 = 315\\), and stopped; that is the whole remaining rope, and one of three equal pieces is \\(315 ÷ 3 = 105\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-WORKBACK:d24-D",
        "description": "Chose \\(75\\) cm",
        "rootCause": "Inverse Operation Not Used When Working Back — Divided the full rope first, \\(360 ÷ 3 = 120\\), and then took off the whole \\(45\\), \\(120 − 45 = 75\\); the \\(45\\) cm was lost before cutting, so \\(360 − 45 = 315\\) and \\(315 ÷ 3 = 105\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "A jug reads \\(1\\) litre \\(8\\) ml. Write that in litres.",
    "options": [
      {
        "text": "\\(1.8\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.8\\) litres. Wrote the \\(8\\) ml as \\(8\\) tenths of a litre. One litre is \\(1000\\) ml, so \\(8\\) ml is \\(0.008\\) litre and the reading is \\(1.008\\) litres.",
        "misconceptionId": "G6-DECPLACE:r1-A"
      },
      {
        "text": "\\(1.008\\) litres",
        "correct": true,
        "feedback": "Correct. One litre is \\(1000\\) ml, so \\(8\\) ml is \\(0.008\\) litre, and \\(1\\) litre \\(8\\) ml is \\(1.008\\) litres."
      },
      {
        "text": "\\(0.108\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.108\\) litres. Ran the \\(1\\) and the \\(8\\) together as \\(108\\) ml and dropped the whole litre. The \\(1\\) litre stays, so the reading is \\(1.008\\) litres.",
        "misconceptionId": "G6-UNITCONV:r1-C"
      },
      {
        "text": "\\(1.08\\) litres",
        "correct": false,
        "feedback": "Chose \\(1.08\\) litres. Used two places for millilitres, as for paise, so the \\(8\\) sits in hundredths. Millilitres need three places, so \\(1.008\\) litres.",
        "misconceptionId": "G6-SHIFT10:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing kilograms and grams as one decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:r1-A",
        "description": "Chose \\(1.8\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote the \\(8\\) ml as \\(8\\) tenths of a litre.",
        "remediation": "One litre is \\(1000\\) ml, so \\(8\\) ml is \\(0.008\\) litre and the reading is \\(1.008\\) litres."
      },
      {
        "misconceptionId": "G6-UNITCONV:r1-C",
        "description": "Chose \\(0.108\\) litres",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Ran the \\(1\\) and the \\(8\\) together as \\(108\\) ml and dropped the whole litre.",
        "remediation": "The \\(1\\) litre stays, so the reading is \\(1.008\\) litres."
      },
      {
        "misconceptionId": "G6-SHIFT10:r1-D",
        "description": "Chose \\(1.08\\) litres",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Used two places for millilitres, as for paise, so the \\(8\\) sits in hundredths.",
        "remediation": "Millilitres need three places, so \\(1.008\\) litres."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Take half of \\(0.54\\) metres. How long are \\(1000\\) such halves together?",
    "options": [
      {
        "text": "\\(0.27\\) metres",
        "correct": false,
        "feedback": "Chose \\(0.27\\) metres. Halved \\(0.54\\) and stopped at one half: \\(0.54 ÷ 2 = 0.27\\). The question asks for \\(1000\\) of those halves: \\(0.27 × 1000 = 270\\).",
        "misconceptionId": "G6-HALFDOUBLE:r2-A"
      },
      {
        "text": "\\(135\\) metres",
        "correct": false,
        "feedback": "Chose \\(135\\) metres. Halved twice, taking a quarter of \\(0.54\\): \\(0.54 ÷ 2 = 0.27\\) and \\(0.27 ÷ 2 = 0.135\\), then \\(0.135 × 1000 = 135\\). One halving is asked for: \\(0.54 ÷ 2 = 0.27\\).",
        "misconceptionId": "G6-HALFDOUBLE:r2-B"
      },
      {
        "text": "\\(220\\) metres",
        "correct": false,
        "feedback": "Chose \\(220\\) metres. Halved the digits \\(5\\) and \\(4\\) separately and dropped the remainder from the \\(5\\): \\(2\\) and \\(2\\), written \\(0.22\\), then \\(0.22 × 1000 = 220\\). Halving the whole number gives \\(0.54 ÷ 2 = 0.27\\).",
        "misconceptionId": "G6-HALFDOUBLE:r2-C"
      },
      {
        "text": "\\(270\\) metres",
        "correct": true,
        "feedback": "Correct. Half of \\(0.54\\) is \\(0.54 ÷ 2 = 0.27\\), and the point moves three places for \\(1000\\): \\(0.27 × 1000 = 270\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for halving a two-place decimal and then multiplying by \\(1000\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:r2-A",
        "description": "Chose \\(0.27\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved \\(0.54\\) and stopped at one half: \\(0.54 ÷ 2 = 0.27\\).",
        "remediation": "The question asks for \\(1000\\) of those halves: \\(0.27 × 1000 = 270\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r2-B",
        "description": "Chose \\(135\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved twice, taking a quarter of \\(0.54\\): \\(0.54 ÷ 2 = 0.27\\) and \\(0.27 ÷ 2 = 0.135\\), then \\(0.135 × 1000 = 135\\).",
        "remediation": "One halving is asked for: \\(0.54 ÷ 2 = 0.27\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r2-C",
        "description": "Chose \\(220\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved the digits \\(5\\) and \\(4\\) separately and dropped the remainder from the \\(5\\): \\(2\\) and \\(2\\), written \\(0.22\\), then \\(0.22 × 1000 = 220\\).",
        "remediation": "Halving the whole number gives \\(0.54 ÷ 2 = 0.27\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "A track measures \\(2.285\\) km. Record it to two decimal places.",
    "options": [
      {
        "text": "\\(2.38\\) km",
        "correct": false,
        "feedback": "Chose \\(2.38\\) km. Added one tenth instead of one hundredth, \\(2.285 + 0.1 = 2.385\\), and cut it to \\(2.38\\), but the rounding step is one hundredth.",
        "misconceptionId": "G6-ROUND:r3-A"
      },
      {
        "text": "\\(2.28\\) km",
        "correct": false,
        "feedback": "Chose \\(2.28\\) km. Treated the halfway digit \\(5\\) as rounding down, so kept \\(2.28\\), but a \\(5\\) rounds up: \\(2.28 + 0.01 = 2.29\\).",
        "misconceptionId": "G6-ROUND:r3-B"
      },
      {
        "text": "\\(2.29\\) km",
        "correct": true,
        "feedback": "Correct. The thousandths digit is \\(5\\), so round up: \\(2.28 + 0.01 = 2.29\\) km."
      },
      {
        "text": "\\(2.295\\) km",
        "correct": false,
        "feedback": "Chose \\(2.295\\) km. Added \\(0.01\\) to the number without removing the \\(5\\), \\(2.285 + 0.01 = 2.295\\), but two decimal places leave no thousandths.",
        "misconceptionId": "G6-ROUND:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for rounding a halfway digit to two places.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ROUND:r3-A",
        "description": "Chose \\(2.38\\) km",
        "rootCause": "Rounding or Significant Figures Error — Added one tenth instead of one hundredth, \\(2.285 + 0.1 = 2.385\\), and cut it to \\(2.38\\), but the rounding step is one hundredth.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:r3-B",
        "description": "Chose \\(2.28\\) km",
        "rootCause": "Rounding or Significant Figures Error — Treated the halfway digit \\(5\\) as rounding down, so kept \\(2.28\\), but a \\(5\\) rounds up: \\(2.28 + 0.01 = 2.29\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G6-ROUND:r3-D",
        "description": "Chose \\(2.295\\) km",
        "rootCause": "Rounding or Significant Figures Error — Added \\(0.01\\) to the number without removing the \\(5\\), \\(2.285 + 0.01 = 2.295\\), but two decimal places leave no thousandths.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "A trek of \\(47.5\\) km takes \\(5\\) equal days. Which daily distance is reasonable?",
    "options": [
      {
        "text": "\\(9.5\\) km",
        "correct": true,
        "feedback": "Correct. \\(47.5\\) is about \\(50\\), and \\(50 ÷ 5 = 10\\), so each day is about \\(10\\) km. Only \\(9.5\\) km is near that, and \\(47.5 ÷ 5 = 9.5\\)."
      },
      {
        "text": "\\(4.75\\) km",
        "correct": false,
        "feedback": "Chose \\(4.75\\) km. Divided by \\(10\\) instead of by \\(5\\): \\(47.5 ÷ 10 = 4.75\\). About \\(50 ÷ 5 = 10\\) km a day is expected, and \\(47.5 ÷ 5 = 9.5\\) km.",
        "misconceptionId": "G6-WRONGOP:r4-B"
      },
      {
        "text": "\\(237.5\\) km",
        "correct": false,
        "feedback": "Chose \\(237.5\\) km. Multiplied the distance by the number of days, \\(47.5 × 5 = 237.5\\), instead of dividing. A day cannot be longer than the whole trek, and \\(47.5 ÷ 5 = 9.5\\) km.",
        "misconceptionId": "G6-OPSWAP:r4-C"
      },
      {
        "text": "\\(42.5\\) km",
        "correct": false,
        "feedback": "Chose \\(42.5\\) km. Took away the number of days, \\(47.5 − 5 = 42.5\\), instead of dividing. Five equal days cannot each be nearly the whole trek, and \\(47.5 ÷ 5 = 9.5\\) km.",
        "misconceptionId": "G6-OPSWAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a quotient against an estimate.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r4-B",
        "description": "Chose \\(4.75\\) km",
        "rootCause": "Wrong Operation Substituted — Divided by \\(10\\) instead of by \\(5\\): \\(47.5 ÷ 10 = 4.75\\).",
        "remediation": "About \\(50 ÷ 5 = 10\\) km a day is expected, and \\(47.5 ÷ 5 = 9.5\\) km."
      },
      {
        "misconceptionId": "G6-OPSWAP:r4-C",
        "description": "Chose \\(237.5\\) km",
        "rootCause": "Wrong Operation Substituted — Multiplied the distance by the number of days, \\(47.5 × 5 = 237.5\\), instead of dividing.",
        "remediation": "A day cannot be longer than the whole trek, and \\(47.5 ÷ 5 = 9.5\\) km."
      },
      {
        "misconceptionId": "G6-OPSWAP:r4-D",
        "description": "Chose \\(42.5\\) km",
        "rootCause": "Wrong Operation Substituted — Took away the number of days, \\(47.5 − 5 = 42.5\\), instead of dividing.",
        "remediation": "Five equal days cannot each be nearly the whole trek, and \\(47.5 ÷ 5 = 9.5\\) km."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A tank holds \\(5.2\\) litres. \\(1.675\\) litres are used. How much is left?",
    "options": [
      {
        "text": "\\(3.53\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.53\\) litres. Dropped the thousandths digit and subtracted \\(1.67\\): \\(5.2 − 1.67 = 3.53\\). The \\(5\\) thousandths is part of the amount used, so \\(5.200 − 1.675 = 3.525\\).",
        "misconceptionId": "G6-OTHER:r5-A"
      },
      {
        "text": "\\(3.525\\) litres",
        "correct": true,
        "feedback": "Correct. \\(5.2\\) is \\(5.200\\), and \\(5.200 − 1.675 = 3.525\\), borrowing across the columns."
      },
      {
        "text": "\\(4.475\\) litres",
        "correct": false,
        "feedback": "Chose \\(4.475\\) litres. Subtracted the smaller digit from the larger in each column of \\(5.200\\) and \\(1.675\\), \\(5 − 1 = 4\\), \\(6 − 2 = 4\\), \\(7 − 0 = 7\\) and \\(5 − 0 = 5\\). Each column must take the lower number from the upper one, with borrowing, so \\(5.200 − 1.675 = 3.525\\).",
        "misconceptionId": "G6-BORROW:r5-C"
      },
      {
        "text": "\\(3.327\\) litres",
        "correct": false,
        "feedback": "Chose \\(3.327\\) litres. Lined the digits up from the right, reading \\(5.2\\) as \\(5.002\\): \\(5.002 − 1.675 = 3.327\\). The \\(2\\) is in the tenths place, so \\(5.2\\) is \\(5.200\\) and \\(5.200 − 1.675 = 3.525\\).",
        "misconceptionId": "G6-DECPLACE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for taking a three-place mass from a one-place mass.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r5-A",
        "description": "Chose \\(3.53\\) litres",
        "rootCause": "Not Yet Grouped (Grade 6) — Dropped the thousandths digit and subtracted \\(1.67\\): \\(5.2 − 1.67 = 3.53\\).",
        "remediation": "The \\(5\\) thousandths is part of the amount used, so \\(5.200 − 1.675 = 3.525\\)."
      },
      {
        "misconceptionId": "G6-BORROW:r5-C",
        "description": "Chose \\(4.475\\) litres",
        "rootCause": "Borrowing Error in Subtraction — Subtracted the smaller digit from the larger in each column of \\(5.200\\) and \\(1.675\\), \\(5 − 1 = 4\\), \\(6 − 2 = 4\\), \\(7 − 0 = 7\\) and \\(5 − 0 = 5\\).",
        "remediation": "Each column must take the lower number from the upper one, with borrowing, so \\(5.200 − 1.675 = 3.525\\)."
      },
      {
        "misconceptionId": "G6-DECPLACE:r5-D",
        "description": "Chose \\(3.327\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Lined the digits up from the right, reading \\(5.2\\) as \\(5.002\\): \\(5.002 − 1.675 = 3.327\\).",
        "remediation": "The \\(2\\) is in the tenths place, so \\(5.2\\) is \\(5.200\\) and \\(5.200 − 1.675 = 3.525\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "A bill of ₹\\(9.60\\) loses a \\(75\\) paise discount; \\(3\\) friends share it. Each pays?",
    "options": [
      {
        "text": "₹\\(2.95\\)",
        "correct": true,
        "feedback": "Correct. \\(75\\) paise is \\(0.75\\) rupees; \\(9.60 − 0.75 = 8.85\\), then \\(8.85 ÷ 3 = 2.95\\)."
      },
      {
        "text": "₹\\(3.45\\)",
        "correct": false,
        "feedback": "Chose ₹\\(3.45\\). Added the discount instead of taking it off, \\(9.60 + 0.75 = 10.35\\), and shared \\(10.35 ÷ 3 = 3.45\\); a discount comes off, \\(9.60 − 0.75 = 8.85\\) and \\(8.85 ÷ 3 = 2.95\\).",
        "misconceptionId": "G6-WRONGOP:r6-B"
      },
      {
        "text": "₹\\(0.70\\)",
        "correct": false,
        "feedback": "Chose ₹\\(0.70\\). Wrote \\(75\\) paise as ₹\\(7.50\\), \\(9.60 − 7.50 = 2.10\\), and shared \\(2.10 ÷ 3 = 0.70\\); \\(75\\) paise is ₹\\(0.75\\), so \\(9.60 − 0.75 = 8.85\\) and \\(8.85 ÷ 3 = 2.95\\).",
        "misconceptionId": "G6-UNITCONV:r6-C"
      },
      {
        "text": "₹\\(2.45\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2.45\\). Shared the bill first, \\(9.60 ÷ 3 = 3.20\\), and then took the whole discount off one share, \\(3.20 − 0.75 = 2.45\\); the discount applies before sharing, \\(9.60 − 0.75 = 8.85\\) and \\(8.85 ÷ 3 = 2.95\\).",
        "misconceptionId": "G6-WORKBACK:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a length to centimetres, removing some and sharing the rest equally.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r6-B",
        "description": "Chose ₹\\(3.45\\)",
        "rootCause": "Wrong Operation Substituted — Added the discount instead of taking it off, \\(9.60 + 0.75 = 10.35\\), and shared \\(10.35 ÷ 3 = 3.45\\); a discount comes off, \\(9.60 − 0.75 = 8.85\\) and \\(8.85 ÷ 3 = 2.95\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-UNITCONV:r6-C",
        "description": "Chose ₹\\(0.70\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Wrote \\(75\\) paise as ₹\\(7.50\\), \\(9.60 − 7.50 = 2.10\\), and shared \\(2.10 ÷ 3 = 0.70\\); \\(75\\) paise is ₹\\(0.75\\), so \\(9.60 − 0.75 = 8.85\\) and \\(8.85 ÷ 3 = 2.95\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G6-WORKBACK:r6-D",
        "description": "Chose ₹\\(2.45\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Shared the bill first, \\(9.60 ÷ 3 = 3.20\\), and then took the whole discount off one share, \\(3.20 − 0.75 = 2.45\\); the discount applies before sharing, \\(9.60 − 0.75 = 8.85\\) and \\(8.85 ÷ 3 = 2.95\\).",
        "remediation": "To work back, start from the end and undo each change in reverse order with its inverse: an addition is undone by subtracting, a multiplication by dividing."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Decimal place value and reading",
    "question": "In \\(9.364\\) litres, what is the digit \\(6\\) worth?",
    "options": [
      {
        "text": "\\(0.6\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.6\\) litres. Read the \\(6\\) as tenths, as if it were the first digit after the point. The \\(3\\) is tenths, so the \\(6\\) is hundredths, worth \\(0.06\\) litres.",
        "misconceptionId": "G6-DECPLACE:r7-A"
      },
      {
        "text": "\\(0.36\\) litres",
        "correct": false,
        "feedback": "Chose \\(0.36\\) litres. Read the \\(3\\) and \\(6\\) together as one block of hundredths. The \\(6\\) alone is \\(6\\) hundredths, worth \\(0.06\\) litres.",
        "misconceptionId": "G6-DECPLACE:r7-B"
      },
      {
        "text": "\\(600\\) litres",
        "correct": false,
        "feedback": "Chose \\(600\\) litres. Mixed up hundredths with hundreds and gave the \\(6\\) the value of a hundreds digit. The \\(6\\) is on the right of the point, so it is worth \\(0.06\\) litres.",
        "misconceptionId": "G6-DECPLACE:r7-C"
      },
      {
        "text": "\\(0.06\\) litres",
        "correct": true,
        "feedback": "Correct. After the point: \\(3\\) tenths, \\(6\\) hundredths, \\(4\\) thousandths, so the \\(6\\) is worth \\(0.06\\) litres."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the value of a named digit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECPLACE:r7-A",
        "description": "Chose \\(0.6\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(6\\) as tenths, as if it were the first digit after the point.",
        "remediation": "The \\(3\\) is tenths, so the \\(6\\) is hundredths, worth \\(0.06\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:r7-B",
        "description": "Chose \\(0.36\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(3\\) and \\(6\\) together as one block of hundredths.",
        "remediation": "The \\(6\\) alone is \\(6\\) hundredths, worth \\(0.06\\) litres."
      },
      {
        "misconceptionId": "G6-DECPLACE:r7-C",
        "description": "Chose \\(600\\) litres",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Mixed up hundredths with hundreds and gave the \\(6\\) the value of a hundreds digit.",
        "remediation": "The \\(6\\) is on the right of the point, so it is worth \\(0.06\\) litres."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Multiplying and dividing decimals by powers of ten and by whole numbers",
    "question": "Two lengths of \\(8.6\\) metres are joined. What is the total length?",
    "options": [
      {
        "text": "\\(16.12\\) metres",
        "correct": false,
        "feedback": "Chose \\(16.12\\) metres. Doubled the whole part and the tenths as separate numbers and joined them: \\(2 × 8 = 16\\) and \\(2 × 6 = 12\\), written \\(16.12\\). The \\(12\\) tenths carry one whole metre: \\(8.6 + 8.6 = 17.2\\).",
        "misconceptionId": "G6-HALFDOUBLE:r8-A"
      },
      {
        "text": "\\(8.8\\) metres",
        "correct": false,
        "feedback": "Chose \\(8.8\\) metres. Added \\(2\\) tenths to \\(8.6\\) instead of doubling it: \\(8.6 + 0.2 = 8.8\\). Two lengths of \\(8.6\\) metres make \\(8.6 + 8.6 = 17.2\\).",
        "misconceptionId": "G6-HALFDOUBLE:r8-B"
      },
      {
        "text": "\\(17.2\\) metres",
        "correct": true,
        "feedback": "Correct. Joining two equal lengths doubles the length: \\(8.6 + 8.6 = 17.2\\), which is \\(16\\) and \\(1.2\\)."
      },
      {
        "text": "\\(1.72\\) metres",
        "correct": false,
        "feedback": "Chose \\(1.72\\) metres. Doubled \\(8.6\\) to the digits \\(172\\) and put the point after the first digit. \\(8.6\\) is nearly \\(9\\), so its double is nearly \\(18\\): \\(8.6 + 8.6 = 17.2\\).",
        "misconceptionId": "G6-HALFDOUBLE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for doubling a one-place decimal in litres.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HALFDOUBLE:r8-A",
        "description": "Chose \\(16.12\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled the whole part and the tenths as separate numbers and joined them: \\(2 × 8 = 16\\) and \\(2 × 6 = 12\\), written \\(16.12\\).",
        "remediation": "The \\(12\\) tenths carry one whole metre: \\(8.6 + 8.6 = 17.2\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r8-B",
        "description": "Chose \\(8.8\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Added \\(2\\) tenths to \\(8.6\\) instead of doubling it: \\(8.6 + 0.2 = 8.8\\).",
        "remediation": "Two lengths of \\(8.6\\) metres make \\(8.6 + 8.6 = 17.2\\)."
      },
      {
        "misconceptionId": "G6-HALFDOUBLE:r8-D",
        "description": "Chose \\(1.72\\) metres",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Doubled \\(8.6\\) to the digits \\(172\\) and put the point after the first digit.",
        "remediation": "\\(8.6\\) is nearly \\(9\\), so its double is nearly \\(18\\): \\(8.6 + 8.6 = 17.2\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Comparing, ordering and rounding decimals",
    "question": "Which statement is true?",
    "options": [
      {
        "text": "\\(4.6\\) km \\(&lt;\\) \\(4.575\\) km",
        "correct": false,
        "feedback": "Chose \\(4.6\\) km \\(&lt;\\) \\(4.575\\) km. Took the longer decimal as the greater, but \\(4.6\\) is \\(4.600\\), which is more than \\(4.575\\).",
        "misconceptionId": "G6-DECCOMPARE:r9-A"
      },
      {
        "text": "\\(4.7\\) km = \\(4.07\\) km",
        "correct": false,
        "feedback": "Chose \\(4.7\\) km = \\(4.07\\) km. Dropped the zero after the point, reading \\(4.07\\) as \\(4.7\\), but that zero holds the tenths place: \\(4.07\\) is \\(4\\) units and \\(7\\) hundredths.",
        "misconceptionId": "G6-DECCOMPARE:r9-B"
      },
      {
        "text": "\\(7.9\\) km = \\(7.99\\) km",
        "correct": false,
        "feedback": "Chose \\(7.9\\) km = \\(7.99\\) km. Rounded both to \\(8\\) before comparing, but rounding changes the numbers: \\(7.99\\) is more than \\(7.90\\).",
        "misconceptionId": "G6-ROUND:r9-C"
      },
      {
        "text": "\\(3.9\\) km \\(&gt;\\) \\(3.85\\) km",
        "correct": true,
        "feedback": "Correct. Write \\(3.9\\) as \\(3.90\\): \\(90\\) hundredths is more than \\(85\\) hundredths, so \\(3.9\\) km is greater."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the sign between \\(36.5\\) and \\(36.45\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:r9-A",
        "description": "Chose \\(4.6\\) km \\(&lt;\\) \\(4.575\\) km",
        "rootCause": "Decimals Compared as Whole Numbers — Took the longer decimal as the greater, but \\(4.6\\) is \\(4.600\\), which is more than \\(4.575\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-DECCOMPARE:r9-B",
        "description": "Chose \\(4.7\\) km = \\(4.07\\) km",
        "rootCause": "Decimals Compared as Whole Numbers — Dropped the zero after the point, reading \\(4.07\\) as \\(4.7\\), but that zero holds the tenths place: \\(4.07\\) is \\(4\\) units and \\(7\\) hundredths.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-ROUND:r9-C",
        "description": "Chose \\(7.9\\) km = \\(7.99\\) km",
        "rootCause": "Rounding or Significant Figures Error — Rounded both to \\(8\\) before comparing, but rounding changes the numbers: \\(7.99\\) is more than \\(7.90\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Estimating, checking and easier calculations with decimals",
    "question": "A ribbon is \\(0.8\\) metres. Write this as a fraction of a metre.",
    "options": [
      {
        "text": "\\(\\frac{4}{10}\\) metre",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{10}\\) metre. Divided the top of \\(\\frac{8}{10}\\) by \\(2\\) but left the bottom as \\(10\\). Dividing both by \\(2\\) gives \\(\\frac{4}{5}\\) metre.",
        "misconceptionId": "G6-OTHER:r10-A"
      },
      {
        "text": "\\(\\frac{1}{8}\\) metre",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{8}\\) metre. Used the digit \\(8\\) as the denominator and wrote \\(1\\) on top. The decimal \\(0.8\\) is \\(8\\) tenths, \\(\\frac{8}{10} = \\frac{4}{5}\\) metre.",
        "misconceptionId": "G6-DECPLACE:r10-B"
      },
      {
        "text": "\\(\\frac{4}{5}\\) metre",
        "correct": true,
        "feedback": "Correct. \\(0.8\\) is \\(8\\) tenths, \\(\\frac{8}{10}\\), and dividing top and bottom by \\(2\\) gives \\(\\frac{4}{5}\\) metre."
      },
      {
        "text": "\\(\\frac{2}{25}\\) metre",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{25}\\) metre. Read the \\(8\\) as \\(8\\) hundredths: \\(\\frac{8}{100} = \\frac{2}{25}\\). The \\(8\\) is in the tenths place, so \\(0.8 = \\frac{8}{10} = \\frac{4}{5}\\) metre.",
        "misconceptionId": "G6-DECPLACE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a decimal as a fraction of a kilogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r10-A",
        "description": "Chose \\(\\frac{4}{10}\\) metre",
        "rootCause": "Not Yet Grouped (Grade 6) — Divided the top of \\(\\frac{8}{10}\\) by \\(2\\) but left the bottom as \\(10\\).",
        "remediation": "Dividing both by \\(2\\) gives \\(\\frac{4}{5}\\) metre."
      },
      {
        "misconceptionId": "G6-DECPLACE:r10-B",
        "description": "Chose \\(\\frac{1}{8}\\) metre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Used the digit \\(8\\) as the denominator and wrote \\(1\\) on top.",
        "remediation": "The decimal \\(0.8\\) is \\(8\\) tenths, \\(\\frac{8}{10} = \\frac{4}{5}\\) metre."
      },
      {
        "misconceptionId": "G6-DECPLACE:r10-D",
        "description": "Chose \\(\\frac{2}{25}\\) metre",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Read the \\(8\\) as \\(8\\) hundredths: \\(\\frac{8}{100} = \\frac{2}{25}\\).",
        "remediation": "The \\(8\\) is in the tenths place, so \\(0.8 = \\frac{8}{10} = \\frac{4}{5}\\) metre."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Adding and subtracting decimals",
    "question": "A bag costs ₹\\(34.60\\) and a bottle ₹\\(12.85\\). Change from ₹\\(80\\)?",
    "options": [
      {
        "text": "₹\\(45.40\\)",
        "correct": false,
        "feedback": "Chose ₹\\(45.40\\). Subtracted only the bag from the money, \\(80 − 34.60 = 45.40\\), and left out the bottle. Both items are paid for, so \\(34.60 + 12.85 = 47.45\\) comes off.",
        "misconceptionId": "G6-INCOMPLETE:r11-A"
      },
      {
        "text": "₹\\(32.55\\)",
        "correct": true,
        "feedback": "Correct. \\(34.60 + 12.85 = 47.45\\), and \\(80 − 47.45 = 32.55\\)."
      },
      {
        "text": "₹\\(33.55\\)",
        "correct": false,
        "feedback": "Chose ₹\\(33.55\\). Added the paise, \\(60 + 85 = 145\\), wrote \\(45\\) and dropped the carried rupee, so \\(34.60 + 12.85\\) became \\(46.45\\) and \\(80 − 46.45 = 33.55\\). The \\(145\\) paise is \\(1\\) rupee and \\(45\\) paise, so the total is \\(47.45\\).",
        "misconceptionId": "G6-CARRY:r11-C"
      },
      {
        "text": "₹\\(47.45\\)",
        "correct": false,
        "feedback": "Chose ₹\\(47.45\\). Added the two prices, \\(34.60 + 12.85 = 47.45\\), and stopped there. That is the cost of both items, and the change is what remains of ₹\\(80\\).",
        "misconceptionId": "G6-MULTISTEP:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the change from ₹\\(100\\) after two prices.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:r11-A",
        "description": "Chose ₹\\(45.40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the bag from the money, \\(80 − 34.60 = 45.40\\), and left out the bottle.",
        "remediation": "Both items are paid for, so \\(34.60 + 12.85 = 47.45\\) comes off."
      },
      {
        "misconceptionId": "G6-CARRY:r11-C",
        "description": "Chose ₹\\(33.55\\)",
        "rootCause": "Carry Missed or Doubled When Adding — Added the paise, \\(60 + 85 = 145\\), wrote \\(45\\) and dropped the carried rupee, so \\(34.60 + 12.85\\) became \\(46.45\\) and \\(80 − 46.45 = 33.55\\).",
        "remediation": "The \\(145\\) paise is \\(1\\) rupee and \\(45\\) paise, so the total is \\(47.45\\)."
      },
      {
        "misconceptionId": "G6-MULTISTEP:r11-D",
        "description": "Chose ₹\\(47.45\\)",
        "rootCause": "Multi-Step Problem Stopped Early — Added the two prices, \\(34.60 + 12.85 = 47.45\\), and stopped there.",
        "remediation": "That is the cost of both items, and the change is what remains of ₹\\(80\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Mixed and multi-step decimal problems",
    "question": "Check: \\(0.7 + 0.25 = 0.95\\); \\(0.95 × 100 = 9.5\\). Which line is wrong?",
    "options": [
      {
        "text": "the multiplication line",
        "correct": true,
        "feedback": "Correct. \\(0.7 + 0.25 = 0.95\\) is right, but \\(0.95 × 100 = 95\\), not \\(9.5\\), because ×\\(100\\) moves the point two places."
      },
      {
        "text": "both lines",
        "correct": false,
        "feedback": "Chose both lines. Found the real slip, \\(0.95 × 100 = 95\\), but also doubted \\(0.7 + 0.25 = 0.95\\) because the sum has more digits than \\(0.7\\); \\(0.70 + 0.25 = 0.95\\), so that line is right.",
        "misconceptionId": "G6-DECCOMPARE:r12-B"
      },
      {
        "text": "the addition line",
        "correct": false,
        "feedback": "Chose the addition line. Lined the \\(7\\) of \\(0.7\\) under the \\(5\\) of \\(0.25\\) and added the columns, \\(7 + 5 = 12\\) hundredths, carry \\(1\\), then \\(2 + 1 = 3\\) tenths, getting \\(0.32\\); with \\(0.70\\), \\(0.70 + 0.25 = 0.95\\) and the line is right.",
        "misconceptionId": "G6-CARRY:r12-C"
      },
      {
        "text": "neither line",
        "correct": false,
        "feedback": "Chose neither line. Moved the point one place for ×\\(100\\), \\(0.95 × 10 = 9.5\\), the same slip as the working, so \\(9.5\\) looked right; ×\\(100\\) moves it two places, \\(0.95 × 100 = 95\\).",
        "misconceptionId": "G6-SHIFT10:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the wrong line in a worked check.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECCOMPARE:r12-B",
        "description": "Chose both lines",
        "rootCause": "Decimals Compared as Whole Numbers — Found the real slip, \\(0.95 × 100 = 95\\), but also doubted \\(0.7 + 0.25 = 0.95\\) because the sum has more digits than \\(0.7\\); \\(0.70 + 0.25 = 0.95\\), so that line is right.",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G6-CARRY:r12-C",
        "description": "Chose the addition line",
        "rootCause": "Carry Missed or Doubled When Adding — Lined the \\(7\\) of \\(0.7\\) under the \\(5\\) of \\(0.25\\) and added the columns, \\(7 + 5 = 12\\) hundredths, carry \\(1\\), then \\(2 + 1 = 3\\) tenths, getting \\(0.32\\); with \\(0.70\\), \\(0.70 + 0.25 = 0.95\\) and the line is right.",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      },
      {
        "misconceptionId": "G6-SHIFT10:r12-D",
        "description": "Chose neither line",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the point one place for ×\\(100\\), \\(0.95 × 10 = 9.5\\), the same slip as the working, so \\(9.5\\) looked right; ×\\(100\\) moves it two places, \\(0.95 × 100 = 95\\).",
        "remediation": "× 10 moves every digit one place left, × 100 two places; ÷ 10 one place right, ÷ 100 two places. Adding a zero after the point changes nothing."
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
  title: "Decimals — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Decimal place value and reading, comparing, ordering and rounding, adding and subtracting, multiplying and dividing by powers of ten and whole numbers, estimating and checking, and mixed multi-step decimal problems — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with numbers that have more decimal places and questions that take two steps. It is untimed. Write your working on paper before you choose. A decimal is written with a point, like 4.75, and money is written like ₹12.50.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
