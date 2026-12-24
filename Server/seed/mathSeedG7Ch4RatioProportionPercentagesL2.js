// Ratio, Proportion and Percentages — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch04-ratio-proportion-percentages-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch4RatioProportionPercentagesL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-4-ratio-proportion-percentages";
const CHAPTER_NAME = "Ratio, Proportion and Percentages";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Ratio: writing, simplifying, equivalent and different units",
  "C2": "Sharing in a ratio",
  "C3": "Proportion: the unitary method, direct proportion, rate and scale",
  "C4": "Percentages",
  "C5": "Percentage increase and decrease, change and the multiplier",
  "C6": "Commercial applications and synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Boys to girls is \\(63 : 54\\). Write it in simplest form.",
    "options": [
      {
        "text": "\\(21 : 18\\)",
        "correct": false,
        "feedback": "Chose \\(21 : 18\\). Divided both terms by \\(3\\) (\\(63 ÷ 3 = 21\\) and \\(54 ÷ 3 = 18\\)) and did not check again, since \\(21\\) and \\(18\\) still share the factor \\(3\\); dividing the original terms by \\(9\\) gives \\(7 : 6\\).",
        "misconceptionId": "G7-RATIO:w1-A"
      },
      {
        "text": "\\(63 : 6\\)",
        "correct": false,
        "feedback": "Chose \\(63 : 6\\). Divided only the second term by \\(9\\) \\((54 ÷ 9 = 6)\\) and left \\(63\\) unchanged, which changes the ratio. Both terms need dividing: \\(63 ÷ 9 = 7\\), giving \\(7 : 6\\).",
        "misconceptionId": "G7-RATIO:w1-B"
      },
      {
        "text": "\\(7 : 6\\)",
        "correct": true,
        "feedback": "Correct. \\(9\\) divides both terms: \\(63 ÷ 9 = 7\\) and \\(54 ÷ 9 = 6\\), and \\(7\\) and \\(6\\) share no common factor."
      },
      {
        "text": "\\(6 : 7\\)",
        "correct": false,
        "feedback": "Chose \\(6 : 7\\). Divided both terms by \\(9\\) (\\(63 ÷ 9 = 7\\) and \\(54 ÷ 9 = 6\\)) but put the girls' term first; boys come first: \\(7 : 6\\).",
        "misconceptionId": "G7-RATIOORDER:w1-D"
      }
    ],
    "retryHint": "Find the largest number that divides both \\(63\\) and \\(54\\), then divide each term by it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:w1-A",
        "description": "Chose \\(21 : 18\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided both terms by \\(3\\) (\\(63 ÷ 3 = 21\\) and \\(54 ÷ 3 = 18\\)) and did not check again, since \\(21\\) and \\(18\\) still share the factor \\(3\\); dividing the original terms by \\(9\\) gives \\(7 : 6\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:w1-B",
        "description": "Chose \\(63 : 6\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided only the second term by \\(9\\) \\((54 ÷ 9 = 6)\\) and left \\(63\\) unchanged, which changes the ratio.",
        "remediation": "Both terms need dividing: \\(63 ÷ 9 = 7\\), giving \\(7 : 6\\)."
      },
      {
        "misconceptionId": "G7-RATIOORDER:w1-D",
        "description": "Chose \\(6 : 7\\)",
        "rootCause": "Ratio Written in the Wrong Order — Divided both terms by \\(9\\) (\\(63 ÷ 9 = 7\\) and \\(54 ÷ 9 = 6\\)) but put the girls' term first; boys come first: \\(7 : 6\\).",
        "remediation": "Write the terms in the order the question names them: cats to dogs puts the cats first."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "A box holds \\(640\\) pens. \\(55\\%\\) are blue. How many blue pens?",
    "options": [
      {
        "text": "\\(352\\)",
        "correct": true,
        "feedback": "Correct. \\(640 × 55 ÷ 100 = 352\\)."
      },
      {
        "text": "\\(288\\)",
        "correct": false,
        "feedback": "Chose \\(288\\). Counted the pens that are not blue, since \\(100\\% − 55\\% = 45\\%\\) and \\(640 × 45 ÷ 100 = 288\\). The question asks for the blue ones, and \\(640 × 55 ÷ 100 = 352\\).",
        "misconceptionId": "G7-PERCENT:w2-B"
      },
      {
        "text": "\\(325\\)",
        "correct": false,
        "feedback": "Chose \\(325\\). Halved \\(640\\) to get \\(50\\%\\), which is \\(320\\), and then added a plain \\(5\\) for the last \\(5\\%\\) instead of \\(5\\%\\) of \\(640\\). That \\(5\\%\\) is \\(640 × 5 ÷ 100 = 32\\), and \\(320 + 32 = 352\\).",
        "misconceptionId": "G7-PERCENT:w2-C"
      },
      {
        "text": "\\(3520\\)",
        "correct": false,
        "feedback": "Chose \\(3520\\). Used \\(5.5\\) for \\(55\\%\\) and multiplied, \\(640 × 5.5 = 3520\\), far more than the \\(640\\) pens. The decimal for \\(55\\%\\) is \\(0.55\\), and \\(640 × 0.55 = 352\\).",
        "misconceptionId": "G7-PERCENT:w2-D"
      }
    ],
    "retryHint": "Find \\(10\\%\\) by dividing by \\(10\\), then build \\(55\\%\\) from five tens and half of a ten.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:w2-B",
        "description": "Chose \\(288\\)",
        "rootCause": "Percentage Read as a Plain Number — Counted the pens that are not blue, since \\(100\\% − 55\\% = 45\\%\\) and \\(640 × 45 ÷ 100 = 288\\).",
        "remediation": "The question asks for the blue ones, and \\(640 × 55 ÷ 100 = 352\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w2-C",
        "description": "Chose \\(325\\)",
        "rootCause": "Percentage Read as a Plain Number — Halved \\(640\\) to get \\(50\\%\\), which is \\(320\\), and then added a plain \\(5\\) for the last \\(5\\%\\) instead of \\(5\\%\\) of \\(640\\).",
        "remediation": "That \\(5\\%\\) is \\(640 × 5 ÷ 100 = 32\\), and \\(320 + 32 = 352\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w2-D",
        "description": "Chose \\(3520\\)",
        "rootCause": "Percentage Read as a Plain Number — Used \\(5.5\\) for \\(55\\%\\) and multiplied, \\(640 × 5.5 = 3520\\), far more than the \\(640\\) pens.",
        "remediation": "The decimal for \\(55\\%\\) is \\(0.55\\), and \\(640 × 0.55 = 352\\)."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "\\(56\\) marbles: red to blue is \\(3 : 4\\). How many are blue?",
    "options": [
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). Wrote \\(3 : 4\\) as the fraction \\(\\frac{3}{4}\\) and applied it to the \\(56\\) marbles, \\(56 ÷ 4 = 14\\) and \\(14 × 3 = 42\\); the bag is split into \\(3 + 4 = 7\\) parts, so one part is \\(8\\) and blue is \\(4 × 8 = 32\\).",
        "misconceptionId": "G7-RATIOPARTS:w3-A"
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). Gave blue the \\(3\\) parts that belong to red, \\(3 × 8 = 24\\), after finding one part \\(56 ÷ 7 = 8\\); blue is the term \\(4\\), so \\(4 × 8 = 32\\).",
        "misconceptionId": "G7-RATIOPARTS:w3-B"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Took red to be one part, \\(8\\), so blue seemed to be the rest, \\(56 − 8 = 48\\); red is \\(3\\) parts, \\(3 × 8 = 24\\), and blue is \\(56 − 24 = 32\\).",
        "misconceptionId": "G7-RATIOPARTS:w3-C"
      },
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 4 = 7\\) parts, \\(56 ÷ 7 = 8\\) for one part, so blue is \\(4 × 8 = 32\\)."
      }
    ],
    "retryHint": "Find how many equal parts the bag is cut into, then what one part holds, before using the blue term.",
    "backward": "Dividing an amount in a ratio with two parts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:w3-A",
        "description": "Chose \\(42\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Wrote \\(3 : 4\\) as the fraction \\(\\frac{3}{4}\\) and applied it to the \\(56\\) marbles, \\(56 ÷ 4 = 14\\) and \\(14 × 3 = 42\\); the bag is split into \\(3 + 4 = 7\\) parts, so one part is \\(8\\) and blue is \\(4 × 8 = 32\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:w3-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave blue the \\(3\\) parts that belong to red, \\(3 × 8 = 24\\), after finding one part \\(56 ÷ 7 = 8\\); blue is the term \\(4\\), so \\(4 × 8 = 32\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:w3-C",
        "description": "Chose \\(48\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took red to be one part, \\(8\\), so blue seemed to be the rest, \\(56 − 8 = 48\\); red is \\(3\\) parts, \\(3 × 8 = 24\\), and blue is \\(56 − 24 = 32\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "A stadium holds \\(950\\) people. \\(4\\%\\) leave early. How many remain?",
    "options": [
      {
        "text": "\\(946\\)",
        "correct": false,
        "feedback": "Chose \\(946\\). Subtracted \\(4\\) itself from \\(950\\) instead of taking off \\(4\\%\\) of \\(950\\). \\(4\\%\\) of \\(950\\) is \\(950 × 0.04 = 38\\), so \\(950 − 38 = 912\\).",
        "misconceptionId": "G7-PERCENT:w4-A"
      },
      {
        "text": "\\(912\\)",
        "correct": true,
        "feedback": "Correct. \\(4\\%\\) of \\(950 = 950 × 0.04 = 38\\), so \\(950 − 38 = 912\\), or \\(950 × 0.96 = 912\\)."
      },
      {
        "text": "\\(874\\)",
        "correct": false,
        "feedback": "Chose \\(874\\). Subtracted the \\(38\\) twice: \\(950 − 38 = 912\\) and then \\(912 − 38 = 874\\). The \\(4\\%\\) comes off once: \\(950 − 38 = 912\\).",
        "misconceptionId": "G7-DOUBLE:w4-C"
      },
      {
        "text": "\\(570\\)",
        "correct": false,
        "feedback": "Chose \\(570\\). Wrote \\(4\\%\\) as \\(0.4\\), so \\(950 × 0.4 = 380\\) and \\(950 − 380 = 570\\). \\(4\\%\\) is \\(0.04\\): \\(950 × 0.04 = 38\\) and \\(950 − 38 = 912\\).",
        "misconceptionId": "G7-PERCENT:w4-D"
      }
    ],
    "retryHint": "Find what \\(4\\%\\) of the crowd is, then decide whether to add it on or take it off.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:w4-A",
        "description": "Chose \\(946\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(4\\) itself from \\(950\\) instead of taking off \\(4\\%\\) of \\(950\\).",
        "remediation": "\\(4\\%\\) of \\(950\\) is \\(950 × 0.04 = 38\\), so \\(950 − 38 = 912\\)."
      },
      {
        "misconceptionId": "G7-DOUBLE:w4-C",
        "description": "Chose \\(874\\)",
        "rootCause": "Number Counted Twice or Left Out — Subtracted the \\(38\\) twice: \\(950 − 38 = 912\\) and then \\(912 − 38 = 874\\).",
        "remediation": "The \\(4\\%\\) comes off once: \\(950 − 38 = 912\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w4-D",
        "description": "Chose \\(570\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(4\\%\\) as \\(0.4\\), so \\(950 × 0.4 = 380\\) and \\(950 − 380 = 570\\).",
        "remediation": "\\(4\\%\\) is \\(0.04\\): \\(950 × 0.04 = 38\\) and \\(950 − 38 = 912\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "A cyclist rides \\(12\\) km each hour. How far in \\(9\\) hours?",
    "options": [
      {
        "text": "\\(98\\) km",
        "correct": false,
        "feedback": "Chose \\(98\\) km. Multiplied \\(9 × 2 = 18\\), wrote the \\(8\\) and forgot to carry the \\(1\\), so the tens read \\(9\\) instead of \\(9 + 1 = 10\\). That gives \\(98\\), not \\(108\\).",
        "misconceptionId": "G7-CARRY:w5-A"
      },
      {
        "text": "\\(21\\) km",
        "correct": false,
        "feedback": "Chose \\(21\\) km. Added \\(12 + 9 = 21\\), joining the speed and the number of hours. In \\(9\\) hours the distance is \\(9\\) lots of \\(12\\): \\(12 × 9 = 108\\).",
        "misconceptionId": "G7-UNITARY:w5-B"
      },
      {
        "text": "\\(120\\) km",
        "correct": false,
        "feedback": "Chose \\(120\\) km. Multiplied \\(12 × 10 = 120\\), rounding \\(9\\) hours up to \\(10\\) hours. One hour fewer takes away \\(12\\), and \\(120 − 12 = 108\\).",
        "misconceptionId": "G7-ROUND:w5-C"
      },
      {
        "text": "\\(108\\) km",
        "correct": true,
        "feedback": "Correct. Each hour adds \\(12\\) km, so \\(9\\) hours give \\(12 × 9 = 108\\) km."
      }
    ],
    "retryHint": "Picture each hour as one more \\(12\\) km; split \\(12\\) into \\(10\\) and \\(2\\) if that helps.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-CARRY:w5-A",
        "description": "Chose \\(98\\) km",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(9 × 2 = 18\\), wrote the \\(8\\) and forgot to carry the \\(1\\), so the tens read \\(9\\) instead of \\(9 + 1 = 10\\).",
        "remediation": "That gives \\(98\\), not \\(108\\)."
      },
      {
        "misconceptionId": "G7-UNITARY:w5-B",
        "description": "Chose \\(21\\) km",
        "rootCause": "Unitary Method Not Used (Rate Scaled by Adding) — Added \\(12 + 9 = 21\\), joining the speed and the number of hours.",
        "remediation": "In \\(9\\) hours the distance is \\(9\\) lots of \\(12\\): \\(12 × 9 = 108\\)."
      },
      {
        "misconceptionId": "G7-ROUND:w5-C",
        "description": "Chose \\(120\\) km",
        "rootCause": "Rounding or Significant Figures Error — Multiplied \\(12 × 10 = 120\\), rounding \\(9\\) hours up to \\(10\\) hours.",
        "remediation": "One hour fewer takes away \\(12\\), and \\(120 − 12 = 108\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "A sale tag shows ₹ \\(3600\\) with \\(35\\%\\) off. How much is taken off?",
    "options": [
      {
        "text": "₹ \\(2340\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2340\\). Subtracted the discount from the tag price: \\(3600 − 1260 = 2340\\). That is the price paid, and the amount taken off is \\(3600 × 35 ÷ 100 = 1260\\).",
        "misconceptionId": "G7-RATIOPARTS:w6-A"
      },
      {
        "text": "₹ \\(1080\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1080\\). Found \\(10\\%\\) as \\(3600 ÷ 10 = 360\\) and tripled it for \\(30\\%\\): \\(360 × 3 = 1080\\), then left out the other \\(5\\%\\). The \\(5\\%\\) is \\(360 ÷ 2 = 180\\), so \\(1080 + 180 = 1260\\).",
        "misconceptionId": "G7-PERCENT:w6-B"
      },
      {
        "text": "₹ \\(1260\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\%\\) of \\(3600\\) is \\(3600 ÷ 100 = 36\\), and \\(35\\%\\) is \\(35 × 36 = 1260\\)."
      },
      {
        "text": "₹ \\(126\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(126\\). Moved the decimal point three places instead of two: \\(3600 × 35 ÷ 1000 = 126\\). Two places is the same as dividing by \\(100\\), so \\(3600 × 35 ÷ 100 = 1260\\).",
        "misconceptionId": "G7-SHIFT10:w6-D"
      }
    ],
    "retryHint": "Find \\(10\\%\\) of the price first, then half of that for \\(5\\%\\), and add the parts you need.",
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:w6-A",
        "description": "Chose ₹ \\(2340\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Subtracted the discount from the tag price: \\(3600 − 1260 = 2340\\).",
        "remediation": "That is the price paid, and the amount taken off is \\(3600 × 35 ÷ 100 = 1260\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w6-B",
        "description": "Chose ₹ \\(1080\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(10\\%\\) as \\(3600 ÷ 10 = 360\\) and tripled it for \\(30\\%\\): \\(360 × 3 = 1080\\), then left out the other \\(5\\%\\).",
        "remediation": "The \\(5\\%\\) is \\(360 ÷ 2 = 180\\), so \\(1080 + 180 = 1260\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:w6-D",
        "description": "Chose ₹ \\(126\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Moved the decimal point three places instead of two: \\(3600 × 35 ÷ 1000 = 126\\).",
        "remediation": "Two places is the same as dividing by \\(100\\), so \\(3600 × 35 ÷ 100 = 1260\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Which pair is ₹ \\(63\\) shared in the ratio \\(4 : 3\\), in that order?",
    "options": [
      {
        "text": "₹ \\(36\\); ₹ \\(27\\)",
        "correct": true,
        "feedback": "Correct. \\(4 + 3 = 7\\) parts, \\(63 ÷ 7 = 9\\) for one part, so the shares are \\(4 × 9 = 36\\) and \\(3 × 9 = 27\\)."
      },
      {
        "text": "₹ \\(27\\); ₹ \\(36\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(27\\); ₹ \\(36\\). Gave the first person the \\(3\\) parts and the second the \\(4\\) parts, so the pair is in the wrong order; with one part \\(63 ÷ 7 = 9\\), the first term \\(4\\) gives \\(4 × 9 = 36\\).",
        "misconceptionId": "G7-RATIOPARTS:w7-B"
      },
      {
        "text": "₹ \\(31.50\\); ₹ \\(31.50\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(31.50\\); ₹ \\(31.50\\). Halved ₹ \\(63\\) into two equal shares, \\(63 ÷ 2 = 31.5\\), ignoring the terms \\(4\\) and \\(3\\); the unequal terms give \\(4 × 9 = 36\\) and \\(3 × 9 = 27\\) after \\(63 ÷ 7 = 9\\).",
        "misconceptionId": "G7-HALFDOUBLE:w7-C"
      },
      {
        "text": "₹ \\(15.75\\); ₹ \\(21\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(15.75\\); ₹ \\(21\\). Used each term alone as the number of parts, \\(63 ÷ 4 = 15.75\\) and \\(63 ÷ 3 = 21\\); the amount is cut into \\(4 + 3 = 7\\) parts together, \\(63 ÷ 7 = 9\\), so the shares are \\(36\\) and \\(27\\).",
        "misconceptionId": "G7-RATIOPARTS:w7-D"
      }
    ],
    "retryHint": "Find what one part is worth, then give each term its own number of parts, in the order asked.",
    "backward": "Dividing an amount in a ratio with two parts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:w7-B",
        "description": "Chose ₹ \\(27\\); ₹ \\(36\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Gave the first person the \\(3\\) parts and the second the \\(4\\) parts, so the pair is in the wrong order; with one part \\(63 ÷ 7 = 9\\), the first term \\(4\\) gives \\(4 × 9 = 36\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-HALFDOUBLE:w7-C",
        "description": "Chose ₹ \\(31.50\\); ₹ \\(31.50\\)",
        "rootCause": "Only Part Doubled or Halved (Calculation Slip) — Halved ₹ \\(63\\) into two equal shares, \\(63 ÷ 2 = 31.5\\), ignoring the terms \\(4\\) and \\(3\\); the unequal terms give \\(4 × 9 = 36\\) and \\(3 × 9 = 27\\) after \\(63 ÷ 7 = 9\\).",
        "remediation": "Double or halve every part: half of 7.9 is half of 7 (3.5) plus half of 0.9 (0.45) = 3.95; a leftover whole is worth 0.5 more."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:w7-D",
        "description": "Chose ₹ \\(15.75\\); ₹ \\(21\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Used each term alone as the number of parts, \\(63 ÷ 4 = 15.75\\) and \\(63 ÷ 3 = 21\\); the amount is cut into \\(4 + 3 = 7\\) parts together, \\(63 ÷ 7 = 9\\), so the shares are \\(36\\) and \\(27\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "A price falls by \\(13\\%\\). Find the multiplier.",
    "options": [
      {
        "text": "\\(1.13\\)",
        "correct": false,
        "feedback": "Chose \\(1.13\\). Added \\(0.13\\) to \\(1\\) as if the price had risen: \\(1 + 0.13 = 1.13\\). A fall subtracts: \\(1 − 0.13 = 0.87\\).",
        "misconceptionId": "G7-WRONGOP:w8-A"
      },
      {
        "text": "\\(0.87\\)",
        "correct": true,
        "feedback": "Correct. \\(13\\% = 0.13\\), so the multiplier is \\(1 − 0.13 = 0.87\\)."
      },
      {
        "text": "\\(0.13\\)",
        "correct": false,
        "feedback": "Chose \\(0.13\\). Changed \\(13\\%\\) to \\(0.13\\) and stopped, leaving out the \\(1\\) for the original amount. A fall takes \\(0.13\\) away from \\(1\\): \\(1 − 0.13 = 0.87\\).",
        "misconceptionId": "G7-PERCENT:w8-C"
      },
      {
        "text": "\\(0.74\\)",
        "correct": false,
        "feedback": "Chose \\(0.74\\). Subtracted the \\(0.13\\) twice: \\(1 − 0.13 = 0.87\\) and then \\(0.87 − 0.13 = 0.74\\). The fall comes off once: \\(1 − 0.13 = 0.87\\).",
        "misconceptionId": "G7-DOUBLE:w8-D"
      }
    ],
    "retryHint": "Write \\(13\\%\\) as a decimal, then think about what is left of the whole \\(1\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:w8-A",
        "description": "Chose \\(1.13\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(0.13\\) to \\(1\\) as if the price had risen: \\(1 + 0.13 = 1.13\\).",
        "remediation": "A fall subtracts: \\(1 − 0.13 = 0.87\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:w8-C",
        "description": "Chose \\(0.13\\)",
        "rootCause": "Percentage Read as a Plain Number — Changed \\(13\\%\\) to \\(0.13\\) and stopped, leaving out the \\(1\\) for the original amount.",
        "remediation": "A fall takes \\(0.13\\) away from \\(1\\): \\(1 − 0.13 = 0.87\\)."
      },
      {
        "misconceptionId": "G7-DOUBLE:w8-D",
        "description": "Chose \\(0.74\\)",
        "rootCause": "Number Counted Twice or Left Out — Subtracted the \\(0.13\\) twice: \\(1 − 0.13 = 0.87\\) and then \\(0.87 − 0.13 = 0.74\\).",
        "remediation": "The fall comes off once: \\(1 − 0.13 = 0.87\\)."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Find the missing term: ☐ : \\(7 = 24 : 28\\).",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). Divided \\(28\\) by \\(7\\) to get the scale factor \\(4\\) and stopped, but that is the factor, not the missing term. Undo it on the \\(24\\): \\(24 ÷ 4 = 6\\).",
        "misconceptionId": "G7-RATIO:d1-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Subtracted the gap \\(28 − 7 = 21\\) from \\(24\\) \\((24 − 21 = 3)\\), but equal ratios are made by multiplying or dividing both terms, not subtracting: \\(24 ÷ 4 = 6\\).",
        "misconceptionId": "G7-RATIO:d1-B"
      },
      {
        "text": "\\(6\\)",
        "correct": true,
        "feedback": "Correct. \\(7 × 4 = 28\\), so the right-hand ratio is the left-hand one scaled up by \\(4\\); undo it on the first term: \\(24 ÷ 4 = 6\\)."
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Subtracted \\(7\\) from \\(24\\) \\((24 − 7 = 17)\\), treating the difference between two known terms as the answer; the \\(24\\) must be divided by the scale factor \\(4\\): \\(24 ÷ 4 = 6\\).",
        "misconceptionId": "G7-RATIO:d1-D"
      }
    ],
    "backward": "Simplifying and comparing ratios in the same units, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIO:d1-A",
        "description": "Chose \\(4\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Divided \\(28\\) by \\(7\\) to get the scale factor \\(4\\) and stopped, but that is the factor, not the missing term.",
        "remediation": "Undo it on the \\(24\\): \\(24 ÷ 4 = 6\\)."
      },
      {
        "misconceptionId": "G7-RATIO:d1-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted the gap \\(28 − 7 = 21\\) from \\(24\\) \\((24 − 21 = 3)\\), but equal ratios are made by multiplying or dividing both terms, not subtracting: \\(24 ÷ 4 = 6\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:d1-D",
        "description": "Chose \\(17\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Subtracted \\(7\\) from \\(24\\) \\((24 − 7 = 17)\\), treating the difference between two known terms as the answer; the \\(24\\) must be divided by the scale factor \\(4\\): \\(24 ÷ 4 = 6\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "\\(40\\%\\) of a number is \\(160\\). Find the number.",
    "options": [
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). Multiplied \\(160\\) by \\(40\\%\\), \\(160 × 40 ÷ 100 = 64\\), as if \\(160\\) were the whole. Here \\(160\\) is the part, and \\(160 ÷ 40 × 100 = 400\\).",
        "misconceptionId": "G7-PERCENT:d2-A"
      },
      {
        "text": "\\(400\\)",
        "correct": true,
        "feedback": "Correct. \\(40\\%\\) is \\(160\\), so \\(1\\%\\) is \\(160 ÷ 40 = 4\\) and \\(100\\%\\) is \\(4 × 100 = 400\\)."
      },
      {
        "text": "\\(320\\)",
        "correct": false,
        "feedback": "Chose \\(320\\). Read \\(40\\%\\) as one half and doubled, \\(160 × 2 = 320\\). But \\(40\\%\\) is less than a half, so the whole is more: \\(160 ÷ 40 × 100 = 400\\).",
        "misconceptionId": "G7-PERCENT:d2-C"
      },
      {
        "text": "\\(200\\)",
        "correct": false,
        "feedback": "Chose \\(200\\). Added the percentage to the part, \\(160 + 40 = 200\\), which treats \\(40\\) as an amount. The \\(40\\) is a share of \\(100\\), so \\(160 ÷ 40 = 4\\) and \\(4 × 100 = 400\\).",
        "misconceptionId": "G7-PERCENT:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the whole from a percentage; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d2-A",
        "description": "Chose \\(64\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied \\(160\\) by \\(40\\%\\), \\(160 × 40 ÷ 100 = 64\\), as if \\(160\\) were the whole.",
        "remediation": "Here \\(160\\) is the part, and \\(160 ÷ 40 × 100 = 400\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d2-C",
        "description": "Chose \\(320\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(40\\%\\) as one half and doubled, \\(160 × 2 = 320\\).",
        "remediation": "But \\(40\\%\\) is less than a half, so the whole is more: \\(160 ÷ 40 × 100 = 400\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d2-D",
        "description": "Chose \\(200\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the percentage to the part, \\(160 + 40 = 200\\), which treats \\(40\\) as an amount.",
        "remediation": "The \\(40\\) is a share of \\(100\\), so \\(160 ÷ 40 = 4\\) and \\(4 × 100 = 400\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Share \\(96\\) in the ratio \\(2 : 3 : 7\\). What is the largest share?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). Took the first term \\(2\\) as the count of parts, \\(96 ÷ 2 = 48\\), so the shares looked like halves; there are \\(2 + 3 + 7 = 12\\) parts, one part is \\(96 ÷ 12 = 8\\), and the largest is \\(7 × 8 = 56\\).",
        "misconceptionId": "G7-RATIOPARTS:d3-A"
      },
      {
        "text": "\\(80\\)",
        "correct": false,
        "feedback": "Chose \\(80\\). Took away only the smallest share, \\(2 × 8 = 16\\), and called the rest the largest, \\(96 − 16 = 80\\); the middle share \\(3 × 8 = 24\\) must come off too, so the largest is \\(7 × 8 = 56\\).",
        "misconceptionId": "G7-DECALIGN:d3-B"
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). Divided \\(96\\) by \\(3\\), the number of terms, \\(96 ÷ 3 = 32\\), as if the three shares were equal; the shares are \\(2\\), \\(3\\) and \\(7\\) parts of \\(96 ÷ 12 = 8\\), so the largest is \\(7 × 8 = 56\\).",
        "misconceptionId": "G7-RATIOPARTS:d3-C"
      },
      {
        "text": "\\(56\\)",
        "correct": true,
        "feedback": "Correct. \\(2 + 3 + 7 = 12\\) parts, \\(96 ÷ 12 = 8\\) for one part, so the largest share is \\(7 × 8 = 56\\)."
      }
    ],
    "backward": "No Stage 7 source covers sharing in a three-part ratio; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:d3-A",
        "description": "Chose \\(48\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Took the first term \\(2\\) as the count of parts, \\(96 ÷ 2 = 48\\), so the shares looked like halves; there are \\(2 + 3 + 7 = 12\\) parts, one part is \\(96 ÷ 12 = 8\\), and the largest is \\(7 × 8 = 56\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-DECALIGN:d3-B",
        "description": "Chose \\(80\\)",
        "rootCause": "Decimal Places Not Lined Up (Adding and Subtracting) — Took away only the smallest share, \\(2 × 8 = 16\\), and called the rest the largest, \\(96 − 16 = 80\\); the middle share \\(3 × 8 = 24\\) must come off too, so the largest is \\(7 × 8 = 56\\).",
        "remediation": "Line up the points, write a zero to give both numbers the same places (2.5 = 2.50), and exchange a whole or a tenth when a column is short."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d3-C",
        "description": "Chose \\(32\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Divided \\(96\\) by \\(3\\), the number of terms, \\(96 ÷ 3 = 32\\), as if the three shares were equal; the shares are \\(2\\), \\(3\\) and \\(7\\) parts of \\(96 ÷ 12 = 8\\), so the largest is \\(7 × 8 = 56\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Decrease \\(900\\) g by \\(12\\%\\).",
    "options": [
      {
        "text": "\\(792\\) g",
        "correct": true,
        "feedback": "Correct. \\(12\\%\\) of \\(900 = 900 × 0.12 = 108\\), so \\(900 − 108 = 792\\), or \\(900 × 0.88 = 792\\)."
      },
      {
        "text": "\\(825\\) g",
        "correct": false,
        "feedback": "Chose \\(825\\) g. Divided \\(900\\) by \\(12\\) to get \\(75\\), instead of multiplying by \\(0.12\\), then subtracted: \\(900 − 75 = 825\\). \\(12\\%\\) of \\(900\\) is \\(900 × 0.12 = 108\\), so \\(900 − 108 = 792\\).",
        "misconceptionId": "G7-SHIFT10:d4-B"
      },
      {
        "text": "\\(888\\) g",
        "correct": false,
        "feedback": "Chose \\(888\\) g. Subtracted \\(12\\) itself from \\(900\\) instead of \\(12\\%\\) of \\(900\\). \\(12\\%\\) of \\(900\\) g is \\(900 × 0.12 = 108\\) g, so \\(900 − 108 = 792\\) g.",
        "misconceptionId": "G7-PERCENT:d4-C"
      },
      {
        "text": "\\(684\\) g",
        "correct": false,
        "feedback": "Chose \\(684\\) g. Subtracted the \\(108\\) g decrease twice: \\(900 − 108 = 792\\) and \\(792 − 108 = 684\\). The decrease is taken once: \\(900 − 108 = 792\\).",
        "misconceptionId": "G7-DOUBLE:d4-D"
      }
    ],
    "backward": "No Stage 7 source covers percentage increase and decrease; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SHIFT10:d4-B",
        "description": "Chose \\(825\\) g",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(900\\) by \\(12\\) to get \\(75\\), instead of multiplying by \\(0.12\\), then subtracted: \\(900 − 75 = 825\\).",
        "remediation": "\\(12\\%\\) of \\(900\\) is \\(900 × 0.12 = 108\\), so \\(900 − 108 = 792\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d4-C",
        "description": "Chose \\(888\\) g",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(12\\) itself from \\(900\\) instead of \\(12\\%\\) of \\(900\\).",
        "remediation": "\\(12\\%\\) of \\(900\\) g is \\(900 × 0.12 = 108\\) g, so \\(900 − 108 = 792\\) g."
      },
      {
        "misconceptionId": "G7-DOUBLE:d4-D",
        "description": "Chose \\(684\\) g",
        "rootCause": "Number Counted Twice or Left Out — Subtracted the \\(108\\) g decrease twice: \\(900 − 108 = 792\\) and \\(792 − 108 = 684\\).",
        "remediation": "The decrease is taken once: \\(900 − 108 = 792\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "\\(9\\) kg of rice cost ₹ \\(171\\). What do \\(4\\) kg cost?",
    "options": [
      {
        "text": "₹ \\(166\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(166\\). Subtracted \\(5\\) from \\(171\\) because \\(4\\) kg is \\(5\\) kg less than \\(9\\) kg, giving \\(171 − 5 = 166\\). Each kilogram is worth ₹ \\(19\\), so \\(5\\) kg less takes away \\(5 × 19 = 95\\), and \\(171 − 95 = 76\\).",
        "misconceptionId": "G7-UNITCONV:d5-A"
      },
      {
        "text": "₹ \\(684\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(684\\). Multiplied \\(171 × 4 = 684\\) and did not divide by the \\(9\\) kg that ₹ \\(171\\) buys. Dividing first, \\(171 ÷ 9 = 19\\), and \\(19 × 4 = 76\\).",
        "misconceptionId": "G7-OTHER:d5-B"
      },
      {
        "text": "₹ \\(76\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) kg costs \\(171 ÷ 9 = 19\\), so \\(4\\) kg cost \\(19 × 4 = 76\\)."
      },
      {
        "text": "₹ \\(95\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(95\\). Used the \\(5\\) kg difference as the weight, \\(5 × 19 = 95\\), instead of the \\(4\\) kg asked for. The price of \\(4\\) kg is \\(4 × 19 = 76\\).",
        "misconceptionId": "G7-WRONGOP:d5-D"
      }
    ],
    "backward": "The unitary method for ratio and direct proportion, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITCONV:d5-A",
        "description": "Chose ₹ \\(166\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Subtracted \\(5\\) from \\(171\\) because \\(4\\) kg is \\(5\\) kg less than \\(9\\) kg, giving \\(171 − 5 = 166\\).",
        "remediation": "Each kilogram is worth ₹ \\(19\\), so \\(5\\) kg less takes away \\(5 × 19 = 95\\), and \\(171 − 95 = 76\\)."
      },
      {
        "misconceptionId": "G7-OTHER:d5-B",
        "description": "Chose ₹ \\(684\\)",
        "rootCause": "Not Yet Grouped (Grade 7) — Multiplied \\(171 × 4 = 684\\) and did not divide by the \\(9\\) kg that ₹ \\(171\\) buys.",
        "remediation": "Dividing first, \\(171 ÷ 9 = 19\\), and \\(19 × 4 = 76\\)."
      },
      {
        "misconceptionId": "G7-WRONGOP:d5-D",
        "description": "Chose ₹ \\(95\\)",
        "rootCause": "Wrong Operation Substituted — Used the \\(5\\) kg difference as the weight, \\(5 × 19 = 95\\), instead of the \\(4\\) kg asked for.",
        "remediation": "The price of \\(4\\) kg is \\(4 × 19 = 76\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Cost price ₹ \\(650\\), gain \\(6\\%\\). Find the selling price.",
    "options": [
      {
        "text": "₹ \\(656\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(656\\). Added the gain percentage to the cost as if it were rupees: \\(650 + 6 = 656\\). The gain is \\(6\\%\\) of \\(650\\), which is \\(650 × 6 ÷ 100 = 39\\), so \\(650 + 39 = 689\\).",
        "misconceptionId": "G7-PERCENT:d6-A"
      },
      {
        "text": "₹ \\(1040\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1040\\). Wrote \\(6\\%\\) as \\(0.6\\) and took \\(650 × 0.6 = 390\\) as the gain: \\(650 + 390 = 1040\\). In fact \\(6\\%\\) is \\(0.06\\), so the gain is \\(650 × 0.06 = 39\\) and the price is \\(650 + 39 = 689\\).",
        "misconceptionId": "G7-PERCENT:d6-B"
      },
      {
        "text": "₹ \\(39\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(39\\). Found the gain, \\(650 × 6 ÷ 100 = 39\\), and stopped without adding it to the cost. The selling price is \\(650 + 39 = 689\\).",
        "misconceptionId": "G7-INCOMPLETE:d6-C"
      },
      {
        "text": "₹ \\(689\\)",
        "correct": true,
        "feedback": "Correct. The gain is \\(650 × 6 ÷ 100 = 39\\), so the selling price is \\(650 + 39 = 689\\)."
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d6-A",
        "description": "Chose ₹ \\(656\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the gain percentage to the cost as if it were rupees: \\(650 + 6 = 656\\).",
        "remediation": "The gain is \\(6\\%\\) of \\(650\\), which is \\(650 × 6 ÷ 100 = 39\\), so \\(650 + 39 = 689\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d6-B",
        "description": "Chose ₹ \\(1040\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(6\\%\\) as \\(0.6\\) and took \\(650 × 0.6 = 390\\) as the gain: \\(650 + 390 = 1040\\).",
        "remediation": "In fact \\(6\\%\\) is \\(0.06\\), so the gain is \\(650 × 0.06 = 39\\) and the price is \\(650 + 39 = 689\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-C",
        "description": "Chose ₹ \\(39\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the gain, \\(650 × 6 ÷ 100 = 39\\), and stopped without adding it to the cost.",
        "remediation": "The selling price is \\(650 + 39 = 689\\)."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Write the ratio of \\(3\\) m to \\(40\\) cm in simplest form.",
    "options": [
      {
        "text": "\\(15 : 2\\)",
        "correct": true,
        "feedback": "Correct. \\(3\\) \\(m = 300\\) cm, so the ratio is \\(300 : 40\\); divide both terms by \\(20\\): \\(300 ÷ 20 = 15\\) and \\(40 ÷ 20 = 2\\)."
      },
      {
        "text": "\\(3 : 40\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 40\\). Wrote the numbers as given without converting, but \\(3\\) m and \\(40\\) cm are in different units. In centimetres \\(3\\) \\(m = 300\\) cm, so \\(300 : 40 = 15 : 2\\).",
        "misconceptionId": "G7-INCOMPLETE:d7-B"
      },
      {
        "text": "\\(3 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 4\\). Took \\(1\\) m as \\(10\\) cm, so \\(3\\) m became \\(30\\) cm and \\(30 : 40\\) simplified to \\(3 : 4\\), but \\(1\\) \\(m = 100\\) cm, so \\(3\\) \\(m = 300\\) cm and \\(300 : 40 = 15 : 2\\).",
        "misconceptionId": "G7-UNITCONV:d7-C"
      },
      {
        "text": "\\(2 : 15\\)",
        "correct": false,
        "feedback": "Chose \\(2 : 15\\). Converted to \\(300 : 40\\) and simplified to \\(15 : 2\\) but wrote the centimetre term first; the ratio of \\(3\\) m to \\(40\\) cm starts with the metres: \\(15 : 2\\).",
        "misconceptionId": "G7-RATIO:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers writing a ratio of quantities in different units; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d7-B",
        "description": "Chose \\(3 : 40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the numbers as given without converting, but \\(3\\) m and \\(40\\) cm are in different units.",
        "remediation": "In centimetres \\(3\\) \\(m = 300\\) cm, so \\(300 : 40 = 15 : 2\\)."
      },
      {
        "misconceptionId": "G7-UNITCONV:d7-C",
        "description": "Chose \\(3 : 4\\)",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Took \\(1\\) m as \\(10\\) cm, so \\(3\\) m became \\(30\\) cm and \\(30 : 40\\) simplified to \\(3 : 4\\), but \\(1\\) \\(m = 100\\) cm, so \\(3\\) \\(m = 300\\) cm and \\(300 : 40 = 15 : 2\\).",
        "remediation": "1 rupee = 100 paise, 1 m = 100 cm, 1 kg = 1000 g, 1 litre = 1000 ml. Change everything to one unit before calculating."
      },
      {
        "misconceptionId": "G7-RATIO:d7-D",
        "description": "Chose \\(2 : 15\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Converted to \\(300 : 40\\) and simplified to \\(15 : 2\\) but wrote the centimetre term first; the ratio of \\(3\\) m to \\(40\\) cm starts with the metres: \\(15 : 2\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "A \\(25\\) l tank holds \\(13\\) l. What percentage of it is empty?",
    "options": [
      {
        "text": "\\(52\\%\\)",
        "correct": false,
        "feedback": "Chose \\(52\\%\\). Found the percentage that is full, \\(13 ÷ 25 = 0.52\\), not the empty part. The empty part is \\(25 − 13 = 12\\) l, and \\(12 ÷ 25 = 0.48\\).",
        "misconceptionId": "G7-PERCENT:d8-A"
      },
      {
        "text": "\\(48\\%\\)",
        "correct": true,
        "feedback": "Correct. Empty is \\(25 − 13 = 12\\) l, and \\(\\frac{12}{25} = \\frac{48}{100}\\), so \\(48\\%\\)."
      },
      {
        "text": "\\(4.8\\%\\)",
        "correct": false,
        "feedback": "Chose \\(4.8\\%\\). Found \\(12 ÷ 25 = 0.48\\) and moved the point one place instead of two. \\(0.48 × 100 = 48\\), so the percentage is \\(48\\%\\).",
        "misconceptionId": "G7-SHIFT10:d8-C"
      },
      {
        "text": "\\(12\\%\\)",
        "correct": false,
        "feedback": "Chose \\(12\\%\\). Took the \\(12\\) l that is empty and wrote it as \\(12\\) per cent. It is \\(12\\) out of \\(25\\), and \\(\\frac{12}{25} = \\frac{48}{100}\\).",
        "misconceptionId": "G7-PERCENT:d8-D"
      }
    ],
    "backward": "Percentages of whole numbers, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d8-A",
        "description": "Chose \\(52\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the percentage that is full, \\(13 ÷ 25 = 0.52\\), not the empty part.",
        "remediation": "The empty part is \\(25 − 13 = 12\\) l, and \\(12 ÷ 25 = 0.48\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d8-C",
        "description": "Chose \\(4.8\\%\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Found \\(12 ÷ 25 = 0.48\\) and moved the point one place instead of two.",
        "remediation": "\\(0.48 × 100 = 48\\), so the percentage is \\(48\\%\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d8-D",
        "description": "Chose \\(12\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(12\\) l that is empty and wrote it as \\(12\\) per cent.",
        "remediation": "It is \\(12\\) out of \\(25\\), and \\(\\frac{12}{25} = \\frac{48}{100}\\)."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "The smaller share is \\(12\\) in the ratio \\(3 : 7\\). Find the larger share.",
    "options": [
      {
        "text": "\\(28\\)",
        "correct": true,
        "feedback": "Correct. \\(12 ÷ 3 = 4\\) for one part, so the larger share is \\(7 × 4 = 28\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Multiplied the smaller share by the term \\(3\\), \\(12 × 3 = 36\\), without finding one part first; \\(12\\) is \\(3\\) parts, so one part is \\(12 ÷ 3 = 4\\) and the larger share is \\(7 × 4 = 28\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-B"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Added the term \\(7\\) to the share \\(12\\), \\(12 + 7 = 19\\), treating the terms as amounts; one part is \\(12 ÷ 3 = 4\\), and the larger share is \\(7 × 4 = 28\\).",
        "misconceptionId": "G7-COMPARE:d9-C"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Found one part, \\(12 ÷ 3 = 4\\), and multiplied by all the parts, \\(4 × 10 = 40\\), which is the whole; the larger share is only \\(7\\) of them, \\(7 × 4 = 28\\).",
        "misconceptionId": "G7-INCOMPLETE:d9-D"
      }
    ],
    "backward": "Dividing an amount in a ratio with two parts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d9-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied the smaller share by the term \\(3\\), \\(12 × 3 = 36\\), without finding one part first; \\(12\\) is \\(3\\) parts, so one part is \\(12 ÷ 3 = 4\\) and the larger share is \\(7 × 4 = 28\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COMPARE:d9-C",
        "description": "Chose \\(19\\)",
        "rootCause": "Values Not Actually Compared — Added the term \\(7\\) to the share \\(12\\), \\(12 + 7 = 19\\), treating the terms as amounts; one part is \\(12 ÷ 3 = 4\\), and the larger share is \\(7 × 4 = 28\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d9-D",
        "description": "Chose \\(40\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found one part, \\(12 ÷ 3 = 4\\), and multiplied by all the parts, \\(4 × 10 = 40\\), which is the whole; the larger share is only \\(7\\) of them, \\(7 × 4 = 28\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Find the percentage decrease from \\(400\\) to \\(348\\).",
    "options": [
      {
        "text": "\\(87\\%\\)",
        "correct": false,
        "feedback": "Chose \\(87\\%\\). Divided the new value by the old, \\(348 ÷ 400 = 0.87\\), and read that as the decrease. That is what is left; the decrease is \\(52 ÷ 400 = 0.13\\), which is \\(13\\%\\).",
        "misconceptionId": "G7-PCTCHANGE:d10-A"
      },
      {
        "text": "\\(13\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(400 − 348 = 52\\) and \\(52 ÷ 400 = 0.13\\), which is \\(13\\%\\)."
      },
      {
        "text": "\\(52\\%\\)",
        "correct": false,
        "feedback": "Chose \\(52\\%\\). Subtracted \\(400 − 348 = 52\\) and wrote \\(52\\) as the percentage without dividing by \\(400\\). \\(52 ÷ 400 = 0.13\\), which is \\(13\\%\\).",
        "misconceptionId": "G7-PERCENT:d10-C"
      },
      {
        "text": "\\(15\\%\\)",
        "correct": false,
        "feedback": "Chose \\(15\\%\\). Divided the decrease by the new value: \\(52 ÷ 348\\) is about \\(0.15\\). The decrease is divided by the original \\(400\\): \\(52 ÷ 400 = 0.13\\), which is \\(13\\%\\).",
        "misconceptionId": "G7-PCTCHANGE:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers percentage change; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PCTCHANGE:d10-A",
        "description": "Chose \\(87\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the new value by the old, \\(348 ÷ 400 = 0.87\\), and read that as the decrease.",
        "remediation": "That is what is left; the decrease is \\(52 ÷ 400 = 0.13\\), which is \\(13\\%\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d10-C",
        "description": "Chose \\(52\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(400 − 348 = 52\\) and wrote \\(52\\) as the percentage without dividing by \\(400\\).",
        "remediation": "\\(52 ÷ 400 = 0.13\\), which is \\(13\\%\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:d10-D",
        "description": "Chose \\(15\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the decrease by the new value: \\(52 ÷ 348\\) is about \\(0.15\\).",
        "remediation": "The decrease is divided by the original \\(400\\): \\(52 ÷ 400 = 0.13\\), which is \\(13\\%\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "A car goes \\(78\\) km each hour. How far in \\(90\\) minutes?",
    "options": [
      {
        "text": "\\(7020\\) km",
        "correct": false,
        "feedback": "Chose \\(7020\\) km. Multiplied \\(78 × 90 = 7020\\) with \\(90\\) minutes used as if it were \\(90\\) hours. The speed is per hour, so change \\(90\\) minutes to \\(1.5\\) hours first: \\(78 × 1.5 = 117\\).",
        "misconceptionId": "G7-UNITCONV:d11-A"
      },
      {
        "text": "\\(52\\) km",
        "correct": false,
        "feedback": "Chose \\(52\\) km. Divided \\(78 ÷ 1.5 = 52\\), dividing the speed by the time instead of multiplying. Distance is speed times time: \\(78 × 1.5 = 117\\).",
        "misconceptionId": "G7-SHIFT10:d11-B"
      },
      {
        "text": "\\(101.4\\) km",
        "correct": false,
        "feedback": "Chose \\(101.4\\) km. Wrote \\(90\\) minutes as \\(1.3\\) hours, putting the \\(30\\) minutes after the point as \\(1.30\\), then \\(78 × 1.3 = 101.4\\). Half an hour is \\(0.5\\), so \\(90\\) minutes is \\(1.5\\) hours and \\(78 × 1.5 = 117\\).",
        "misconceptionId": "G7-DECPLACE:d11-C"
      },
      {
        "text": "\\(117\\) km",
        "correct": true,
        "feedback": "Correct. \\(90\\) minutes is \\(1.5\\) hours, so the distance is \\(78 × 1.5 = 117\\) km."
      }
    ],
    "backward": "No Stage 7 source covers a rate with minutes changed to hours; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITCONV:d11-A",
        "description": "Chose \\(7020\\) km",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Multiplied \\(78 × 90 = 7020\\) with \\(90\\) minutes used as if it were \\(90\\) hours.",
        "remediation": "The speed is per hour, so change \\(90\\) minutes to \\(1.5\\) hours first: \\(78 × 1.5 = 117\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:d11-B",
        "description": "Chose \\(52\\) km",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(78 ÷ 1.5 = 52\\), dividing the speed by the time instead of multiplying.",
        "remediation": "Distance is speed times time: \\(78 × 1.5 = 117\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d11-C",
        "description": "Chose \\(101.4\\) km",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote \\(90\\) minutes as \\(1.3\\) hours, putting the \\(30\\) minutes after the point as \\(1.30\\), then \\(78 × 1.3 = 101.4\\).",
        "remediation": "Half an hour is \\(0.5\\), so \\(90\\) minutes is \\(1.5\\) hours and \\(78 × 1.5 = 117\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Marked price ₹ \\(1200\\), discount \\(15\\%\\). Find the price paid.",
    "options": [
      {
        "text": "₹ \\(867\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(867\\). Took \\(15\\%\\) off twice: \\(1200 × 15 ÷ 100 = 180\\), then \\(1020 × 15 ÷ 100 = 153\\), so \\(1200 − 180 − 153 = 867\\). The discount is on the marked price once: \\(1200 − 180 = 1020\\).",
        "misconceptionId": "G7-PERCENT:d12-A"
      },
      {
        "text": "₹ \\(1185\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1185\\). Subtracted the percentage from the marked price as if it were rupees: \\(1200 − 15 = 1185\\). The discount is \\(1200 × 15 ÷ 100 = 180\\), so \\(1200 − 180 = 1020\\).",
        "misconceptionId": "G7-PERCENT:d12-B"
      },
      {
        "text": "₹ \\(1020\\)",
        "correct": true,
        "feedback": "Correct. The discount is \\(1200 × 15 ÷ 100 = 180\\), so the price paid is \\(1200 − 180 = 1020\\)."
      },
      {
        "text": "₹ \\(180\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(180\\). Found the discount, \\(1200 × 15 ÷ 100 = 180\\), and gave it as the price paid. The price paid is what is left: \\(1200 − 180 = 1020\\).",
        "misconceptionId": "G7-RATIOPARTS:d12-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d12-A",
        "description": "Chose ₹ \\(867\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(15\\%\\) off twice: \\(1200 × 15 ÷ 100 = 180\\), then \\(1020 × 15 ÷ 100 = 153\\), so \\(1200 − 180 − 153 = 867\\).",
        "remediation": "The discount is on the marked price once: \\(1200 − 180 = 1020\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d12-B",
        "description": "Chose ₹ \\(1185\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percentage from the marked price as if it were rupees: \\(1200 − 15 = 1185\\).",
        "remediation": "The discount is \\(1200 × 15 ÷ 100 = 180\\), so \\(1200 − 180 = 1020\\)."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:d12-D",
        "description": "Chose ₹ \\(180\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the discount, \\(1200 × 15 ÷ 100 = 180\\), and gave it as the price paid.",
        "remediation": "The price paid is what is left: \\(1200 − 180 = 1020\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Order \\(5 : 8\\); \\(7 : 12\\); \\(3 : 5\\) from smallest to largest.",
    "options": [
      {
        "text": "\\(3 : 5\\); \\(5 : 8\\); \\(7 : 12\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 5\\); \\(5 : 8\\); \\(7 : 12\\). Ordered by the first terms \\(3\\), \\(5\\), \\(7\\) and ignored the second terms, but \\(\\frac{3}{5} = \\frac{72}{120}\\) and \\(\\frac{7}{12} = \\frac{70}{120}\\), so \\(7 : 12\\) is smaller than \\(3 : 5\\).",
        "misconceptionId": "G7-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(7 : 12\\); \\(5 : 8\\); \\(3 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 12\\); \\(5 : 8\\); \\(3 : 5\\). Ordered by the second terms alone, \\(12\\), \\(8\\), \\(5\\), as if a bigger second term always meant a smaller ratio, but \\(\\frac{5}{8} = \\frac{75}{120}\\) and \\(\\frac{3}{5} = \\frac{72}{120}\\), so \\(3 : 5\\) comes before \\(5 : 8\\).",
        "misconceptionId": "G7-RATIO:d13-B"
      },
      {
        "text": "\\(5 : 8\\); \\(3 : 5\\); \\(7 : 12\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 8\\); \\(3 : 5\\); \\(7 : 12\\). Listed the ratios from largest to smallest, the reverse of what was asked; the smallest is \\(\\frac{7}{12} = \\frac{70}{120}\\) and the largest is \\(\\frac{5}{8} = \\frac{75}{120}\\).",
        "misconceptionId": "G7-RATIO:d13-C"
      },
      {
        "text": "\\(7 : 12\\); \\(3 : 5\\); \\(5 : 8\\)",
        "correct": true,
        "feedback": "Correct. Over \\(120\\): \\(\\frac{5}{8} = \\frac{75}{120}\\), \\(\\frac{7}{12} = \\frac{70}{120}\\) and \\(\\frac{3}{5} = \\frac{72}{120}\\), and \\(70 &lt; 72 &lt; 75\\), so the order is \\(7 : 12\\); \\(3 : 5\\); \\(5 : 8\\)."
      }
    ],
    "backward": "Simplifying and comparing ratios in the same units, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d13-A",
        "description": "Chose \\(3 : 5\\); \\(5 : 8\\); \\(7 : 12\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Ordered by the first terms \\(3\\), \\(5\\), \\(7\\) and ignored the second terms, but \\(\\frac{3}{5} = \\frac{72}{120}\\) and \\(\\frac{7}{12} = \\frac{70}{120}\\), so \\(7 : 12\\) is smaller than \\(3 : 5\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-RATIO:d13-B",
        "description": "Chose \\(7 : 12\\); \\(5 : 8\\); \\(3 : 5\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Ordered by the second terms alone, \\(12\\), \\(8\\), \\(5\\), as if a bigger second term always meant a smaller ratio, but \\(\\frac{5}{8} = \\frac{75}{120}\\) and \\(\\frac{3}{5} = \\frac{72}{120}\\), so \\(3 : 5\\) comes before \\(5 : 8\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-RATIO:d13-C",
        "description": "Chose \\(5 : 8\\); \\(3 : 5\\); \\(7 : 12\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Listed the ratios from largest to smallest, the reverse of what was asked; the smallest is \\(\\frac{7}{12} = \\frac{70}{120}\\) and the largest is \\(\\frac{5}{8} = \\frac{75}{120}\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "Order \\(\\frac{3}{8}\\); \\(0.4\\); \\(35\\%\\) from least to greatest.",
    "options": [
      {
        "text": "\\(0.4\\); \\(\\frac{3}{8}\\); \\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\); \\(\\frac{3}{8}\\); \\(35\\%\\). Ordered from greatest to least instead of least to greatest. As decimals \\(0.35\\), \\(0.375\\) and \\(0.4\\) rise in that order, so least first is \\(35\\%\\); \\(\\frac{3}{8}\\); \\(0.4\\).",
        "misconceptionId": "G7-WRONGOP:d14-A"
      },
      {
        "text": "\\(\\frac{3}{8}\\); \\(0.4\\); \\(35\\%\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\); \\(0.4\\); \\(35\\%\\). Compared the numbers \\(\\frac{3}{8}\\), \\(0.4\\) and \\(35\\) and ignored the percent sign, so \\(35\\%\\) looked the largest. But \\(35\\% = 0.35\\), which is below \\(\\frac{3}{8} = 0.375\\) and below \\(0.4\\).",
        "misconceptionId": "G7-PERCENT:d14-B"
      },
      {
        "text": "\\(35\\%\\); \\(\\frac{3}{8}\\); \\(0.4\\)",
        "correct": true,
        "feedback": "Correct. As decimals \\(35\\% = 0.35\\), \\(\\frac{3}{8} = 0.375\\) because \\(3 ÷ 8 = 0.375\\), and \\(0.4\\) stays \\(0.4\\); they rise in that order."
      },
      {
        "text": "\\(\\frac{3}{8}\\); \\(35\\%\\); \\(0.4\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\); \\(35\\%\\); \\(0.4\\). Wrote \\(\\frac{3}{8}\\) as \\(0.3\\), using the top digit as the tenths. But \\(3 ÷ 8 = 0.375\\), which is above \\(0.35\\).",
        "misconceptionId": "G7-DECPLACE:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers ordering fractions, decimals and percentages together; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d14-A",
        "description": "Chose \\(0.4\\); \\(\\frac{3}{8}\\); \\(35\\%\\)",
        "rootCause": "Wrong Operation Substituted — Ordered from greatest to least instead of least to greatest.",
        "remediation": "As decimals \\(0.35\\), \\(0.375\\) and \\(0.4\\) rise in that order, so least first is \\(35\\%\\); \\(\\frac{3}{8}\\); \\(0.4\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d14-B",
        "description": "Chose \\(\\frac{3}{8}\\); \\(0.4\\); \\(35\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Compared the numbers \\(\\frac{3}{8}\\), \\(0.4\\) and \\(35\\) and ignored the percent sign, so \\(35\\%\\) looked the largest.",
        "remediation": "But \\(35\\% = 0.35\\), which is below \\(\\frac{3}{8} = 0.375\\) and below \\(0.4\\)."
      },
      {
        "misconceptionId": "G7-DECPLACE:d14-D",
        "description": "Chose \\(\\frac{3}{8}\\); \\(35\\%\\); \\(0.4\\)",
        "rootCause": "Tenths and Hundredths Confused (Decimal Place Value) — Wrote \\(\\frac{3}{8}\\) as \\(0.3\\), using the top digit as the tenths.",
        "remediation": "But \\(3 ÷ 8 = 0.375\\), which is above \\(0.35\\)."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Shares \\(4 : 7\\). What fraction of the total is the smaller share?",
    "options": [
      {
        "text": "\\(\\frac{4}{11}\\)",
        "correct": true,
        "feedback": "Correct. \\(4 + 7 = 11\\) parts in all and the smaller share has \\(4\\) of them, so it is \\(\\frac{4}{11}\\)."
      },
      {
        "text": "\\(\\frac{1}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{11}\\). Wrote one part over the \\(11\\) parts in all, \\(4 + 7 = 11\\), and did not count the \\(4\\) parts the smaller share holds; so the fraction is \\(\\frac{4}{11}\\), not \\(\\frac{1}{11}\\).",
        "misconceptionId": "G7-COMPARE:d15-B"
      },
      {
        "text": "\\(\\frac{4}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{7}\\). Put the smaller term over the larger, \\(4\\) over \\(7\\), which compares the shares with each other; a fraction of the total needs all the parts underneath, \\(4 + 7 = 11\\), so \\(\\frac{4}{11}\\).",
        "misconceptionId": "G7-COMPARE:d15-C"
      },
      {
        "text": "\\(\\frac{3}{11}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{11}\\). Put the gap between the terms over the total, \\(7 − 4 = 3\\) over \\(11\\); the smaller share is \\(4\\) parts of the \\(11\\), not the gap, so it is \\(\\frac{4}{11}\\).",
        "misconceptionId": "G7-COMPARE:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers writing a share as a fraction of the whole; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d15-B",
        "description": "Chose \\(\\frac{1}{11}\\)",
        "rootCause": "Values Not Actually Compared — Wrote one part over the \\(11\\) parts in all, \\(4 + 7 = 11\\), and did not count the \\(4\\) parts the smaller share holds; so the fraction is \\(\\frac{4}{11}\\), not \\(\\frac{1}{11}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:d15-C",
        "description": "Chose \\(\\frac{4}{7}\\)",
        "rootCause": "Values Not Actually Compared — Put the smaller term over the larger, \\(4\\) over \\(7\\), which compares the shares with each other; a fraction of the total needs all the parts underneath, \\(4 + 7 = 11\\), so \\(\\frac{4}{11}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-COMPARE:d15-D",
        "description": "Chose \\(\\frac{3}{11}\\)",
        "rootCause": "Values Not Actually Compared — Put the gap between the terms over the total, \\(7 − 4 = 3\\) over \\(11\\); the smaller share is \\(4\\) parts of the \\(11\\), not the gap, so it is \\(\\frac{4}{11}\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "Price rises from ₹ \\(500\\) to ₹ \\(585\\). Find the rise in rupees and in percent.",
    "options": [
      {
        "text": "₹ \\(17\\) and \\(85\\%\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(17\\) and \\(85\\%\\). Worked out the rupee rise and the percentage but wrote them in each other's places. The rise in rupees is \\(585 − 500 = 85\\) and the percentage is \\(85 ÷ 500 = 0.17\\), which is \\(17\\%\\).",
        "misconceptionId": "G7-PERCENT:d16-A"
      },
      {
        "text": "₹ \\(85\\) and \\(17\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(585 − 500 = 85\\) is the rise in rupees, and \\(85 ÷ 500 = 0.17\\), which is \\(17\\%\\)."
      },
      {
        "text": "₹ \\(85\\) and \\(85\\%\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(85\\) and \\(85\\%\\). Subtracted \\(585 − 500 = 85\\) for the rupees, then wrote the same \\(85\\) as the percentage without dividing by \\(500\\). \\(85 ÷ 500 = 0.17\\), which is \\(17\\%\\).",
        "misconceptionId": "G7-PERCENT:d16-C"
      },
      {
        "text": "₹ \\(85\\) and \\(15\\%\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(85\\) and \\(15\\%\\). Divided the rise by the new price: \\(85 ÷ 585\\) is about \\(0.15\\). The rise is divided by the original ₹ \\(500\\): \\(85 ÷ 500 = 0.17\\), which is \\(17\\%\\).",
        "misconceptionId": "G7-PCTCHANGE:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers absolute change against percentage change; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d16-A",
        "description": "Chose ₹ \\(17\\) and \\(85\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Worked out the rupee rise and the percentage but wrote them in each other's places.",
        "remediation": "The rise in rupees is \\(585 − 500 = 85\\) and the percentage is \\(85 ÷ 500 = 0.17\\), which is \\(17\\%\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d16-C",
        "description": "Chose ₹ \\(85\\) and \\(85\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(585 − 500 = 85\\) for the rupees, then wrote the same \\(85\\) as the percentage without dividing by \\(500\\).",
        "remediation": "\\(85 ÷ 500 = 0.17\\), which is \\(17\\%\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:d16-D",
        "description": "Chose ₹ \\(85\\) and \\(15\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the rise by the new price: \\(85 ÷ 585\\) is about \\(0.15\\).",
        "remediation": "The rise is divided by the original ₹ \\(500\\): \\(85 ÷ 500 = 0.17\\), which is \\(17\\%\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "Which is cheaper per pen: \\(6\\) pens for ₹ \\(90\\) or \\(9\\) pens for ₹ \\(126\\)?",
    "options": [
      {
        "text": "\\(6\\) pens for ₹ \\(90\\)",
        "correct": false,
        "feedback": "Chose \\(6\\) pens for ₹ \\(90\\). Compared the pack prices \\(90\\) and \\(126\\) and took the smaller. The packs hold different numbers of pens, so compare one pen each: \\(90 ÷ 6 = 15\\) and \\(126 ÷ 9 = 14\\).",
        "misconceptionId": "G7-COMPARE:d17-A"
      },
      {
        "text": "They cost the same per pen",
        "correct": false,
        "feedback": "Chose They cost the same per pen. Divided \\(90 ÷ 6 = 15\\) and \\(126 ÷ 9 = 14\\), then rounded both to the nearest \\(5\\), getting \\(15\\) each. The unit prices differ by ₹ \\(1\\), and \\(14\\) is less than \\(15\\).",
        "misconceptionId": "G7-ROUND:d17-B"
      },
      {
        "text": "They cannot be compared",
        "correct": false,
        "feedback": "Chose They cannot be compared. Counted \\(6\\) pens and \\(9\\) pens and decided packs of different sizes cannot be compared. Dividing each price by its count gives \\(90 ÷ 6 = 15\\) and \\(126 ÷ 9 = 14\\), which can be compared.",
        "misconceptionId": "G7-COMPARE:d17-C"
      },
      {
        "text": "\\(9\\) pens for ₹ \\(126\\)",
        "correct": true,
        "feedback": "Correct. \\(90 ÷ 6 = 15\\) and \\(126 ÷ 9 = 14\\) per pen, and \\(14\\) is less than \\(15\\)."
      }
    ],
    "backward": "No Stage 7 source covers comparing unit prices to find the better buy; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d17-A",
        "description": "Chose \\(6\\) pens for ₹ \\(90\\)",
        "rootCause": "Values Not Actually Compared — Compared the pack prices \\(90\\) and \\(126\\) and took the smaller.",
        "remediation": "The packs hold different numbers of pens, so compare one pen each: \\(90 ÷ 6 = 15\\) and \\(126 ÷ 9 = 14\\)."
      },
      {
        "misconceptionId": "G7-ROUND:d17-B",
        "description": "Chose They cost the same per pen",
        "rootCause": "Rounding or Significant Figures Error — Divided \\(90 ÷ 6 = 15\\) and \\(126 ÷ 9 = 14\\), then rounded both to the nearest \\(5\\), getting \\(15\\) each.",
        "remediation": "The unit prices differ by ₹ \\(1\\), and \\(14\\) is less than \\(15\\)."
      },
      {
        "misconceptionId": "G7-COMPARE:d17-C",
        "description": "Chose They cannot be compared",
        "rootCause": "Values Not Actually Compared — Counted \\(6\\) pens and \\(9\\) pens and decided packs of different sizes cannot be compared.",
        "remediation": "Dividing each price by its count gives \\(90 ÷ 6 = 15\\) and \\(126 ÷ 9 = 14\\), which can be compared."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "₹ \\(8000\\) at \\(5\\%\\) a year simple interest for \\(3\\) years. Find the total amount.",
    "options": [
      {
        "text": "₹ \\(8640\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8640\\). Added the rate and the years, \\(5 + 3 = 8\\), and took \\(8\\%\\) of \\(8000\\) once: \\(8000 × 8 ÷ 100 = 640\\), so \\(8000 + 640 = 8640\\). The rate is charged each year: \\(8000 × 5 ÷ 100 = 400\\), then \\(400 × 3 = 1200\\), and \\(8000 + 1200 = 9200\\).",
        "misconceptionId": "G7-PERCENT:d18-A"
      },
      {
        "text": "₹ \\(9200\\)",
        "correct": true,
        "feedback": "Correct. One year's interest is \\(8000 × 5 ÷ 100 = 400\\), for \\(3\\) years \\(400 × 3 = 1200\\), and the amount is \\(8000 + 1200 = 9200\\)."
      },
      {
        "text": "₹ \\(1200\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1200\\). Found the interest for \\(3\\) years, \\(400 × 3 = 1200\\), and left out the principal. The amount is \\(8000 + 1200 = 9200\\).",
        "misconceptionId": "G7-INCOMPLETE:d18-C"
      },
      {
        "text": "₹ \\(8400\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(8400\\). Added one year's interest to the principal: \\(8000 + 400 = 8400\\). The \\(3\\) years give \\(400 × 3 = 1200\\), so the amount is \\(8000 + 1200 = 9200\\).",
        "misconceptionId": "G7-PCTCHANGE:d18-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d18-A",
        "description": "Chose ₹ \\(8640\\)",
        "rootCause": "Percentage Read as a Plain Number — Added the rate and the years, \\(5 + 3 = 8\\), and took \\(8\\%\\) of \\(8000\\) once: \\(8000 × 8 ÷ 100 = 640\\), so \\(8000 + 640 = 8640\\).",
        "remediation": "The rate is charged each year: \\(8000 × 5 ÷ 100 = 400\\), then \\(400 × 3 = 1200\\), and \\(8000 + 1200 = 9200\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d18-C",
        "description": "Chose ₹ \\(1200\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found the interest for \\(3\\) years, \\(400 × 3 = 1200\\), and left out the principal.",
        "remediation": "The amount is \\(8000 + 1200 = 9200\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:d18-D",
        "description": "Chose ₹ \\(8400\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Added one year's interest to the principal: \\(8000 + 400 = 8400\\).",
        "remediation": "The \\(3\\) years give \\(400 × 3 = 1200\\), so the amount is \\(8000 + 1200 = 9200\\)."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Girls are \\(\\frac{5}{12}\\) of a class. Write boys to girls as a ratio.",
    "options": [
      {
        "text": "\\(7 : 5\\)",
        "correct": true,
        "feedback": "Correct. The class is \\(12\\) equal parts, girls are \\(5\\) of them, so boys are \\(12 − 5 = 7\\) parts and boys to girls is \\(7 : 5\\)."
      },
      {
        "text": "\\(5 : 7\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 7\\). Found the boys correctly as \\(12 − 5 = 7\\) parts but wrote girls first, the opposite order to the question; boys to girls is \\(7 : 5\\).",
        "misconceptionId": "G7-DECCOMPARE:d19-B"
      },
      {
        "text": "\\(7 : 12\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 12\\). Subtracted \\(12 − 5 = 7\\) for the boys and compared them with the whole class of \\(12\\); boys to girls compares \\(7\\) with the girls' \\(5\\): \\(7 : 5\\).",
        "misconceptionId": "G7-COMPARE:d19-C"
      },
      {
        "text": "\\(17 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(17 : 5\\). Added \\(12 + 5 = 17\\) for the boys instead of subtracting, but the boys are the rest of the class: \\(12 − 5 = 7\\), so \\(7 : 5\\).",
        "misconceptionId": "G7-OPSWAP:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers writing a fraction of the whole as a ratio of parts; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:d19-B",
        "description": "Chose \\(5 : 7\\)",
        "rootCause": "Decimals Compared as Whole Numbers — Found the boys correctly as \\(12 − 5 = 7\\) parts but wrote girls first, the opposite order to the question; boys to girls is \\(7 : 5\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-COMPARE:d19-C",
        "description": "Chose \\(7 : 12\\)",
        "rootCause": "Values Not Actually Compared — Subtracted \\(12 − 5 = 7\\) for the boys and compared them with the whole class of \\(12\\); boys to girls compares \\(7\\) with the girls' \\(5\\): \\(7 : 5\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-OPSWAP:d19-D",
        "description": "Chose \\(17 : 5\\)",
        "rootCause": "Wrong Operation Substituted — Added \\(12 + 5 = 17\\) for the boys instead of subtracting, but the boys are the rest of the class: \\(12 − 5 = 7\\), so \\(7 : 5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "\\(44\\%\\) of a number is \\(154\\). Find the number.",
    "options": [
      {
        "text": "\\(67.76\\)",
        "correct": false,
        "feedback": "Chose \\(67.76\\). Multiplied \\(154\\) by \\(44\\%\\), \\(154 × 0.44 = 67.76\\), as if \\(154\\) were the whole. It is the part, and \\(154 ÷ 44 × 100 = 350\\).",
        "misconceptionId": "G7-PERCENT:d20-A"
      },
      {
        "text": "\\(275\\)",
        "correct": false,
        "feedback": "Chose \\(275\\). Took \\(154\\) to be the other part, \\(56\\%\\), and divided \\(154 ÷ 56 × 100 = 275\\). The \\(154\\) belongs to the \\(44\\%\\), and \\(154 ÷ 44 × 100 = 350\\).",
        "misconceptionId": "G7-PERCENT:d20-B"
      },
      {
        "text": "\\(350\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\%\\) is \\(154 ÷ 44 = 3.5\\), so \\(100\\%\\) is \\(3.5 × 100 = 350\\)."
      },
      {
        "text": "\\(198\\)",
        "correct": false,
        "feedback": "Chose \\(198\\). Joined the percentage onto the part, \\(154 + 44 = 198\\), as if \\(44\\) were a quantity. The \\(44\\) means \\(44\\) in every \\(100\\), so \\(154 ÷ 44 = 3.5\\) and \\(3.5 × 100 = 350\\).",
        "misconceptionId": "G7-PERCENT:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers finding the whole from a percentage; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d20-A",
        "description": "Chose \\(67.76\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied \\(154\\) by \\(44\\%\\), \\(154 × 0.44 = 67.76\\), as if \\(154\\) were the whole.",
        "remediation": "It is the part, and \\(154 ÷ 44 × 100 = 350\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d20-B",
        "description": "Chose \\(275\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(154\\) to be the other part, \\(56\\%\\), and divided \\(154 ÷ 56 × 100 = 275\\).",
        "remediation": "The \\(154\\) belongs to the \\(44\\%\\), and \\(154 ÷ 44 × 100 = 350\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d20-D",
        "description": "Chose \\(198\\)",
        "rootCause": "Percentage Read as a Plain Number — Joined the percentage onto the part, \\(154 + 44 = 198\\), as if \\(44\\) were a quantity.",
        "remediation": "The \\(44\\) means \\(44\\) in every \\(100\\), so \\(154 ÷ 44 = 3.5\\) and \\(3.5 × 100 = 350\\)."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "The shares differ by \\(9\\) in the ratio \\(7 : 4\\). Find the larger share.",
    "options": [
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). Multiplied the difference \\(9\\) by the \\(3\\) parts it stands for, \\(9 × 3 = 27\\), instead of dividing; \\(3\\) parts are worth \\(9\\), so one part is \\(9 ÷ 3 = 3\\) and the larger share is \\(7 × 3 = 21\\).",
        "misconceptionId": "G7-OPSWAP:d21-A"
      },
      {
        "text": "\\(33\\)",
        "correct": false,
        "feedback": "Chose \\(33\\). Multiplied the one part \\(3\\) by every part, \\(7 + 4 = 11\\) and \\(11 × 3 = 33\\), after \\(9 ÷ 3 = 3\\); that adds both shares, and the larger share alone is \\(7 × 3 = 21\\).",
        "misconceptionId": "G7-WRONGOP:d21-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Gave the share of the smaller term, \\(4 × 3 = 12\\), once \\(9 ÷ 3 = 3\\) was known for one part; the question wants the larger term \\(7\\), so \\(7 × 3 = 21\\).",
        "misconceptionId": "G7-COMPARE:d21-C"
      },
      {
        "text": "\\(21\\)",
        "correct": true,
        "feedback": "Correct. \\(7 − 4 = 3\\) parts make the difference \\(9\\), so one part is \\(9 ÷ 3 = 3\\) and the larger share is \\(7 × 3 = 21\\)."
      }
    ],
    "backward": "No Stage 7 source covers finding a share from the difference of two shares; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d21-A",
        "description": "Chose \\(27\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the difference \\(9\\) by the \\(3\\) parts it stands for, \\(9 × 3 = 27\\), instead of dividing; \\(3\\) parts are worth \\(9\\), so one part is \\(9 ÷ 3 = 3\\) and the larger share is \\(7 × 3 = 21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d21-B",
        "description": "Chose \\(33\\)",
        "rootCause": "Wrong Operation Substituted — Multiplied the one part \\(3\\) by every part, \\(7 + 4 = 11\\) and \\(11 × 3 = 33\\), after \\(9 ÷ 3 = 3\\); that adds both shares, and the larger share alone is \\(7 × 3 = 21\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-COMPARE:d21-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Values Not Actually Compared — Gave the share of the smaller term, \\(4 × 3 = 12\\), once \\(9 ÷ 3 = 3\\) was known for one part; the question wants the larger term \\(7\\), so \\(7 × 3 = 21\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "After a \\(20\\%\\) fall, a price is ₹ \\(640\\). Find the original price.",
    "options": [
      {
        "text": "₹ \\(512\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(512\\). Multiplied \\(640\\) by \\(0.8\\), taking the fall off a second time: \\(640 × 0.8 = 512\\). Working back divides: \\(640 ÷ 0.8 = 800\\).",
        "misconceptionId": "G7-DOUBLE:d22-A"
      },
      {
        "text": "₹ \\(660\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(660\\). Added \\(20\\) itself to \\(640\\), undoing the fall with a plain \\(20\\) instead of a percentage. The new price is \\(80\\%\\) of the original: \\(640 ÷ 0.8 = 800\\).",
        "misconceptionId": "G7-PERCENT:d22-B"
      },
      {
        "text": "₹ \\(800\\)",
        "correct": true,
        "feedback": "Correct. The new price is \\(80\\%\\) of the original, so \\(640 ÷ 0.8 = 800\\). Check: \\(800 × 0.8 = 640\\)."
      },
      {
        "text": "₹ \\(768\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(768\\). Found \\(20\\%\\) of \\(640\\), which is \\(640 × 0.2 = 128\\), and added it: \\(640 + 128 = 768\\). The \\(20\\%\\) is of the original price, not of \\(640\\). The new price is \\(80\\%\\) of the original, so \\(640 ÷ 0.8 = 800\\).",
        "misconceptionId": "G7-PERCENT:d22-D"
      }
    ],
    "backward": "No Stage 7 source covers a reverse percentage; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DOUBLE:d22-A",
        "description": "Chose ₹ \\(512\\)",
        "rootCause": "Number Counted Twice or Left Out — Multiplied \\(640\\) by \\(0.8\\), taking the fall off a second time: \\(640 × 0.8 = 512\\).",
        "remediation": "Working back divides: \\(640 ÷ 0.8 = 800\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d22-B",
        "description": "Chose ₹ \\(660\\)",
        "rootCause": "Percentage Read as a Plain Number — Added \\(20\\) itself to \\(640\\), undoing the fall with a plain \\(20\\) instead of a percentage.",
        "remediation": "The new price is \\(80\\%\\) of the original: \\(640 ÷ 0.8 = 800\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d22-D",
        "description": "Chose ₹ \\(768\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(20\\%\\) of \\(640\\), which is \\(640 × 0.2 = 128\\), and added it: \\(640 + 128 = 768\\).",
        "remediation": "The \\(20\\%\\) is of the original price, not of \\(640\\). The new price is \\(80\\%\\) of the original, so \\(640 ÷ 0.8 = 800\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "On a \\(1 : 2500\\) map, \\(3.2\\) cm is how many metres?",
    "options": [
      {
        "text": "\\(80\\) m",
        "correct": true,
        "feedback": "Correct. \\(3.2 × 2500 = 8000\\) cm on the ground, and \\(8000 ÷ 100 = 80\\) m."
      },
      {
        "text": "\\(75\\) m",
        "correct": false,
        "feedback": "Chose \\(75\\) m. Multiplied only the whole-number part, \\(3 × 2500 = 7500\\), ignoring the \\(0.2\\), then \\(7500 ÷ 100 = 75\\). The \\(0.2\\) cm adds \\(0.2 × 2500 = 500\\) cm, so \\(7500 + 500 = 8000\\) and \\(80\\) m.",
        "misconceptionId": "G7-INCOMPLETE:d23-B"
      },
      {
        "text": "\\(8\\) m",
        "correct": false,
        "feedback": "Chose \\(8\\) m. Divided \\(8000 ÷ 1000 = 8\\) to change cm to m, as if \\(1\\) m were \\(1000\\) cm. One metre is \\(100\\) cm, so \\(8000 ÷ 100 = 80\\) m.",
        "misconceptionId": "G7-UNITCONV:d23-C"
      },
      {
        "text": "\\(8000\\) m",
        "correct": false,
        "feedback": "Chose \\(8000\\) m. Multiplied \\(3.2 × 2500 = 8000\\) and called the answer metres. The product is in centimetres, and \\(8000 ÷ 100 = 80\\) m.",
        "misconceptionId": "G7-UNITCONV:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers a map scale with a change of unit; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d23-B",
        "description": "Chose \\(75\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied only the whole-number part, \\(3 × 2500 = 7500\\), ignoring the \\(0.2\\), then \\(7500 ÷ 100 = 75\\).",
        "remediation": "The \\(0.2\\) cm adds \\(0.2 × 2500 = 500\\) cm, so \\(7500 + 500 = 8000\\) and \\(80\\) m."
      },
      {
        "misconceptionId": "G7-UNITCONV:d23-C",
        "description": "Chose \\(8\\) m",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Divided \\(8000 ÷ 1000 = 8\\) to change cm to m, as if \\(1\\) m were \\(1000\\) cm.",
        "remediation": "One metre is \\(100\\) cm, so \\(8000 ÷ 100 = 80\\) m."
      },
      {
        "misconceptionId": "G7-UNITCONV:d23-D",
        "description": "Chose \\(8000\\) m",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Multiplied \\(3.2 × 2500 = 8000\\) and called the answer metres.",
        "remediation": "The product is in centimetres, and \\(8000 ÷ 100 = 80\\) m."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "Sold for ₹ \\(2400\\) at a \\(20\\%\\) gain. Find the cost price.",
    "options": [
      {
        "text": "₹ \\(1920\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1920\\). Took \\(20\\%\\) off the selling price as if it were the cost: \\(2400 × 20 ÷ 100 = 480\\) and \\(2400 − 480 = 1920\\). The \\(20\\%\\) is of the cost price, so the selling price is \\(120\\%\\) of it: \\(2400 ÷ 120 × 100 = 2000\\).",
        "misconceptionId": "G7-PERCENT:d24-A"
      },
      {
        "text": "₹ \\(2000\\)",
        "correct": true,
        "feedback": "Correct. A \\(20\\%\\) gain makes the selling price \\(120\\%\\) of the cost: \\(2400 ÷ 120 = 20\\) for \\(1\\%\\), and \\(20 × 100 = 2000\\)."
      },
      {
        "text": "₹ \\(480\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(480\\). Found \\(20\\%\\) of the selling price, \\(2400 × 20 ÷ 100 = 480\\), and gave it as the cost price. The cost is \\(100\\) of every \\(120\\) parts: \\(2400 ÷ 120 × 100 = 2000\\).",
        "misconceptionId": "G7-PERCENT:d24-C"
      },
      {
        "text": "₹ \\(2380\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2380\\). Subtracted the percentage from the selling price as if it were rupees: \\(2400 − 20 = 2380\\). The selling price is \\(120\\) parts for each \\(100\\) of cost: \\(2400 ÷ 120 × 100 = 2000\\).",
        "misconceptionId": "G7-PERCENT:d24-D"
      }
    ],
    "backward": "Extended here beyond Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:d24-A",
        "description": "Chose ₹ \\(1920\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(20\\%\\) off the selling price as if it were the cost: \\(2400 × 20 ÷ 100 = 480\\) and \\(2400 − 480 = 1920\\).",
        "remediation": "The \\(20\\%\\) is of the cost price, so the selling price is \\(120\\%\\) of it: \\(2400 ÷ 120 × 100 = 2000\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d24-C",
        "description": "Chose ₹ \\(480\\)",
        "rootCause": "Percentage Read as a Plain Number — Found \\(20\\%\\) of the selling price, \\(2400 × 20 ÷ 100 = 480\\), and gave it as the cost price.",
        "remediation": "The cost is \\(100\\) of every \\(120\\) parts: \\(2400 ÷ 120 × 100 = 2000\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:d24-D",
        "description": "Chose ₹ \\(2380\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted the percentage from the selling price as if it were rupees: \\(2400 − 20 = 2380\\).",
        "remediation": "The selling price is \\(120\\) parts for each \\(100\\) of cost: \\(2400 ÷ 120 × 100 = 2000\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "\\(\\frac{9}{11}\\) of the sweets are mint. Write other to mint as a ratio.",
    "options": [
      {
        "text": "\\(9 : 2\\)",
        "correct": false,
        "feedback": "Chose \\(9 : 2\\). Found the other sweets correctly as \\(11 − 9 = 2\\) parts but wrote mint first; the question puts the other sweets first: \\(2 : 9\\).",
        "misconceptionId": "G7-RATIOPARTS:r1-A"
      },
      {
        "text": "\\(2 : 9\\)",
        "correct": true,
        "feedback": "Correct. Mint is \\(9\\) of \\(11\\) equal parts, so the other sweets are \\(11 − 9 = 2\\) parts, and other to mint is \\(2 : 9\\)."
      },
      {
        "text": "\\(11 : 9\\)",
        "correct": false,
        "feedback": "Chose \\(11 : 9\\). Read the denominator and numerator of \\(\\frac{9}{11}\\) as the ratio, which compares the whole jar with the mint; other to mint compares \\(11 − 9 = 2\\) with \\(9\\): \\(2 : 9\\).",
        "misconceptionId": "G7-RATIO:r1-C"
      },
      {
        "text": "\\(11 : 2\\)",
        "correct": false,
        "feedback": "Chose \\(11 : 2\\). Subtracted \\(11 − 9 = 2\\) for the other sweets but put the whole of \\(11\\) in front of it, which compares the whole with the other sweets, not the other sweets with the mint: \\(2 : 9\\).",
        "misconceptionId": "G7-COMPARE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning a fraction of the whole into a ratio of parts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:r1-A",
        "description": "Chose \\(9 : 2\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the other sweets correctly as \\(11 − 9 = 2\\) parts but wrote mint first; the question puts the other sweets first: \\(2 : 9\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-RATIO:r1-C",
        "description": "Chose \\(11 : 9\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Read the denominator and numerator of \\(\\frac{9}{11}\\) as the ratio, which compares the whole jar with the mint; other to mint compares \\(11 − 9 = 2\\) with \\(9\\): \\(2 : 9\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-COMPARE:r1-D",
        "description": "Chose \\(11 : 2\\)",
        "rootCause": "Values Not Actually Compared — Subtracted \\(11 − 9 = 2\\) for the other sweets but put the whole of \\(11\\) in front of it, which compares the whole with the other sweets, not the other sweets with the mint: \\(2 : 9\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "\\(144\\) pupils are \\(32\\%\\) of a school. How many pupils are there?",
    "options": [
      {
        "text": "\\(4608\\)",
        "correct": false,
        "feedback": "Chose \\(4608\\). Multiplied the part by \\(32\\), \\(144 × 32 = 4608\\), as if \\(32\\) were a count of schools. The \\(32\\) is a share of \\(100\\), so \\(144 ÷ 32 = 4.5\\) and \\(4.5 × 100 = 450\\).",
        "misconceptionId": "G7-RATIOPARTS:r2-A"
      },
      {
        "text": "\\(46.08\\)",
        "correct": false,
        "feedback": "Chose \\(46.08\\). Multiplied \\(144\\) by \\(32\\%\\), \\(144 × 0.32 = 46.08\\), as if \\(144\\) were the whole school. It is the part, and \\(144 ÷ 32 × 100 = 450\\).",
        "misconceptionId": "G7-PERCENT:r2-B"
      },
      {
        "text": "\\(432\\)",
        "correct": false,
        "feedback": "Chose \\(432\\). Read \\(32\\%\\) as one third and tripled, \\(144 × 3 = 432\\). But \\(32\\%\\) is a little under a third, so the school has a little more: \\(144 ÷ 32 × 100 = 450\\).",
        "misconceptionId": "G7-PERCENT:r2-C"
      },
      {
        "text": "\\(450\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\%\\) is \\(144 ÷ 32 = 4.5\\), so \\(100\\%\\) is \\(4.5 × 100 = 450\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the whole from a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:r2-A",
        "description": "Chose \\(4608\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Multiplied the part by \\(32\\), \\(144 × 32 = 4608\\), as if \\(32\\) were a count of schools.",
        "remediation": "The \\(32\\) is a share of \\(100\\), so \\(144 ÷ 32 = 4.5\\) and \\(4.5 × 100 = 450\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r2-B",
        "description": "Chose \\(46.08\\)",
        "rootCause": "Percentage Read as a Plain Number — Multiplied \\(144\\) by \\(32\\%\\), \\(144 × 0.32 = 46.08\\), as if \\(144\\) were the whole school.",
        "remediation": "It is the part, and \\(144 ÷ 32 × 100 = 450\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r2-C",
        "description": "Chose \\(432\\)",
        "rootCause": "Percentage Read as a Plain Number — Read \\(32\\%\\) as one third and tripled, \\(144 × 3 = 432\\).",
        "remediation": "But \\(32\\%\\) is a little under a third, so the school has a little more: \\(144 ÷ 32 × 100 = 450\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Two pieces \\(7 : 5\\) differ by \\(12\\) cm. Find the longer piece.",
    "options": [
      {
        "text": "\\(84\\) cm",
        "correct": false,
        "feedback": "Chose \\(84\\) cm. Multiplied the difference \\(12\\) by the term \\(7\\), \\(12 × 7 = 84\\); the \\(12\\) cm is only \\(2\\) parts, so one part is \\(12 ÷ 2 = 6\\) cm and the longer piece is \\(7 × 6 = 42\\).",
        "misconceptionId": "G7-DECCOMPARE:r3-A"
      },
      {
        "text": "\\(72\\) cm",
        "correct": false,
        "feedback": "Chose \\(72\\) cm. Found \\(6\\) cm for one part and counted every part, \\(12 × 6 = 72\\) from \\(7 + 5 = 12\\) parts, so the answer covers both pieces together; the longer piece alone is \\(7 × 6 = 42\\).",
        "misconceptionId": "G7-DECCOMPARE:r3-B"
      },
      {
        "text": "\\(42\\) cm",
        "correct": true,
        "feedback": "Correct. \\(7 − 5 = 2\\) parts are \\(12\\) cm, so one part is \\(12 ÷ 2 = 6\\) cm and the longer piece is \\(7 × 6 = 42\\) cm."
      },
      {
        "text": "\\(35\\) cm",
        "correct": false,
        "feedback": "Chose \\(35\\) cm. Multiplied the two terms, \\(7 × 5 = 35\\), which uses no length from the question; \\(2\\) parts are \\(12\\) cm, so one part is \\(12 ÷ 2 = 6\\) cm and the longer piece is \\(7 × 6 = 42\\).",
        "misconceptionId": "G7-DECCOMPARE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a share when the difference of the shares is given.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DECCOMPARE:r3-A",
        "description": "Chose \\(84\\) cm",
        "rootCause": "Decimals Compared as Whole Numbers — Multiplied the difference \\(12\\) by the term \\(7\\), \\(12 × 7 = 84\\); the \\(12\\) cm is only \\(2\\) parts, so one part is \\(12 ÷ 2 = 6\\) cm and the longer piece is \\(7 × 6 = 42\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r3-B",
        "description": "Chose \\(72\\) cm",
        "rootCause": "Decimals Compared as Whole Numbers — Found \\(6\\) cm for one part and counted every part, \\(12 × 6 = 72\\) from \\(7 + 5 = 12\\) parts, so the answer covers both pieces together; the longer piece alone is \\(7 × 6 = 42\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      },
      {
        "misconceptionId": "G7-DECCOMPARE:r3-D",
        "description": "Chose \\(35\\) cm",
        "rootCause": "Decimals Compared as Whole Numbers — Multiplied the two terms, \\(7 × 5 = 35\\), which uses no length from the question; \\(2\\) parts are \\(12\\) cm, so one part is \\(12 ÷ 2 = 6\\) cm and the longer piece is \\(7 × 6 = 42\\).",
        "remediation": "Give every decimal the same number of places (2.7 = 2.70), then compare place by place from the left; more digits does not mean bigger."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "A pile shrinks by \\(40\\%\\) to \\(540\\) kg. Find its original mass.",
    "options": [
      {
        "text": "\\(900\\) kg",
        "correct": true,
        "feedback": "Correct. \\(540\\) kg is \\(60\\%\\) of the original, so \\(540 ÷ 0.6 = 900\\) kg. Check: \\(900 × 0.6 = 540\\)."
      },
      {
        "text": "\\(360\\) kg",
        "correct": false,
        "feedback": "Chose \\(360\\) kg. Found the original \\(900\\) kg and then took away \\(540\\) kg, giving the \\(360\\) kg that was lost. The question asks for the original mass, \\(540 ÷ 0.6 = 900\\) kg.",
        "misconceptionId": "G7-WORKBACK:r4-B"
      },
      {
        "text": "\\(1350\\) kg",
        "correct": false,
        "feedback": "Chose \\(1350\\) kg. Divided \\(540\\) by \\(0.4\\), treating \\(540\\) as the \\(40\\%\\) instead of the \\(60\\%\\) that is left: \\(540 ÷ 0.4 = 1350\\). The \\(540\\) is \\(60\\%\\) of the original: \\(540 ÷ 0.6 = 900\\).",
        "misconceptionId": "G7-PERCENT:r4-C"
      },
      {
        "text": "\\(756\\) kg",
        "correct": false,
        "feedback": "Chose \\(756\\) kg. Found \\(40\\%\\) of \\(540\\), \\(540 × 0.4 = 216\\), and added it: \\(540 + 216 = 756\\). The \\(40\\%\\) is of the original mass, not of \\(540\\); \\(540\\) is \\(60\\%\\) of the original, so \\(540 ÷ 0.6 = 900\\).",
        "misconceptionId": "G7-PERCENT:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the original after a percentage fall.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WORKBACK:r4-B",
        "description": "Chose \\(360\\) kg",
        "rootCause": "Inverse Operation Not Used When Working Back — Found the original \\(900\\) kg and then took away \\(540\\) kg, giving the \\(360\\) kg that was lost.",
        "remediation": "The question asks for the original mass, \\(540 ÷ 0.6 = 900\\) kg."
      },
      {
        "misconceptionId": "G7-PERCENT:r4-C",
        "description": "Chose \\(1350\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(540\\) by \\(0.4\\), treating \\(540\\) as the \\(40\\%\\) instead of the \\(60\\%\\) that is left: \\(540 ÷ 0.4 = 1350\\).",
        "remediation": "The \\(540\\) is \\(60\\%\\) of the original: \\(540 ÷ 0.6 = 900\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r4-D",
        "description": "Chose \\(756\\) kg",
        "rootCause": "Percentage Read as a Plain Number — Found \\(40\\%\\) of \\(540\\), \\(540 × 0.4 = 216\\), and added it: \\(540 + 216 = 756\\).",
        "remediation": "The \\(40\\%\\) is of the original mass, not of \\(540\\); \\(540\\) is \\(60\\%\\) of the original, so \\(540 ÷ 0.6 = 900\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "A hall is \\(23\\) cm long on a \\(1 : 400\\) plan. Real length, in m?",
    "options": [
      {
        "text": "\\(9200\\) m",
        "correct": false,
        "feedback": "Chose \\(9200\\) m. Multiplied \\(23 × 400 = 9200\\) and wrote the answer in metres without converting. That product is in centimetres, and \\(9200 ÷ 100 = 92\\) m.",
        "misconceptionId": "G7-INCOMPLETE:r5-A"
      },
      {
        "text": "\\(92\\) m",
        "correct": true,
        "feedback": "Correct. \\(23 × 400 = 9200\\) cm, and \\(9200 ÷ 100 = 92\\) m."
      },
      {
        "text": "\\(920\\) m",
        "correct": false,
        "feedback": "Chose \\(920\\) m. Divided \\(9200 ÷ 10 = 920\\) to change centimetres to metres. One metre is \\(100\\) cm, so divide by \\(100\\): \\(9200 ÷ 100 = 92\\).",
        "misconceptionId": "G7-UNITCONV:r5-C"
      },
      {
        "text": "\\(82\\) m",
        "correct": false,
        "feedback": "Chose \\(82\\) m. Multiplied \\(23 × 4\\) but wrote \\(3 × 4 = 12\\) as just \\(2\\) and forgot to carry the \\(1\\), so the tens read \\(8\\) instead of \\(8 + 1 = 9\\). That gives \\(82\\); with the carry, \\(23 × 4 = 92\\).",
        "misconceptionId": "G7-CARRY:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a map scale with a change of unit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r5-A",
        "description": "Chose \\(9200\\) m",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Multiplied \\(23 × 400 = 9200\\) and wrote the answer in metres without converting.",
        "remediation": "That product is in centimetres, and \\(9200 ÷ 100 = 92\\) m."
      },
      {
        "misconceptionId": "G7-UNITCONV:r5-C",
        "description": "Chose \\(920\\) m",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Divided \\(9200 ÷ 10 = 920\\) to change centimetres to metres.",
        "remediation": "One metre is \\(100\\) cm, so divide by \\(100\\): \\(9200 ÷ 100 = 92\\)."
      },
      {
        "misconceptionId": "G7-CARRY:r5-D",
        "description": "Chose \\(82\\) m",
        "rootCause": "Carry Missed or Doubled When Adding — Multiplied \\(23 × 4\\) but wrote \\(3 × 4 = 12\\) as just \\(2\\) and forgot to carry the \\(1\\), so the tens read \\(8\\) instead of \\(8 + 1 = 9\\).",
        "remediation": "That gives \\(82\\); with the carry, \\(23 × 4 = 92\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "A lamp sold for ₹ \\(2700\\) gives an \\(8\\%\\) gain. Find its cost price.",
    "options": [
      {
        "text": "₹ \\(2500\\)",
        "correct": true,
        "feedback": "Correct. The selling price is \\(108\\%\\) of the cost: \\(2700 ÷ 108 = 25\\) for \\(1\\%\\), and \\(25 × 100 = 2500\\)."
      },
      {
        "text": "₹ \\(2484\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2484\\). Took \\(8\\%\\) off the selling price: \\(2700 × 8 ÷ 100 = 216\\) and \\(2700 − 216 = 2484\\). The \\(8\\%\\) is of the cost, so \\(2700\\) is \\(108\\%\\) of it: \\(2700 ÷ 108 × 100 = 2500\\).",
        "misconceptionId": "G7-PERCENT:r6-B"
      },
      {
        "text": "₹ \\(25\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(25\\). Divided \\(2700\\) by \\(108\\) and stopped at the value of \\(1\\%\\): \\(2700 ÷ 108 = 25\\). The cost is \\(100\\) of those parts, so \\(25 × 100 = 2500\\).",
        "misconceptionId": "G7-PERCENT:r6-C"
      },
      {
        "text": "₹ \\(1500\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(1500\\). Wrote \\(8\\%\\) as \\(0.8\\) and divided by \\(1 + 0.8 = 1.8\\): \\(2700 ÷ 1.8 = 1500\\). A gain of \\(8\\%\\) is a multiplier of \\(1.08\\), so the cost is \\(2700 ÷ 1.08 = 2500\\).",
        "misconceptionId": "G7-PERCENT:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the cost price from the selling price and a gain percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r6-B",
        "description": "Chose ₹ \\(2484\\)",
        "rootCause": "Percentage Read as a Plain Number — Took \\(8\\%\\) off the selling price: \\(2700 × 8 ÷ 100 = 216\\) and \\(2700 − 216 = 2484\\).",
        "remediation": "The \\(8\\%\\) is of the cost, so \\(2700\\) is \\(108\\%\\) of it: \\(2700 ÷ 108 × 100 = 2500\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r6-C",
        "description": "Chose ₹ \\(25\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided \\(2700\\) by \\(108\\) and stopped at the value of \\(1\\%\\): \\(2700 ÷ 108 = 25\\).",
        "remediation": "The cost is \\(100\\) of those parts, so \\(25 × 100 = 2500\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r6-D",
        "description": "Chose ₹ \\(1500\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(8\\%\\) as \\(0.8\\) and divided by \\(1 + 0.8 = 1.8\\): \\(2700 ÷ 1.8 = 1500\\).",
        "remediation": "A gain of \\(8\\%\\) is a multiplier of \\(1.08\\), so the cost is \\(2700 ÷ 1.08 = 2500\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio: writing, simplifying, equivalent and different units",
    "question": "Write the ratio of \\(2\\) kg rice to \\(750\\) g lentils in simplest form.",
    "options": [
      {
        "text": "\\(1 : 375\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 375\\). Divided \\(2 : 750\\) by \\(2\\) (\\(2 ÷ 2 = 1\\) and \\(750 ÷ 2 = 375\\)) without converting, but \\(2\\) kg and \\(750\\) g are in different units. In grams \\(2\\) kg = \\(2000\\) g, so \\(2000 : 750 = 8 : 3\\).",
        "misconceptionId": "G7-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(40 : 15\\)",
        "correct": false,
        "feedback": "Chose \\(40 : 15\\). Converted to \\(2000 : 750\\) and divided both terms by \\(50\\) (\\(2000 ÷ 50 = 40\\) and \\(750 ÷ 50 = 15\\)), then stopped, but \\(40\\) and \\(15\\) still share the factor \\(5\\). Dividing by \\(250\\) gives \\(8 : 3\\).",
        "misconceptionId": "G7-RATIO:r7-B"
      },
      {
        "text": "\\(8 : 750\\)",
        "correct": false,
        "feedback": "Chose \\(8 : 750\\). Converted to \\(2000 : 750\\) and divided only the first term by \\(250\\) \\((2000 ÷ 250 = 8)\\), leaving \\(750\\) unchanged. Both terms need dividing: \\(750 ÷ 250 = 3\\), giving \\(8 : 3\\).",
        "misconceptionId": "G7-INCOMPLETE:r7-C"
      },
      {
        "text": "\\(8 : 3\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\) kg = \\(2000\\) g, so the ratio is \\(2000 : 750\\); divide both terms by \\(250\\): \\(2000 ÷ 250 = 8\\) and \\(750 ÷ 250 = 3\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a ratio of quantities in different units.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r7-A",
        "description": "Chose \\(1 : 375\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(2 : 750\\) by \\(2\\) (\\(2 ÷ 2 = 1\\) and \\(750 ÷ 2 = 375\\)) without converting, but \\(2\\) kg and \\(750\\) g are in different units.",
        "remediation": "In grams \\(2\\) kg = \\(2000\\) g, so \\(2000 : 750 = 8 : 3\\)."
      },
      {
        "misconceptionId": "G7-RATIO:r7-B",
        "description": "Chose \\(40 : 15\\)",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Converted to \\(2000 : 750\\) and divided both terms by \\(50\\) (\\(2000 ÷ 50 = 40\\) and \\(750 ÷ 50 = 15\\)), then stopped, but \\(40\\) and \\(15\\) still share the factor \\(5\\).",
        "remediation": "Dividing by \\(250\\) gives \\(8 : 3\\)."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:r7-C",
        "description": "Chose \\(8 : 750\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Converted to \\(2000 : 750\\) and divided only the first term by \\(250\\) \\((2000 ÷ 250 = 8)\\), leaving \\(750\\) unchanged.",
        "remediation": "Both terms need dividing: \\(750 ÷ 250 = 3\\), giving \\(8 : 3\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Percentages",
    "question": "A class has \\(50\\) pupils and \\(22\\) are boys. What percentage are girls?",
    "options": [
      {
        "text": "\\(44\\%\\)",
        "correct": false,
        "feedback": "Chose \\(44\\%\\). Found the percentage who are boys, \\(22 ÷ 50 = 0.44\\), not the girls. The girls are \\(50 − 22 = 28\\), and \\(28 ÷ 50 = 0.56\\).",
        "misconceptionId": "G7-PERCENT:r8-A"
      },
      {
        "text": "\\(14\\%\\)",
        "correct": false,
        "feedback": "Chose \\(14\\%\\). Divided \\(28\\) by \\(2\\) instead of multiplying, \\(28 ÷ 2 = 14\\). To scale \\(50\\) up to \\(100\\) you double, so \\(28 × 2 = 56\\).",
        "misconceptionId": "G7-SHIFT10:r8-B"
      },
      {
        "text": "\\(56\\%\\)",
        "correct": true,
        "feedback": "Correct. Girls = \\(50 − 22 = 28\\), and \\(\\frac{28}{50} = \\frac{56}{100}\\), so \\(56\\%\\)."
      },
      {
        "text": "\\(78\\%\\)",
        "correct": false,
        "feedback": "Chose \\(78\\%\\). Took the \\(22\\) boys as \\(22\\%\\) and subtracted from \\(100\\), \\(100 − 22 = 78\\). The \\(22\\) is a count out of \\(50\\), so the girls are \\(50 − 22 = 28\\) and \\(28 × 2 = 56\\).",
        "misconceptionId": "G7-PERCENT:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding what percentage is left over.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r8-A",
        "description": "Chose \\(44\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Found the percentage who are boys, \\(22 ÷ 50 = 0.44\\), not the girls.",
        "remediation": "The girls are \\(50 − 22 = 28\\), and \\(28 ÷ 50 = 0.56\\)."
      },
      {
        "misconceptionId": "G7-SHIFT10:r8-B",
        "description": "Chose \\(14\\%\\)",
        "rootCause": "Digits Shifted the Wrong Number of Places (Multiplying or Dividing by 10 or 100) — Divided \\(28\\) by \\(2\\) instead of multiplying, \\(28 ÷ 2 = 14\\).",
        "remediation": "To scale \\(50\\) up to \\(100\\) you double, so \\(28 × 2 = 56\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r8-D",
        "description": "Chose \\(78\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Took the \\(22\\) boys as \\(22\\%\\) and subtracted from \\(100\\), \\(100 − 22 = 78\\).",
        "remediation": "The \\(22\\) is a count out of \\(50\\), so the girls are \\(50 − 22 = 28\\) and \\(28 × 2 = 56\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Sharing in a ratio",
    "question": "Parcels \\(4 : 7\\); the lighter is \\(20\\) kg. Find the heavier.",
    "options": [
      {
        "text": "\\(23\\) kg",
        "correct": false,
        "feedback": "Chose \\(23\\) kg. Added the gap between the terms, \\(7 − 4 = 3\\), to the \\(20\\) kg, \\(20 + 3 = 23\\); the gap counts parts, not kilograms, and one part is \\(20 ÷ 4 = 5\\) kg, so the heavier is \\(7 × 5 = 35\\).",
        "misconceptionId": "G7-RATIOPARTS:r9-A"
      },
      {
        "text": "\\(28\\) kg",
        "correct": false,
        "feedback": "Chose \\(28\\) kg. Multiplied the two terms, \\(4 × 7 = 28\\), using the ratio numbers as if they were kilograms; the lighter parcel of \\(20\\) kg is \\(4\\) parts, so one part is \\(20 ÷ 4 = 5\\) and the heavier is \\(7 × 5 = 35\\).",
        "misconceptionId": "G7-RATIO:r9-B"
      },
      {
        "text": "\\(55\\) kg",
        "correct": false,
        "feedback": "Chose \\(55\\) kg. Found one part, \\(20 ÷ 4 = 5\\) kg, then counted all \\(4 + 7 = 11\\) parts, \\(11 × 5 = 55\\); that weighs both parcels together, and the heavier alone is \\(7 × 5 = 35\\).",
        "misconceptionId": "G7-COUNT:r9-C"
      },
      {
        "text": "\\(35\\) kg",
        "correct": true,
        "feedback": "Correct. \\(20 ÷ 4 = 5\\) kg for one part, so the heavier is \\(7 × 5 = 35\\) kg."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the other share when one share is given.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-RATIOPARTS:r9-A",
        "description": "Chose \\(23\\) kg",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the gap between the terms, \\(7 − 4 = 3\\), to the \\(20\\) kg, \\(20 + 3 = 23\\); the gap counts parts, not kilograms, and one part is \\(20 ÷ 4 = 5\\) kg, so the heavier is \\(7 × 5 = 35\\).",
        "remediation": "Add the terms to count the equal parts, find one part (total ÷ parts), then multiply by each term to get the shares."
      },
      {
        "misconceptionId": "G7-RATIO:r9-B",
        "description": "Chose \\(28\\) kg",
        "rootCause": "Ratio Scaled by Adding Instead of Multiplying — Multiplied the two terms, \\(4 × 7 = 28\\), using the ratio numbers as if they were kilograms; the lighter parcel of \\(20\\) kg is \\(4\\) parts, so one part is \\(20 ÷ 4 = 5\\) and the heavier is \\(7 × 5 = 35\\).",
        "remediation": "Scale both amounts by the same factor: 6 guests to 15 guests is × 2.5, so every amount is multiplied by 2.5, never increased by 9."
      },
      {
        "misconceptionId": "G7-COUNT:r9-C",
        "description": "Chose \\(55\\) kg",
        "rootCause": "Counting Off-By-One — Found one part, \\(20 ÷ 4 = 5\\) kg, then counted all \\(4 + 7 = 11\\) parts, \\(11 × 5 = 55\\); that weighs both parcels together, and the heavier alone is \\(7 × 5 = 35\\).",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Percentage increase and decrease, change and the multiplier",
    "question": "A tank rises from \\(500\\) l to \\(555\\) l. Find the percentage increase.",
    "options": [
      {
        "text": "\\(9\\%\\)",
        "correct": false,
        "feedback": "Chose \\(9\\%\\). Divided the old volume by the increase: \\(500 ÷ 55\\) is about \\(9.1\\), so wrote \\(9\\%\\). The increase goes on top: \\(55 ÷ 500 = 0.11\\), which is \\(11\\%\\).",
        "misconceptionId": "G7-PERCENT:r10-A"
      },
      {
        "text": "\\(55\\%\\)",
        "correct": false,
        "feedback": "Chose \\(55\\%\\). Subtracted \\(555 − 500 = 55\\) and wrote \\(55\\) as the percentage without dividing by \\(500\\). \\(55 ÷ 500 = 0.11\\), which is \\(11\\%\\).",
        "misconceptionId": "G7-PERCENT:r10-B"
      },
      {
        "text": "\\(11\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(555 − 500 = 55\\) and \\(55 ÷ 500 = 0.11\\), which is \\(11\\%\\)."
      },
      {
        "text": "\\(90\\%\\)",
        "correct": false,
        "feedback": "Chose \\(90\\%\\). Divided the old volume by the new, \\(500 ÷ 555\\), which is about \\(0.90\\), and read that as the increase. That is the old volume as a fraction of the new; the increase is \\(55 ÷ 500 = 0.11\\), which is \\(11\\%\\).",
        "misconceptionId": "G7-PCTCHANGE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for percentage change.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r10-A",
        "description": "Chose \\(9\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Divided the old volume by the increase: \\(500 ÷ 55\\) is about \\(9.1\\), so wrote \\(9\\%\\).",
        "remediation": "The increase goes on top: \\(55 ÷ 500 = 0.11\\), which is \\(11\\%\\)."
      },
      {
        "misconceptionId": "G7-PERCENT:r10-B",
        "description": "Chose \\(55\\%\\)",
        "rootCause": "Percentage Read as a Plain Number — Subtracted \\(555 − 500 = 55\\) and wrote \\(55\\) as the percentage without dividing by \\(500\\).",
        "remediation": "\\(55 ÷ 500 = 0.11\\), which is \\(11\\%\\)."
      },
      {
        "misconceptionId": "G7-PCTCHANGE:r10-D",
        "description": "Chose \\(90\\%\\)",
        "rootCause": "Percentage Change Taken of the Wrong Amount (Rate of Change) — Divided the old volume by the new, \\(500 ÷ 555\\), which is about \\(0.90\\), and read that as the increase.",
        "remediation": "That is the old volume as a fraction of the new; the increase is \\(55 ÷ 500 = 0.11\\), which is \\(11\\%\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Proportion: the unitary method, direct proportion, rate and scale",
    "question": "A tap fills \\(84\\) l each hour. How many litres in \\(70\\) minutes?",
    "options": [
      {
        "text": "\\(58.8\\) l",
        "correct": false,
        "feedback": "Chose \\(58.8\\) l. Wrote \\(70\\) minutes as \\(0.7\\) hours and multiplied \\(84 × 0.7 = 58.8\\). Seventy minutes is more than an hour, so \\(70 ÷ 60\\) is more than \\(1\\) and the answer must be above \\(84\\).",
        "misconceptionId": "G7-UNITCONV:r11-A"
      },
      {
        "text": "\\(98\\) l",
        "correct": true,
        "feedback": "Correct. \\(84\\) l per hour is \\(84 ÷ 60 = 1.4\\) l each minute, so \\(70\\) minutes give \\(1.4 × 70 = 98\\) l."
      },
      {
        "text": "\\(5880\\) l",
        "correct": false,
        "feedback": "Chose \\(5880\\) l. Multiplied \\(84 × 70 = 5880\\) with \\(70\\) minutes used as if it were \\(70\\) hours. The rate is per hour, so divide by \\(60\\) as well: \\(5880 ÷ 60 = 98\\).",
        "misconceptionId": "G7-UNITCONV:r11-C"
      },
      {
        "text": "\\(94\\) l",
        "correct": false,
        "feedback": "Chose \\(94\\) l. Added the \\(10\\) minutes over the first hour to \\(84\\) as if they were \\(10\\) litres, \\(84 + 10 = 94\\). A tap filling \\(1.4\\) l a minute gives \\(10 × 1.4 = 14\\) l in \\(10\\) minutes, so \\(84 + 14 = 98\\).",
        "misconceptionId": "G7-UNITCONV:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a rate with minutes changed to hours.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-UNITCONV:r11-A",
        "description": "Chose \\(58.8\\) l",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Wrote \\(70\\) minutes as \\(0.7\\) hours and multiplied \\(84 × 0.7 = 58.8\\).",
        "remediation": "Seventy minutes is more than an hour, so \\(70 ÷ 60\\) is more than \\(1\\) and the answer must be above \\(84\\)."
      },
      {
        "misconceptionId": "G7-UNITCONV:r11-C",
        "description": "Chose \\(5880\\) l",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Multiplied \\(84 × 70 = 5880\\) with \\(70\\) minutes used as if it were \\(70\\) hours.",
        "remediation": "The rate is per hour, so divide by \\(60\\) as well: \\(5880 ÷ 60 = 98\\)."
      },
      {
        "misconceptionId": "G7-UNITCONV:r11-D",
        "description": "Chose \\(94\\) l",
        "rootCause": "Units Converted Wrongly (Rupees, Paise, Metres, Litres) — Added the \\(10\\) minutes over the first hour to \\(84\\) as if they were \\(10\\) litres, \\(84 + 10 = 94\\).",
        "remediation": "A tap filling \\(1.4\\) l a minute gives \\(10 × 1.4 = 14\\) l in \\(10\\) minutes, so \\(84 + 14 = 98\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Commercial applications and synthesis",
    "question": "A ₹ \\(2800\\) bag is on sale at \\(15\\%\\) off. What does the buyer pay?",
    "options": [
      {
        "text": "₹ \\(2380\\)",
        "correct": true,
        "feedback": "Correct. The discount is \\(2800 × 15 ÷ 100 = 420\\), so the buyer pays \\(2800 − 420 = 2380\\)."
      },
      {
        "text": "₹ \\(2758\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(2758\\). Wrote \\(15\\%\\) as \\(1.5\\%\\) and took \\(2800 × 1.5 ÷ 100 = 42\\) off: \\(2800 − 42 = 2758\\). But \\(15\\%\\) means \\(15\\) hundredths, so the discount is \\(2800 × 15 ÷ 100 = 420\\) and \\(2800 − 420 = 2380\\).",
        "misconceptionId": "G7-PERCENT:r12-B"
      },
      {
        "text": "₹ \\(420\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(420\\). Found the discount, \\(2800 × 15 ÷ 100 = 420\\), and gave it as the amount paid. The buyer pays what is left: \\(2800 − 420 = 2380\\).",
        "misconceptionId": "G7-RATIOPARTS:r12-C"
      },
      {
        "text": "₹ \\(3220\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(3220\\). Added the discount to the price: \\(2800 + 420 = 3220\\). A discount lowers the price, so \\(2800 − 420 = 2380\\).",
        "misconceptionId": "G7-RATIOPARTS:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the price paid after a percentage discount.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PERCENT:r12-B",
        "description": "Chose ₹ \\(2758\\)",
        "rootCause": "Percentage Read as a Plain Number — Wrote \\(15\\%\\) as \\(1.5\\%\\) and took \\(2800 × 1.5 ÷ 100 = 42\\) off: \\(2800 − 42 = 2758\\).",
        "remediation": "But \\(15\\%\\) means \\(15\\) hundredths, so the discount is \\(2800 × 15 ÷ 100 = 420\\) and \\(2800 − 420 = 2380\\)."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:r12-C",
        "description": "Chose ₹ \\(420\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Found the discount, \\(2800 × 15 ÷ 100 = 420\\), and gave it as the amount paid.",
        "remediation": "The buyer pays what is left: \\(2800 − 420 = 2380\\)."
      },
      {
        "misconceptionId": "G7-RATIOPARTS:r12-D",
        "description": "Chose ₹ \\(3220\\)",
        "rootCause": "Ratio Parts Miscounted (Terms and Shares Mixed Up) — Added the discount to the price: \\(2800 + 420 = 3220\\).",
        "remediation": "A discount lowers the price, so \\(2800 − 420 = 2380\\)."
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
  title: "Ratio, Proportion and Percentages — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Writing, simplifying and comparing ratios, sharing in a ratio, the unitary method, direct proportion, rate and scale, percentages, percentage increase, decrease and the multiplier, and profit, loss, discount and simple interest — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter a ratio is written with a colon, like 3 : 2, a percentage with a % sign, like 15%, a fraction with a slash, like 3/4, and money in rupees, like ₹ 45. Multiplication is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
