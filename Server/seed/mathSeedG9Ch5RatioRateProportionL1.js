// Ratio, Rate and Proportion — Grade 9, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-ratio-rate-proportion-level-1.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch5RatioRateProportionL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-5-ratio-rate-proportion";
const CHAPTER_NAME = "Ratio, Rate and Proportion";
const LEVEL = 1;

const CLUSTER_NAMES = {
  "C1": "Ratio and sharing",
  "C2": "Rates, money and exchange",
  "C3": "Speed, density and compound measures",
  "C4": "Time",
  "C5": "Direct and inverse proportion in context",
  "C6": "Proportion with the proportional-to sign"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "Write the ratio \\(63 : 27\\) in its simplest form.",
    "options": [
      {
        "text": "\\(63 : 27\\)",
        "correct": false,
        "feedback": "Chose \\(63 : 27\\). It is the ratio in the question, not simplified at all."
      },
      {
        "text": "\\(21 : 9\\)",
        "correct": false,
        "feedback": "Chose \\(21 : 9\\). It divides both parts by \\(3\\) only. The parts still have a common factor of \\(3\\), so the ratio is not in its simplest form."
      },
      {
        "text": "\\(7 : 3\\)",
        "correct": true,
        "feedback": "Correct. The highest common factor of \\(63\\) and \\(27\\) is \\(9\\). \\(63 ÷ 9 = 7\\) and \\(27 ÷ 9 = 3\\), so the simplest form is \\(7 : 3\\)."
      },
      {
        "text": "\\(3 : 7\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 7\\). It has the two parts the wrong way round. The order of a ratio matters."
      }
    ],
    "retryHint": "Find a number that divides both parts exactly. Divide both parts by it, and repeat until no number above \\(1\\) divides both.",
    "backward": "Finding the highest common factor of numbers, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter equivalent ratios are used to find a missing side of a similar shape."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "How many minutes are there in \\(2\\) hours \\(45\\) minutes?",
    "options": [
      {
        "text": "\\(225\\)",
        "correct": false,
        "feedback": "Chose \\(225\\). It uses \\(3\\) hours instead of \\(2\\)."
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). It ignores the extra \\(45\\) minutes."
      },
      {
        "text": "\\(47\\)",
        "correct": false,
        "feedback": "Chose \\(47\\). It adds \\(2\\) and \\(45\\). The hours must be changed to minutes first."
      },
      {
        "text": "\\(165\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\) hours is \\(2 × 60 = 120\\) minutes, and adding \\(45\\) minutes gives \\(165\\) minutes."
      }
    ],
    "retryHint": "There are \\(60\\) minutes in an hour, not \\(100\\). Multiply the number of hours by \\(60\\), then add any extra minutes.",
    "backward": "Multiplying by \\(60\\) to change hours to minutes, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter a journey time read from a travel graph is combined with a start time to find an arrival time."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "Lata is paid ₹\\(4800\\) for working \\(6\\) days at \\(4\\) hours each day. How much is that per hour?",
    "options": [
      {
        "text": "₹\\(1200\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1200\\). It divides by the \\(4\\) hours in one day only. The total hours are \\(6 × 4\\)."
      },
      {
        "text": "₹\\(800\\)",
        "correct": false,
        "feedback": "Chose ₹\\(800\\). It is the pay for one day. The question asks for the pay per hour."
      },
      {
        "text": "₹\\(480\\)",
        "correct": false,
        "feedback": "Chose ₹\\(480\\). It divides by \\(6 + 4\\). The total number of hours is found by multiplying, \\(6 × 4\\)."
      },
      {
        "text": "₹\\(200\\)",
        "correct": true,
        "feedback": "Correct. Lata works \\(6 × 4 = 24\\) hours, so the pay per hour is ₹\\(4800 ÷ 24 =\\) ₹\\(200\\)."
      }
    ],
    "retryHint": "A rate says how much for one unit. Find the total number of units first, here the total hours. Then divide the total pay by that number.",
    "backward": "Finding a total from several equal amounts, from earlier years.",
    "forward": "Later in this chapter the same skill returns in finding a rate of pay per hour."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(3\\) mangoes cost ₹\\(78\\). How much do \\(11\\) mangoes cost?",
    "options": [
      {
        "text": "₹\\(858\\)",
        "correct": false,
        "feedback": "Chose ₹\\(858\\). It multiplies the cost of \\(3\\) by \\(11\\)."
      },
      {
        "text": "₹\\(86\\)",
        "correct": false,
        "feedback": "Chose ₹\\(86\\). It adds the \\(8\\) extra items to the cost. Cost is proportional to the number of items."
      },
      {
        "text": "₹\\(286\\)",
        "correct": true,
        "feedback": "Correct. One costs ₹\\(78 ÷ 3 =\\) ₹\\(26\\), so \\(11\\) cost \\(11 ×\\) ₹\\(26 =\\) ₹\\(286\\)."
      },
      {
        "text": "₹\\(26\\)",
        "correct": false,
        "feedback": "Chose ₹\\(26\\). It is the cost of one. The cost of \\(11\\) is needed."
      }
    ],
    "retryHint": "Find the cost of one first, by dividing the total by the number of items. Then multiply by the number you need.",
    "backward": "Dividing a total by a number of items, from earlier years.",
    "forward": "In a later chapter a price per unit is the gradient of a straight-line graph of cost against quantity."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "A car travels \\(90\\) km in \\(2\\) hours. What is its average speed?",
    "options": [
      {
        "text": "\\(30\\) km/h",
        "correct": false,
        "feedback": "Chose \\(30\\) km/h. It divides by \\(3\\), one hour more than the time taken."
      },
      {
        "text": "\\(22.5\\) km/h",
        "correct": false,
        "feedback": "Chose \\(22.5\\) km/h. It divides by twice the time."
      },
      {
        "text": "\\(180\\) km/h",
        "correct": false,
        "feedback": "Chose \\(180\\) km/h. It multiplies the distance by the time. Speed is distance divided by time."
      },
      {
        "text": "\\(45\\) km/h",
        "correct": true,
        "feedback": "Correct. Average speed = distance ÷ time = \\(90 ÷ 2 = 45\\) km/h."
      }
    ],
    "retryHint": "Speed is distance divided by time. Make sure the distance is in the unit the answer needs, and the time is in the right unit too.",
    "backward": "Distance and time in whole numbers of hours, from earlier years.",
    "forward": "In a later chapter an average speed is read from a distance–time graph as total distance over total time."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto x^{2}\\). So \\(y = 8x^{2}\\). Find \\(y\\) when \\(x = 6\\).",
    "options": [
      {
        "text": "\\(288\\)",
        "correct": true,
        "feedback": "Correct. \\(y = 8 × 36 = 288\\)."
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). It multiplies \\(8\\) by \\(6\\). The power \\(2\\) has been missed."
      },
      {
        "text": "\\(96\\)",
        "correct": false,
        "feedback": "Chose \\(96\\). It multiplies \\(8 × 6 × 2\\). \\(x^{2}\\) means \\(6 × 6\\), which is \\(36\\)."
      },
      {
        "text": "\\(2304\\)",
        "correct": false,
        "feedback": "Chose \\(2304\\). It raises \\(8 × 6\\) to the power \\(2\\). Only \\(x\\) has the power."
      }
    ],
    "retryHint": "Replace \\(x\\) by the given value of \\(x\\) first. Work out the power or root before you multiply or divide by the constant.",
    "backward": "Powers and roots of whole numbers, from Chapter 1 (Ch1).",
    "forward": "In a later chapter (Ch9) \\(y = kx^{2}\\) is drawn as a curve and read for values of \\(x\\) and \\(y\\)."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "Write \\(18{:}45\\) using the \\(12\\)-hour clock.",
    "options": [
      {
        "text": "\\(5{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}45\\) p.m. It subtracts \\(13\\) hours instead of \\(12\\) hours."
      },
      {
        "text": "\\(8{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}45\\) p.m. It subtracts \\(10\\) hours instead of \\(12\\) hours."
      },
      {
        "text": "\\(6{:}45\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}45\\) a.m. It has the right numbers but the wrong half of the day. Times after \\(12{:}00\\) are p.m."
      },
      {
        "text": "\\(6{:}45\\) p.m.",
        "correct": true,
        "feedback": "Correct. \\(18{:}45\\) is after \\(12{:}00\\), so it is p.m. and the hour is \\(18 − 12 = 6\\). The time is \\(6{:}45\\) p.m."
      }
    ],
    "retryHint": "On the \\(24\\)-hour clock, times after \\(12{:}00\\) are p.m. Take away \\(12\\) hours from the hour. Remember \\(00\\):xx and \\(12\\):xx are special cases.",
    "backward": "Telling the time in hours and minutes, from earlier years.",
    "forward": "In a later chapter minutes are changed to hours before a speed or a rate of change is worked out from a graph."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "A recipe for \\(3\\) people uses \\(180\\) ml of milk. How much milk is needed for \\(14\\) people?",
    "options": [
      {
        "text": "\\(660\\) ml",
        "correct": false,
        "feedback": "Chose \\(660\\) ml. It is the amount for only the \\(11\\) extra people."
      },
      {
        "text": "\\(191\\) ml",
        "correct": false,
        "feedback": "Chose \\(191\\) ml. It adds the \\(11\\) extra people to the amount. The amount is proportional to the number of people."
      },
      {
        "text": "\\(60\\) ml",
        "correct": false,
        "feedback": "Chose \\(60\\) ml. It is the amount for one person."
      },
      {
        "text": "\\(840\\) ml",
        "correct": true,
        "feedback": "Correct. One person needs \\(180 ÷ 3 = 60\\) ml, so \\(14\\) people need \\(14 × 60 = 840\\) ml."
      }
    ],
    "retryHint": "Find the amount for one person by dividing. Then multiply by the number of people you need.",
    "backward": "Finding the amount for one person, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter the gradient of a straight line is its rise divided by its run, a rate of change."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "Write \\(156\\) minutes in hours and minutes.",
    "options": [
      {
        "text": "\\(2\\) h \\(36\\) min",
        "correct": true,
        "feedback": "Correct. \\(156 ÷ 60\\) gives \\(2\\) hours with \\(156 − 120 = 36\\) minutes left over, so \\(156\\) minutes is \\(2\\) h \\(36\\) min."
      },
      {
        "text": "\\(1\\) h \\(56\\) min",
        "correct": false,
        "feedback": "Chose \\(1\\) h \\(56\\) min. It reads the hundreds digit of \\(156\\) as the hours. An hour has \\(60\\) minutes: \\(156 = 120 + 36\\), so it is \\(2\\) h \\(36\\) min."
      },
      {
        "text": "\\(3\\) h",
        "correct": false,
        "feedback": "Chose \\(3\\) h. It rounds up to \\(3\\) hours."
      },
      {
        "text": "\\(2\\) h \\(6\\) min",
        "correct": false,
        "feedback": "Chose \\(2\\) h \\(6\\) min. It reads \\(2.6\\) hours as \\(2\\) hours \\(6\\) minutes. The part after the decimal point is a fraction of an hour."
      }
    ],
    "backward": "Dividing by \\(60\\) and finding the remainder, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter minutes are changed to hours before a speed or a rate of change is worked out from a graph."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Uma cycles at \\(12\\) km/h for \\(45\\) minutes. How far does Uma cycle?",
    "options": [
      {
        "text": "\\(540\\) km",
        "correct": false,
        "feedback": "Chose \\(540\\) km. It multiplies \\(12\\) by \\(45\\) without changing minutes to hours."
      },
      {
        "text": "\\(5.4\\) km",
        "correct": false,
        "feedback": "Chose \\(5.4\\) km. It treats \\(45\\) minutes as \\(0.45\\) of an hour. An hour has \\(60\\) minutes."
      },
      {
        "text": "\\(9\\) km",
        "correct": true,
        "feedback": "Correct. \\(45\\) minutes is \\(\\frac{45}{60}\\) of an hour, so the distance is \\(12 × 45 ÷ 60 = 9\\) km."
      },
      {
        "text": "\\(16\\) km",
        "correct": false,
        "feedback": "Chose \\(16\\) km. It divides \\(12 × 60\\) by \\(45\\). Distance is speed times time, and the time is \\(\\frac{45}{60}\\) of an hour."
      }
    ],
    "backward": "Changing minutes to a fraction of an hour, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter speed is the gradient of a distance–time graph."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(11\\) envelopes cost ₹\\(88\\). How many envelopes can be bought for ₹\\(104\\)?",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It is the extra money, not the number of envelopes."
      },
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. One costs ₹\\(88 ÷ 11 =\\) ₹\\(8\\), so ₹\\(104\\) buys ₹\\(104 ÷\\) ₹\\(8 = 13\\) envelopes."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It is the price of one. The number that ₹\\(104\\) buys is needed."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). It adds the extra money to the number of envelopes."
      }
    ],
    "backward": "The unitary method, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in working back from a cost to a number of items."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "\\(750\\) g of tea leaves cost ₹\\(360\\). What is the price per kilogram?",
    "options": [
      {
        "text": "₹\\(480\\)",
        "correct": true,
        "feedback": "Correct. \\(750\\) g is \\(\\frac{750}{1000}\\) of a kilogram, so the price per kilogram is ₹\\(360 × 1000 ÷ 750 =\\) ₹\\(480\\)."
      },
      {
        "text": "₹\\(48\\)",
        "correct": false,
        "feedback": "Chose ₹\\(48\\). It is the price for \\(100\\) g, not for \\(1\\) kilogram."
      },
      {
        "text": "₹\\(240\\)",
        "correct": false,
        "feedback": "Chose ₹\\(240\\). It is the price for \\(500\\) g."
      },
      {
        "text": "₹\\(360\\)",
        "correct": false,
        "feedback": "Chose ₹\\(360\\). It is the price of \\(750\\) g, not the price of \\(1\\) kilogram."
      }
    ],
    "backward": "Finding the cost of one item from the cost of several, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter the gradient of a straight line is its rise divided by its run, a rate of change."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "In the equivalent ratios \\(3 : 5 = 6 : n\\), what is the value of \\(n\\)?",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It multiplies \\(6\\) by \\(5\\) instead of scaling the second part."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It multiplies \\(6\\) by \\(3\\). The first part \\(3\\) was multiplied by \\(2\\) to get \\(6\\), so \\(5\\) must be multiplied by \\(2\\)."
      },
      {
        "text": "\\(11\\)",
        "correct": false,
        "feedback": "Chose \\(11\\). It adds \\(5\\) and \\(6\\). The second part must be multiplied by the same number as the first part."
      },
      {
        "text": "\\(10\\)",
        "correct": true,
        "feedback": "Correct. The first part goes from \\(3\\) to \\(6\\), which is multiplying by \\(2\\). So \\(n = 5 × 2 = 10\\)."
      }
    ],
    "backward": "Equivalent ratios, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter you use the same skill again for finding the missing number in equivalent ratios."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto \\frac{1}{x}\\). So \\(y = \\frac{k}{x}\\). When \\(x = 12\\), \\(y = 3\\). What is the value of \\(k\\)?",
    "options": [
      {
        "text": "\\(0.25\\)",
        "correct": false,
        "feedback": "Chose \\(0.25\\). It divides \\(y\\) by \\(x\\). For an inverse relationship, \\(k = y × x\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 12\\) and \\(y = 3\\): \\(3 = \\frac{k}{12}\\), so \\(k = 3 × 12 = 36\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It is the value of \\(x\\), not \\(k\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It divides \\(x\\) by \\(y\\)."
      }
    ],
    "backward": "Multiplying whole numbers and decimals, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding the constant \\(k\\) in an inverse proportion."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "A bus uses \\(15\\) litres of fuel to travel \\(60\\) km. How many kilometres does it travel on \\(1\\) litre?",
    "options": [
      {
        "text": "\\(4\\)",
        "correct": true,
        "feedback": "Correct. On \\(1\\) litre it travels \\(60 ÷ 15 = 4\\) km."
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). It takes the \\(15\\) litres from the \\(60\\) km instead of dividing."
      },
      {
        "text": "\\(25\\)",
        "correct": false,
        "feedback": "Chose \\(25\\). It is the number of litres used for \\(100\\) km, not the distance for \\(1\\) litre."
      },
      {
        "text": "\\(3.75\\)",
        "correct": false,
        "feedback": "Chose \\(3.75\\). It counts the litres as \\(16\\), one more than the \\(15\\) litres used."
      }
    ],
    "backward": "The unitary method, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a formula is rearranged to find any one of its quantities."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto \\sqrt[3]{x}\\). When \\(x = 125\\), \\(y = 30\\). Find \\(y\\) when \\(x = 64\\).",
    "options": [
      {
        "text": "\\(24\\)",
        "correct": true,
        "feedback": "Correct. \\(y = k\\sqrt[3]{x}\\). When \\(x = 125\\), \\(30 = k × 5\\), so \\(k = 6\\). When \\(x = 64\\), \\(y = 6 × 4 = 24\\)."
      },
      {
        "text": "\\(15.36\\)",
        "correct": false,
        "feedback": "Chose \\(15.36\\). It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root."
      },
      {
        "text": "\\(384\\)",
        "correct": false,
        "feedback": "Chose \\(384\\). It multiplies the constant of proportionality, \\(6\\), by \\(x = 64\\), not by \\(\\sqrt[3]{x} = 4\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It is the constant of proportionality, not the value of \\(y\\)."
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the same skill returns in finding \\(y\\) from a proportion statement and one pair of values."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "Harsh and Nikhil share ₹\\(240\\) in the ratio \\(5 : 3\\). How much does Nikhil get?",
    "options": [
      {
        "text": "₹\\(80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(80\\). It divides ₹\\(240\\) by \\(3\\) only. First find one part by dividing by all \\(8\\) parts."
      },
      {
        "text": "₹\\(90\\)",
        "correct": true,
        "feedback": "Correct. There are \\(5 + 3 = 8\\) parts. One part is ₹\\(240 ÷ 8 =\\) ₹\\(30\\), so Nikhil gets \\(3 ×\\) ₹\\(30 =\\) ₹\\(90\\)."
      },
      {
        "text": "₹\\(30\\)",
        "correct": false,
        "feedback": "Chose ₹\\(30\\). It is the value of one part. It must be multiplied by the number of parts."
      },
      {
        "text": "₹\\(144\\)",
        "correct": false,
        "feedback": "Chose ₹\\(144\\). It multiplies ₹\\(240\\) by \\(3\\) and divides by \\(5\\). Each share is a fraction of the total with \\(8\\) parts."
      }
    ],
    "backward": "Sharing an amount in a ratio, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter (Chapter 19) the lengths of similar shapes are in the same ratio."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Farhan travels \\(18\\) km at an average speed of \\(24\\) km/h. How long does the journey take?",
    "options": [
      {
        "text": "\\(1\\) h",
        "correct": false,
        "feedback": "Chose \\(1\\) h. It rounds \\(0.75\\) hours up to \\(1\\) hour."
      },
      {
        "text": "\\(1\\) h \\(15\\) min",
        "correct": false,
        "feedback": "Chose \\(1\\) h \\(15\\) min. It reads \\(0.75\\) hours as \\(0\\) hours \\(75\\) minutes. The part after the decimal point is a fraction of an hour, not a number of minutes."
      },
      {
        "text": "\\(1\\) h \\(20\\) min",
        "correct": false,
        "feedback": "Chose \\(1\\) h \\(20\\) min. It divides the speed by the distance, \\(24 ÷ 18\\), instead of the distance by the speed."
      },
      {
        "text": "\\(45\\) min",
        "correct": true,
        "feedback": "Correct. Time = distance ÷ speed = \\(18 ÷ 24 = 0.75\\) hours, which is \\(45\\) min."
      }
    ],
    "backward": "Dividing a distance by a speed, from earlier years.",
    "forward": "Later in this chapter the same skill returns in finding a journey time from a distance and a speed."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "Write \\(11{:}25\\) p.m. using the \\(24\\)-hour clock.",
    "options": [
      {
        "text": "\\(23{:}25\\)",
        "correct": true,
        "feedback": "Correct. For p.m. times add \\(12\\) hours: \\(11 + 12 = 23\\). The time is \\(23{:}25\\)."
      },
      {
        "text": "\\(11{:}25\\)",
        "correct": false,
        "feedback": "Chose \\(11{:}25\\). It keeps the hour as it is. Afternoon times on the \\(24\\)-hour clock add \\(12\\) hours."
      },
      {
        "text": "\\(22{:}25\\)",
        "correct": false,
        "feedback": "Chose \\(22{:}25\\). It adds \\(11\\) hours instead of \\(12\\) hours."
      },
      {
        "text": "\\(21{:}25\\)",
        "correct": false,
        "feedback": "Chose \\(21{:}25\\). It adds \\(10\\) hours instead of \\(12\\) hours."
      }
    ],
    "backward": "Adding \\(12\\) hours to an afternoon time, from earlier years.",
    "forward": "Later in this chapter the same skill returns in writing a \\(12\\)-hour time on the \\(24\\)-hour clock."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "Which of these pairs is in direct proportion?",
    "options": [
      {
        "text": "The distance travelled and the time taken, at a constant speed",
        "correct": true,
        "feedback": "Correct. In direct proportion, doubling one quantity doubles the other. This happens with the distance travelled and the time taken, at a constant speed."
      },
      {
        "text": "The number of runs a batter scores and the number of fielders on the ground",
        "correct": false,
        "feedback": "Chose “The number of runs a batter scores and the number of fielders on the ground”. It is in neither direct nor inverse proportion: the number of fielders does not change with the runs scored."
      },
      {
        "text": "The age of a person and the person’s mass",
        "correct": false,
        "feedback": "Chose “The age of a person and the person’s mass”. It is in neither direct nor inverse proportion: mass is not a fixed multiple of age, and it does not fall as age rises."
      },
      {
        "text": "The number of pumps emptying a pool and the time taken",
        "correct": false,
        "feedback": "Chose “The number of pumps emptying a pool and the time taken”. It is in inverse proportion: when one quantity doubles, the other is halved."
      }
    ],
    "backward": "Direct proportion, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a table of values is checked against a rule by testing whether \\(y ÷ x\\) or \\(x × y\\) stays constant."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "A piece of wood has a mass of \\(80\\) g and a volume of \\(100\\) cm³. What is its density?",
    "options": [
      {
        "text": "\\(8000\\) g/cm³",
        "correct": false,
        "feedback": "Chose \\(8000\\) g/cm³. It multiplies the mass by the volume. Density is mass divided by volume."
      },
      {
        "text": "\\(0.8\\) g/cm³",
        "correct": true,
        "feedback": "Correct. Density = mass ÷ volume = \\(80 ÷ 100 = 0.8\\) g/cm³."
      },
      {
        "text": "\\(0.08\\) g/cm³",
        "correct": false,
        "feedback": "Chose \\(0.08\\) g/cm³. It moves the decimal point one place to the left."
      },
      {
        "text": "\\(1.25\\) g/cm³",
        "correct": false,
        "feedback": "Chose \\(1.25\\) g/cm³. It divides the volume by the mass. Density is mass divided by volume."
      }
    ],
    "backward": "Dividing one measure by another to make a rate, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter the volume of a prism or cylinder is found so that a mass can be worked out from a density."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A train journey starts at \\(15{:}25\\) and finishes at \\(18{:}15\\). How long does it last?",
    "options": [
      {
        "text": "\\(3\\) h \\(10\\) min",
        "correct": false,
        "feedback": "Chose \\(3\\) h \\(10\\) min. It subtracts the minutes the wrong way round, \\(25 − 15 = 10\\), instead of borrowing an hour for \\(15 − 25\\)."
      },
      {
        "text": "\\(3\\) h \\(40\\) min",
        "correct": false,
        "feedback": "Chose \\(3\\) h \\(40\\) min. It adds the minutes \\(25\\) and \\(15\\)."
      },
      {
        "text": "\\(2\\) h \\(50\\) min",
        "correct": true,
        "feedback": "Correct. From \\(15{:}25\\) to \\(18{:}00\\) is \\(155\\) minutes, and then \\(15\\) more minutes gives \\(170\\) minutes, which is \\(2\\) h \\(50\\) min."
      },
      {
        "text": "\\(3\\) h",
        "correct": false,
        "feedback": "Chose \\(3\\) h. It ignores the minutes."
      }
    ],
    "backward": "Changing minutes to hours and minutes, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter a journey time read from a travel graph is combined with a start time to find an arrival time."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y\\) is inversely proportional to \\(x\\). Which statement shows this?",
    "options": [
      {
        "text": "\\(y \\propto \\frac{1}{x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto \\frac{1}{x^{2}}\\). It says \\(y\\) is inversely proportional to the square of \\(x\\), not inversely proportional to \\(x\\)."
      },
      {
        "text": "\\(y \\propto \\frac{1}{x}\\)",
        "correct": true,
        "feedback": "Correct. \"inversely proportional to \\(x\\)\" is written \\(y \\propto \\frac{1}{x}\\)."
      },
      {
        "text": "\\(y \\propto x\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto x\\). It says \\(y\\) is directly proportional to \\(x\\), not inversely proportional to \\(x\\)."
      },
      {
        "text": "\\(y \\propto x^{3}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto x^{3}\\). It says \\(y\\) is directly proportional to the cube of \\(x\\), not inversely proportional to \\(x\\)."
      }
    ],
    "backward": "Writing a word statement as a symbol statement, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for choosing the statement that matches a proportion in words."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "Simplify the ratio \\(\\frac{5}{6} : \\frac{1}{2}\\).",
    "options": [
      {
        "text": "\\(3 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 1\\). It uses the denominators only. The numerators change the size of each fraction and cannot be ignored."
      },
      {
        "text": "\\(10 : 6\\)",
        "correct": false,
        "feedback": "Chose \\(10 : 6\\). It multiplies both parts by \\(12\\), which gives an equivalent ratio, but it is not in its simplest form."
      },
      {
        "text": "\\(5 : 3\\)",
        "correct": true,
        "feedback": "Correct. Multiply both parts by \\(6\\), the lowest common multiple of \\(6\\) and \\(2\\): \\(\\frac{5}{6} × 6 = 5\\) and \\(\\frac{1}{2} × 6 = 3\\), so the ratio is \\(5 : 3\\)."
      },
      {
        "text": "\\(3 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 5\\). It has the two parts the wrong way round."
      }
    ],
    "backward": "Simplifying a ratio, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter an enlargement is described by the ratio of an image length to the object length."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(9\\) workers can dig a trench in \\(16\\) days. Working at the same rate, how many days will \\(4\\) workers take?",
    "options": [
      {
        "text": "\\(36\\) days",
        "correct": true,
        "feedback": "Correct. The job is \\(9 × 16 = 144\\) worker-days, so \\(4\\) workers take \\(144 ÷ 4 = 36\\) days."
      },
      {
        "text": "\\(144\\) days",
        "correct": false,
        "feedback": "Chose \\(144\\) days. It is the total number of worker-days, not the number of days."
      },
      {
        "text": "\\(64\\) days",
        "correct": false,
        "feedback": "Chose \\(64\\) days. It multiplies \\(16\\) by \\(4\\)."
      },
      {
        "text": "\\(21\\) days",
        "correct": false,
        "feedback": "Chose \\(21\\) days. It adds \\(5\\) to the \\(16\\) days because there are \\(5\\) fewer workers. Fewer workers need more days, but the change comes from multiplying, not adding."
      }
    ],
    "backward": "Multiplying to find a fixed total such as worker-days, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter you use the same skill again for inverse proportion in a real context."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "The exchange rate is \\(1\\) Thai baht = ₹\\(2.5\\). Sameer changes ₹\\(1500\\) into Thai baht. How many Thai baht does Sameer receive?",
    "options": [
      {
        "text": "\\(600\\)",
        "correct": true,
        "feedback": "Correct. Each Thai baht costs ₹\\(2.5\\), so the number of Thai baht is \\(1500 ÷ 2.5 = 600\\)."
      },
      {
        "text": "\\(3750\\)",
        "correct": false,
        "feedback": "Chose \\(3750\\). It multiplies by the rate. Each Thai baht costs ₹\\(2.5\\), so the number of Thai baht is the amount in rupees divided by \\(2.5\\)."
      },
      {
        "text": "\\(1497.5\\)",
        "correct": false,
        "feedback": "Chose \\(1497.5\\). It takes the rate, \\(2.5\\), from the amount in rupees instead of dividing by it."
      },
      {
        "text": "\\(750\\)",
        "correct": false,
        "feedback": "Chose \\(750\\). It rounds the rate to \\(2\\) before dividing."
      }
    ],
    "backward": "Dividing an amount by the price of one unit, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a conversion graph is used to read money or units in the other currency or unit."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "A bag holds red and blue counters in the ratio \\(3 : 7\\). There are \\(9\\) red counters. How many blue counters are there?",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It is the value of one part, not the number of blue counters."
      },
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). It multiplies \\(9\\) by \\(7\\). One part is \\(9 ÷ 3\\), not \\(9\\)."
      },
      {
        "text": "\\(21\\)",
        "correct": true,
        "feedback": "Correct. \\(9\\) red counters is \\(3\\) parts, so one part is \\(9 ÷ 3 = 3\\). The blue counters are \\(7\\) parts: \\(7 × 3 = 21\\)."
      },
      {
        "text": "\\(13\\)",
        "correct": false,
        "feedback": "Chose \\(13\\). It adds \\(4\\), the difference between \\(3\\) and \\(7\\). A ratio is scaled by multiplying, not by adding or subtracting."
      }
    ],
    "backward": "Finding the value of one part of a ratio, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in finding one share when another share is known."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "The time in Tehran is \\(2\\) hours behind the time in Hyderabad. It is \\(5{:}45\\) p.m. in Hyderabad. What time is it in Tehran?",
    "options": [
      {
        "text": "\\(7{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}45\\) p.m. It adds the difference. Tehran is behind Hyderabad, so its time is earlier."
      },
      {
        "text": "\\(3{:}45\\) p.m.",
        "correct": true,
        "feedback": "Correct. Tehran is \\(2\\) hours behind Hyderabad, so subtract \\(2\\) hours: \\(5{:}45\\) p.m. − \\(2\\) hours = \\(3{:}45\\) p.m."
      },
      {
        "text": "\\(5{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(5{:}45\\) p.m. It leaves the time unchanged. The two places are in different time zones."
      },
      {
        "text": "\\(1{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(1{:}45\\) p.m. It applies the time difference twice."
      }
    ],
    "backward": "The \\(12\\)-hour and \\(24\\)-hour clock, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding the time in another time zone on the same day."
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Change \\(144\\) km/h into metres per second.",
    "options": [
      {
        "text": "\\(518.4\\) m/s",
        "correct": false,
        "feedback": "Chose \\(518.4\\) m/s. It multiplies by \\(3.6\\), which changes metres per second into km/h. Here the speed gets smaller."
      },
      {
        "text": "\\(24\\) m/s",
        "correct": false,
        "feedback": "Chose \\(24\\) m/s. It divides by \\(6\\). A kilometre is \\(1000\\) m and an hour is \\(3600\\) s."
      },
      {
        "text": "\\(40\\) m/s",
        "correct": true,
        "feedback": "Correct. \\(1\\) km/h is \\(1000\\) m in \\(3600\\) s, so \\(144\\) km/h = \\(144 × 1000 ÷ 3600 = 40\\) m/s."
      },
      {
        "text": "\\(48\\) m/s",
        "correct": false,
        "feedback": "Chose \\(48\\) m/s. It divides by \\(3\\). A kilometre is \\(1000\\) m and an hour is \\(3600\\) s."
      }
    ],
    "backward": "Changing between hours and seconds, from Stage 9 (S9-Ch7).",
    "forward": "Later in this chapter you use the same skill again for changing a speed between km/h and m/s."
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "Anita is paid ₹\\(90\\) for each hour of work. How much is Anita paid for working \\(8\\) hours \\(30\\) minutes?",
    "options": [
      {
        "text": "₹\\(747\\)",
        "correct": false,
        "feedback": "Chose ₹\\(747\\). It treats \\(30\\) minutes as \\(30\\) hundredths of an hour."
      },
      {
        "text": "₹\\(765\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\) hours \\(30\\) minutes is \\(8 × 60 + 30 = 510\\) minutes, which is \\(8.5\\) hours. The pay is ₹\\(90 × 8.5 =\\) ₹\\(765\\)."
      },
      {
        "text": "₹\\(720\\)",
        "correct": false,
        "feedback": "Chose ₹\\(720\\). It ignores the \\(30\\) minutes."
      },
      {
        "text": "₹\\(459\\)",
        "correct": false,
        "feedback": "Chose ₹\\(459\\). It divides by \\(100\\) instead of \\(60\\) when changing minutes to hours."
      }
    ],
    "backward": "Changing a time in hours and minutes into hours, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for using a rate and a time in hours and minutes to find a total."
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(A \\propto r^{2}\\). \\(A = 343\\) when \\(r = 7\\). Find A when \\(r = 9\\).",
    "options": [
      {
        "text": "\\(63\\)",
        "correct": false,
        "feedback": "Chose \\(63\\). It multiplies the constant of proportionality, \\(7\\), by \\(r = 9\\), not by \\(r^{2} = 81\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It is the constant of proportionality, not the value of A."
      },
      {
        "text": "\\(441\\)",
        "correct": false,
        "feedback": "Chose \\(441\\). It treats A as directly proportional to \\(r\\), ignoring the power or root."
      },
      {
        "text": "\\(567\\)",
        "correct": true,
        "feedback": "Correct. \\(A = kr^{2}\\). When \\(r = 7\\), \\(343 = k × 49\\), so \\(k = 7\\). When \\(r = 9\\), \\(A = 7 × 81 = 567\\)."
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter (Ch9) you draw the graph of a proportion and read values from it."
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(y\\) is directly proportional to \\(x\\). What happens to \\(y\\) when \\(x\\) is doubled?",
    "options": [
      {
        "text": "\\(y\\) is halved",
        "correct": false,
        "feedback": "Chose \\(y\\) is halved. It is what happens in inverse proportion. In direct proportion, \\(y\\) changes in the same way as \\(x\\)."
      },
      {
        "text": "\\(y\\) stays the same",
        "correct": false,
        "feedback": "Chose \\(y\\) stays the same. It says \\(y\\) does not change. In direct proportion, \\(y\\) changes with \\(x\\)."
      },
      {
        "text": "\\(y\\) is multiplied by \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(y\\) is multiplied by \\(4\\). It squares the factor. Doubling \\(x\\) only doubles \\(y\\)."
      },
      {
        "text": "\\(y\\) is doubled",
        "correct": true,
        "feedback": "Correct. In direct proportion, when \\(x\\) is doubled, \\(y\\) is doubled."
      }
    ],
    "backward": "Direct and inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter \\(y = \\frac{k}{x}\\) is drawn as a curve in two parts that gets close to the axes without touching them."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "Write \\(5{:}35\\) p.m. as a \\(24\\)-hour clock time.",
    "options": [
      {
        "text": "\\(15{:}35\\)",
        "correct": false,
        "feedback": "Chose \\(15{:}35\\). It adds \\(10\\) hours instead of \\(12\\) hours."
      },
      {
        "text": "\\(16{:}35\\)",
        "correct": false,
        "feedback": "Chose \\(16{:}35\\). It adds \\(11\\) hours instead of \\(12\\) hours."
      },
      {
        "text": "\\(17{:}35\\)",
        "correct": true,
        "feedback": "Correct. For p.m. times add \\(12\\) hours: \\(5 + 12 = 17\\). The time is \\(17{:}35\\)."
      },
      {
        "text": "\\(05{:}35\\)",
        "correct": false,
        "feedback": "Chose \\(05{:}35\\). It keeps the hour as it is. Afternoon times on the \\(24\\)-hour clock add \\(12\\) hours."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing a \\(12\\)-hour time on the \\(24\\)-hour clock.",
    "forward": "In a later chapter minutes are changed to hours before a speed or a rate of change is worked out from a graph."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "Isha works \\(6\\) days, \\(4\\) hours each day, and is paid ₹\\(1440\\). How much is that per hour?",
    "options": [
      {
        "text": "₹\\(360\\)",
        "correct": false,
        "feedback": "Chose ₹\\(360\\). It divides by the \\(4\\) hours in one day only. The total hours are \\(6 × 4\\)."
      },
      {
        "text": "₹\\(60\\)",
        "correct": true,
        "feedback": "Correct. Isha works \\(6 × 4 = 24\\) hours, so the pay per hour is ₹\\(1440 ÷ 24 =\\) ₹\\(60\\)."
      },
      {
        "text": "₹\\(240\\)",
        "correct": false,
        "feedback": "Chose ₹\\(240\\). It is the pay for one day. The question asks for the pay per hour."
      },
      {
        "text": "₹\\(144\\)",
        "correct": false,
        "feedback": "Chose ₹\\(144\\). It divides by \\(6 + 4\\). The total number of hours is found by multiplying, \\(6 × 4\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a rate of pay per hour.",
    "forward": "In a later chapter a price per unit is the gradient of a straight-line graph of cost against quantity."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Convert \\(90\\) km/h to metres per second.",
    "options": [
      {
        "text": "\\(15\\) m/s",
        "correct": false,
        "feedback": "Chose \\(15\\) m/s. It divides by \\(6\\). A kilometre is \\(1000\\) m and an hour is \\(3600\\) s."
      },
      {
        "text": "\\(25\\) m/s",
        "correct": true,
        "feedback": "Correct. \\(1\\) km/h is \\(1000\\) m in \\(3600\\) s, so \\(90\\) km/h = \\(90 × 1000 ÷ 3600 = 25\\) m/s."
      },
      {
        "text": "\\(324\\) m/s",
        "correct": false,
        "feedback": "Chose \\(324\\) m/s. It multiplies by \\(3.6\\), which changes metres per second into km/h. Here the speed gets smaller."
      },
      {
        "text": "\\(30\\) m/s",
        "correct": false,
        "feedback": "Chose \\(30\\) m/s. It divides by \\(3\\). A kilometre is \\(1000\\) m and an hour is \\(3600\\) s."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing a speed between km/h and m/s.",
    "forward": "In a later chapter a formula is rearranged to find any one of its quantities."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y\\) is inversely proportional to the square root of \\(x\\). Which statement shows this?",
    "options": [
      {
        "text": "\\(y \\propto \\frac{1}{\\sqrt{x}}\\)",
        "correct": true,
        "feedback": "Correct. \"inversely proportional to the square root of \\(x\\)\" is written \\(y \\propto \\frac{1}{\\sqrt{x}}\\)."
      },
      {
        "text": "\\(y \\propto \\sqrt{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto \\sqrt{x}\\). It says \\(y\\) is directly proportional to the square root of \\(x\\), not inversely proportional to the square root of \\(x\\)."
      },
      {
        "text": "\\(y \\propto \\frac{1}{x^{3}}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto \\frac{1}{x^{3}}\\). It says \\(y\\) is inversely proportional to the cube of \\(x\\), not inversely proportional to the square root of \\(x\\)."
      },
      {
        "text": "\\(y \\propto \\frac{1}{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto \\frac{1}{x}\\). It says \\(y\\) is inversely proportional to \\(x\\), not inversely proportional to the square root of \\(x\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the statement that matches a proportion in words.",
    "forward": "In a later chapter a proportion such as \\(y = kx^{2}\\) is written as a function \\(f(x) = kx^{2}\\)."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(5\\) samosas cost ₹\\(100\\). How many samosas can be bought for ₹\\(280\\)?",
    "options": [
      {
        "text": "\\(20\\)",
        "correct": false,
        "feedback": "Chose \\(20\\). It is the price of one. The number that ₹\\(280\\) buys is needed."
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). It divides ₹\\(280\\) by \\(5\\)."
      },
      {
        "text": "\\(180\\)",
        "correct": false,
        "feedback": "Chose \\(180\\). It is the extra money, not the number of samosas."
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. One costs ₹\\(100 ÷ 5 =\\) ₹\\(20\\), so ₹\\(280\\) buys ₹\\(280 ÷\\) ₹\\(20 = 14\\) samosas."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from a cost to a number of items.",
    "forward": "In a later chapter the inverse of a function undoes it, in the way that dividing undoes multiplying."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "\\(8 : 7 = n : 56\\). What is the value of \\(n\\)?",
    "options": [
      {
        "text": "\\(448\\)",
        "correct": false,
        "feedback": "Chose \\(448\\). It multiplies \\(8\\) by \\(56\\) instead of scaling the first part."
      },
      {
        "text": "\\(64\\)",
        "correct": true,
        "feedback": "Correct. The second part goes from \\(7\\) to \\(56\\), which is multiplying by \\(8\\). So \\(n = 8 × 8 = 64\\)."
      },
      {
        "text": "\\(392\\)",
        "correct": false,
        "feedback": "Chose \\(392\\). It multiplies \\(56\\) by \\(7\\). The second part \\(7\\) was multiplied by \\(8\\) to get \\(56\\), so the first part \\(8\\) must also be multiplied by \\(8\\)."
      },
      {
        "text": "\\(57\\)",
        "correct": false,
        "feedback": "Chose \\(57\\). It adds \\(49\\) to \\(8\\), the same amount that was added to \\(7\\). Equivalent ratios are made by multiplying both parts, not by adding."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing number in equivalent ratios.",
    "forward": "In a later chapter an unknown quantity in a ratio problem is found by forming and solving an equation."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A meeting starts at \\(12{:}45\\) p.m. in Hyderabad. Tehran time is \\(2\\) hours behind Hyderabad time. At what time does it start in Tehran?",
    "options": [
      {
        "text": "\\(12{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(12{:}45\\) p.m. It leaves the time unchanged. The two places are in different time zones."
      },
      {
        "text": "\\(10{:}45\\) a.m.",
        "correct": true,
        "feedback": "Correct. Tehran is \\(2\\) hours behind Hyderabad, so subtract \\(2\\) hours: \\(12{:}45\\) p.m. − \\(2\\) hours = \\(10{:}45\\) a.m."
      },
      {
        "text": "\\(2{:}45\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(2{:}45\\) p.m. It adds the difference. Tehran is behind Hyderabad, so its time is earlier."
      },
      {
        "text": "\\(8{:}45\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}45\\) a.m. It applies the time difference twice."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the time in another time zone on the same day.",
    "forward": "In a later chapter a journey time read from a travel graph is combined with a start time to find an arrival time."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(9\\) workers can pack an order in \\(10\\) days. Working at the same rate, how many days will \\(5\\) workers take?",
    "options": [
      {
        "text": "\\(14\\) days",
        "correct": false,
        "feedback": "Chose \\(14\\) days. It changes the \\(10\\) days by the same amount as the number of workers."
      },
      {
        "text": "\\(90\\) days",
        "correct": false,
        "feedback": "Chose \\(90\\) days. It is the total number of worker-days, not the number of days."
      },
      {
        "text": "\\(18\\) days",
        "correct": true,
        "feedback": "Correct. The job is \\(9 × 10 = 90\\) worker-days, so \\(5\\) workers take \\(90 ÷ 5 = 18\\) days."
      },
      {
        "text": "\\(10\\) days",
        "correct": false,
        "feedback": "Chose \\(10\\) days. It is the time for the original team."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for inverse proportion in a real context.",
    "forward": "In a later chapter a proportion such as \\(y = kx^{2}\\) is written as a function \\(f(x) = kx^{2}\\)."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "Suresh earns ₹\\(90\\) for each hour of work. How much does Suresh earn for working \\(2\\) hours \\(30\\) minutes?",
    "options": [
      {
        "text": "₹\\(225\\)",
        "correct": true,
        "feedback": "Correct. \\(2\\) hours \\(30\\) minutes is \\(2 × 60 + 30 = 150\\) minutes, which is \\(2.5\\) hours. The pay is ₹\\(90 × 2.5 =\\) ₹\\(225\\)."
      },
      {
        "text": "₹\\(207\\)",
        "correct": false,
        "feedback": "Chose ₹\\(207\\). It treats \\(30\\) minutes as \\(30\\) hundredths of an hour."
      },
      {
        "text": "₹\\(180\\)",
        "correct": false,
        "feedback": "Chose ₹\\(180\\). It ignores the \\(30\\) minutes."
      },
      {
        "text": "₹\\(135\\)",
        "correct": false,
        "feedback": "Chose ₹\\(135\\). It divides by \\(100\\) instead of \\(60\\) when changing minutes to hours."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for using a rate and a time in hours and minutes to find a total.",
    "forward": "In a later chapter the gradient of a straight line is its rise divided by its run, a rate of change."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto \\frac{1}{x^{2}}\\), so \\(y = \\frac{k}{x^{2}}\\). Given \\(y = 27\\) when \\(x = 4\\), what is the value of \\(k\\)?",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It is \\(x^{2}\\), not \\(k\\)."
      },
      {
        "text": "\\(216\\)",
        "correct": false,
        "feedback": "Chose \\(216\\). It multiplies \\(y\\) by \\(4 × 2\\). \\(x^{2}\\) means \\(4\\) multiplied by itself, not \\(4 × 2\\)."
      },
      {
        "text": "\\(108\\)",
        "correct": false,
        "feedback": "Chose \\(108\\). It multiplies \\(y\\) by \\(x\\). The equation has \\(x^{2}\\), which is \\(16\\)."
      },
      {
        "text": "\\(432\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 4\\) and \\(y = 27\\): \\(27 = \\frac{k}{16}\\), so \\(k = 27 × 16 = 432\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the constant \\(k\\) in an inverse proportion.",
    "forward": "In a later chapter (Ch9) the graph of \\(y = \\frac{k}{x}\\) is drawn as a curve."
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "At an average speed of \\(12\\) km/h, Gita travels \\(30\\) km. How long does the journey take?",
    "options": [
      {
        "text": "\\(4\\) h \\(10\\) min",
        "correct": false,
        "feedback": "Chose \\(4\\) h \\(10\\) min. It treats \\(2.5\\) hours as \\(250\\) minutes."
      },
      {
        "text": "\\(2\\) h \\(50\\) min",
        "correct": false,
        "feedback": "Chose \\(2\\) h \\(50\\) min. It reads \\(2.5\\) hours as \\(2\\) hours \\(50\\) minutes. The part after the decimal point is a fraction of an hour, not a number of minutes."
      },
      {
        "text": "\\(2\\) h \\(30\\) min",
        "correct": true,
        "feedback": "Correct. Time = distance ÷ speed = \\(30 ÷ 12 = 2.5\\) hours, which is \\(2\\) h \\(30\\) min."
      },
      {
        "text": "\\(3\\) h",
        "correct": false,
        "feedback": "Chose \\(3\\) h. It rounds \\(2.5\\) hours up to \\(3\\) hours."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a journey time from a distance and a speed.",
    "forward": "In a later chapter minutes are changed to hours before a speed or a rate of change is worked out from a graph."
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "A bag holds red and blue counters in the ratio \\(7 : 4\\). The number of red counters is \\(56\\). How many blue counters are there?",
    "options": [
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). It subtracts \\(3\\), the difference between \\(7\\) and \\(4\\). A ratio is scaled by multiplying, not by adding or subtracting."
      },
      {
        "text": "\\(98\\)",
        "correct": false,
        "feedback": "Chose \\(98\\). It multiplies by the ratio the wrong way round. The blue counters have \\(4\\) parts, so multiply by \\(4 ÷ 7\\)."
      },
      {
        "text": "\\(32\\)",
        "correct": true,
        "feedback": "Correct. \\(56\\) red counters is \\(7\\) parts, so one part is \\(56 ÷ 7 = 8\\). The blue counters are \\(4\\) parts: \\(4 × 8 = 32\\)."
      },
      {
        "text": "\\(224\\)",
        "correct": false,
        "feedback": "Chose \\(224\\). It multiplies \\(56\\) by \\(4\\). One part is \\(56 ÷ 7\\), not \\(56\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding one share when another share is known.",
    "forward": "In a later chapter an unknown quantity in a ratio problem is found by forming and solving an equation."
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
  title: "Ratio, Rate and Proportion — Core Fluency",
  subtitle: "Grade 9 · Level 1 · Core Fluency",
  description: "Ratio and sharing, rates and exchange, speed and density, time, and direct and inverse proportion — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It is a check on how secure your skills already are with: ratios and sharing, rates and exchange rates, speed and density, time and the clock, direct and inverse proportion in everyday problems, and proportion written with the symbol ∝. No calculator is needed: the numbers are chosen so that the working fits on paper. For each question, ask yourself first what is being asked, and write the calculation before you choose. If a question feels awkward, that tells us exactly where to look next, so it is useful, not a failure.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
