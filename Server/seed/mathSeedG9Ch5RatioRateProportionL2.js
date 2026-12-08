// Ratio, Rate and Proportion — Grade 9, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-ratio-rate-proportion-level-2.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch5RatioRateProportionL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-5-ratio-rate-proportion";
const CHAPTER_NAME = "Ratio, Rate and Proportion";
const LEVEL = 2;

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
    "question": "Write the ratio \\(45 : 10\\) in the form \\(n : 1\\).",
    "options": [
      {
        "text": "\\(4.5 : 1\\)",
        "correct": true,
        "feedback": "Correct. Divide both parts by \\(10\\) so that the second part is \\(1\\): \\(45 ÷ 10 = 4.5\\). The ratio is \\(4.5 : 1\\)."
      },
      {
        "text": "\\(1 : 4.5\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 4.5\\). It has the \\(1\\) in the wrong place. The form \\(n : 1\\) has the \\(1\\) second.",
        "misconceptionId": "G9-OTHER:w1-B"
      },
      {
        "text": "\\(35 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(35 : 1\\). It subtracts \\(10\\) from \\(45\\). Making the second part \\(1\\) needs dividing by \\(10\\), not subtracting.",
        "misconceptionId": "G9-WRONGOP:w1-C"
      },
      {
        "text": "\\(45 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(45 : 1\\). It changes the second part to \\(1\\) but leaves the first part as \\(45\\). Both parts must be divided by \\(10\\).",
        "misconceptionId": "G9-RATIO:w1-D"
      }
    ],
    "retryHint": "To write a ratio as \\(1 : n\\), divide both parts by the first part. To write it as \\(n : 1\\), divide both parts by the second part.",
    "backward": "Dividing a number by a decimal or a whole number, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter an enlargement is described by the ratio of an image length to the object length.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:w1-B",
        "description": "Chose \\(1 : 4.5\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It has the \\(1\\) in the wrong place.",
        "remediation": "The form \\(n : 1\\) has the \\(1\\) second."
      },
      {
        "misconceptionId": "G9-WRONGOP:w1-C",
        "description": "Chose \\(35 : 1\\)",
        "rootCause": "Wrong Operation Substituted — It subtracts \\(10\\) from \\(45\\).",
        "remediation": "Making the second part \\(1\\) needs dividing by \\(10\\), not subtracting."
      },
      {
        "misconceptionId": "G9-RATIO:w1-D",
        "description": "Chose \\(45 : 1\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It changes the second part to \\(1\\) but leaves the first part as \\(45\\).",
        "remediation": "Both parts must be divided by \\(10\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "Write \\(3\\) hours \\(36\\) minutes as a number of hours, in decimal form.",
    "options": [
      {
        "text": "\\(3.36\\)",
        "correct": false,
        "feedback": "Chose \\(3.36\\). It writes the \\(36\\) minutes after the decimal point. \\(36\\) minutes is \\(\\frac{36}{60}\\) of an hour.",
        "misconceptionId": "G9-DECIMAL:w2-A"
      },
      {
        "text": "\\(3.6\\)",
        "correct": true,
        "feedback": "Correct. \\(36\\) minutes is \\(\\frac{36}{60} = 0.6\\) of an hour, so the time is \\(3 + 0.6 = 3.6\\) hours."
      },
      {
        "text": "\\(6.6\\)",
        "correct": false,
        "feedback": "Chose \\(6.6\\). It turns \\(36\\) minutes into \\(3.6\\) hours by moving the decimal point, then puts that with the \\(3\\) whole hours. The minutes must be divided by \\(60\\): \\(36\\) minutes is \\(0.6\\) hours.",
        "misconceptionId": "G9-DECIMAL:w2-C"
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). It adds \\(3\\) and \\(36\\).",
        "misconceptionId": "G9-WRONGOP:w2-D"
      }
    ],
    "retryHint": "Divide the minutes by \\(60\\) to get a fraction of an hour. Write that fraction as a decimal and add it to the whole hours.",
    "backward": "Changing minutes to a fraction of an hour, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter the gradient of a straight line is its rise divided by its run, a rate of change.",
    "misconceptions": [
      {
        "misconceptionId": "G9-DECIMAL:w2-A",
        "description": "Chose \\(3.36\\)",
        "rootCause": "Decimal Point Shift — It writes the \\(36\\) minutes after the decimal point.",
        "remediation": "\\(36\\) minutes is \\(\\frac{36}{60}\\) of an hour."
      },
      {
        "misconceptionId": "G9-DECIMAL:w2-C",
        "description": "Chose \\(6.6\\)",
        "rootCause": "Decimal Point Shift — It turns \\(36\\) minutes into \\(3.6\\) hours by moving the decimal point, then puts that with the \\(3\\) whole hours.",
        "remediation": "The minutes must be divided by \\(60\\): \\(36\\) minutes is \\(0.6\\) hours."
      },
      {
        "misconceptionId": "G9-WRONGOP:w2-D",
        "description": "Chose \\(39\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(3\\) and \\(36\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "Arjun changes ₹\\(600\\) and receives \\(25\\) UAE dirhams. How many rupees is \\(1\\) UAE dirham worth?",
    "options": [
      {
        "text": "₹\\(25\\)",
        "correct": false,
        "feedback": "Chose ₹\\(25\\). It gives the number of dirhams received. The question asks for the value of \\(1\\) dirham in rupees.",
        "misconceptionId": "G9-WRONGQ:w3-A"
      },
      {
        "text": "₹\\(240\\)",
        "correct": false,
        "feedback": "Chose ₹\\(240\\). It moves the decimal point one place to the right.",
        "misconceptionId": "G9-DECIMAL:w3-B"
      },
      {
        "text": "₹\\(24\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) UAE dirham is worth ₹\\(600 ÷ 25 =\\) ₹\\(24\\)."
      },
      {
        "text": "₹\\(150\\)",
        "correct": false,
        "feedback": "Chose ₹\\(150\\). It multiplies \\(600\\) by \\(25\\) and divides by \\(100\\).",
        "misconceptionId": "G9-WRONGOP:w3-D"
      }
    ],
    "retryHint": "To find the value of \\(1\\) unit of a currency, divide the other amount by the number of units of that currency. Check which currency the question asks you to find one of.",
    "backward": "Finding the value of one unit by dividing, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a conversion such as rupees to another currency is drawn as a straight line through the origin.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w3-A",
        "description": "Chose ₹\\(25\\)",
        "rootCause": "Wrong Value Reported — It gives the number of dirhams received.",
        "remediation": "The question asks for the value of \\(1\\) dirham in rupees."
      },
      {
        "misconceptionId": "G9-DECIMAL:w3-B",
        "description": "Chose ₹\\(240\\)",
        "rootCause": "Decimal Point Shift — It moves the decimal point one place to the right.",
        "remediation": "Line digits up by place value; multiplying by 100 moves digits two places."
      },
      {
        "misconceptionId": "G9-WRONGOP:w3-D",
        "description": "Chose ₹\\(150\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(600\\) by \\(25\\) and divides by \\(100\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "The cost of cloth is directly proportional to its length. Length (m): \\(4\\), \\(5\\), \\(12\\). Cost (₹): \\(480\\), \\(600\\), ?. Find the missing value.",
    "options": [
      {
        "text": "₹\\(1440\\)",
        "correct": true,
        "feedback": "Correct. One unit gives \\(480 ÷ 4 = 120\\), so the missing value is \\(120 × 12 = 1440\\)."
      },
      {
        "text": "₹\\(607\\)",
        "correct": false,
        "feedback": "Chose ₹\\(607\\). It adds \\(7\\), the change in the first row. The second row changes by multiplying.",
        "misconceptionId": "G9-WRONGOP:w4-B"
      },
      {
        "text": "₹\\(720\\)",
        "correct": false,
        "feedback": "Chose ₹\\(720\\). It continues the cost going up in equal steps. The length values do not go up in equal steps.",
        "misconceptionId": "G9-OTHER:w4-C"
      },
      {
        "text": "₹\\(250\\)",
        "correct": false,
        "feedback": "Chose ₹\\(250\\). It uses inverse proportion. A larger first-row value gives a larger second-row value.",
        "misconceptionId": "G9-PROPORTION:w4-D"
      }
    ],
    "retryHint": "Find what one unit gives in the second row. Then multiply that by the new first-row value.",
    "backward": "Finding the value of one unit, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter \\(y = kx\\) is drawn as a straight line through the origin with gradient \\(k\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w4-B",
        "description": "Chose ₹\\(607\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(7\\), the change in the first row.",
        "remediation": "The second row changes by multiplying."
      },
      {
        "misconceptionId": "G9-OTHER:w4-C",
        "description": "Chose ₹\\(720\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It continues the cost going up in equal steps.",
        "remediation": "The length values do not go up in equal steps."
      },
      {
        "misconceptionId": "G9-PROPORTION:w4-D",
        "description": "Chose ₹\\(250\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It uses inverse proportion.",
        "remediation": "A larger first-row value gives a larger second-row value."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Lead has a density of \\(11.3\\) g/cm³. What is the mass of \\(50\\) cm³ of this material?",
    "options": [
      {
        "text": "\\(576.3\\) g",
        "correct": false,
        "feedback": "Chose \\(576.3\\) g. It multiplies the density by \\(51\\) instead of \\(50\\).",
        "misconceptionId": "G9-RATE:w5-A"
      },
      {
        "text": "\\(565\\) g",
        "correct": true,
        "feedback": "Correct. Mass = density × volume = \\(11.3 × 50 = 565\\) g."
      },
      {
        "text": "\\(553.7\\) g",
        "correct": false,
        "feedback": "Chose \\(553.7\\) g. It multiplies the density by \\(49\\) instead of \\(50\\).",
        "misconceptionId": "G9-RATE:w5-C"
      },
      {
        "text": "\\(615\\) g",
        "correct": false,
        "feedback": "Chose \\(615\\) g. It uses \\(12.3\\) instead of \\(11.3\\) as the density.",
        "misconceptionId": "G9-RATE:w5-D"
      }
    ],
    "retryHint": "Density = mass ÷ volume, so mass = density × volume. Check that the volume is in the same unit as the density.",
    "backward": "Volume in cm³, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter capacity in litres is linked to volume in cm³ and m³.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:w5-A",
        "description": "Chose \\(576.3\\) g",
        "rootCause": "Rate Misread (Speed, Density, Average) — It multiplies the density by \\(51\\) instead of \\(50\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:w5-C",
        "description": "Chose \\(553.7\\) g",
        "rootCause": "Rate Misread (Speed, Density, Average) — It multiplies the density by \\(49\\) instead of \\(50\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:w5-D",
        "description": "Chose \\(615\\) g",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses \\(12.3\\) instead of \\(11.3\\) as the density.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "Suppose \\(y \\propto \\frac{1}{x^{2}}\\), so \\(y = \\frac{k}{x^{2}}\\). When \\(x = 4\\), \\(y = 9\\). Find \\(k\\).",
    "options": [
      {
        "text": "\\(144\\)",
        "correct": true,
        "feedback": "Correct. Substitute \\(x = 4\\) and \\(y = 9\\): \\(9 = \\frac{k}{16}\\), so \\(k = 9 × 16 = 144\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). It multiplies \\(y\\) by \\(x\\). The equation has \\(x^{2}\\), which is \\(16\\).",
        "misconceptionId": "G9-WRONGOP:w6-B"
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). It multiplies \\(y\\) by \\(4 × 2\\). \\(x^{2}\\) means \\(4\\) multiplied by itself, not \\(4 × 2\\).",
        "misconceptionId": "G9-WRONGOP:w6-C"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It is \\(x^{2}\\), not \\(k\\).",
        "misconceptionId": "G9-OTHER:w6-D"
      }
    ],
    "retryHint": "Write the equation with \\(k\\), such as \\(y = \\frac{k}{x^{2}}\\). Put the given \\(x\\) and \\(y\\) into it, work out the power, then multiply \\(y\\) by that number to get \\(k\\).",
    "backward": "Multiplying whole numbers and decimals, from earlier years.",
    "forward": "In a later chapter \\(y = \\frac{k}{x}\\) is drawn as a curve in two parts that gets close to the axes without touching them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w6-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(y\\) by \\(x\\).",
        "remediation": "The equation has \\(x^{2}\\), which is \\(16\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:w6-C",
        "description": "Chose \\(72\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(y\\) by \\(4 × 2\\).",
        "remediation": "\\(x^{2}\\) means \\(4\\) multiplied by itself, not \\(4 × 2\\)."
      },
      {
        "misconceptionId": "G9-OTHER:w6-D",
        "description": "Chose \\(16\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It is \\(x^{2}\\), not \\(k\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "Express \\(12{:}40\\) p.m. in \\(24\\)-hour time.",
    "options": [
      {
        "text": "\\(13{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(13{:}40\\). It is a time in the afternoon one hour later. The hour just after noon is \\(12\\).",
        "misconceptionId": "G9-TIME:w7-A"
      },
      {
        "text": "\\(12{:}40\\)",
        "correct": true,
        "feedback": "Correct. \\(12{:}40\\) p.m. is just after noon, and the hour on the \\(24\\)-hour clock stays \\(12\\). The time is \\(12{:}40\\)."
      },
      {
        "text": "\\(00{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}40\\). It adds \\(12\\) hours to \\(12\\) and starts again, giving a time just after midnight. \\(12\\):xx p.m. is just after noon.",
        "misconceptionId": "G9-TIME:w7-C"
      },
      {
        "text": "\\(24{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(24{:}40\\). It adds \\(12\\) hours to \\(12\\). The hour just after noon is still \\(12\\) on the \\(24\\)-hour clock.",
        "misconceptionId": "G9-TIME:w7-D"
      }
    ],
    "retryHint": "For a p.m. time, add \\(12\\) to the hour. Remember that \\(12\\):xx p.m. stays \\(12\\):xx and \\(12\\):xx a.m. becomes \\(00\\):xx.",
    "backward": "Telling the time in hours and minutes, from earlier years.",
    "forward": "In a later chapter a journey time read from a travel graph is combined with a start time to find an arrival time.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:w7-A",
        "description": "Chose \\(13{:}40\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It is a time in the afternoon one hour later.",
        "remediation": "The hour just after noon is \\(12\\)."
      },
      {
        "misconceptionId": "G9-TIME:w7-C",
        "description": "Chose \\(00{:}40\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It adds \\(12\\) hours to \\(12\\) and starts again, giving a time just after midnight.",
        "remediation": "\\(12\\):xx p.m. is just after noon."
      },
      {
        "misconceptionId": "G9-TIME:w7-D",
        "description": "Chose \\(24{:}40\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It adds \\(12\\) hours to \\(12\\).",
        "remediation": "The hour just after noon is still \\(12\\) on the \\(24\\)-hour clock."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(6\\) taps can fill a tank in \\(36\\) minutes. How long will \\(9\\) taps take, all working at the same rate?",
    "options": [
      {
        "text": "\\(36\\) minutes",
        "correct": false,
        "feedback": "Chose \\(36\\) minutes. It is the time for \\(6\\) taps.",
        "misconceptionId": "G9-WRONGQ:w8-A"
      },
      {
        "text": "\\(4\\) minutes",
        "correct": false,
        "feedback": "Chose \\(4\\) minutes. It divides \\(36\\) by \\(9\\).",
        "misconceptionId": "G9-WRONGOP:w8-B"
      },
      {
        "text": "\\(216\\) minutes",
        "correct": false,
        "feedback": "Chose \\(216\\) minutes. It is the time for one tap.",
        "misconceptionId": "G9-WRONGQ:w8-C"
      },
      {
        "text": "\\(24\\) minutes",
        "correct": true,
        "feedback": "Correct. \\(6 × 36 = 216\\) minutes for one tap, so \\(9\\) taps take \\(216 ÷ 9 = 24\\) minutes."
      }
    ],
    "retryHint": "More of them working means less time, so this is not direct proportion. Find the time for one of them by multiplying, then divide by the new number.",
    "backward": "Inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in inverse proportion in a real context.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:w8-A",
        "description": "Chose \\(36\\) minutes",
        "rootCause": "Wrong Value Reported — It is the time for \\(6\\) taps.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-B",
        "description": "Chose \\(4\\) minutes",
        "rootCause": "Wrong Operation Substituted — It divides \\(36\\) by \\(9\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGQ:w8-C",
        "description": "Chose \\(216\\) minutes",
        "rootCause": "Wrong Value Reported — It is the time for one tap.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A train journey begins at \\(09{:}25\\) and ends at \\(10{:}05\\). How long is the journey?",
    "options": [
      {
        "text": "\\(40\\) min",
        "correct": true,
        "feedback": "Correct. From \\(09{:}25\\) to \\(10{:}00\\) is \\(35\\) minutes, and then \\(5\\) more minutes gives \\(40\\) minutes."
      },
      {
        "text": "\\(1\\) h",
        "correct": false,
        "feedback": "Chose \\(1\\) h. It ignores the minutes.",
        "misconceptionId": "G9-TIME:d1-B"
      },
      {
        "text": "\\(1\\) h \\(30\\) min",
        "correct": false,
        "feedback": "Chose \\(1\\) h \\(30\\) min. It adds the minutes \\(25\\) and \\(5\\).",
        "misconceptionId": "G9-TIME:d1-C"
      },
      {
        "text": "\\(1\\) h \\(20\\) min",
        "correct": false,
        "feedback": "Chose \\(1\\) h \\(20\\) min. It subtracts the minutes the wrong way round, \\(25 − 5 = 20\\), instead of borrowing an hour for \\(5 − 25\\).",
        "misconceptionId": "G9-ROUND:d1-D"
      }
    ],
    "backward": "Counting on to the next hour and then the minutes, from earlier years.",
    "forward": "Later in this chapter the same skill returns in finding how long there is between two times on the same day.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d1-B",
        "description": "Chose \\(1\\) h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It ignores the minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d1-C",
        "description": "Chose \\(1\\) h \\(30\\) min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It adds the minutes \\(25\\) and \\(5\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-ROUND:d1-D",
        "description": "Chose \\(1\\) h \\(20\\) min",
        "rootCause": "Rounding or Significant Figures Error — It subtracts the minutes the wrong way round, \\(25 − 5 = 20\\), instead of borrowing an hour for \\(5 − 25\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "Express \\(30\\) ml : \\(1.2\\) litres in its simplest form.",
    "options": [
      {
        "text": "\\(1 : 4\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 4\\). It changes litres to ml using \\(100\\) instead of \\(1000\\). There are \\(1000\\) ml in \\(1\\) litre.",
        "misconceptionId": "G9-UNITS:d2-A"
      },
      {
        "text": "\\(25 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(25 : 1\\). It writes the numbers \\(30\\) and \\(1.2\\) as a ratio and ignores the units. \\(1.2\\) litres is \\(1200\\) ml, so both parts must be in the same unit first.",
        "misconceptionId": "G9-RATIO:d2-B"
      },
      {
        "text": "\\(1 : 40\\)",
        "correct": true,
        "feedback": "Correct. Change \\(1.2\\) litres to ml: \\(1.2 × 1000 = 1200\\). The ratio is \\(30 : 1200\\), and dividing both parts by \\(30\\) gives \\(1 : 40\\)."
      },
      {
        "text": "\\(30 : 1200\\)",
        "correct": false,
        "feedback": "Chose \\(30 : 1200\\). It changes the units correctly but does not simplify. Both parts can be divided by \\(30\\).",
        "misconceptionId": "G9-CANCEL:d2-D"
      }
    ],
    "backward": "Changing between metric units, from Stage 9 (S9-Ch7).",
    "forward": "Later in this chapter the same skill returns in simplifying a ratio given in different units.",
    "misconceptions": [
      {
        "misconceptionId": "G9-UNITS:d2-A",
        "description": "Chose \\(1 : 4\\)",
        "rootCause": "Unit Conversion Error — It changes litres to ml using \\(100\\) instead of \\(1000\\).",
        "remediation": "There are \\(1000\\) ml in \\(1\\) litre."
      },
      {
        "misconceptionId": "G9-RATIO:d2-B",
        "description": "Chose \\(25 : 1\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It writes the numbers \\(30\\) and \\(1.2\\) as a ratio and ignores the units.",
        "remediation": "\\(1.2\\) litres is \\(1200\\) ml, so both parts must be in the same unit first."
      },
      {
        "misconceptionId": "G9-CANCEL:d2-D",
        "description": "Chose \\(30 : 1200\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It changes the units correctly but does not simplify.",
        "remediation": "Both parts can be divided by \\(30\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto \\frac{1}{\\sqrt{x}}\\). When \\(x = 25\\), \\(y = 12\\). Which equation connects \\(y\\) and \\(x\\)?",
    "options": [
      {
        "text": "\\(y = \\frac{12}{\\sqrt{x}}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{12}{\\sqrt{x}}\\). It uses \\(12\\), which is \\(y\\), as the constant of proportionality. The constant is found by substituting.",
        "misconceptionId": "G9-PROPORTION:d3-A"
      },
      {
        "text": "\\(y = \\frac{60}{\\sqrt{x}}\\)",
        "correct": true,
        "feedback": "Correct. The equation has the form \\(y = \\frac{k}{\\sqrt{x}}\\). Substituting \\(x = 25\\) and \\(y = 12\\) gives \\(k = 60\\), so the equation is \\(y = \\frac{60}{\\sqrt{x}}\\)."
      },
      {
        "text": "\\(y = \\frac{7500}{x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{7500}{x^{2}}\\). It fits \\(y = 12\\) when \\(x = 25\\) but has the form \\(y \\propto \\frac{1}{x^{2}}\\). The relationship is \\(y \\propto \\frac{1}{\\sqrt{x}}\\).",
        "misconceptionId": "G9-PROPORTION:d3-C"
      },
      {
        "text": "\\(y = \\frac{300}{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{300}{x}\\). It fits \\(y = 12\\) when \\(x = 25\\) but has the form \\(y \\propto \\frac{1}{x}\\). The relationship is \\(y \\propto \\frac{1}{\\sqrt{x}}\\).",
        "misconceptionId": "G9-PROPORTION:d3-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the same skill returns in writing the equation of a proportion from one pair of values.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:d3-A",
        "description": "Chose \\(y = \\frac{12}{\\sqrt{x}}\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It uses \\(12\\), which is \\(y\\), as the constant of proportionality.",
        "remediation": "The constant is found by substituting."
      },
      {
        "misconceptionId": "G9-PROPORTION:d3-C",
        "description": "Chose \\(y = \\frac{7500}{x^{2}}\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It fits \\(y = 12\\) when \\(x = 25\\) but has the form \\(y \\propto \\frac{1}{x^{2}}\\).",
        "remediation": "The relationship is \\(y \\propto \\frac{1}{\\sqrt{x}}\\)."
      },
      {
        "misconceptionId": "G9-PROPORTION:d3-D",
        "description": "Chose \\(y = \\frac{300}{x}\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It fits \\(y = 12\\) when \\(x = 25\\) but has the form \\(y \\propto \\frac{1}{x}\\).",
        "remediation": "The relationship is \\(y \\propto \\frac{1}{\\sqrt{x}}\\)."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "Look at four pairs of quantities. Which pair is in inverse proportion?",
    "options": [
      {
        "text": "The number of friends sharing a bill equally and the amount each pays",
        "correct": true,
        "feedback": "Correct. In inverse proportion, doubling one quantity halves the other. This happens with the number of friends sharing a bill equally and the amount each pays."
      },
      {
        "text": "The volume of petrol bought and the amount paid, at a fixed price per litre",
        "correct": false,
        "feedback": "Chose “The volume of petrol bought and the amount paid, at a fixed price per litre”. It is in direct proportion: when one quantity doubles, the other doubles too.",
        "misconceptionId": "G9-PROPORTION:d4-B"
      },
      {
        "text": "The cost of a taxi ride and the distance travelled, when there is a fixed starting charge",
        "correct": false,
        "feedback": "Chose “The cost of a taxi ride and the distance travelled, when there is a fixed starting charge”. It is in neither direct nor inverse proportion: the starting charge is paid even for no distance, so the cost is not a fixed multiple of the distance.",
        "misconceptionId": "G9-PROPORTION:d4-C"
      },
      {
        "text": "The height of a tree and its age",
        "correct": false,
        "feedback": "Chose “The height of a tree and its age”. It is in neither direct nor inverse proportion: a tree does not grow by a fixed multiple of its age, and it does not shrink as it ages.",
        "misconceptionId": "G9-PROPORTION:d4-D"
      }
    ],
    "backward": "Doubling one quantity halves the other, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a table of values is checked against a rule by testing whether \\(y ÷ x\\) or \\(x × y\\) stays constant.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:d4-B",
        "description": "Chose The volume of petrol bought and the amount paid, at a fixed price per litre",
        "rootCause": "Direct and Inverse Proportion Confused — At a fixed price per litre”.",
        "remediation": "It is in direct proportion: when one quantity doubles, the other doubles too."
      },
      {
        "misconceptionId": "G9-PROPORTION:d4-C",
        "description": "Chose The cost of a taxi ride and the distance travelled, when there is a fixed starting charge",
        "rootCause": "Direct and Inverse Proportion Confused — When there is a fixed starting charge”.",
        "remediation": "It is in neither direct nor inverse proportion: the starting charge is paid even for no distance, so the cost is not a fixed multiple of the distance."
      },
      {
        "misconceptionId": "G9-PROPORTION:d4-D",
        "description": "Chose The height of a tree and its age",
        "rootCause": "Direct and Inverse Proportion Confused — It is in neither direct nor inverse proportion: a tree does not grow by a fixed multiple of its age, and it does not shrink as it ages.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "A press prints \\(60\\) leaflets per minute. How long does it take to make \\(9900\\) leaflets? Give the time in hours and minutes.",
    "options": [
      {
        "text": "\\(2\\) h \\(45\\) min",
        "correct": true,
        "feedback": "Correct. The time in minutes is \\(9900 ÷ 60 = 165\\). \\(165\\) minutes is \\(2\\) hours \\(45\\) minutes."
      },
      {
        "text": "\\(3\\) h",
        "correct": false,
        "feedback": "Chose \\(3\\) h. It rounds \\(165\\) minutes up to the next whole hour.",
        "misconceptionId": "G9-ROUND:d5-B"
      },
      {
        "text": "\\(165\\) h",
        "correct": false,
        "feedback": "Chose \\(165\\) h. It treats \\(165\\) as a number of hours.",
        "misconceptionId": "G9-TIME:d5-C"
      },
      {
        "text": "\\(3\\) h \\(15\\) min",
        "correct": false,
        "feedback": "Chose \\(3\\) h \\(15\\) min. It reads \\(2.75\\) hours as \\(2\\) hours \\(75\\) minutes. The part after the decimal point is a fraction of an hour, not a number of minutes.",
        "misconceptionId": "G9-TIME:d5-D"
      }
    ],
    "backward": "Changing minutes to hours and minutes, from Stage 9 (S9-Ch7).",
    "forward": "Later in this chapter you use the same skill again for finding how long a rate takes to make a total.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d5-B",
        "description": "Chose \\(3\\) h",
        "rootCause": "Rounding or Significant Figures Error — It rounds \\(165\\) minutes up to the next whole hour.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-TIME:d5-C",
        "description": "Chose \\(165\\) h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats \\(165\\) as a number of hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d5-D",
        "description": "Chose \\(3\\) h \\(15\\) min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It reads \\(2.75\\) hours as \\(2\\) hours \\(75\\) minutes.",
        "remediation": "The part after the decimal point is a fraction of an hour, not a number of minutes."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Ravi runs at \\(5\\) m/s for \\(5\\) minutes. How many metres does Ravi run?",
    "options": [
      {
        "text": "\\(25\\) m",
        "correct": false,
        "feedback": "Chose \\(25\\) m. It multiplies \\(5\\) by \\(5\\) without changing minutes to seconds.",
        "misconceptionId": "G9-TIME:d6-A"
      },
      {
        "text": "\\(300\\) m",
        "correct": false,
        "feedback": "Chose \\(300\\) m. It uses \\(1\\) minute only.",
        "misconceptionId": "G9-TIME:d6-B"
      },
      {
        "text": "\\(1500\\) m",
        "correct": true,
        "feedback": "Correct. \\(5\\) minutes is \\(5 × 60 = 300\\) seconds, so the distance is \\(5 × 300 = 1500\\) m."
      },
      {
        "text": "\\(2500\\) m",
        "correct": false,
        "feedback": "Chose \\(2500\\) m. It treats \\(5\\) minutes as \\(500\\) seconds. There are \\(60\\) seconds in a minute.",
        "misconceptionId": "G9-TIME:d6-D"
      }
    ],
    "backward": "Multiplying a rate by an amount of time, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding a distance from a speed in m/s and a time in minutes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d6-A",
        "description": "Chose \\(25\\) m",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It multiplies \\(5\\) by \\(5\\) without changing minutes to seconds.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d6-B",
        "description": "Chose \\(300\\) m",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It uses \\(1\\) minute only.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d6-D",
        "description": "Chose \\(2500\\) m",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats \\(5\\) minutes as \\(500\\) seconds.",
        "remediation": "There are \\(60\\) seconds in a minute."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "A shop sells rice in two sizes: \\(2\\) kg for ₹\\(114\\), or \\(10\\) kg for ₹\\(570\\). Which is the better value for money?",
    "options": [
      {
        "text": "\\(2\\) kg for ₹\\(114\\)",
        "correct": false,
        "feedback": "Chose \\(2\\) kg for ₹\\(114\\). It has the same price per unit as the other pack, ₹\\(57\\) per kg, so it is not the better value.",
        "misconceptionId": "G9-OTHER:d7-A"
      },
      {
        "text": "Not enough information",
        "correct": false,
        "feedback": "Chose “Not enough information”. It thinks the packs cannot be compared because they are different sizes. Dividing each price by its mass gives the price per kg for both.",
        "misconceptionId": "G9-COMPARE:d7-B"
      },
      {
        "text": "\\(10\\) kg for ₹\\(570\\)",
        "correct": false,
        "feedback": "Chose \\(10\\) kg for ₹\\(570\\). It costs ₹\\(57\\) per kg, which is no less per unit than the first pack, so it is not the better value.",
        "misconceptionId": "G9-CONSTRAINT:d7-C"
      },
      {
        "text": "They are equal value",
        "correct": true,
        "feedback": "Correct. The first pack costs ₹\\(57\\) per kg and the second costs ₹\\(57\\) per kg. They cost the same per unit, so they are the same value."
      }
    ],
    "backward": "Comparing amounts of money, from earlier years.",
    "forward": "In a later chapter a price per unit is the gradient of a straight-line graph of cost against quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d7-A",
        "description": "Chose \\(2\\) kg for ₹\\(114\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It has the same price per unit as the other pack, ₹\\(57\\) per kg, so it is not the better value.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-COMPARE:d7-B",
        "description": "Chose Not enough information",
        "rootCause": "Values Not Actually Compared — It thinks the packs cannot be compared because they are different sizes.",
        "remediation": "Dividing each price by its mass gives the price per kg for both."
      },
      {
        "misconceptionId": "G9-CONSTRAINT:d7-C",
        "description": "Chose \\(10\\) kg for ₹\\(570\\)",
        "rootCause": "Constraint Not Checked (Optimisation) — It costs ₹\\(57\\) per kg, which is no less per unit than the first pack, so it is not the better value.",
        "remediation": "Test the chosen plan against every condition (cost, limits, strict or not) before deciding it is the best."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A meeting starts at \\(17{:}00\\) in Hyderabad. The time in Bangkok is \\(1\\) hour \\(30\\) minutes ahead of the time in Hyderabad. At what time does it start in Bangkok?",
    "options": [
      {
        "text": "\\(18{:}18\\)",
        "correct": false,
        "feedback": "Chose \\(18{:}18\\). It treats \\(30\\) minutes as \\(30\\) hundredths of an hour.",
        "misconceptionId": "G9-TIME:d8-A"
      },
      {
        "text": "\\(18{:}00\\)",
        "correct": false,
        "feedback": "Chose \\(18{:}00\\). It uses only the \\(1\\) whole hour and ignores the \\(30\\) minutes.",
        "misconceptionId": "G9-TIME:d8-B"
      },
      {
        "text": "\\(15{:}30\\)",
        "correct": false,
        "feedback": "Chose \\(15{:}30\\). It subtracts the difference. Bangkok is ahead of Hyderabad, so its time is later.",
        "misconceptionId": "G9-WRONGOP:d8-C"
      },
      {
        "text": "\\(18{:}30\\)",
        "correct": true,
        "feedback": "Correct. Bangkok is \\(1\\) hour \\(30\\) minutes ahead of Hyderabad, so add \\(1\\) hour \\(30\\) minutes: \\(17{:}00 + 1\\) hour \\(30\\) minutes = \\(18{:}30\\)."
      }
    ],
    "backward": "Adding and subtracting hours on a clock, from earlier years.",
    "forward": "In a later chapter minutes are changed to hours before a speed or a rate of change is worked out from a graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d8-A",
        "description": "Chose \\(18{:}18\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats \\(30\\) minutes as \\(30\\) hundredths of an hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d8-B",
        "description": "Chose \\(18{:}00\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It uses only the \\(1\\) whole hour and ignores the \\(30\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGOP:d8-C",
        "description": "Chose \\(15{:}30\\)",
        "rootCause": "Wrong Operation Substituted — It subtracts the difference.",
        "remediation": "Bangkok is ahead of Hyderabad, so its time is later."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(V \\propto r^{3}\\), and \\(V = 128\\) when \\(r = 4\\). What is \\(V\\) when \\(r = 2\\)?",
    "options": [
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). It is the constant of proportionality, not the value of \\(V\\).",
        "misconceptionId": "G9-WRONGQ:d9-A"
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). It treats \\(V\\) as directly proportional to \\(r\\), ignoring the power or root.",
        "misconceptionId": "G9-INDEX:d9-B"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(V = kr^{3}\\). When \\(r = 4\\), \\(128 = k × 64\\), so \\(k = 2\\). When \\(r = 2\\), \\(V = 2 × 8 = 16\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It multiplies the constant of proportionality, \\(2\\), by \\(r = 2\\), not by \\(r^{3} = 8\\).",
        "misconceptionId": "G9-PROPORTION:d9-D"
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter a power such as \\(y = kx^{2}\\) or \\(y = kx^{3}\\) is drawn as a curve and read for values of \\(x\\) and \\(y\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d9-A",
        "description": "Chose \\(2\\)",
        "rootCause": "Wrong Value Reported — It is the constant of proportionality, not the value of \\(V\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INDEX:d9-B",
        "description": "Chose \\(64\\)",
        "rootCause": "Exponent Rule Confused — It treats \\(V\\) as directly proportional to \\(r\\), ignoring the power or root.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-PROPORTION:d9-D",
        "description": "Chose \\(4\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It multiplies the constant of proportionality, \\(2\\), by \\(r = 2\\), not by \\(r^{3} = 8\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "A boat moves at \\(15\\) m/s. How many seconds does it take to cover \\(0.6\\) km?",
    "options": [
      {
        "text": "\\(9\\) seconds",
        "correct": false,
        "feedback": "Chose \\(9\\) seconds. It multiplies \\(0.6\\) by \\(15\\). Time is distance divided by speed.",
        "misconceptionId": "G9-WRONGOP:d10-A"
      },
      {
        "text": "\\(40\\) seconds",
        "correct": true,
        "feedback": "Correct. \\(0.6\\) km is \\(0.6 × 1000 = 600\\) m, so the time is \\(600 ÷ 15 = 40\\) seconds."
      },
      {
        "text": "\\(20\\) seconds",
        "correct": false,
        "feedback": "Chose \\(20\\) seconds. It divides by twice the speed, \\(30\\) m/s.",
        "misconceptionId": "G9-RATE:d10-C"
      },
      {
        "text": "\\(4\\) seconds",
        "correct": false,
        "feedback": "Chose \\(4\\) seconds. It changes \\(0.6\\) km to metres using \\(100\\). There are \\(1000\\) metres in a kilometre.",
        "misconceptionId": "G9-UNITS:d10-D"
      }
    ],
    "backward": "Changing kilometres to metres, from Stage 9 (S9-Ch7).",
    "forward": "Later in this chapter the same skill returns in finding a time in seconds from a speed in m/s and a distance in km.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d10-A",
        "description": "Chose \\(9\\) seconds",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(0.6\\) by \\(15\\).",
        "remediation": "Time is distance divided by speed."
      },
      {
        "misconceptionId": "G9-RATE:d10-C",
        "description": "Chose \\(20\\) seconds",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides by twice the speed, \\(30\\) m/s.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-UNITS:d10-D",
        "description": "Chose \\(4\\) seconds",
        "rootCause": "Unit Conversion Error — It changes \\(0.6\\) km to metres using \\(100\\).",
        "remediation": "There are \\(1000\\) metres in a kilometre."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "A farm has enough grain for \\(24\\) hens for \\(15\\) days. Straight away, \\(6\\) more hens arrive. For how many days will the grain last now?",
    "options": [
      {
        "text": "\\(15\\) days",
        "correct": false,
        "feedback": "Chose \\(15\\) days. It is the number of days for the original number.",
        "misconceptionId": "G9-WRONGQ:d11-A"
      },
      {
        "text": "\\(60\\) days",
        "correct": false,
        "feedback": "Chose \\(60\\) days. It divides by \\(6\\), the number who arrive.",
        "misconceptionId": "G9-WRONGOP:d11-B"
      },
      {
        "text": "\\(12\\) days",
        "correct": true,
        "feedback": "Correct. The supply is \\(24 × 15 = 360\\) hen-days. There are now \\(30\\) hens, so it lasts \\(360 ÷ 30 = 12\\) days."
      },
      {
        "text": "\\(18.75\\) days",
        "correct": false,
        "feedback": "Chose \\(18.75\\) days. It uses direct proportion. More hens use the supply up faster.",
        "misconceptionId": "G9-PROPORTION:d11-D"
      }
    ],
    "backward": "Inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in inverse proportion in a real context.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d11-A",
        "description": "Chose \\(15\\) days",
        "rootCause": "Wrong Value Reported — It is the number of days for the original number.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:d11-B",
        "description": "Chose \\(60\\) days",
        "rootCause": "Wrong Operation Substituted — It divides by \\(6\\), the number who arrive.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-PROPORTION:d11-D",
        "description": "Chose \\(18.75\\) days",
        "rootCause": "Direct and Inverse Proportion Confused — It uses direct proportion.",
        "remediation": "More hens use the supply up faster."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "₹\\(60\\) is divided among Bhavna, Karthik and Vikram in the ratio \\(2 : 7 : 3\\). How much does Karthik receive?",
    "options": [
      {
        "text": "₹\\(15\\)",
        "correct": false,
        "feedback": "Chose ₹\\(15\\). It is the share of \\(3\\) parts, not of \\(7\\) parts. Karthik has \\(7\\) parts.",
        "misconceptionId": "G9-WRONGQ:d12-A"
      },
      {
        "text": "₹\\(5\\)",
        "correct": false,
        "feedback": "Chose ₹\\(5\\). It is the value of one part. It must be multiplied by the number of parts.",
        "misconceptionId": "G9-WRONGQ:d12-B"
      },
      {
        "text": "₹\\(35\\)",
        "correct": true,
        "feedback": "Correct. There are \\(2 + 7 + 3 = 12\\) parts. One part is ₹\\(60 ÷ 12 =\\) ₹\\(5\\), so Karthik gets \\(7 ×\\) ₹\\(5 =\\) ₹\\(35\\)."
      },
      {
        "text": "₹\\(20\\)",
        "correct": false,
        "feedback": "Chose ₹\\(20\\). It divides the money equally between three people. The ratio is not \\(1 : 1 : 1\\).",
        "misconceptionId": "G9-WRONGOP:d12-D"
      }
    ],
    "backward": "Sharing an amount in a ratio, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter the angles of a pie chart are found by sharing \\(360\\)° in the ratio of the data.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d12-A",
        "description": "Chose ₹\\(15\\)",
        "rootCause": "Wrong Value Reported — It is the share of \\(3\\) parts, not of \\(7\\) parts.",
        "remediation": "Karthik has \\(7\\) parts."
      },
      {
        "misconceptionId": "G9-WRONGQ:d12-B",
        "description": "Chose ₹\\(5\\)",
        "rootCause": "Wrong Value Reported — It is the value of one part.",
        "remediation": "It must be multiplied by the number of parts."
      },
      {
        "misconceptionId": "G9-WRONGOP:d12-D",
        "description": "Chose ₹\\(20\\)",
        "rootCause": "Wrong Operation Substituted — It divides the money equally between three people.",
        "remediation": "The ratio is not \\(1 : 1 : 1\\)."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "A liquid has a density of \\(0.9\\) g/cm³. A sample of it has a mass of \\(18\\) g. What is the volume of the sample?",
    "options": [
      {
        "text": "\\(20\\) cm³",
        "correct": true,
        "feedback": "Correct. Volume = mass ÷ density = \\(18 ÷ 0.9 = 20\\) cm³."
      },
      {
        "text": "\\(2\\) cm³",
        "correct": false,
        "feedback": "Chose \\(2\\) cm³. It divides by \\(10\\) times the density.",
        "misconceptionId": "G9-RATE:d13-B"
      },
      {
        "text": "\\(18\\) cm³",
        "correct": false,
        "feedback": "Chose \\(18\\) cm³. It is the mass of the sample. The question asks for its volume.",
        "misconceptionId": "G9-WRONGQ:d13-C"
      },
      {
        "text": "\\(16.2\\) cm³",
        "correct": false,
        "feedback": "Chose \\(16.2\\) cm³. It multiplies the mass by the density. Volume is mass divided by density.",
        "misconceptionId": "G9-RATE:d13-D"
      }
    ],
    "backward": "Dividing a total by a rate, from earlier years.",
    "forward": "In a later chapter the volume of a prism or cylinder is found so that a mass can be worked out from a density.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d13-B",
        "description": "Chose \\(2\\) cm³",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides by \\(10\\) times the density.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGQ:d13-C",
        "description": "Chose \\(18\\) cm³",
        "rootCause": "Wrong Value Reported — It is the mass of the sample.",
        "remediation": "The question asks for its volume."
      },
      {
        "misconceptionId": "G9-RATE:d13-D",
        "description": "Chose \\(16.2\\) cm³",
        "rootCause": "Rate Misread (Speed, Density, Average) — It multiplies the mass by the density.",
        "remediation": "Volume is mass divided by density."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "Tokyo time is \\(3\\) hours \\(30\\) minutes ahead of Hyderabad time. It is \\(9{:}30\\) p.m. in Hyderabad. What is the time and day in Tokyo, compared with the day in Hyderabad?",
    "options": [
      {
        "text": "\\(6{:}00\\) p.m. the same day",
        "correct": false,
        "feedback": "Chose \\(6{:}00\\) p.m. the same day. It moves the clock the wrong way. Tokyo is ahead, so its time is later.",
        "misconceptionId": "G9-TIME:d14-A"
      },
      {
        "text": "\\(1{:}00\\) a.m. the next day",
        "correct": true,
        "feedback": "Correct. Tokyo is \\(3\\) hours \\(30\\) minutes ahead of Hyderabad, so \\(9{:}30\\) p.m. + \\(3\\) hours \\(30\\) minutes = \\(1{:}00\\) a.m., which is the next day."
      },
      {
        "text": "\\(12{:}48\\) a.m. the next day",
        "correct": false,
        "feedback": "Chose \\(12{:}48\\) a.m. the next day. It treats \\(30\\) minutes as \\(30\\) hundredths of an hour.",
        "misconceptionId": "G9-TIME:d14-C"
      },
      {
        "text": "\\(12{:}30\\) a.m. the next day",
        "correct": false,
        "feedback": "Chose \\(12{:}30\\) a.m. the next day. It uses only the \\(3\\) whole hours and ignores the \\(30\\) minutes.",
        "misconceptionId": "G9-TIME:d14-D"
      }
    ],
    "backward": "The \\(12\\)-hour and \\(24\\)-hour clock, from earlier years.",
    "forward": "In a later chapter the time axis of a distance-time graph is read in hours and minutes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d14-A",
        "description": "Chose \\(6{:}00\\) p.m. the same day",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It moves the clock the wrong way.",
        "remediation": "Tokyo is ahead, so its time is later."
      },
      {
        "misconceptionId": "G9-TIME:d14-C",
        "description": "Chose \\(12{:}48\\) a.m. the next day",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats \\(30\\) minutes as \\(30\\) hundredths of an hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d14-D",
        "description": "Chose \\(12{:}30\\) a.m. the next day",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It uses only the \\(3\\) whole hours and ignores the \\(30\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "The time for a pendulum to swing once is directly proportional to the square root of its length. A pendulum of length \\(9\\) m takes \\(6\\) seconds to swing once. How long does a pendulum of length \\(36\\) m take? Let \\(y\\) be the amount asked for and \\(x\\) the other quantity, so that \\(y \\propto \\sqrt{x}\\), and let \\(k\\) be the constant of proportionality.",
    "options": [
      {
        "text": "\\(1.5\\) seconds",
        "correct": false,
        "feedback": "Chose \\(1.5\\) seconds. It treats \\(y\\) as inversely proportional to \\(x\\). Here \\(y\\) increases as \\(x\\) increases.",
        "misconceptionId": "G9-PROPORTION:d15-A"
      },
      {
        "text": "\\(72\\) seconds",
        "correct": false,
        "feedback": "Chose \\(72\\) seconds. It multiplies the constant of proportionality, \\(2\\), by \\(x = 36\\), not by \\(\\sqrt{x} = 6\\).",
        "misconceptionId": "G9-PROPORTION:d15-B"
      },
      {
        "text": "\\(2\\) seconds",
        "correct": false,
        "feedback": "Chose \\(2\\) seconds. It is the constant of proportionality, not the value of \\(y\\).",
        "misconceptionId": "G9-WRONGQ:d15-C"
      },
      {
        "text": "\\(12\\) seconds",
        "correct": true,
        "feedback": "Correct. \\(y = k\\sqrt{x}\\). \\(6\\) seconds when \\(x = 9\\) gives \\(k = 6 ÷ 3 = 2\\). When \\(x = 36\\), \\(y = 2 × 6 = 12\\) seconds."
      }
    ],
    "backward": "Powers and roots of whole numbers, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same skill again for a proportion with a power or a root in a real context.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:d15-A",
        "description": "Chose \\(1.5\\) seconds",
        "rootCause": "Direct and Inverse Proportion Confused — It treats \\(y\\) as inversely proportional to \\(x\\).",
        "remediation": "Here \\(y\\) increases as \\(x\\) increases."
      },
      {
        "misconceptionId": "G9-PROPORTION:d15-B",
        "description": "Chose \\(72\\) seconds",
        "rootCause": "Direct and Inverse Proportion Confused — It multiplies the constant of proportionality, \\(2\\), by \\(x = 36\\), not by \\(\\sqrt{x} = 6\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-WRONGQ:d15-C",
        "description": "Chose \\(2\\) seconds",
        "rootCause": "Wrong Value Reported — It is the constant of proportionality, not the value of \\(y\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "A filter moves \\(60\\) litres of water in \\(15\\) minutes. How many litres does it move in \\(1\\) hour?",
    "options": [
      {
        "text": "\\(240\\) litres",
        "correct": true,
        "feedback": "Correct. In \\(1\\) hour there are \\(60 ÷ 15 = 4\\) lots of \\(15\\) minutes, so it moves \\(60 × 4 = 240\\) litres."
      },
      {
        "text": "\\(120\\) litres",
        "correct": false,
        "feedback": "Chose \\(120\\) litres. It uses \\(30\\) minutes as an hour. There are \\(60\\) minutes in an hour.",
        "misconceptionId": "G9-TIME:d16-B"
      },
      {
        "text": "\\(900\\) litres",
        "correct": false,
        "feedback": "Chose \\(900\\) litres. It multiplies the litres by the minutes, \\(60 × 15\\).",
        "misconceptionId": "G9-TIME:d16-C"
      },
      {
        "text": "\\(400\\) litres",
        "correct": false,
        "feedback": "Chose \\(400\\) litres. It uses \\(100\\) minutes as an hour. There are \\(60\\) minutes in an hour.",
        "misconceptionId": "G9-TIME:d16-D"
      }
    ],
    "backward": "Changing a time in hours and minutes into hours, from earlier years.",
    "forward": "In a later chapter the gradient of a straight line is its rise divided by its run, a rate of change.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d16-B",
        "description": "Chose \\(120\\) litres",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It uses \\(30\\) minutes as an hour.",
        "remediation": "There are \\(60\\) minutes in an hour."
      },
      {
        "misconceptionId": "G9-TIME:d16-C",
        "description": "Chose \\(900\\) litres",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It multiplies the litres by the minutes, \\(60 × 15\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d16-D",
        "description": "Chose \\(400\\) litres",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It uses \\(100\\) minutes as an hour.",
        "remediation": "There are \\(60\\) minutes in an hour."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "The time taken to fill a tank is inversely proportional to the number of pumps used. The number of pumps is increased by \\(25\\%\\). By what percentage does the time taken decrease?",
    "options": [
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). It uses the same percentage as the increase. An increase of \\(25\\%\\) in one quantity does not give a decrease of \\(25\\%\\) in the other.",
        "misconceptionId": "G9-MULTIPLIER:d17-A"
      },
      {
        "text": "\\(125\\%\\)",
        "correct": false,
        "feedback": "Chose \\(125\\%\\). It is \\(125\\%\\), the number of pumps as a percentage of the old amount.",
        "misconceptionId": "G9-MULTIPLIER:d17-B"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": true,
        "feedback": "Correct. The number of pumps is multiplied by \\(1.25\\), so the time taken is divided by \\(1.25\\). That is \\(80\\%\\) of the old amount, which is a decrease of \\(20\\%\\)."
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). It is the percentage that the time taken becomes, not the decrease.",
        "misconceptionId": "G9-WRONGQ:d17-D"
      }
    ],
    "backward": "Inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a proportion such as \\(y = kx^{2}\\) is written as a function \\(f(x) = kx^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-MULTIPLIER:d17-A",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It uses the same percentage as the increase.",
        "remediation": "An increase of \\(25\\%\\) in one quantity does not give a decrease of \\(25\\%\\) in the other."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d17-B",
        "description": "Chose \\(125\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It is \\(125\\%\\), the number of pumps as a percentage of the old amount.",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      },
      {
        "misconceptionId": "G9-WRONGQ:d17-D",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Wrong Value Reported — It is the percentage that the time taken becomes, not the decrease.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "A fruit drink is made from juice, water and syrup in the ratio \\(2 : 7 : 1\\) by volume. Find how many litres of syrup go into \\(50\\) litres of drink.",
    "options": [
      {
        "text": "\\(50\\)",
        "correct": false,
        "feedback": "Chose \\(50\\). It divides \\(50\\) by \\(1\\) only. First find one part by dividing by all \\(10\\) parts.",
        "misconceptionId": "G9-INCOMPLETE:d18-A"
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. There are \\(2 + 7 + 1 = 10\\) parts. One part is \\(50 ÷ 10 = 5\\) litres, so the syrup is \\(1 × 5 = 5\\) litres."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It is the amount of juice, not of syrup.",
        "misconceptionId": "G9-WRONGQ:d18-C"
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). It is the amount of water, not of syrup.",
        "misconceptionId": "G9-WRONGQ:d18-D"
      }
    ],
    "backward": "Sharing an amount in a ratio, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter (Chapter 19) the lengths of similar shapes are in the same ratio.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d18-A",
        "description": "Chose \\(50\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(50\\) by \\(1\\) only.",
        "remediation": "First find one part by dividing by all \\(10\\) parts."
      },
      {
        "misconceptionId": "G9-WRONGQ:d18-C",
        "description": "Chose \\(10\\)",
        "rootCause": "Wrong Value Reported — It is the amount of juice, not of syrup.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d18-D",
        "description": "Chose \\(35\\)",
        "rootCause": "Wrong Value Reported — It is the amount of water, not of syrup.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Pooja travels \\(40\\) km at \\(32\\) km/h on average. How many hours does the journey take?",
    "options": [
      {
        "text": "\\(48\\) min",
        "correct": false,
        "feedback": "Chose \\(48\\) min. It divides the speed by the distance, \\(32 ÷ 40\\), instead of the distance by the speed.",
        "misconceptionId": "G9-RATE:d19-A"
      },
      {
        "text": "\\(2\\) h \\(5\\) min",
        "correct": false,
        "feedback": "Chose \\(2\\) h \\(5\\) min. It treats \\(1.25\\) hours as \\(125\\) minutes.",
        "misconceptionId": "G9-TIME:d19-B"
      },
      {
        "text": "\\(1\\) h",
        "correct": false,
        "feedback": "Chose \\(1\\) h. It ignores the part of an hour after the \\(1\\) whole hour.",
        "misconceptionId": "G9-TIME:d19-C"
      },
      {
        "text": "\\(1\\) h \\(15\\) min",
        "correct": true,
        "feedback": "Correct. Time = distance ÷ speed = \\(40 ÷ 32 = 1.25\\) hours, which is \\(1\\) h \\(15\\) min."
      }
    ],
    "backward": "Dividing a distance by a speed, from earlier years.",
    "forward": "In a later chapter a journey time read from a travel graph is combined with a start time to find an arrival time.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d19-A",
        "description": "Chose \\(48\\) min",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the speed by the distance, \\(32 ÷ 40\\), instead of the distance by the speed.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-TIME:d19-B",
        "description": "Chose \\(2\\) h \\(5\\) min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats \\(1.25\\) hours as \\(125\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:d19-C",
        "description": "Chose \\(1\\) h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It ignores the part of an hour after the \\(1\\) whole hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "The ratio of men to women in a group is \\(1 : 5\\). After \\(12\\) more men join the group, the ratio of men to women is \\(3 : 5\\). How many women are in the group?",
    "options": [
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. Let one part be \\(x\\). At the start there are \\(x\\) men and \\(5x\\) women. After \\(12\\) more join, \\((x + 12) : 5x = 3 : 5\\), so \\(5 × (x + 12) = 3 × 5x\\), which gives \\(x = 6\\). The number of women is \\(5 × 6 = 30\\)."
      },
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). It is the number of men at the start, not the number of women.",
        "misconceptionId": "G9-WRONGQ:d20-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It is the number of men after the new ones join.",
        "misconceptionId": "G9-WRONGQ:d20-C"
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). It adds the new men to the women. Only the men increase.",
        "misconceptionId": "G9-WRONGOP:d20-D"
      }
    ],
    "backward": "Equivalent ratios, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter you use the same skill again for a ratio that changes when some are added or removed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d20-B",
        "description": "Chose \\(6\\)",
        "rootCause": "Wrong Value Reported — It is the number of men at the start, not the number of women.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d20-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Wrong Value Reported — It is the number of men after the new ones join.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:d20-D",
        "description": "Chose \\(42\\)",
        "rootCause": "Wrong Operation Substituted — It adds the new men to the women.",
        "remediation": "Only the men increase."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "The cost of a square tile is directly proportional to the square of its side length. A tile with side \\(4\\) cm costs ₹\\(32\\). What is the cost of a tile with side \\(3\\) cm? Let \\(y\\) be the amount asked for and \\(x\\) the other quantity, so that \\(y \\propto x^{2}\\), and let \\(k\\) be the constant of proportionality.",
    "options": [
      {
        "text": "₹\\(2\\)",
        "correct": false,
        "feedback": "Chose ₹\\(2\\). It is the constant of proportionality, not the value of \\(y\\).",
        "misconceptionId": "G9-WRONGQ:d21-A"
      },
      {
        "text": "₹\\(24\\)",
        "correct": false,
        "feedback": "Chose ₹\\(24\\). It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root.",
        "misconceptionId": "G9-INDEX:d21-B"
      },
      {
        "text": "₹\\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(y = kx^{2}\\). ₹\\(32\\) when \\(x = 4\\) gives \\(k = 32 ÷ 16 = 2\\). When \\(x = 3\\), \\(y = 2 × 9 =\\) ₹\\(18\\)."
      },
      {
        "text": "₹\\(6\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6\\). It multiplies the constant of proportionality, \\(2\\), by \\(x = 3\\), not by \\(x^{2} = 9\\).",
        "misconceptionId": "G9-PROPORTION:d21-D"
      }
    ],
    "backward": "Powers and roots of whole numbers, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same skill again for a proportion with a power or a root in a real context.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d21-A",
        "description": "Chose ₹\\(2\\)",
        "rootCause": "Wrong Value Reported — It is the constant of proportionality, not the value of \\(y\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INDEX:d21-B",
        "description": "Chose ₹\\(24\\)",
        "rootCause": "Exponent Rule Confused — It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-PROPORTION:d21-D",
        "description": "Chose ₹\\(6\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It multiplies the constant of proportionality, \\(2\\), by \\(x = 3\\), not by \\(x^{2} = 9\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "The time to empty a tank is inversely proportional to the number of pumps. Pumps: \\(5\\), \\(6\\), \\(12\\). Time (minutes): \\(12\\), \\(10\\), ?. What is the missing value?",
    "options": [
      {
        "text": "\\(5\\) minutes",
        "correct": true,
        "feedback": "Correct. The product is \\(5 × 12 = 60\\), so the missing value is \\(60 ÷ 12 = 5\\)."
      },
      {
        "text": "\\(20\\) minutes",
        "correct": false,
        "feedback": "Chose \\(20\\) minutes. It uses direct proportion. A larger first-row value gives a smaller second-row value.",
        "misconceptionId": "G9-PROPORTION:d22-B"
      },
      {
        "text": "\\(12\\) minutes",
        "correct": false,
        "feedback": "Chose \\(12\\) minutes. It is the last value in the first row.",
        "misconceptionId": "G9-WRONGQ:d22-C"
      },
      {
        "text": "\\(8\\) minutes",
        "correct": false,
        "feedback": "Chose \\(8\\) minutes. It continues the second row going down in equal steps. The first row does not go up in equal steps.",
        "misconceptionId": "G9-TIME:d22-D"
      }
    ],
    "backward": "Finding a fixed product, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter you use the same skill again for finding a missing value in a table of inverse proportion.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:d22-B",
        "description": "Chose \\(20\\) minutes",
        "rootCause": "Direct and Inverse Proportion Confused — It uses direct proportion.",
        "remediation": "A larger first-row value gives a smaller second-row value."
      },
      {
        "misconceptionId": "G9-WRONGQ:d22-C",
        "description": "Chose \\(12\\) minutes",
        "rootCause": "Wrong Value Reported — It is the last value in the first row.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-TIME:d22-D",
        "description": "Chose \\(8\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It continues the second row going down in equal steps.",
        "remediation": "The first row does not go up in equal steps."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "The exchange rate is \\(1\\) Bangladeshi taka = ₹\\(0.75\\). Aditi changes ₹\\(900\\) into Bangladeshi taka, spends \\(500\\) Bangladeshi taka, and changes the rest back into rupees at the same rate. How many rupees does Aditi get back?",
    "options": [
      {
        "text": "₹\\(700\\)",
        "correct": false,
        "feedback": "Chose ₹\\(700\\). It is the number of Bangladeshi taka left. The question asks for rupees.",
        "misconceptionId": "G9-WRONGQ:d23-A"
      },
      {
        "text": "₹\\(1225\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1225\\). It multiplies by \\(1.75\\) instead of \\(0.75\\) in the last step.",
        "misconceptionId": "G9-WRONGOP:d23-B"
      },
      {
        "text": "₹\\(900\\)",
        "correct": false,
        "feedback": "Chose ₹\\(900\\). It is the amount changed at the start. It does not allow for the \\(500\\) Bangladeshi taka spent.",
        "misconceptionId": "G9-OTHER:d23-C"
      },
      {
        "text": "₹\\(525\\)",
        "correct": true,
        "feedback": "Correct. Aditi receives \\(900 ÷ 0.75 = 1200\\) Bangladeshi taka. After spending \\(500\\), \\(700\\) Bangladeshi taka are left. This is worth \\(700 × 0.75 =\\) ₹\\(525\\)."
      }
    ],
    "backward": "Subtracting what has been spent, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for changing money into a currency and back again.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d23-A",
        "description": "Chose ₹\\(700\\)",
        "rootCause": "Wrong Value Reported — It is the number of Bangladeshi taka left.",
        "remediation": "The question asks for rupees."
      },
      {
        "misconceptionId": "G9-WRONGOP:d23-B",
        "description": "Chose ₹\\(1225\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(1.75\\) instead of \\(0.75\\) in the last step.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-OTHER:d23-C",
        "description": "Chose ₹\\(900\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It is the amount changed at the start.",
        "remediation": "It does not allow for the \\(500\\) Bangladeshi taka spent."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A night train leaves at \\(22{:}35\\) and arrives at \\(06{:}45\\) the next morning. How long is the journey?",
    "options": [
      {
        "text": "\\(8\\) h \\(45\\) min",
        "correct": false,
        "feedback": "Chose \\(8\\) h \\(45\\) min. It counts from the start of the hour of departure, ignoring the minutes.",
        "misconceptionId": "G9-TIME:d24-A"
      },
      {
        "text": "\\(15\\) h \\(50\\) min",
        "correct": false,
        "feedback": "Chose \\(15\\) h \\(50\\) min. It subtracts \\(06{:}45\\) from \\(22{:}35\\). The journey goes past midnight, so the arrival is on the next day.",
        "misconceptionId": "G9-WRONGOP:d24-B"
      },
      {
        "text": "\\(8\\) h \\(10\\) min",
        "correct": true,
        "feedback": "Correct. From \\(22{:}35\\) to midnight is \\(85\\) minutes, and from midnight to \\(06{:}45\\) is \\(405\\) minutes. The total is \\(490\\) minutes, which is \\(8\\) h \\(10\\) min."
      },
      {
        "text": "\\(9\\) h \\(10\\) min",
        "correct": false,
        "feedback": "Chose \\(9\\) h \\(10\\) min. It does not borrow an hour: it takes \\(2\\) h \\(25\\) min to midnight, but the time to midnight is \\(1\\) h \\(25\\) min.",
        "misconceptionId": "G9-TIME:d24-D"
      }
    ],
    "backward": "Counting on to the next hour and then the minutes, from earlier years.",
    "forward": "Later in this chapter the same skill returns in finding how long there is between two times either side of midnight.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d24-A",
        "description": "Chose \\(8\\) h \\(45\\) min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It counts from the start of the hour of departure, ignoring the minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGOP:d24-B",
        "description": "Chose \\(15\\) h \\(50\\) min",
        "rootCause": "Wrong Operation Substituted — It subtracts \\(06{:}45\\) from \\(22{:}35\\).",
        "remediation": "The journey goes past midnight, so the arrival is on the next day."
      },
      {
        "misconceptionId": "G9-TIME:d24-D",
        "description": "Chose \\(9\\) h \\(10\\) min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It does not borrow an hour: it takes \\(2\\) h \\(25\\) min to midnight, but the time to midnight is \\(1\\) h \\(25\\) min.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "Every minute a press prints \\(30\\) leaflets. How much time does it need to make \\(2700\\) leaflets? Give the time in hours and minutes.",
    "options": [
      {
        "text": "\\(1\\) h \\(50\\) min",
        "correct": false,
        "feedback": "Chose \\(1\\) h \\(50\\) min. It reads \\(1.5\\) hours as \\(1\\) hour \\(50\\) minutes. The part after the decimal point is a fraction of an hour, not a number of minutes.",
        "misconceptionId": "G9-TIME:r1-A"
      },
      {
        "text": "\\(1\\) h",
        "correct": false,
        "feedback": "Chose \\(1\\) h. It ignores the \\(30\\) minutes left over after the whole hours.",
        "misconceptionId": "G9-TIME:r1-B"
      },
      {
        "text": "\\(2\\) h",
        "correct": false,
        "feedback": "Chose \\(2\\) h. It rounds \\(90\\) minutes up to the next whole hour.",
        "misconceptionId": "G9-ROUND:r1-C"
      },
      {
        "text": "\\(1\\) h \\(30\\) min",
        "correct": true,
        "feedback": "Correct. The time in minutes is \\(2700 ÷ 30 = 90\\). \\(90\\) minutes is \\(1\\) hour \\(30\\) minutes."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long a rate takes to make a total.",
    "forward": "In a later chapter a formula is rearranged to find any one of its quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r1-A",
        "description": "Chose \\(1\\) h \\(50\\) min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It reads \\(1.5\\) hours as \\(1\\) hour \\(50\\) minutes.",
        "remediation": "The part after the decimal point is a fraction of an hour, not a number of minutes."
      },
      {
        "misconceptionId": "G9-TIME:r1-B",
        "description": "Chose \\(1\\) h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It ignores the \\(30\\) minutes left over after the whole hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-ROUND:r1-C",
        "description": "Chose \\(2\\) h",
        "rootCause": "Rounding or Significant Figures Error — It rounds \\(90\\) minutes up to the next whole hour.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Moving at \\(25\\) m/s, a ball rolls. How many seconds does it take to cover \\(0.6\\) km?",
    "options": [
      {
        "text": "\\(240\\) seconds",
        "correct": false,
        "feedback": "Chose \\(240\\) seconds. It changes \\(0.6\\) km to metres using \\(10\\,000\\). There are \\(1000\\) metres in a kilometre.",
        "misconceptionId": "G9-UNITS:r2-A"
      },
      {
        "text": "\\(15\\) seconds",
        "correct": false,
        "feedback": "Chose \\(15\\) seconds. It multiplies \\(0.6\\) by \\(25\\). Time is distance divided by speed.",
        "misconceptionId": "G9-WRONGOP:r2-B"
      },
      {
        "text": "\\(0.4\\) seconds",
        "correct": false,
        "feedback": "Chose \\(0.4\\) seconds. It gives the time in minutes. The question asks for seconds.",
        "misconceptionId": "G9-TIME:r2-C"
      },
      {
        "text": "\\(24\\) seconds",
        "correct": true,
        "feedback": "Correct. \\(0.6\\) km is \\(0.6 × 1000 = 600\\) m, so the time is \\(600 ÷ 25 = 24\\) seconds."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a time in seconds from a speed in m/s and a distance in km.",
    "forward": "In a later chapter a formula is rearranged to find any one of its quantities.",
    "misconceptions": [
      {
        "misconceptionId": "G9-UNITS:r2-A",
        "description": "Chose \\(240\\) seconds",
        "rootCause": "Unit Conversion Error — It changes \\(0.6\\) km to metres using \\(10\\,000\\).",
        "remediation": "There are \\(1000\\) metres in a kilometre."
      },
      {
        "misconceptionId": "G9-WRONGOP:r2-B",
        "description": "Chose \\(15\\) seconds",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(0.6\\) by \\(25\\).",
        "remediation": "Time is distance divided by speed."
      },
      {
        "misconceptionId": "G9-TIME:r2-C",
        "description": "Chose \\(0.4\\) seconds",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It gives the time in minutes.",
        "remediation": "The question asks for seconds."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "In a group the ratio of red counters to blue counters is \\(1 : 4\\). \\(38\\) more red counters join, and the ratio of red counters to blue counters is now \\(6 : 5\\). How many blue counters are in the group?",
    "options": [
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It is the number of red counters at the start, not the number of blue counters.",
        "misconceptionId": "G9-WRONGQ:r3-A"
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. Let one part be \\(x\\). At the start there are \\(x\\) red counters and \\(4x\\) blue counters. After \\(38\\) more join, \\((x + 38) : 4x = 6 : 5\\), so \\(5 × (x + 38) = 6 × 4x\\), which gives \\(x = 10\\). The number of blue counters is \\(4 × 10 = 40\\)."
      },
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). It adds the new red counters to the blue counters. Only the red counters increase.",
        "misconceptionId": "G9-WRONGOP:r3-C"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). It is the number of red counters after the new ones join.",
        "misconceptionId": "G9-WRONGQ:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a ratio that changes when some are added or removed.",
    "forward": "In a later chapter two unknowns with two conditions are found by solving simultaneous equations.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r3-A",
        "description": "Chose \\(10\\)",
        "rootCause": "Wrong Value Reported — It is the number of red counters at the start, not the number of blue counters.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGOP:r3-C",
        "description": "Chose \\(78\\)",
        "rootCause": "Wrong Operation Substituted — It adds the new red counters to the blue counters.",
        "remediation": "Only the red counters increase."
      },
      {
        "misconceptionId": "G9-WRONGQ:r3-D",
        "description": "Chose \\(48\\)",
        "rootCause": "Wrong Value Reported — It is the number of red counters after the new ones join.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "The energy stored in a stretched spring is directly proportional to the square of its extension. The energy is \\(18\\) J when the extension is \\(3\\) cm. What is the energy when the extension is \\(8\\) cm? Let \\(y\\) be the amount asked for and \\(x\\) the other quantity, so that \\(y \\propto x^{2}\\), and let \\(k\\) be the constant of proportionality.",
    "options": [
      {
        "text": "\\(48\\) J",
        "correct": false,
        "feedback": "Chose \\(48\\) J. It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root.",
        "misconceptionId": "G9-INDEX:r4-A"
      },
      {
        "text": "\\(128\\) J",
        "correct": true,
        "feedback": "Correct. \\(y = kx^{2}\\). \\(18\\) J when \\(x = 3\\) gives \\(k = 18 ÷ 9 = 2\\). When \\(x = 8\\), \\(y = 2 × 64 = 128\\) J."
      },
      {
        "text": "\\(6.75\\) J",
        "correct": false,
        "feedback": "Chose \\(6.75\\) J. It treats \\(y\\) as inversely proportional to \\(x\\). Here \\(y\\) increases as \\(x\\) increases.",
        "misconceptionId": "G9-PROPORTION:r4-C"
      },
      {
        "text": "\\(16\\) J",
        "correct": false,
        "feedback": "Chose \\(16\\) J. It multiplies the constant of proportionality, \\(2\\), by \\(x = 8\\), not by \\(x^{2} = 64\\).",
        "misconceptionId": "G9-PROPORTION:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a proportion with a power or a root in a real context.",
    "forward": "In a later chapter a power such as \\(y = kx^{2}\\) or \\(y = kx^{3}\\) is drawn as a curve and read for values of \\(x\\) and \\(y\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:r4-A",
        "description": "Chose \\(48\\) J",
        "rootCause": "Exponent Rule Confused — It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-PROPORTION:r4-C",
        "description": "Chose \\(6.75\\) J",
        "rootCause": "Direct and Inverse Proportion Confused — It treats \\(y\\) as inversely proportional to \\(x\\).",
        "remediation": "Here \\(y\\) increases as \\(x\\) increases."
      },
      {
        "misconceptionId": "G9-PROPORTION:r4-D",
        "description": "Chose \\(16\\) J",
        "rootCause": "Direct and Inverse Proportion Confused — It multiplies the constant of proportionality, \\(2\\), by \\(x = 8\\), not by \\(x^{2} = 64\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "The time for a fixed journey is inversely proportional to the speed. Speed (km/h): \\(3\\), \\(5\\), \\(12\\). Time (hours): \\(60\\), \\(36\\), ?. What is the missing value?",
    "options": [
      {
        "text": "\\(15\\) hours",
        "correct": true,
        "feedback": "Correct. The product is \\(3 × 60 = 180\\), so the missing value is \\(180 ÷ 12 = 15\\)."
      },
      {
        "text": "\\(12\\) hours",
        "correct": false,
        "feedback": "Chose \\(12\\) hours. It continues the second row going down in equal steps. The first row does not go up in equal steps.",
        "misconceptionId": "G9-TIME:r5-B"
      },
      {
        "text": "\\(86.4\\) hours",
        "correct": false,
        "feedback": "Chose \\(86.4\\) hours. It uses direct proportion. A larger first-row value gives a smaller second-row value.",
        "misconceptionId": "G9-PROPORTION:r5-C"
      },
      {
        "text": "\\(180\\) hours",
        "correct": false,
        "feedback": "Chose \\(180\\) hours. It is the product, not the missing value.",
        "misconceptionId": "G9-WRONGQ:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing value in a table of inverse proportion.",
    "forward": "In a later chapter \\(y = \\frac{k}{x}\\) is drawn as a curve in two parts that gets close to the axes without touching them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r5-B",
        "description": "Chose \\(12\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It continues the second row going down in equal steps.",
        "remediation": "The first row does not go up in equal steps."
      },
      {
        "misconceptionId": "G9-PROPORTION:r5-C",
        "description": "Chose \\(86.4\\) hours",
        "rootCause": "Direct and Inverse Proportion Confused — It uses direct proportion.",
        "remediation": "A larger first-row value gives a smaller second-row value."
      },
      {
        "misconceptionId": "G9-WRONGQ:r5-D",
        "description": "Chose \\(180\\) hours",
        "rootCause": "Wrong Value Reported — It is the product, not the missing value.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "The exchange rate is \\(1\\) Thai baht = ₹\\(2.5\\). Divya changes ₹\\(5000\\) into Thai baht, spends \\(500\\) Thai baht, and changes the rest back into rupees at the same rate. How many rupees does Divya get back?",
    "options": [
      {
        "text": "₹\\(1500\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1500\\). It is the number of Thai baht left. The question asks for rupees.",
        "misconceptionId": "G9-WRONGQ:r6-A"
      },
      {
        "text": "₹\\(600\\)",
        "correct": false,
        "feedback": "Chose ₹\\(600\\). It divides by the rate in the last step. Changing Thai baht into rupees means multiplying by \\(2.5\\).",
        "misconceptionId": "G9-RATE:r6-B"
      },
      {
        "text": "₹\\(3750\\)",
        "correct": true,
        "feedback": "Correct. Divya receives \\(5000 ÷ 2.5 = 2000\\) Thai baht. After spending \\(500\\), \\(1500\\) Thai baht are left. This is worth \\(1500 × 2.5 =\\) ₹\\(3750\\)."
      },
      {
        "text": "₹\\(5250\\)",
        "correct": false,
        "feedback": "Chose ₹\\(5250\\). It multiplies by \\(3.5\\) instead of \\(2.5\\) in the last step.",
        "misconceptionId": "G9-WRONGOP:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing money into a currency and back again.",
    "forward": "In a later chapter a conversion graph is used to read money or units in the other currency or unit.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r6-A",
        "description": "Chose ₹\\(1500\\)",
        "rootCause": "Wrong Value Reported — It is the number of Thai baht left.",
        "remediation": "The question asks for rupees."
      },
      {
        "misconceptionId": "G9-RATE:r6-B",
        "description": "Chose ₹\\(600\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides by the rate in the last step.",
        "remediation": "Changing Thai baht into rupees means multiplying by \\(2.5\\)."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-D",
        "description": "Chose ₹\\(5250\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(3.5\\) instead of \\(2.5\\) in the last step.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto x\\). When \\(x = 12\\), \\(y = 180\\). Which equation connects \\(y\\) and \\(x\\)?",
    "options": [
      {
        "text": "\\(y = 180x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 180x\\). It uses \\(180\\), which is \\(y\\), as the constant of proportionality. The constant is found by substituting.",
        "misconceptionId": "G9-PROPORTION:r7-A"
      },
      {
        "text": "\\(y = \\frac{2160}{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{2160}{x}\\). It fits \\(y = 180\\) when \\(x = 12\\) but is inversely proportional to \\(x\\). The relationship is directly proportional to \\(x\\).",
        "misconceptionId": "G9-PROPORTION:r7-B"
      },
      {
        "text": "\\(y = 2160x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2160x\\). It has the right form but the wrong constant. Substitute the values to check.",
        "misconceptionId": "G9-WRONGQ:r7-C"
      },
      {
        "text": "\\(y = 15x\\)",
        "correct": true,
        "feedback": "Correct. The equation has the form \\(y = kx\\). Substituting \\(x = 12\\) and \\(y = 180\\) gives \\(k = 15\\), so the equation is \\(y = 15x\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the equation of a proportion from one pair of values.",
    "forward": "In a later chapter \\(y = kx\\) is drawn as a straight line through the origin with gradient \\(k\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:r7-A",
        "description": "Chose \\(y = 180x\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It uses \\(180\\), which is \\(y\\), as the constant of proportionality.",
        "remediation": "The constant is found by substituting."
      },
      {
        "misconceptionId": "G9-PROPORTION:r7-B",
        "description": "Chose \\(y = \\frac{2160}{x}\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It fits \\(y = 180\\) when \\(x = 12\\) but is inversely proportional to \\(x\\).",
        "remediation": "The relationship is directly proportional to \\(x\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:r7-C",
        "description": "Chose \\(y = 2160x\\)",
        "rootCause": "Wrong Value Reported — It has the right form but the wrong constant.",
        "remediation": "Substitute the values to check."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "For \\(3\\) minutes Rohit runs at \\(4\\) m/s. How many metres does Rohit run?",
    "options": [
      {
        "text": "\\(0.2\\) m",
        "correct": false,
        "feedback": "Chose \\(0.2\\) m. It divides by \\(60\\) instead of multiplying.",
        "misconceptionId": "G9-OPSWAP:r8-A"
      },
      {
        "text": "\\(240\\) m",
        "correct": false,
        "feedback": "Chose \\(240\\) m. It uses \\(1\\) minute only.",
        "misconceptionId": "G9-TIME:r8-B"
      },
      {
        "text": "\\(720\\) m",
        "correct": true,
        "feedback": "Correct. \\(3\\) minutes is \\(3 × 60 = 180\\) seconds, so the distance is \\(4 × 180 = 720\\) m."
      },
      {
        "text": "\\(1200\\) m",
        "correct": false,
        "feedback": "Chose \\(1200\\) m. It treats \\(3\\) minutes as \\(300\\) seconds. There are \\(60\\) seconds in a minute.",
        "misconceptionId": "G9-TIME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a distance from a speed in m/s and a time in minutes.",
    "forward": "In a later chapter the area under a speed–time graph is a distance.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r8-A",
        "description": "Chose \\(0.2\\) m",
        "rootCause": "Wrong Operation Substituted — It divides by \\(60\\) instead of multiplying.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-TIME:r8-B",
        "description": "Chose \\(240\\) m",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It uses \\(1\\) minute only.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:r8-D",
        "description": "Chose \\(1200\\) m",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats \\(3\\) minutes as \\(300\\) seconds.",
        "remediation": "There are \\(60\\) seconds in a minute."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "Express \\(300\\) \\(g : 2.5\\) kg in its simplest form.",
    "options": [
      {
        "text": "\\(25 : 3\\)",
        "correct": false,
        "feedback": "Chose \\(25 : 3\\). It has the two parts the wrong way round.",
        "misconceptionId": "G9-ROUND:r9-A"
      },
      {
        "text": "\\(3 : 25\\)",
        "correct": true,
        "feedback": "Correct. Change \\(2.5\\) kg to g: \\(2.5 × 1000 = 2500\\). The ratio is \\(300 : 2500\\), and dividing both parts by \\(100\\) gives \\(3 : 25\\)."
      },
      {
        "text": "\\(6 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(6 : 5\\). It changes kg to g using \\(100\\) instead of \\(1000\\). There are \\(1000\\) g in \\(1\\) kg.",
        "misconceptionId": "G9-UNITS:r9-C"
      },
      {
        "text": "\\(300 : 2500\\)",
        "correct": false,
        "feedback": "Chose \\(300 : 2500\\). It changes the units correctly but does not simplify. Both parts can be divided by \\(100\\).",
        "misconceptionId": "G9-CANCEL:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for simplifying a ratio given in different units.",
    "forward": "In a later chapter the ratio of matching lengths of two similar shapes is the scale factor.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:r9-A",
        "description": "Chose \\(25 : 3\\)",
        "rootCause": "Rounding or Significant Figures Error — It has the two parts the wrong way round.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-UNITS:r9-C",
        "description": "Chose \\(6 : 5\\)",
        "rootCause": "Unit Conversion Error — It changes kg to g using \\(100\\) instead of \\(1000\\).",
        "remediation": "There are \\(1000\\) g in \\(1\\) kg."
      },
      {
        "misconceptionId": "G9-CANCEL:r9-D",
        "description": "Chose \\(300 : 2500\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It changes the units correctly but does not simplify.",
        "remediation": "Both parts can be divided by \\(100\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "An overnight flight leaves at \\(23{:}45\\) and arrives at \\(02{:}40\\) the next morning. How long is the journey?",
    "options": [
      {
        "text": "\\(3\\) h \\(55\\) min",
        "correct": false,
        "feedback": "Chose \\(3\\) h \\(55\\) min. It does not borrow an hour: it takes \\(1\\) h \\(15\\) min to midnight, but the time to midnight is \\(0\\) h \\(15\\) min.",
        "misconceptionId": "G9-TIME:r10-A"
      },
      {
        "text": "\\(2\\) h \\(55\\) min",
        "correct": true,
        "feedback": "Correct. From \\(23{:}45\\) to midnight is \\(15\\) minutes, and from midnight to \\(02{:}40\\) is \\(160\\) minutes. The total is \\(175\\) minutes, which is \\(2\\) h \\(55\\) min."
      },
      {
        "text": "\\(21\\) h \\(5\\) min",
        "correct": false,
        "feedback": "Chose \\(21\\) h \\(5\\) min. It subtracts \\(02{:}40\\) from \\(23{:}45\\). The journey goes past midnight, so the arrival is on the next day.",
        "misconceptionId": "G9-WRONGOP:r10-C"
      },
      {
        "text": "\\(3\\) h \\(40\\) min",
        "correct": false,
        "feedback": "Chose \\(3\\) h \\(40\\) min. It counts from the start of the hour of departure, ignoring the minutes.",
        "misconceptionId": "G9-TIME:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long there is between two times either side of midnight.",
    "forward": "In a later chapter the difference between two times on a graph axis gives the time taken for one stage of a journey.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r10-A",
        "description": "Chose \\(3\\) h \\(55\\) min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It does not borrow an hour: it takes \\(1\\) h \\(15\\) min to midnight, but the time to midnight is \\(0\\) h \\(15\\) min.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGOP:r10-C",
        "description": "Chose \\(21\\) h \\(5\\) min",
        "rootCause": "Wrong Operation Substituted — It subtracts \\(02{:}40\\) from \\(23{:}45\\).",
        "remediation": "The journey goes past midnight, so the arrival is on the next day."
      },
      {
        "misconceptionId": "G9-TIME:r10-D",
        "description": "Chose \\(3\\) h \\(40\\) min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It counts from the start of the hour of departure, ignoring the minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "A farmer has enough feed for \\(24\\) cows for \\(12\\) days. At the start, \\(15\\) of the cows leave. How many days will the feed last now?",
    "options": [
      {
        "text": "\\(4.5\\) days",
        "correct": false,
        "feedback": "Chose \\(4.5\\) days. It uses direct proportion. Fewer cows make the supply last longer.",
        "misconceptionId": "G9-PROPORTION:r11-A"
      },
      {
        "text": "\\(19.2\\) days",
        "correct": false,
        "feedback": "Chose \\(19.2\\) days. It divides by \\(15\\), the number who leave.",
        "misconceptionId": "G9-WRONGOP:r11-B"
      },
      {
        "text": "\\(288\\) days",
        "correct": false,
        "feedback": "Chose \\(288\\) days. It is the total number of cow-days, not the number of days.",
        "misconceptionId": "G9-WRONGQ:r11-C"
      },
      {
        "text": "\\(32\\) days",
        "correct": true,
        "feedback": "Correct. The supply is \\(24 × 12 = 288\\) cow-days. There are now \\(9\\) cows, so it lasts \\(288 ÷ 9 = 32\\) days."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for inverse proportion in a real context.",
    "forward": "In a later chapter a proportion such as \\(y = kx^{2}\\) is written as a function \\(f(x) = kx^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:r11-A",
        "description": "Chose \\(4.5\\) days",
        "rootCause": "Direct and Inverse Proportion Confused — It uses direct proportion.",
        "remediation": "Fewer cows make the supply last longer."
      },
      {
        "misconceptionId": "G9-WRONGOP:r11-B",
        "description": "Chose \\(19.2\\) days",
        "rootCause": "Wrong Operation Substituted — It divides by \\(15\\), the number who leave.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGQ:r11-C",
        "description": "Chose \\(288\\) days",
        "rootCause": "Wrong Value Reported — It is the total number of cow-days, not the number of days.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A train leaves at \\(13{:}50\\) and arrives at \\(17{:}35\\). How long does the journey take?",
    "options": [
      {
        "text": "\\(4\\) h",
        "correct": false,
        "feedback": "Chose \\(4\\) h. It ignores the minutes.",
        "misconceptionId": "G9-TIME:r12-A"
      },
      {
        "text": "\\(5\\) h \\(25\\) min",
        "correct": false,
        "feedback": "Chose \\(5\\) h \\(25\\) min. It adds the minutes \\(50\\) and \\(35\\).",
        "misconceptionId": "G9-TIME:r12-B"
      },
      {
        "text": "\\(4\\) h \\(15\\) min",
        "correct": false,
        "feedback": "Chose \\(4\\) h \\(15\\) min. It subtracts the minutes the wrong way round, \\(50 − 35 = 15\\), instead of borrowing an hour for \\(35 − 50\\).",
        "misconceptionId": "G9-ROUND:r12-C"
      },
      {
        "text": "\\(3\\) h \\(45\\) min",
        "correct": true,
        "feedback": "Correct. From \\(13{:}50\\) to \\(17{:}00\\) is \\(190\\) minutes, and then \\(35\\) more minutes gives \\(225\\) minutes, which is \\(3\\) h \\(45\\) min."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long there is between two times on the same day.",
    "forward": "In a later chapter minutes are changed to hours before a speed or a rate of change is worked out from a graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r12-A",
        "description": "Chose \\(4\\) h",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It ignores the minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:r12-B",
        "description": "Chose \\(5\\) h \\(25\\) min",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It adds the minutes \\(50\\) and \\(35\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-ROUND:r12-C",
        "description": "Chose \\(4\\) h \\(15\\) min",
        "rootCause": "Rounding or Significant Figures Error — It subtracts the minutes the wrong way round, \\(50 − 35 = 15\\), instead of borrowing an hour for \\(35 − 50\\).",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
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
  title: "Ratio, Rate and Proportion — Advanced Core",
  subtitle: "Grade 9 · Level 2 · Advanced Core",
  description: "Ratio and sharing, rates and exchange, speed and density, time, and direct and inverse proportion — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The diagnostic that follows is not timed, but most questions now take two steps: for example, change a unit and then compare, or find a rate and then use it. Write each step on paper before you choose. Some questions ask you to decide whether two quantities are in direct proportion or in inverse proportion, and what that means for the answer. Most wrong options come from a common slip, so reading the feedback after each question is part of the work.</p><p>You will meet all six topics, mixed together.</p>",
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
