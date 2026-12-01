// Ratio, Rate and Proportion — Grade 9, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-ratio-rate-proportion-level-4.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch5RatioRateProportionL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-5-ratio-rate-proportion";
const CHAPTER_NAME = "Ratio, Rate and Proportion";
const LEVEL = 4;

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
    "tier": "S",
    "question": "The ratios \\(6 : 5\\) and \\(54 : n\\) are equivalent. Find the value of \\(n\\).",
    "options": [
      {
        "text": "\\(59\\)",
        "correct": false,
        "feedback": "Chose \\(59\\). It adds \\(5\\) and \\(54\\). The second part must be multiplied by the same number as the first part."
      },
      {
        "text": "\\(324\\)",
        "correct": false,
        "feedback": "Chose \\(324\\). It multiplies \\(54\\) by \\(6\\). The first part \\(6\\) was multiplied by \\(9\\) to get \\(54\\), so \\(5\\) must be multiplied by \\(9\\)."
      },
      {
        "text": "\\(45\\)",
        "correct": true,
        "feedback": "Correct. The first part goes from \\(6\\) to \\(54\\), which is multiplying by \\(9\\). So \\(n = 5 × 9 = 45\\)."
      },
      {
        "text": "\\(53\\)",
        "correct": false,
        "feedback": "Chose \\(53\\). It adds \\(48\\) to \\(5\\), the same amount that was added to \\(6\\). Equivalent ratios are made by multiplying both parts, not by adding."
      }
    ],
    "retryHint": "Compare the known parts of the two ratios to find the scale factor. Multiply the other part of the first ratio by the same factor.",
    "backward": "Finding the multiplier between equivalent fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter equivalent ratios are used to find a missing side of a similar shape."
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Time",
    "tier": "S",
    "question": "How many hours are there in \\(2.5\\) days?",
    "options": [
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). It multiplies by \\(60\\). There are \\(24\\) hours in a day."
      },
      {
        "text": "\\(60\\)",
        "correct": true,
        "feedback": "Correct. There are \\(24\\) hours in a day, so \\(2.5\\) days is \\(2.5 × 24 = 60\\) hours."
      },
      {
        "text": "\\(17.5\\)",
        "correct": false,
        "feedback": "Chose \\(17.5\\). It multiplies by \\(7\\), the number of days in a week."
      },
      {
        "text": "\\(250\\)",
        "correct": false,
        "feedback": "Chose \\(250\\). It multiplies by \\(100\\). There are \\(24\\) hours in a day."
      }
    ],
    "retryHint": "There are \\(24\\) hours in a day. To change days into hours, multiply by \\(24\\). To change hours into days, divide by \\(24\\).",
    "backward": "Multiplying by \\(24\\) to change days to hours, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter the time axis of a distance-time graph is read in hours and minutes."
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "tier": "C",
    "question": "A pump delivers \\(45\\) litres of water every \\(5\\) minutes. How many minutes does it take to fill a \\(675\\)-litre tank?",
    "options": [
      {
        "text": "\\(75\\) minutes",
        "correct": true,
        "feedback": "Correct. The pump delivers \\(45 ÷ 5 = 9\\) litres each minute, so filling \\(675\\) litres takes \\(675 ÷ 9 = 75\\) minutes."
      },
      {
        "text": "\\(135\\) minutes",
        "correct": false,
        "feedback": "Chose \\(135\\) minutes. It divides \\(675\\) by \\(5\\), the minutes between deliveries, and ignores the \\(45\\) litres."
      },
      {
        "text": "\\(6075\\) minutes",
        "correct": false,
        "feedback": "Chose \\(6075\\) minutes. It multiplies \\(675\\) by the \\(9\\) litres delivered each minute instead of dividing."
      },
      {
        "text": "\\(90\\) minutes",
        "correct": false,
        "feedback": "Chose \\(90\\) minutes. It uses \\(6\\) minutes for each delivery instead of \\(5\\)."
      }
    ],
    "retryHint": "Work out the rate for one minute first, then use it. Keep the units the same all the way through.",
    "backward": "Multiplying a rate by an amount of time, from earlier years.",
    "forward": "In a later chapter the gradient of a straight line is its rise divided by its run, a rate of change."
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "tier": "C",
    "question": "\\(75\\) g of flour serves \\(3\\) people. How many people does \\(450\\) g of flour serve?",
    "options": [
      {
        "text": "\\(150\\) people",
        "correct": false,
        "feedback": "Chose \\(150\\) people. It divides \\(450\\) by \\(3\\)."
      },
      {
        "text": "\\(0.5\\) people",
        "correct": false,
        "feedback": "Chose \\(0.5\\) people. It uses inverse proportion. More food serves more people."
      },
      {
        "text": "\\(25\\) people",
        "correct": false,
        "feedback": "Chose \\(25\\) people. It is the amount for one person, not the number of people."
      },
      {
        "text": "\\(18\\) people",
        "correct": true,
        "feedback": "Correct. One person needs \\(75 ÷ 3 = 25\\) g, so \\(450\\) g serves \\(450 ÷ 25 = 18\\) people."
      }
    ],
    "retryHint": "Find the amount for one person. Then divide the food you have by that amount to see how many people it serves.",
    "backward": "Dividing by an amount for one, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter the inverse of a function undoes it, in the way that dividing undoes multiplying."
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "tier": "C",
    "question": "Convert \\(45\\) m/s to kilometres per hour.",
    "options": [
      {
        "text": "\\(270\\) km/h",
        "correct": false,
        "feedback": "Chose \\(270\\) km/h. It multiplies by \\(6\\). An hour is \\(3600\\) seconds and a kilometre is \\(1000\\) m."
      },
      {
        "text": "\\(162\\) km/h",
        "correct": true,
        "feedback": "Correct. In \\(1\\) hour there are \\(3600\\) seconds, so \\(45\\) m/s is \\(45 × 3600 = 162\\,000\\) m per hour, which is \\(162\\,000 ÷ 1000 = 162\\) km/h."
      },
      {
        "text": "\\(12.5\\) km/h",
        "correct": false,
        "feedback": "Chose \\(12.5\\) km/h. It divides by \\(3.6\\), which changes km/h into metres per second. Here the speed gets larger."
      },
      {
        "text": "\\(135\\) km/h",
        "correct": false,
        "feedback": "Chose \\(135\\) km/h. It multiplies by \\(3\\). An hour is \\(3600\\) seconds and a kilometre is \\(1000\\) m."
      }
    ],
    "retryHint": "To change km/h into m/s, multiply by \\(1000\\) for the metres and divide by \\(3600\\) for the seconds. To go the other way, do the opposite.",
    "backward": "Changing between hours and seconds, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter a formula is rearranged to find any one of its quantities."
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "tier": "S",
    "question": "\\(p \\propto \\frac{1}{\\sqrt{q}}\\). So \\(p = \\frac{180}{\\sqrt{q}}\\). Find \\(p\\) when \\(q = 4\\).",
    "options": [
      {
        "text": "\\(60\\)",
        "correct": false,
        "feedback": "Chose \\(60\\). It divides \\(180\\) by \\(3\\)."
      },
      {
        "text": "\\(90\\)",
        "correct": true,
        "feedback": "Correct. \\(p = 180 ÷ 2 = 90\\)."
      },
      {
        "text": "\\(360\\)",
        "correct": false,
        "feedback": "Chose \\(360\\). It multiplies \\(180\\) by \\(\\sqrt{4}\\). The equation divides."
      },
      {
        "text": "\\(45\\)",
        "correct": false,
        "feedback": "Chose \\(45\\). It divides \\(180\\) by \\(4\\), not by \\(\\sqrt{4}\\)."
      }
    ],
    "retryHint": "Substitute the given value. Do the power or the root first, then the multiplication or division.",
    "backward": "Powers and roots of whole numbers, from Chapter 1 (Ch1).",
    "forward": "In a later chapter a power such as \\(y = kx^{2}\\) or \\(y = kx^{3}\\) is drawn as a curve and read for values of \\(x\\) and \\(y\\)."
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "tier": "H",
    "question": "Lakshmi and Rahul share some money in the ratio \\(5 : 2\\). Lakshmi gets ₹\\(450\\) more than Rahul. How much does Lakshmi get?",
    "options": [
      {
        "text": "₹\\(90\\)",
        "correct": false,
        "feedback": "Chose ₹\\(90\\). It divides the difference by \\(5\\). The shares differ by \\(5 − 2 = 3\\) parts, so divide by \\(3\\)."
      },
      {
        "text": "₹\\(150\\)",
        "correct": false,
        "feedback": "Chose ₹\\(150\\). It is one part. The larger share is several parts."
      },
      {
        "text": "₹\\(300\\)",
        "correct": false,
        "feedback": "Chose ₹\\(300\\). It is the smaller share, which belongs to Rahul."
      },
      {
        "text": "₹\\(750\\)",
        "correct": true,
        "feedback": "Correct. The difference is \\(5 − 2 = 3\\) parts, and \\(3\\) parts is ₹\\(450\\). One part is ₹\\(450 ÷ 3 =\\) ₹\\(150\\), so Lakshmi gets \\(5 ×\\) ₹\\(150 =\\) ₹\\(750\\)."
      }
    ],
    "retryHint": "The difference between the shares is the difference between the two ratio numbers. Divide the given difference by that number to find one share.",
    "backward": "Finding the value of one part of a ratio, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter two unknowns with two conditions are found by solving simultaneous equations."
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Time",
    "tier": "C",
    "question": "Clocks in Doha are \\(2\\) hours \\(30\\) minutes behind clocks in Hyderabad. It is \\(17{:}30\\) in Hyderabad. What time is it in Doha?",
    "options": [
      {
        "text": "\\(17{:}30\\)",
        "correct": false,
        "feedback": "Chose \\(17{:}30\\). It leaves the time unchanged. The two places are in different time zones."
      },
      {
        "text": "\\(12{:}30\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}30\\). It applies the time difference twice."
      },
      {
        "text": "\\(15{:}30\\)",
        "correct": false,
        "feedback": "Chose \\(15{:}30\\). It uses only the \\(2\\) whole hours and ignores the \\(30\\) minutes."
      },
      {
        "text": "\\(15{:}00\\)",
        "correct": true,
        "feedback": "Correct. Doha is \\(2\\) hours \\(30\\) minutes behind Hyderabad, so subtract \\(2\\) hours \\(30\\) minutes: \\(17{:}30 − 2\\) hours \\(30\\) minutes = \\(15{:}00\\)."
      }
    ],
    "retryHint": "Decide first whether the other place is ahead of or behind Hyderabad. Ahead means later on the clock: add the difference. Behind means earlier: subtract.",
    "backward": "Adding and subtracting hours on a clock, from earlier years.",
    "forward": "In a later chapter a journey time read from a travel graph is combined with a start time to find an arrival time."
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "tier": "S",
    "question": "Select the ratio that is not equivalent to \\(21 : 6\\).",
    "options": [
      {
        "text": "\\(14 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(14 : 4\\). It is equivalent to \\(21 : 6\\): it is \\(7 : 2\\) multiplied by \\(2\\)."
      },
      {
        "text": "\\(35 : 10\\)",
        "correct": false,
        "feedback": "Chose \\(35 : 10\\). It is equivalent to \\(21 : 6\\): it is \\(7 : 2\\) multiplied by \\(5\\)."
      },
      {
        "text": "\\(42 : 11\\)",
        "correct": true,
        "feedback": "Correct. \\(21 : 6\\) simplifies to \\(7 : 2\\). \\(42 : 11\\) does not simplify to \\(7 : 2\\), so it is the one that is not equivalent."
      },
      {
        "text": "\\(28 : 8\\)",
        "correct": false,
        "feedback": "Chose \\(28 : 8\\). It is equivalent to \\(21 : 6\\): it is \\(7 : 2\\) multiplied by \\(4\\)."
      }
    ],
    "backward": "Testing equivalent fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter the ratio of matching lengths of two similar shapes is the scale factor."
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "tier": "S",
    "question": "A village has \\(3600\\) people living in an area of \\(8\\) km². What is its population density, in people per km²?",
    "options": [
      {
        "text": "\\(3600\\)",
        "correct": false,
        "feedback": "Chose \\(3600\\). It is the population. The question asks for the number of people for each km²."
      },
      {
        "text": "\\(28\\,800\\)",
        "correct": false,
        "feedback": "Chose \\(28\\,800\\). It multiplies the population by the area. Density is the population divided by the area."
      },
      {
        "text": "\\(450\\)",
        "correct": true,
        "feedback": "Correct. Population density = population ÷ area = \\(3600 ÷ 8 = 450\\) people per km²."
      },
      {
        "text": "\\(3592\\)",
        "correct": false,
        "feedback": "Chose \\(3592\\). It takes the area, \\(8\\), from the population instead of dividing."
      }
    ],
    "backward": "Dividing one measure by another to make a rate, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter frequency density is a frequency divided by a class width, a rate like population density."
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "tier": "C",
    "question": "A shopkeeper increases a price of ₹\\(48\\) in the ratio \\(7 : 4\\). What is the new price?",
    "options": [
      {
        "text": "₹\\(55\\)",
        "correct": false,
        "feedback": "Chose ₹\\(55\\). It adds \\(7\\) to \\(48\\). The amount is multiplied by \\(\\frac{7}{4}\\), not added to."
      },
      {
        "text": "₹\\(84\\)",
        "correct": true,
        "feedback": "Correct. The new amount is the old amount × \\(\\frac{7}{4}\\): \\(48 ÷ 4 × 7 = 84\\), so the new price is ₹\\(84\\)."
      },
      {
        "text": "₹\\(336\\)",
        "correct": false,
        "feedback": "Chose ₹\\(336\\). It multiplies by \\(7\\) but does not divide by \\(4\\)."
      },
      {
        "text": "₹\\(36\\)",
        "correct": false,
        "feedback": "Chose ₹\\(36\\). It is the change, not the new amount. The change must be added to \\(48\\)."
      }
    ],
    "backward": "Multiplying and dividing by the parts of a ratio, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in increasing or decreasing a quantity in a given ratio."
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Time",
    "tier": "S",
    "question": "Express \\(19{:}15\\) in \\(12\\)-hour time, using a.m. or p.m.",
    "options": [
      {
        "text": "\\(7{:}15\\) p.m.",
        "correct": true,
        "feedback": "Correct. \\(19{:}15\\) is after \\(12{:}00\\), so it is p.m. and the hour is \\(19 − 12 = 7\\). The time is \\(7{:}15\\) p.m."
      },
      {
        "text": "\\(8{:}15\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(8{:}15\\) p.m. It subtracts \\(11\\) hours instead of \\(12\\) hours."
      },
      {
        "text": "\\(6{:}15\\) p.m.",
        "correct": false,
        "feedback": "Chose \\(6{:}15\\) p.m. It subtracts \\(13\\) hours instead of \\(12\\) hours."
      },
      {
        "text": "\\(7{:}15\\) a.m.",
        "correct": false,
        "feedback": "Chose \\(7{:}15\\) a.m. It has the right numbers but the wrong half of the day. Times after \\(12{:}00\\) are p.m."
      }
    ],
    "backward": "Telling the time in hours and minutes, from earlier years.",
    "forward": "In a later chapter minutes are changed to hours before a speed or a rate of change is worked out from a graph."
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "tier": "H",
    "question": "Petrol costs ₹\\(90\\) per litre. A car uses \\(10\\) litres of petrol for every \\(100\\) km. What does the petrol cost for a journey of \\(120\\) km?",
    "options": [
      {
        "text": "₹\\(900\\)",
        "correct": false,
        "feedback": "Chose ₹\\(900\\). It is the cost for \\(100\\) km, not for \\(120\\) km."
      },
      {
        "text": "₹\\(1080\\)",
        "correct": true,
        "feedback": "Correct. The journey uses \\(10 × 120 ÷ 100 = 12\\) litres. The cost is \\(12 ×\\) ₹\\(90 =\\) ₹\\(1080\\)."
      },
      {
        "text": "₹\\(750\\)",
        "correct": false,
        "feedback": "Chose ₹\\(750\\). It divides \\(100\\) by \\(120\\) instead of dividing \\(120\\) by \\(100\\)."
      },
      {
        "text": "₹\\(108\\)",
        "correct": false,
        "feedback": "Chose ₹\\(108\\). It ignores the \\(10\\) litres used for every \\(100\\) km."
      }
    ],
    "backward": "Multiplying money by a quantity, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for a cost built from two rates."
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "tier": "C",
    "question": "At \\(72\\) km/h, Kavya drives for \\(45\\) minutes. What distance does Kavya drive?",
    "options": [
      {
        "text": "\\(54\\) km",
        "correct": true,
        "feedback": "Correct. \\(45\\) minutes is \\(\\frac{45}{60}\\) of an hour, so the distance is \\(72 × 45 ÷ 60 = 54\\) km."
      },
      {
        "text": "\\(32.4\\) km",
        "correct": false,
        "feedback": "Chose \\(32.4\\) km. It treats \\(45\\) minutes as \\(0.45\\) of an hour. An hour has \\(60\\) minutes."
      },
      {
        "text": "\\(96\\) km",
        "correct": false,
        "feedback": "Chose \\(96\\) km. It divides \\(72 × 60\\) by \\(45\\). Distance is speed times time, and the time is \\(\\frac{45}{60}\\) of an hour."
      },
      {
        "text": "\\(3240\\) km",
        "correct": false,
        "feedback": "Chose \\(3240\\) km. It multiplies \\(72\\) by \\(45\\) without changing minutes to hours."
      }
    ],
    "backward": "Multiplying a rate by an amount of time, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding a distance from a speed and a time in minutes."
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "tier": "S",
    "question": "Which statement shows that \\(y\\) is inversely proportional to \\(x\\)?",
    "options": [
      {
        "text": "\\(y \\propto \\frac{1}{x^{3}}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto \\frac{1}{x^{3}}\\). It says \\(y\\) is inversely proportional to the cube of \\(x\\), not inversely proportional to \\(x\\)."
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
        "text": "\\(y \\propto \\frac{1}{x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto \\frac{1}{x^{2}}\\). It says \\(y\\) is inversely proportional to the square of \\(x\\), not inversely proportional to \\(x\\)."
      }
    ],
    "backward": "Writing a word statement as a symbol statement, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for choosing the statement that matches a proportion in words."
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "tier": "T",
    "question": "A bus makes a journey in two parts: \\(120\\) km in \\(3\\) hours, then \\(60\\) km in \\(2\\) hours. What is its average speed over the whole journey?",
    "options": [
      {
        "text": "\\(24\\) km/h",
        "correct": false,
        "feedback": "Chose \\(24\\) km/h. It uses only the longer leg of the journey for the distance."
      },
      {
        "text": "\\(18\\) km/h",
        "correct": false,
        "feedback": "Chose \\(18\\) km/h. It divides half of the total distance by the total time."
      },
      {
        "text": "\\(36\\) km/h",
        "correct": true,
        "feedback": "Correct. The total distance is \\(120 + 60 = 180\\) km and the total time is \\(3 + 2 = 5\\) hours, so the average speed is \\(180 ÷ 5 = 36\\) km/h."
      },
      {
        "text": "\\(35\\) km/h",
        "correct": false,
        "feedback": "Chose \\(35\\) km/h. It is the mean of the two leg speeds, \\(40\\) km/h and \\(30\\) km/h. The average speed is the total distance divided by the total time."
      }
    ],
    "backward": "Adding distances and adding times, from earlier years.",
    "forward": "Later in this chapter the same skill returns in the average speed over two stages of a journey."
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "tier": "C",
    "question": "A machine produces \\(5\\) kilograms of flour every minute. How many kilograms of flour does it produce in \\(1\\) hour?",
    "options": [
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). It multiplies by \\(24\\), the number of hours in a day."
      },
      {
        "text": "\\(500\\)",
        "correct": false,
        "feedback": "Chose \\(500\\). It treats an hour as \\(100\\) minutes. There are \\(60\\) minutes in an hour."
      },
      {
        "text": "\\(300\\)",
        "correct": true,
        "feedback": "Correct. There are \\(60\\) minutes in \\(1\\) hour, so the number produced in \\(1\\) hour is \\(5 × 60 = 300\\)."
      },
      {
        "text": "\\(30\\)",
        "correct": false,
        "feedback": "Chose \\(30\\). It multiplies by \\(6\\). There are \\(60\\) minutes in an hour."
      }
    ],
    "backward": "Changing between units of length, mass and time, from Stage 9 (S9-Ch7).",
    "forward": "Later in this chapter the same skill returns in changing the units of a rate."
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "tier": "S",
    "question": "What happens to \\(y\\) when \\(x\\) is doubled, if \\(y\\) is inversely proportional to the square of \\(x\\)?",
    "options": [
      {
        "text": "\\(y\\) is divided by \\(4\\)",
        "correct": true,
        "feedback": "Correct. \\(y\\) is proportional to \\(\\frac{1}{x^{2}}\\), so doubling \\(x\\) divides \\(y\\) by \\(2^{2} = 4\\)."
      },
      {
        "text": "\\(y\\) is divided by \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(y\\) is divided by \\(8\\). It cubes the factor. The factor is squared here."
      },
      {
        "text": "\\(y\\) is halved",
        "correct": false,
        "feedback": "Chose \\(y\\) is halved. It halves \\(y\\) only. The factor for \\(x\\) is squared, because \\(y\\) is inversely proportional to the square of \\(x\\)."
      },
      {
        "text": "\\(y\\) stays the same",
        "correct": false,
        "feedback": "Chose \\(y\\) stays the same. It says \\(y\\) does not change. In inverse proportion, \\(y\\) changes with \\(x\\)."
      }
    ],
    "backward": "Direct and inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter \\(y = kx\\) is drawn as a straight line through the origin with gradient \\(k\\)."
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "tier": "H",
    "question": "A group has boys and girls in the ratio \\(1 : 6\\). When \\(24\\) girls leave the group, the ratio of boys to girls becomes \\(1 : 3\\). How many boys are in the group?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). It is the number of girls at the start, not the number of boys."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). It is the number of girls left after \\(24\\) leave. The question asks for the number of boys."
      },
      {
        "text": "\\(32\\)",
        "correct": false,
        "feedback": "Chose \\(32\\). It adds the \\(24\\) girls that left to the boys. Only the girls change."
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. Let one part be \\(x\\). At the start there are \\(x\\) boys and \\(6x\\) girls. After \\(24\\) girls leave, \\(x : (6x − 24) = 1 : 3\\), so \\(3 × x = 1 × (6x − 24)\\), which gives \\(x = 8\\). The number of boys is \\(1 × 8 = 8\\)."
      }
    ],
    "backward": "Forming and solving a linear equation, from Stage 9 (S9-Ch4).",
    "forward": "In a later chapter two unknowns with two conditions are found by solving simultaneous equations."
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "tier": "T",
    "question": "\\(16\\) workers can harvest a field in \\(12\\) days. After \\(6\\) days, \\(4\\) of the workers leave. The rest carry on at the same rate. How many more days do they need to finish the job?",
    "options": [
      {
        "text": "\\(24\\) days",
        "correct": false,
        "feedback": "Chose \\(24\\) days. It divides the work left by \\(4\\), the number who left."
      },
      {
        "text": "\\(8\\) days",
        "correct": true,
        "feedback": "Correct. The work left is \\(16 × (12 − 6) = 96\\) worker-days. With \\(12\\) workers it takes \\(96 ÷ 12 = 8\\) more days."
      },
      {
        "text": "\\(6\\) days",
        "correct": false,
        "feedback": "Chose \\(6\\) days. It is the time left if nobody had left."
      },
      {
        "text": "\\(14\\) days",
        "correct": false,
        "feedback": "Chose \\(14\\) days. It includes the \\(6\\) days already worked. Only the extra days are needed."
      }
    ],
    "backward": "Inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in inverse proportion when the number of workers changes part-way."
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C4",
    "clusterName": "Time",
    "tier": "C",
    "question": "A coach tour begins at \\(08{:}55\\) and lasts \\(3\\) hours \\(50\\) minutes. When does it finish?",
    "options": [
      {
        "text": "\\(11{:}45\\)",
        "correct": false,
        "feedback": "Chose \\(11{:}45\\). It adds the hours but does not carry the extra hour from the minutes: \\(55 + 50 = 105\\), which is more than \\(60\\)."
      },
      {
        "text": "\\(12{:}45\\)",
        "correct": true,
        "feedback": "Correct. \\(08{:}55 + 3\\) hours is \\(11{:}55\\). Adding \\(50\\) minutes gives \\(12{:}45\\)."
      },
      {
        "text": "\\(11{:}55\\)",
        "correct": false,
        "feedback": "Chose \\(11{:}55\\). It ignores the \\(50\\) minutes."
      },
      {
        "text": "\\(12{:}05\\)",
        "correct": false,
        "feedback": "Chose \\(12{:}05\\). It carries at \\(100\\) minutes instead of \\(60\\): \\(55 + 50 = 105\\), which is not \\(1\\) hour \\(5\\) minutes."
      }
    ],
    "backward": "Adding hours and then minutes to a clock time, from earlier years.",
    "forward": "In a later chapter the time axis of a distance-time graph is read in hours and minutes."
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "tier": "S",
    "question": "At an exchange rate of ₹\\(1 = 1.6\\) Nepalese rupees, Chetan changes ₹\\(1875\\) into Nepalese rupees. How many Nepalese rupees does Chetan get?",
    "options": [
      {
        "text": "\\(3000\\)",
        "correct": true,
        "feedback": "Correct. ₹\\(1\\) buys \\(1.6\\) Nepalese rupees, so ₹\\(1875\\) buys \\(1875 × 1.6 = 3000\\) Nepalese rupees."
      },
      {
        "text": "\\(3750\\)",
        "correct": false,
        "feedback": "Chose \\(3750\\). It rounds the rate to \\(2\\) before multiplying."
      },
      {
        "text": "\\(1873.4\\)",
        "correct": false,
        "feedback": "Chose \\(1873.4\\). It takes the rate, \\(1.6\\), from the amount in rupees instead of multiplying by it."
      },
      {
        "text": "\\(6000\\)",
        "correct": false,
        "feedback": "Chose \\(6000\\). It multiplies by twice the rate, \\(3.2\\)."
      }
    ],
    "backward": "The unitary method, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a conversion graph is used to read money or units in the other currency or unit."
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "tier": "H",
    "question": "\\(m \\propto \\sqrt[3]{v}\\), and \\(m = 35\\) when \\(v = 125\\). What is the positive value of \\(v\\) when \\(m = 42\\)?",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). It squares \\(6\\) instead of cubing it."
      },
      {
        "text": "\\(150\\)",
        "correct": false,
        "feedback": "Chose \\(150\\). It ignores the power or root, treating the relationship as direct proportion with \\(v\\)."
      },
      {
        "text": "\\(216\\)",
        "correct": true,
        "feedback": "Correct. \\(m = k\\sqrt[3]{v}\\). When \\(v = 125\\), \\(35 = k × 5\\), so \\(k = 7\\). When \\(m = 42\\), \\(42 = 7 × \\sqrt[3]{v}\\), so \\(\\sqrt[3]{v} = 6\\), so \\(v = 6^{3} = 216\\)."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It multiplies \\(6\\) by \\(3\\) instead of cubing it."
      }
    ],
    "backward": "Square roots and cube roots of whole numbers, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same skill again for finding \\(x\\) from a proportion that involves a power or a root."
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C4",
    "clusterName": "Time",
    "tier": "T",
    "question": "How long does a night bus take if it leaves at \\(23{:}35\\) and arrives at \\(01{:}30\\) the next morning?",
    "options": [
      {
        "text": "\\(22\\) h \\(5\\) min",
        "correct": false,
        "feedback": "Chose \\(22\\) h \\(5\\) min. It subtracts \\(01{:}30\\) from \\(23{:}35\\). The journey goes past midnight, so the arrival is on the next day."
      },
      {
        "text": "\\(2\\) h \\(55\\) min",
        "correct": false,
        "feedback": "Chose \\(2\\) h \\(55\\) min. It does not borrow an hour: it takes \\(1\\) h \\(25\\) min to midnight, but the time to midnight is \\(0\\) h \\(25\\) min."
      },
      {
        "text": "\\(2\\) h \\(30\\) min",
        "correct": false,
        "feedback": "Chose \\(2\\) h \\(30\\) min. It counts from the start of the hour of departure, ignoring the minutes."
      },
      {
        "text": "\\(1\\) h \\(55\\) min",
        "correct": true,
        "feedback": "Correct. From \\(23{:}35\\) to midnight is \\(25\\) minutes, and from midnight to \\(01{:}30\\) is \\(90\\) minutes. The total is \\(115\\) minutes, which is \\(1\\) h \\(55\\) min."
      }
    ],
    "backward": "Adding two durations, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding how long there is between two times either side of midnight."
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "tier": "C",
    "question": "A shop charges ₹\\(30\\) for \\(6\\) envelopes. How much do \\(9\\) envelopes cost?",
    "options": [
      {
        "text": "₹\\(5\\)",
        "correct": false,
        "feedback": "Chose ₹\\(5\\). It is the cost of one. The cost of \\(9\\) is needed."
      },
      {
        "text": "₹\\(45\\)",
        "correct": true,
        "feedback": "Correct. One costs ₹\\(30 ÷ 6 =\\) ₹\\(5\\), so \\(9\\) cost \\(9 ×\\) ₹\\(5 =\\) ₹\\(45\\)."
      },
      {
        "text": "₹\\(33\\)",
        "correct": false,
        "feedback": "Chose ₹\\(33\\). It adds the \\(3\\) extra items to the cost. Cost is proportional to the number of items."
      },
      {
        "text": "₹\\(20\\)",
        "correct": false,
        "feedback": "Chose ₹\\(20\\). It uses inverse proportion. More items cost more."
      }
    ],
    "backward": "Dividing a total by a number of items, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding the value of one unit and then scaling it up."
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "tier": "T",
    "question": "\\(y \\propto \\frac{1}{x}\\). \\(x\\) is decreased by \\(75\\%\\). By what percentage does \\(y\\) increase?",
    "options": [
      {
        "text": "\\(300\\%\\)",
        "correct": true,
        "feedback": "Correct. \\(x\\) is multiplied by \\(0.25\\), so \\(y\\) is multiplied by \\(4\\) (the multiplier for \\(x\\) inverted). That is an increase of \\(300\\%\\)."
      },
      {
        "text": "\\(200\\%\\)",
        "correct": false,
        "feedback": "Chose \\(200\\%\\). It works out \\(75 ÷ 25 = 3\\) from the \\(75\\%\\) taken off and the \\(25\\%\\) that is left, so \\(y\\) becomes \\(3\\) times as big, an increase of \\(200\\%\\). The new \\(x\\) is \\(0.25\\) of the old \\(x\\), so \\(y\\) becomes \\(4\\) times as big, an increase of \\(300\\%\\)."
      },
      {
        "text": "\\(75\\%\\)",
        "correct": false,
        "feedback": "Chose \\(75\\%\\). It copies the percentage change in \\(x\\) to \\(y\\). The percentage change in \\(y\\) comes from the multiplier for \\(y\\), not from the percentage for \\(x\\)."
      },
      {
        "text": "\\(400\\%\\)",
        "correct": false,
        "feedback": "Chose \\(400\\%\\). It is the new value of \\(y\\) as a percentage of the old value. The increase is found by comparing it with \\(100\\%\\)."
      }
    ],
    "backward": "Percentage change as a multiplier, from Chapter 4 (Ch4).",
    "forward": "In a later chapter (Ch9) the graph of \\(y = \\frac{k}{x}\\) shows \\(y\\) getting larger as \\(x\\) gets smaller."
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "tier": "H",
    "question": "A journey of \\(320\\) km takes \\(8\\) hours. For the first \\(3\\) hours the speed is \\(30\\) km/h. What is the average speed for the rest of the journey?",
    "options": [
      {
        "text": "\\(64\\) km/h",
        "correct": false,
        "feedback": "Chose \\(64\\) km/h. It divides the whole distance by the time left. The distance already covered, \\(90\\) km, must be taken away first."
      },
      {
        "text": "\\(35\\) km/h",
        "correct": false,
        "feedback": "Chose \\(35\\) km/h. It is the mean of the first speed, \\(30\\) km/h, and the whole-journey average, \\(40\\) km/h. Speeds for different times cannot be combined by taking a mean."
      },
      {
        "text": "\\(40\\) km/h",
        "correct": false,
        "feedback": "Chose \\(40\\) km/h. It is the average speed for the whole journey, not for the rest of it."
      },
      {
        "text": "\\(46\\) km/h",
        "correct": true,
        "feedback": "Correct. The first part covers \\(30 × 3 = 90\\) km, leaving \\(320 − 90 = 230\\) km. The time left is \\(8 − 3 = 5\\) hours, so the speed is \\(230 ÷ 5 = 46\\) km/h."
      }
    ],
    "backward": "Total distance divided by total time, from earlier years.",
    "forward": "In a later chapter an average speed is read from a distance–time graph as total distance over total time."
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Time",
    "tier": "H",
    "question": "A flight leaves Hyderabad at \\(21{:}40\\) and lands in Doha at \\(23{:}05\\) local time. Doha time is \\(2\\) hours \\(30\\) minutes behind Hyderabad time. The flight lasts less than \\(12\\) hours. How long is the flight?",
    "options": [
      {
        "text": "\\(3\\) h \\(25\\) min",
        "correct": false,
        "feedback": "Chose \\(3\\) h \\(25\\) min. It uses only the \\(2\\) whole hours of the time difference and ignores the \\(30\\) minutes."
      },
      {
        "text": "\\(1\\) h \\(25\\) min",
        "correct": false,
        "feedback": "Chose \\(1\\) h \\(25\\) min. It finds the difference between the two local times, \\(21{:}40\\) and \\(23{:}05\\), without allowing for the time difference."
      },
      {
        "text": "\\(3\\) h \\(43\\) min",
        "correct": false,
        "feedback": "Chose \\(3\\) h \\(43\\) min. It treats \\(30\\) minutes as \\(30\\) hundredths of an hour."
      },
      {
        "text": "\\(3\\) h \\(55\\) min",
        "correct": true,
        "feedback": "Correct. \\(23{:}05\\) in Doha is \\(01{:}35\\) in Hyderabad. From \\(21{:}40\\) to \\(01{:}35\\) is \\(3\\) h \\(55\\) min."
      }
    ],
    "backward": "Adding and subtracting hours on a clock, from earlier years.",
    "forward": "In a later chapter an average speed is read from a distance–time graph as total distance over total time."
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Gopal drives for \\(25\\) minutes at \\(60\\) km/h. How far does Gopal drive?",
    "options": [
      {
        "text": "\\(144\\) km",
        "correct": false,
        "feedback": "Chose \\(144\\) km. It divides \\(60 × 60\\) by \\(25\\). Distance is speed times time, and the time is \\(\\frac{25}{60}\\) of an hour."
      },
      {
        "text": "\\(15\\) km",
        "correct": false,
        "feedback": "Chose \\(15\\) km. It treats \\(25\\) minutes as \\(0.25\\) of an hour. An hour has \\(60\\) minutes."
      },
      {
        "text": "\\(25\\) km",
        "correct": true,
        "feedback": "Correct. \\(25\\) minutes is \\(\\frac{25}{60}\\) of an hour, so the distance is \\(60 × 25 ÷ 60 = 25\\) km."
      },
      {
        "text": "\\(1500\\) km",
        "correct": false,
        "feedback": "Chose \\(1500\\) km. It multiplies \\(60\\) by \\(25\\) without changing minutes to hours."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a distance from a speed and a time in minutes.",
    "forward": "In a later chapter the area under a speed–time graph is a distance."
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "Given that \\(y \\propto x^{3}\\), and that \\(y = 448\\) when \\(x = 4\\), find the positive value of \\(x\\) when \\(y = 189\\).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": true,
        "feedback": "Correct. \\(y = kx^{3}\\). When \\(x = 4\\), \\(448 = k × 64\\), so \\(k = 7\\). When \\(y = 189\\), \\(189 = 7 × x^{3}\\), so \\(x^{3} = 27\\), so \\(x = \\sqrt[3]{27} = 3\\)."
      },
      {
        "text": "\\(81\\)",
        "correct": false,
        "feedback": "Chose \\(81\\). It multiplies \\(27\\) by \\(3\\) instead of taking a cube root."
      },
      {
        "text": "\\(27\\)",
        "correct": false,
        "feedback": "Chose \\(27\\). It finds \\(x^{3}\\) but does not go on to find \\(x\\)."
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). It is the constant of proportionality, not \\(x\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding \\(x\\) from a proportion that involves a power or a root.",
    "forward": "In a later chapter a power such as \\(y = kx^{2}\\) or \\(y = kx^{3}\\) is drawn as a curve and read for values of \\(x\\) and \\(y\\)."
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(6\\) erasers cost ₹\\(66\\). How much do \\(11\\) erasers cost?",
    "options": [
      {
        "text": "₹\\(121\\)",
        "correct": true,
        "feedback": "Correct. One costs ₹\\(66 ÷ 6 =\\) ₹\\(11\\), so \\(11\\) cost \\(11 ×\\) ₹\\(11 =\\) ₹\\(121\\)."
      },
      {
        "text": "₹\\(36\\)",
        "correct": false,
        "feedback": "Chose ₹\\(36\\). It uses inverse proportion. More items cost more."
      },
      {
        "text": "₹\\(11\\)",
        "correct": false,
        "feedback": "Chose ₹\\(11\\). It is the cost of one. The cost of \\(11\\) is needed."
      },
      {
        "text": "₹\\(726\\)",
        "correct": false,
        "feedback": "Chose ₹\\(726\\). It multiplies the cost of \\(6\\) by \\(11\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the value of one unit and then scaling it up.",
    "forward": "In a later chapter \\(y = kx\\) is drawn as a straight line through the origin with gradient \\(k\\)."
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "Leaving at \\(23{:}50\\), an overnight flight arrives at \\(05{:}05\\) the next morning. How long is the journey?",
    "options": [
      {
        "text": "\\(6\\) h \\(15\\) min",
        "correct": false,
        "feedback": "Chose \\(6\\) h \\(15\\) min. It does not borrow an hour: it takes \\(1\\) h \\(10\\) min to midnight, but the time to midnight is \\(0\\) h \\(10\\) min."
      },
      {
        "text": "\\(6\\) h \\(5\\) min",
        "correct": false,
        "feedback": "Chose \\(6\\) h \\(5\\) min. It counts from the start of the hour of departure, ignoring the minutes."
      },
      {
        "text": "\\(5\\) h \\(15\\) min",
        "correct": true,
        "feedback": "Correct. From \\(23{:}50\\) to midnight is \\(10\\) minutes, and from midnight to \\(05{:}05\\) is \\(305\\) minutes. The total is \\(315\\) minutes, which is \\(5\\) h \\(15\\) min."
      },
      {
        "text": "\\(18\\) h \\(45\\) min",
        "correct": false,
        "feedback": "Chose \\(18\\) h \\(45\\) min. It subtracts \\(05{:}05\\) from \\(23{:}50\\). The journey goes past midnight, so the arrival is on the next day."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long there is between two times either side of midnight.",
    "forward": "In a later chapter the difference between two times on a graph axis gives the time taken for one stage of a journey."
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "Which statement shows that \\(y\\) is inversely proportional to the square of \\(x\\)?",
    "options": [
      {
        "text": "\\(y \\propto \\frac{1}{\\sqrt{x}}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto \\frac{1}{\\sqrt{x}}\\). It says \\(y\\) is inversely proportional to the square root of \\(x\\), not inversely proportional to the square of \\(x\\)."
      },
      {
        "text": "\\(y \\propto \\frac{1}{x^{2}}\\)",
        "correct": true,
        "feedback": "Correct. \"inversely proportional to the square of \\(x\\)\" is written \\(y \\propto \\frac{1}{x^{2}}\\)."
      },
      {
        "text": "\\(y \\propto \\sqrt[3]{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto \\sqrt[3]{x}\\). It says \\(y\\) is directly proportional to the cube root of \\(x\\), not inversely proportional to the square of \\(x\\)."
      },
      {
        "text": "\\(y \\propto x^{2}\\)",
        "correct": false,
        "feedback": "Chose \\(y \\propto x^{2}\\). It says \\(y\\) is directly proportional to the square of \\(x\\), not inversely proportional to the square of \\(x\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the statement that matches a proportion in words.",
    "forward": "In a later chapter \\(y = \\frac{k}{x}\\) is drawn as a curve in two parts that gets close to the axes without touching them."
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "What is the average speed over the whole journey of a bus that covers \\(120\\) km in \\(1.5\\) hours and then \\(120\\) km in \\(2.5\\) hours?",
    "options": [
      {
        "text": "\\(60\\) km/h",
        "correct": true,
        "feedback": "Correct. The total distance is \\(120 + 120 = 240\\) km and the total time is \\(1.5 + 2.5 = 4\\) hours, so the average speed is \\(240 ÷ 4 = 60\\) km/h."
      },
      {
        "text": "\\(96\\) km/h",
        "correct": false,
        "feedback": "Chose \\(96\\) km/h. It divides the total distance by the longer time only."
      },
      {
        "text": "\\(64\\) km/h",
        "correct": false,
        "feedback": "Chose \\(64\\) km/h. It is the mean of the two leg speeds, \\(80\\) km/h and \\(48\\) km/h. The average speed is the total distance divided by the total time."
      },
      {
        "text": "\\(160\\) km/h",
        "correct": false,
        "feedback": "Chose \\(160\\) km/h. It divides the total distance by the shorter time only."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the average speed over two stages of a journey.",
    "forward": "In a later chapter a mean is a total divided by a number of values, the same method as an average speed."
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(10\\) workers can paint a school in \\(30\\) days. After \\(3\\) days, \\(4\\) of the workers leave. The rest carry on at the same rate. How many more days do they need to finish the job?",
    "options": [
      {
        "text": "\\(48\\) days",
        "correct": false,
        "feedback": "Chose \\(48\\) days. It includes the \\(3\\) days already worked. Only the extra days are needed."
      },
      {
        "text": "\\(67.5\\) days",
        "correct": false,
        "feedback": "Chose \\(67.5\\) days. It divides the work left by \\(4\\), the number who left."
      },
      {
        "text": "\\(27\\) days",
        "correct": false,
        "feedback": "Chose \\(27\\) days. It is the time left if nobody had left."
      },
      {
        "text": "\\(45\\) days",
        "correct": true,
        "feedback": "Correct. The work left is \\(10 × (30 − 3) = 270\\) worker-days. With \\(6\\) workers it takes \\(270 ÷ 6 = 45\\) more days."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for inverse proportion when the number of workers changes part-way.",
    "forward": "In a later chapter an unknown quantity in a ratio problem is found by forming and solving an equation."
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "A worker earns ₹\\(300\\) per hour. How much is this per minute?",
    "options": [
      {
        "text": "₹\\(5\\)",
        "correct": true,
        "feedback": "Correct. There are \\(60\\) minutes in \\(1\\) hour, so the pay per minute is ₹\\(300 ÷ 60 =\\) ₹\\(5\\)."
      },
      {
        "text": "₹\\(18\\,000\\)",
        "correct": false,
        "feedback": "Chose ₹\\(18\\,000\\). It multiplies by \\(60\\). A minute is shorter than an hour, so the amount per minute is smaller."
      },
      {
        "text": "₹\\(12.50\\)",
        "correct": false,
        "feedback": "Chose ₹\\(12.50\\). It divides by \\(24\\), the number of hours in a day."
      },
      {
        "text": "₹\\(3\\)",
        "correct": false,
        "feedback": "Chose ₹\\(3\\). It divides by \\(100\\). There are \\(60\\) minutes in an hour."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing the units of a rate.",
    "forward": "In a later chapter a conversion graph is used to read money or units in the other currency or unit."
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "The flour in a recipe has a mass of \\(48\\) g. The amount is increased in the ratio \\(5 : 4\\). What is the new mass of flour, in grams?",
    "options": [
      {
        "text": "\\(53\\) g",
        "correct": false,
        "feedback": "Chose \\(53\\) g. It adds \\(5\\) to \\(48\\). The amount is multiplied by \\(\\frac{5}{4}\\), not added to."
      },
      {
        "text": "\\(38.4\\) g",
        "correct": false,
        "feedback": "Chose \\(38.4\\) g. It uses the ratio the wrong way round. The old amount is multiplied by \\(\\frac{5}{4}\\), the first number over the second."
      },
      {
        "text": "\\(12\\) g",
        "correct": false,
        "feedback": "Chose \\(12\\) g. It is the change, not the new amount. The change must be added to \\(48\\)."
      },
      {
        "text": "\\(60\\) g",
        "correct": true,
        "feedback": "Correct. The new amount is the old amount × \\(\\frac{5}{4}\\): \\(48 ÷ 4 × 5 = 60\\) grams."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for increasing or decreasing a quantity in a given ratio.",
    "forward": "In a later chapter an enlargement is described by the ratio of an image length to the object length."
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "A car uses \\(10\\) litres of petrol for every \\(100\\) km. Petrol costs ₹\\(104\\) per litre. What is the cost of the petrol for a journey of \\(300\\) km?",
    "options": [
      {
        "text": "₹\\(1040\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1040\\). It is the cost for \\(100\\) km, not for \\(300\\) km."
      },
      {
        "text": "₹\\(312\\)",
        "correct": false,
        "feedback": "Chose ₹\\(312\\). It ignores the \\(10\\) litres used for every \\(100\\) km."
      },
      {
        "text": "₹\\(3120\\)",
        "correct": true,
        "feedback": "Correct. The journey uses \\(10 × 300 ÷ 100 = 30\\) litres. The cost is \\(30 ×\\) ₹\\(104 =\\) ₹\\(3120\\)."
      },
      {
        "text": "₹\\(30\\)",
        "correct": false,
        "feedback": "Chose ₹\\(30\\). It is the number of litres used, not the cost."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a cost built from two rates.",
    "forward": "In a later chapter a price per unit is the gradient of a straight-line graph of cost against quantity."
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
  title: "Ratio, Rate and Proportion — Speed & Strategy",
  subtitle: "Grade 9 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 18-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every ratio, rate and proportion cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 18 diagnostic questions are timed: you have 18 minutes for them, about a minute each on average, so strategy matters: one-step questions should take well under a minute and a long question can take two. The last two diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. Move quickly on the one-step questions. Slow down on traps, which look easy but hide a common pitfall: an average speed found by averaging the speeds, a time that crosses midnight, work that has already been done, or a percentage change that is copied from x to y. If a question is eating your time, mark it, move on, and come back. A wrong answer here shows which pitfalls still catch you, so it is useful information.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 18.</p>",
  timedSeconds: 1080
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
