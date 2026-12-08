// Ratio, Rate and Proportion — Grade 9, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch05-ratio-rate-proportion-level-3.json (v4 text bank) by seed/tools/convertG9Json.js.
// Run with: node seed/mathSeedG9Ch5RatioRateProportionL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-9";
const GRADE_LABEL = "Grade 9";
const CHAPTER_SLUG = "ch-5-ratio-rate-proportion";
const CHAPTER_NAME = "Ratio, Rate and Proportion";
const LEVEL = 3;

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
    "question": "Which of these ratios is equivalent to \\(8 : 28\\)?",
    "options": [
      {
        "text": "\\(10 : 30\\)",
        "correct": false,
        "feedback": "Chose \\(10 : 30\\). It is made by adding \\(2\\) to both parts. Equivalent ratios come from multiplying or dividing both parts by the same number.",
        "misconceptionId": "G9-RATIO:w1-A"
      },
      {
        "text": "\\(7 : 2\\)",
        "correct": false,
        "feedback": "Chose \\(7 : 2\\). It has the two parts the wrong way round, so it is not equivalent.",
        "misconceptionId": "G9-ROUND:w1-B"
      },
      {
        "text": "\\(3 : 7\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 7\\). It divides \\(28\\) by \\(4\\) to get \\(7\\) but does not divide \\(8\\) by \\(4\\) as well. Dividing both parts by \\(4\\) gives \\(2 : 7\\).",
        "misconceptionId": "G9-INCOMPLETE:w1-C"
      },
      {
        "text": "\\(6 : 21\\)",
        "correct": true,
        "feedback": "Correct. \\(8 : 28\\) divides by \\(4\\) to give \\(2 : 7\\). \\(6 : 21\\) is \\(2 : 7\\) multiplied by \\(3\\), so it is equivalent."
      }
    ],
    "retryHint": "Divide both parts of the given ratio by their common factor to reach its simplest form. Then check which option has the same simplest form.",
    "backward": "Testing equivalent fractions, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter the ratio of matching lengths of two similar shapes is the scale factor.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATIO:w1-A",
        "description": "Chose \\(10 : 30\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It is made by adding \\(2\\) to both parts.",
        "remediation": "Equivalent ratios come from multiplying or dividing both parts by the same number."
      },
      {
        "misconceptionId": "G9-ROUND:w1-B",
        "description": "Chose \\(7 : 2\\)",
        "rootCause": "Rounding or Significant Figures Error — It has the two parts the wrong way round, so it is not equivalent.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:w1-C",
        "description": "Chose \\(3 : 7\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(28\\) by \\(4\\) to get \\(7\\) but does not divide \\(8\\) by \\(4\\) as well.",
        "remediation": "Dividing both parts by \\(4\\) gives \\(2 : 7\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A workshop starts at \\(07{:}55\\) and lasts \\(2\\) hours \\(50\\) minutes. At what time does it finish?",
    "options": [
      {
        "text": "\\(09{:}55\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}55\\). It ignores the \\(50\\) minutes.",
        "misconceptionId": "G9-TIME:w2-A"
      },
      {
        "text": "\\(10{:}45\\)",
        "correct": true,
        "feedback": "Correct. \\(07{:}55 + 2\\) hours is \\(09{:}55\\). Adding \\(50\\) minutes gives \\(10{:}45\\)."
      },
      {
        "text": "\\(09{:}45\\)",
        "correct": false,
        "feedback": "Chose \\(09{:}45\\). It adds the hours but does not carry the extra hour from the minutes: \\(55 + 50 = 105\\), which is more than \\(60\\).",
        "misconceptionId": "G9-TIME:w2-C"
      },
      {
        "text": "\\(10{:}05\\)",
        "correct": false,
        "feedback": "Chose \\(10{:}05\\). It carries at \\(100\\) minutes instead of \\(60\\): \\(55 + 50 = 105\\), which is not \\(1\\) hour \\(5\\) minutes.",
        "misconceptionId": "G9-TIME:w2-D"
      }
    ],
    "retryHint": "Add the hours first. Then add the minutes. If the minutes pass \\(60\\), carry \\(1\\) hour and keep the remainder.",
    "backward": "Adding hours and then minutes to a clock time, from earlier years.",
    "forward": "In a later chapter the time axis of a distance-time graph is read in hours and minutes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:w2-A",
        "description": "Chose \\(09{:}55\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It ignores the \\(50\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:w2-C",
        "description": "Chose \\(09{:}45\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It adds the hours but does not carry the extra hour from the minutes: \\(55 + 50 = 105\\), which is more than \\(60\\).",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-TIME:w2-D",
        "description": "Chose \\(10{:}05\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It carries at \\(100\\) minutes instead of \\(60\\): \\(55 + 50 = 105\\), which is not \\(1\\) hour \\(5\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "The exchange rate is ₹\\(1 = 0.7\\) Philippine pesos. Eshan has \\(700\\) Philippine pesos left after a trip and changes them into rupees. How many rupees does Eshan receive?",
    "options": [
      {
        "text": "₹\\(500\\)",
        "correct": false,
        "feedback": "Chose ₹\\(500\\). It divides by twice the rate, \\(1.4\\).",
        "misconceptionId": "G9-RATE:w3-A"
      },
      {
        "text": "₹\\(1000\\)",
        "correct": true,
        "feedback": "Correct. ₹\\(1\\) is \\(0.7\\) Philippine pesos, so \\(700\\) Philippine pesos is \\(700 ÷ 0.7 =\\) ₹\\(1000\\)."
      },
      {
        "text": "₹\\(700\\)",
        "correct": false,
        "feedback": "Chose ₹\\(700\\). It is the number of Philippine pesos. It has not been changed into rupees.",
        "misconceptionId": "G9-WRONGQ:w3-C"
      },
      {
        "text": "₹\\(490\\)",
        "correct": false,
        "feedback": "Chose ₹\\(490\\). It multiplies by the rate. ₹\\(1\\) is \\(0.7\\) Philippine pesos, so the number of rupees is the amount divided by \\(0.7\\).",
        "misconceptionId": "G9-RATE:w3-D"
      }
    ],
    "retryHint": "Read the rate carefully: does it price \\(1\\) foreign unit in rupees, or \\(1\\) rupee in foreign units? In the first case multiply the foreign amount by the rate; in the second, divide by it.",
    "backward": "Using the value of one unit to find the value of several units, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a conversion such as rupees to another currency is drawn as a straight line through the origin.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:w3-A",
        "description": "Chose ₹\\(500\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides by twice the rate, \\(1.4\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGQ:w3-C",
        "description": "Chose ₹\\(700\\)",
        "rootCause": "Wrong Value Reported — It is the number of Philippine pesos.",
        "remediation": "It has not been changed into rupees."
      },
      {
        "misconceptionId": "G9-RATE:w3-D",
        "description": "Chose ₹\\(490\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It multiplies by the rate.",
        "remediation": "₹\\(1\\) is \\(0.7\\) Philippine pesos, so the number of rupees is the amount divided by \\(0.7\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "A bus journey takes \\(4\\) hours at \\(72\\) km/h. How long will the same journey take at \\(90\\) km/h?",
    "options": [
      {
        "text": "\\(3.2\\) hours",
        "correct": true,
        "feedback": "Correct. The distance is \\(72 × 4 = 288\\) km, so the time at \\(90\\) km/h is \\(288 ÷ 90 = 3.2\\) hours."
      },
      {
        "text": "\\(5\\) hours",
        "correct": false,
        "feedback": "Chose \\(5\\) hours. It uses direct proportion. A faster speed takes less time.",
        "misconceptionId": "G9-PROPORTION:w4-B"
      },
      {
        "text": "\\(4\\) hours",
        "correct": false,
        "feedback": "Chose \\(4\\) hours. It is the time at the original speed.",
        "misconceptionId": "G9-RATE:w4-C"
      },
      {
        "text": "\\(288\\) hours",
        "correct": false,
        "feedback": "Chose \\(288\\) hours. It is the distance in km, not the time.",
        "misconceptionId": "G9-WRONGQ:w4-D"
      }
    ],
    "retryHint": "For a fixed distance, a higher speed means a shorter time. Find the distance first by multiplying speed and time, then divide by the new speed.",
    "backward": "Multiplying to find a fixed total such as worker-days, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter \\(y = \\frac{k}{x}\\) is drawn as a curve in two parts that gets close to the axes without touching them.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:w4-B",
        "description": "Chose \\(5\\) hours",
        "rootCause": "Direct and Inverse Proportion Confused — It uses direct proportion.",
        "remediation": "A faster speed takes less time."
      },
      {
        "misconceptionId": "G9-RATE:w4-C",
        "description": "Chose \\(4\\) hours",
        "rootCause": "Rate Misread (Speed, Density, Average) — It is the time at the original speed.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-WRONGQ:w4-D",
        "description": "Chose \\(288\\) hours",
        "rootCause": "Wrong Value Reported — It is the distance in km, not the time.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "A town has \\(6000\\) people and a population density of \\(300\\) people per km². What is the area of the town?",
    "options": [
      {
        "text": "\\(60\\) km²",
        "correct": false,
        "feedback": "Chose \\(60\\) km². It divides the population by \\(100\\) and does not use the density.",
        "misconceptionId": "G9-RATE:w5-A"
      },
      {
        "text": "\\(2000\\) km²",
        "correct": false,
        "feedback": "Chose \\(2000\\) km². It divides the population by the density and then multiplies by \\(100\\).",
        "misconceptionId": "G9-RATE:w5-B"
      },
      {
        "text": "\\(20\\) km²",
        "correct": true,
        "feedback": "Correct. Area = population ÷ density = \\(6000 ÷ 300 = 20\\) km²."
      },
      {
        "text": "\\(10\\) km²",
        "correct": false,
        "feedback": "Chose \\(10\\) km². It divides by twice the density.",
        "misconceptionId": "G9-RATE:w5-D"
      }
    ],
    "retryHint": "Density = people ÷ area, so area = people ÷ density. Write the formula first, then put the numbers in.",
    "backward": "Area in square kilometres, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter frequency density is a frequency divided by a class width, a rate like population density.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:w5-A",
        "description": "Chose \\(60\\) km²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the population by \\(100\\) and does not use the density.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:w5-B",
        "description": "Chose \\(2000\\) km²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides the population by the density and then multiplies by \\(100\\).",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:w5-D",
        "description": "Chose \\(10\\) km²",
        "rootCause": "Rate Misread (Speed, Density, Average) — It divides by twice the density.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto \\frac{1}{x^{2}}\\). What happens to \\(y\\) when \\(x\\) is halved?",
    "options": [
      {
        "text": "\\(y\\) is divided by \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(y\\) is divided by \\(8\\). It treats \\(y\\) as directly proportional to \\(x\\) to the power \\(3\\), so \\(y\\) changes in the same direction as \\(x\\).",
        "misconceptionId": "G9-INDEX:w6-A"
      },
      {
        "text": "\\(y\\) is multiplied by \\(4\\)",
        "correct": true,
        "feedback": "Correct. When \\(x\\) is halved, \\(x^{2}\\) is divided by \\(4\\). So \\(y\\) is multiplied by \\(4\\)."
      },
      {
        "text": "\\(y\\) stays the same",
        "correct": false,
        "feedback": "Chose \\(y\\) stays the same. It says \\(y\\) does not change.",
        "misconceptionId": "G9-OTHER:w6-C"
      },
      {
        "text": "\\(y\\) is doubled",
        "correct": false,
        "feedback": "Chose \\(y\\) is doubled. It uses the power \\(−1\\) instead of the power \\(−2\\).",
        "misconceptionId": "G9-INDEX:w6-D"
      }
    ],
    "retryHint": "Write the factor that \\(x\\) is multiplied by. Then apply the power or the root from the statement to that factor to see what happens to \\(y\\). Decide whether \\(y\\) is multiplied or divided.",
    "backward": "Multiplying and dividing by a scale factor, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for the effect on \\(y\\) of changing \\(x\\) when \\(y\\) is proportional to a power of \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:w6-A",
        "description": "Chose \\(y\\) is divided by \\(8\\)",
        "rootCause": "Exponent Rule Confused — It treats \\(y\\) as directly proportional to \\(x\\) to the power \\(3\\), so \\(y\\) changes in the same direction as \\(x\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-OTHER:w6-C",
        "description": "Chose \\(y\\) stays the same",
        "rootCause": "Not Yet Grouped (Grade 9) — It says \\(y\\) does not change.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INDEX:w6-D",
        "description": "Chose \\(y\\) is doubled",
        "rootCause": "Exponent Rule Confused — It uses the power \\(−1\\) instead of the power \\(−2\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "Give the ratio \\(400\\) ml : \\(4\\) litres in its lowest terms.",
    "options": [
      {
        "text": "\\(1 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(1 : 1\\). It changes litres to ml using \\(100\\) instead of \\(1000\\). There are \\(1000\\) ml in \\(1\\) litre.",
        "misconceptionId": "G9-UNITS:w7-A"
      },
      {
        "text": "\\(100 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(100 : 1\\). It writes the numbers \\(400\\) and \\(4\\) as a ratio and ignores the units. \\(4\\) litres is \\(4000\\) ml, so both parts must be in the same unit first.",
        "misconceptionId": "G9-RATIO:w7-B"
      },
      {
        "text": "\\(1 : 10\\)",
        "correct": true,
        "feedback": "Correct. Change \\(4\\) litres to ml: \\(4 × 1000 = 4000\\). The ratio is \\(400 : 4000\\), and dividing both parts by \\(400\\) gives \\(1 : 10\\)."
      },
      {
        "text": "\\(400 : 4000\\)",
        "correct": false,
        "feedback": "Chose \\(400 : 4000\\). It changes the units correctly but does not simplify. Both parts can be divided by \\(400\\).",
        "misconceptionId": "G9-CANCEL:w7-D"
      }
    ],
    "retryHint": "Both parts must be in the same unit before you simplify. Change the larger unit into the smaller one, then divide both parts by their common factor.",
    "backward": "Simplifying a ratio, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter areas are changed between cm² and m², which uses the square of the length conversion.",
    "misconceptions": [
      {
        "misconceptionId": "G9-UNITS:w7-A",
        "description": "Chose \\(1 : 1\\)",
        "rootCause": "Unit Conversion Error — It changes litres to ml using \\(100\\) instead of \\(1000\\).",
        "remediation": "There are \\(1000\\) ml in \\(1\\) litre."
      },
      {
        "misconceptionId": "G9-RATIO:w7-B",
        "description": "Chose \\(100 : 1\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It writes the numbers \\(400\\) and \\(4\\) as a ratio and ignores the units.",
        "remediation": "\\(4\\) litres is \\(4000\\) ml, so both parts must be in the same unit first."
      },
      {
        "misconceptionId": "G9-CANCEL:w7-D",
        "description": "Chose \\(400 : 4000\\)",
        "rootCause": "Fraction Not Fully Simplified (Cancelling) — It changes the units correctly but does not simplify.",
        "remediation": "Both parts can be divided by \\(400\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A project lasts \\(2\\) days. How many hours is that?",
    "options": [
      {
        "text": "\\(48\\)",
        "correct": true,
        "feedback": "Correct. There are \\(24\\) hours in a day, so \\(2\\) days is \\(2 × 24 = 48\\) hours."
      },
      {
        "text": "\\(24\\)",
        "correct": false,
        "feedback": "Chose \\(24\\). It multiplies by \\(12\\). There are \\(24\\) hours in a day.",
        "misconceptionId": "G9-WRONGOP:w8-B"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). It multiplies by \\(7\\), the number of days in a week.",
        "misconceptionId": "G9-PROPORTION:w8-C"
      },
      {
        "text": "\\(120\\)",
        "correct": false,
        "feedback": "Chose \\(120\\). It multiplies by \\(60\\). There are \\(24\\) hours in a day.",
        "misconceptionId": "G9-WRONGOP:w8-D"
      }
    ],
    "retryHint": "There are \\(24\\) hours in a day. To change days into hours, multiply by \\(24\\). To change hours into days, divide by \\(24\\).",
    "backward": "Multiplying by \\(24\\) to change days to hours, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter the time axis of a distance-time graph is read in hours and minutes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:w8-B",
        "description": "Chose \\(24\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(12\\).",
        "remediation": "There are \\(24\\) hours in a day."
      },
      {
        "misconceptionId": "G9-PROPORTION:w8-C",
        "description": "Chose \\(14\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It multiplies by \\(7\\), the number of days in a week.",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-WRONGOP:w8-D",
        "description": "Chose \\(120\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(60\\).",
        "remediation": "There are \\(24\\) hours in a day."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "Meera earns ₹\\(2000\\) for \\(25\\) hours of work. Deepa earns ₹\\(2400\\) for \\(40\\) hours of work. How much more per hour does Meera earn than Deepa?",
    "options": [
      {
        "text": "₹\\(80\\)",
        "correct": false,
        "feedback": "Chose ₹\\(80\\). It is Meera's pay per hour. The question asks how much more Meera earns than Deepa.",
        "misconceptionId": "G9-TIME:d1-A"
      },
      {
        "text": "₹\\(60\\)",
        "correct": false,
        "feedback": "Chose ₹\\(60\\). It is Deepa's pay per hour. The question asks how much more Meera earns than Deepa.",
        "misconceptionId": "G9-TIME:d1-B"
      },
      {
        "text": "₹\\(20\\)",
        "correct": true,
        "feedback": "Correct. Meera earns ₹\\(2000 ÷ 25 =\\) ₹\\(80\\) per hour and Deepa earns ₹\\(2400 ÷ 40 =\\) ₹\\(60\\) per hour. The difference is ₹\\(80 −\\) ₹\\(60 =\\) ₹\\(20\\) per hour."
      },
      {
        "text": "₹\\(16\\)",
        "correct": false,
        "feedback": "Chose ₹\\(16\\). It divides the difference in the total pay by Meera's hours only.",
        "misconceptionId": "G9-TIME:d1-D"
      }
    ],
    "backward": "Finding a rate per hour, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in comparing two rates of pay.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d1-A",
        "description": "Chose ₹\\(80\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It is Meera's pay per hour.",
        "remediation": "The question asks how much more Meera earns than Deepa."
      },
      {
        "misconceptionId": "G9-TIME:d1-B",
        "description": "Chose ₹\\(60\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It is Deepa's pay per hour.",
        "remediation": "The question asks how much more Meera earns than Deepa."
      },
      {
        "misconceptionId": "G9-TIME:d1-D",
        "description": "Chose ₹\\(16\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It divides the difference in the total pay by Meera's hours only.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "A bus goes from town A to town B at \\(40\\) km/h and returns along the same road at \\(24\\) km/h. What is its average speed for the whole journey?",
    "options": [
      {
        "text": "\\(30\\) km/h",
        "correct": true,
        "feedback": "Correct. Take the distance each way as \\(120\\) km. The time out is \\(120 ÷ 40 = 3\\) hours and the time back is \\(120 ÷ 24 = 5\\) hours. The total distance is \\(240\\) km in \\(8\\) hours, so the average speed is \\(240 ÷ 8 = 30\\) km/h."
      },
      {
        "text": "\\(24\\) km/h",
        "correct": false,
        "feedback": "Chose \\(24\\) km/h. It is the slower of the two speeds. The journey also spends time at the faster speed.",
        "misconceptionId": "G9-WRONGQ:d2-B"
      },
      {
        "text": "\\(40\\) km/h",
        "correct": false,
        "feedback": "Chose \\(40\\) km/h. It is the faster of the two speeds. The journey also spends time at the slower speed.",
        "misconceptionId": "G9-WRONGQ:d2-C"
      },
      {
        "text": "\\(32\\) km/h",
        "correct": false,
        "feedback": "Chose \\(32\\) km/h. It is the mean of the two speeds. More time is spent travelling at the slower speed, so the average speed is closer to the slower speed.",
        "misconceptionId": "G9-WRONGQ:d2-D"
      }
    ],
    "backward": "Total distance divided by total time, from earlier years.",
    "forward": "In a later chapter a mean is a total divided by a number of values, the same method as an average speed.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d2-B",
        "description": "Chose \\(24\\) km/h",
        "rootCause": "Wrong Value Reported — It is the slower of the two speeds.",
        "remediation": "The journey also spends time at the faster speed."
      },
      {
        "misconceptionId": "G9-WRONGQ:d2-C",
        "description": "Chose \\(40\\) km/h",
        "rootCause": "Wrong Value Reported — It is the faster of the two speeds.",
        "remediation": "The journey also spends time at the slower speed."
      },
      {
        "misconceptionId": "G9-WRONGQ:d2-D",
        "description": "Chose \\(32\\) km/h",
        "rootCause": "Wrong Value Reported — It is the mean of the two speeds.",
        "remediation": "More time is spent travelling at the slower speed, so the average speed is closer to the slower speed."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "A car travels \\(192\\) km on \\(12\\) litres of petrol. How far can it travel on \\(40\\) litres, at the same rate?",
    "options": [
      {
        "text": "\\(624\\) km",
        "correct": false,
        "feedback": "Chose \\(624\\) km. It is the distance for \\(39\\) litres.",
        "misconceptionId": "G9-WRONGQ:d3-A"
      },
      {
        "text": "\\(640\\) km",
        "correct": true,
        "feedback": "Correct. It travels \\(192 ÷ 12 = 16\\) km on each litre, so on \\(40\\) litres it travels \\(16 × 40 = 640\\) km."
      },
      {
        "text": "\\(16\\) km",
        "correct": false,
        "feedback": "Chose \\(16\\) km. It is the distance for one litre.",
        "misconceptionId": "G9-WRONGQ:d3-C"
      },
      {
        "text": "\\(57.6\\) km",
        "correct": false,
        "feedback": "Chose \\(57.6\\) km. It uses inverse proportion. More petrol gives a longer distance.",
        "misconceptionId": "G9-PROPORTION:d3-D"
      }
    ],
    "backward": "The unitary method, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in finding the value of one unit and then scaling it up.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d3-A",
        "description": "Chose \\(624\\) km",
        "rootCause": "Wrong Value Reported — It is the distance for \\(39\\) litres.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d3-C",
        "description": "Chose \\(16\\) km",
        "rootCause": "Wrong Value Reported — It is the distance for one litre.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-PROPORTION:d3-D",
        "description": "Chose \\(57.6\\) km",
        "rootCause": "Direct and Inverse Proportion Confused — It uses inverse proportion.",
        "remediation": "More petrol gives a longer distance."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A shop is open from \\(10{:}30\\) to \\(16{:}00\\), with a break of \\(45\\) minutes in the middle when it is closed. For how long is it open to the public?",
    "options": [
      {
        "text": "\\(4\\) h",
        "correct": false,
        "feedback": "Chose \\(4\\) h. It takes the break away twice.",
        "misconceptionId": "G9-GRAPHSOLVE:d4-A"
      },
      {
        "text": "\\(6\\) h \\(15\\) min",
        "correct": false,
        "feedback": "Chose \\(6\\) h \\(15\\) min. It adds the break. It should be taken away.",
        "misconceptionId": "G9-WRONGOP:d4-B"
      },
      {
        "text": "\\(4\\) h \\(45\\) min",
        "correct": true,
        "feedback": "Correct. From \\(10{:}30\\) to \\(16{:}00\\) is \\(330\\) minutes, which is \\(5\\) h \\(30\\) min. Taking away the \\(45\\)-minute break leaves \\(330 − 45 = 285\\) minutes, which is \\(4\\) h \\(45\\) min."
      },
      {
        "text": "\\(5\\) h \\(30\\) min",
        "correct": false,
        "feedback": "Chose \\(5\\) h \\(30\\) min. It is the time from opening to closing. The break must be taken away.",
        "misconceptionId": "G9-OTHER:d4-D"
      }
    ],
    "backward": "Subtracting a number of minutes, from earlier years.",
    "forward": "In a later chapter the difference between two times on a graph axis gives the time taken for one stage of a journey.",
    "misconceptions": [
      {
        "misconceptionId": "G9-GRAPHSOLVE:d4-A",
        "description": "Chose \\(4\\) h",
        "rootCause": "Missing Solution When Reading a Graph — It takes the break away twice.",
        "remediation": "Follow the line all the way across the grid and list every crossing; give the x-values of the meeting points."
      },
      {
        "misconceptionId": "G9-WRONGOP:d4-B",
        "description": "Chose \\(6\\) h \\(15\\) min",
        "rootCause": "Wrong Operation Substituted — It adds the break.",
        "remediation": "It should be taken away."
      },
      {
        "misconceptionId": "G9-OTHER:d4-D",
        "description": "Chose \\(5\\) h \\(30\\) min",
        "rootCause": "Not Yet Grouped (Grade 9) — It is the time from opening to closing.",
        "remediation": "The break must be taken away."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "A paint is mixed from blue, white and yellow in the ratio \\(1 : 4 : 6\\) by volume. How many litres of blue are needed to make \\(22\\) litres of paint?",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). It is the amount of yellow, not of blue.",
        "misconceptionId": "G9-WRONGQ:d5-A"
      },
      {
        "text": "\\(2\\)",
        "correct": true,
        "feedback": "Correct. There are \\(1 + 4 + 6 = 11\\) parts. One part is \\(22 ÷ 11 = 2\\) litres, so the blue is \\(1 × 2 = 2\\) litres."
      },
      {
        "text": "\\(8\\)",
        "correct": false,
        "feedback": "Chose \\(8\\). It is the amount of white, not of blue.",
        "misconceptionId": "G9-WRONGQ:d5-C"
      },
      {
        "text": "\\(22\\)",
        "correct": false,
        "feedback": "Chose \\(22\\). It divides \\(22\\) by \\(1\\) only. First find one part by dividing by all \\(11\\) parts.",
        "misconceptionId": "G9-INCOMPLETE:d5-D"
      }
    ],
    "backward": "Adding the parts of a ratio to find the total number of parts, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter the angles of a pie chart are found by sharing \\(360\\)° in the ratio of the data.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d5-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Wrong Value Reported — It is the amount of yellow, not of blue.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-WRONGQ:d5-C",
        "description": "Chose \\(8\\)",
        "rootCause": "Wrong Value Reported — It is the amount of white, not of blue.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d5-D",
        "description": "Chose \\(22\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides \\(22\\) by \\(1\\) only.",
        "remediation": "First find one part by dividing by all \\(11\\) parts."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(d \\propto \\frac{1}{\\sqrt[3]{n}}\\). When \\(n = 8\\), \\(d = 180\\). Find the positive value of \\(n\\) when \\(d = 120\\).",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). It finds \\(\\sqrt[3]{n}\\) but does not go on to find \\(n\\).",
        "misconceptionId": "G9-SURD:d6-A"
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). It squares \\(3\\) instead of cubing it.",
        "misconceptionId": "G9-WRONGOP:d6-B"
      },
      {
        "text": "\\(27\\)",
        "correct": true,
        "feedback": "Correct. \\(d = \\frac{k}{\\sqrt[3]{n}}\\). When \\(n = 8\\), \\(180 = \\frac{k}{2}\\), so \\(k = 360\\). When \\(d = 120\\), \\(120 = \\frac{360}{\\sqrt[3]{n}}\\), so \\(\\sqrt[3]{n} = 3\\), so \\(n = 3^{3} = 27\\)."
      },
      {
        "text": "\\(360\\)",
        "correct": false,
        "feedback": "Chose \\(360\\). It is the constant of proportionality, not \\(n\\).",
        "misconceptionId": "G9-WRONGQ:d6-D"
      }
    ],
    "backward": "Square roots and cube roots of whole numbers, from Chapter 1 (Ch1).",
    "forward": "In a later chapter a power such as \\(y = kx^{2}\\) or \\(y = kx^{3}\\) is drawn as a curve and read for values of \\(x\\) and \\(y\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-SURD:d6-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Surd Rule Misapplied (Square Root) — It finds \\(\\sqrt[3]{n}\\) but does not go on to find \\(n\\).",
        "remediation": "Simplify surds using √(ab) = √a × √b; a root does not split over + or −, and it stays until it is squared."
      },
      {
        "misconceptionId": "G9-WRONGOP:d6-B",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Operation Substituted — It squares \\(3\\) instead of cubing it.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGQ:d6-D",
        "description": "Chose \\(360\\)",
        "rootCause": "Wrong Value Reported — It is the constant of proportionality, not \\(n\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A flight leaves Hyderabad at \\(23{:}50\\) and takes \\(3\\) h \\(40\\) min. Bangkok time is \\(1\\) hour \\(30\\) minutes ahead of Hyderabad time. What is the local time in Bangkok when the flight lands?",
    "options": [
      {
        "text": "\\(03{:}30\\)",
        "correct": false,
        "feedback": "Chose \\(03{:}30\\). It is the arrival time in Hyderabad time, not the local time in Bangkok.",
        "misconceptionId": "G9-WRONGQ:d7-A"
      },
      {
        "text": "\\(04{:}30\\)",
        "correct": false,
        "feedback": "Chose \\(04{:}30\\). It uses only the \\(1\\) whole hour and ignores the \\(30\\) minutes.",
        "misconceptionId": "G9-TIME:d7-B"
      },
      {
        "text": "\\(01{:}20\\)",
        "correct": false,
        "feedback": "Chose \\(01{:}20\\). It applies the time difference to the departure time but leaves out the length of the flight.",
        "misconceptionId": "G9-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(05{:}00\\)",
        "correct": true,
        "feedback": "Correct. The flight lands at \\(23{:}50 + 3\\) h \\(40\\) min = \\(03{:}30\\) Hyderabad time. Bangkok is \\(1\\) hour \\(30\\) minutes ahead, so the local time is \\(05{:}00\\)."
      }
    ],
    "backward": "Adding and subtracting hours on a clock, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding the local arrival time after a flight.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d7-A",
        "description": "Chose \\(03{:}30\\)",
        "rootCause": "Wrong Value Reported — It is the arrival time in Hyderabad time, not the local time in Bangkok.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-TIME:d7-B",
        "description": "Chose \\(04{:}30\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It uses only the \\(1\\) whole hour and ignores the \\(30\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d7-C",
        "description": "Chose \\(01{:}20\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It applies the time difference to the departure time but leaves out the length of the flight.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto x^{2}\\). What happens to \\(y\\) when \\(x\\) is doubled?",
    "options": [
      {
        "text": "\\(y\\) is multiplied by \\(4\\)",
        "correct": true,
        "feedback": "Correct. When \\(x\\) is doubled, \\(x^{2}\\) is multiplied by \\(4\\). So \\(y\\) is multiplied by \\(4\\)."
      },
      {
        "text": "\\(y\\) is doubled",
        "correct": false,
        "feedback": "Chose \\(y\\) is doubled. It applies the change in \\(x\\) to \\(y\\) directly, ignoring the power or root.",
        "misconceptionId": "G9-INDEX:d8-B"
      },
      {
        "text": "\\(y\\) is divided by \\(4\\)",
        "correct": false,
        "feedback": "Chose \\(y\\) is divided by \\(4\\). It is the opposite change. When \\(y\\) is directly proportional to a power or root of \\(x\\), \\(y\\) changes in the same direction as \\(x\\).",
        "misconceptionId": "G9-WRONGOP:d8-C"
      },
      {
        "text": "\\(y\\) is multiplied by \\(8\\)",
        "correct": false,
        "feedback": "Chose \\(y\\) is multiplied by \\(8\\). It uses the power \\(3\\) instead of the power \\(2\\).",
        "misconceptionId": "G9-INDEX:d8-D"
      }
    ],
    "backward": "Multiplying and dividing by a scale factor, from earlier years.",
    "forward": "In a later chapter \\(y = kx^{3}\\) is drawn as a cubic curve.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INDEX:d8-B",
        "description": "Chose \\(y\\) is doubled",
        "rootCause": "Exponent Rule Confused — It applies the change in \\(x\\) to \\(y\\) directly, ignoring the power or root.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-WRONGOP:d8-C",
        "description": "Chose \\(y\\) is divided by \\(4\\)",
        "rootCause": "Wrong Operation Substituted — It is the opposite change.",
        "remediation": "When \\(y\\) is directly proportional to a power or root of \\(x\\), \\(y\\) changes in the same direction as \\(x\\)."
      },
      {
        "misconceptionId": "G9-INDEX:d8-D",
        "description": "Chose \\(y\\) is multiplied by \\(8\\)",
        "rootCause": "Exponent Rule Confused — It uses the power \\(3\\) instead of the power \\(2\\).",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "In a salad dressing, the ratio of vinegar to oil is \\(1 : 4\\). What percentage of the mixture is oil?",
    "options": [
      {
        "text": "\\(80\\%\\)",
        "correct": true,
        "feedback": "Correct. There are \\(1 + 4 = 5\\) parts altogether. The oil is \\(\\frac{4}{5} = 0.8\\) of the mixture, which is \\(80\\%\\)."
      },
      {
        "text": "\\(40\\%\\)",
        "correct": false,
        "feedback": "Chose \\(40\\%\\). It multiplies \\(4\\) by \\(10\\). The percentage is \\(4\\) out of \\(5\\), multiplied by \\(100\\).",
        "misconceptionId": "G9-WRONGOP:d9-B"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). It is the percentage of vinegar.",
        "misconceptionId": "G9-WRONGQ:d9-C"
      },
      {
        "text": "\\(400\\%\\)",
        "correct": false,
        "feedback": "Chose \\(400\\%\\). It compares oil with vinegar, a part to a part. The percentage is out of the whole mixture, \\(5\\) parts.",
        "misconceptionId": "G9-RATIO:d9-D"
      }
    ],
    "backward": "Converting a fraction to a percentage, from Stage 9 (S9-Ch3).",
    "forward": "Later in this chapter the same skill returns in writing one share of a ratio as a percentage.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d9-B",
        "description": "Chose \\(40\\%\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(4\\) by \\(10\\).",
        "remediation": "The percentage is \\(4\\) out of \\(5\\), multiplied by \\(100\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:d9-C",
        "description": "Chose \\(20\\%\\)",
        "rootCause": "Wrong Value Reported — It is the percentage of vinegar.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-RATIO:d9-D",
        "description": "Chose \\(400\\%\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It compares oil with vinegar, a part to a part.",
        "remediation": "The percentage is out of the whole mixture, \\(5\\) parts."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(8\\) workers can finish a job in \\(15\\) days. After \\(3\\) days, \\(4\\) more workers join. A learner finds how many more days are needed. Step 1: Worker-days left = \\(8 × 15 − 3 = 117\\); Step 2: Workers now = \\(8 + 4 = 12\\); Step 3: Days to finish = \\(117 ÷ 12 = 9.75\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 correctly uses the line before it, so it is not the first mistake. The first false line is Step 1.",
        "misconceptionId": "G9-STEP:d10-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose “There is no mistake”. Step 1 is wrong: the \\(3\\) days already worked must be taken from the \\(15\\) days before multiplying, so the work left is \\(96\\) worker-days, not \\(117\\).",
        "misconceptionId": "G9-STEP:d10-B"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 correctly uses the line before it, so it is not the first mistake. The first false line is Step 1.",
        "misconceptionId": "G9-STEP:d10-C"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: the \\(3\\) days already worked must be taken from the \\(15\\) days before multiplying, so the work left is \\(96\\) worker-days, not \\(117\\). Later lines can look tidy because they build on the wrong line; the mistake is still the first line that is false."
      }
    ],
    "backward": "Inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in finding the first mistake in an inverse-proportion calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d10-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 correctly uses the line before it, so it is not the first mistake.",
        "remediation": "The first false line is Step 1."
      },
      {
        "misconceptionId": "G9-STEP:d10-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: the \\(3\\) days already worked must be taken from the \\(15\\) days before multiplying, so the work left is \\(96\\) worker-days, not \\(117\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d10-C",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 correctly uses the line before it, so it is not the first mistake.",
        "remediation": "The first false line is Step 1."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "At Bank A, \\(1\\) Thai baht = ₹\\(2.5\\). Bank B gives \\(42\\) Thai baht for every ₹\\(100\\). Hema wants to change ₹\\(2000\\). Which bank gives more Thai baht?",
    "options": [
      {
        "text": "Not enough information",
        "correct": false,
        "feedback": "Chose “Not enough information”. It treats the two rates as impossible to compare because they are written differently. Both can be turned into Thai baht for the same amount of rupees.",
        "misconceptionId": "G9-COMPARE:d11-A"
      },
      {
        "text": "Bank B",
        "correct": true,
        "feedback": "Correct. Bank A gives ₹\\(2000 ÷ 2.5 = 800\\) Thai baht. Bank B gives ₹\\(2000 ÷ 100 × 42 = 840\\) Thai baht. Bank B gives more."
      },
      {
        "text": "Bank A",
        "correct": false,
        "feedback": "Chose Bank A. It gives \\(800\\) Thai baht, which is fewer than the other bank gives, \\(840\\).",
        "misconceptionId": "G9-OTHER:d11-C"
      },
      {
        "text": "Both give the same",
        "correct": false,
        "feedback": "Chose “Both give the same”. It compares the rates without calculating. The banks give \\(800\\) and \\(840\\) Thai baht, which are not equal.",
        "misconceptionId": "G9-COMPARE:d11-D"
      }
    ],
    "backward": "Dividing an amount by the price of one unit, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a conversion such as rupees to another currency is drawn as a straight line through the origin.",
    "misconceptions": [
      {
        "misconceptionId": "G9-COMPARE:d11-A",
        "description": "Chose Not enough information",
        "rootCause": "Values Not Actually Compared — It treats the two rates as impossible to compare because they are written differently.",
        "remediation": "Both can be turned into Thai baht for the same amount of rupees."
      },
      {
        "misconceptionId": "G9-OTHER:d11-C",
        "description": "Chose Bank A",
        "rootCause": "Not Yet Grouped (Grade 9) — It gives \\(800\\) Thai baht, which is fewer than the other bank gives, \\(840\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-COMPARE:d11-D",
        "description": "Chose Both give the same",
        "rootCause": "Values Not Actually Compared — It compares the rates without calculating.",
        "remediation": "The banks give \\(800\\) and \\(840\\) Thai baht, which are not equal."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Bus A travels \\(160\\) km in \\(2\\) hours. Bus B travels \\(300\\) km in \\(5\\) hours. By how many km/h is the average speed of bus A greater than that of bus B?",
    "options": [
      {
        "text": "\\(70\\) km/h",
        "correct": false,
        "feedback": "Chose \\(70\\) km/h. It divides the difference in distance by the time of bus A only.",
        "misconceptionId": "G9-INCOMPLETE:d12-A"
      },
      {
        "text": "\\(80\\) km/h",
        "correct": false,
        "feedback": "Chose \\(80\\) km/h. It is the speed of bus A. The question asks for the difference between the two speeds.",
        "misconceptionId": "G9-WRONGQ:d12-B"
      },
      {
        "text": "\\(60\\) km/h",
        "correct": false,
        "feedback": "Chose \\(60\\) km/h. It is the speed of bus B. The question asks for the difference between the two speeds.",
        "misconceptionId": "G9-WRONGQ:d12-C"
      },
      {
        "text": "\\(20\\) km/h",
        "correct": true,
        "feedback": "Correct. Bus A: \\(160 ÷ 2 = 80\\) km/h. Bus B: \\(300 ÷ 5 = 60\\) km/h. The difference is \\(80 − 60 = 20\\) km/h."
      }
    ],
    "backward": "Finding an average speed, from earlier years.",
    "forward": "Later in this chapter the same skill returns in comparing the average speeds of two vehicles.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:d12-A",
        "description": "Chose \\(70\\) km/h",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It divides the difference in distance by the time of bus A only.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-WRONGQ:d12-B",
        "description": "Chose \\(80\\) km/h",
        "rootCause": "Wrong Value Reported — It is the speed of bus A.",
        "remediation": "The question asks for the difference between the two speeds."
      },
      {
        "misconceptionId": "G9-WRONGQ:d12-C",
        "description": "Chose \\(60\\) km/h",
        "rootCause": "Wrong Value Reported — It is the speed of bus B.",
        "remediation": "The question asks for the difference between the two speeds."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "₹\\(84\\) is shared in the ratio \\(3 : 4\\). A learner works out the larger share. Step 1: Number of equal parts = \\(3 + 4 = 7\\); Step 2: Value of one part = \\(84 ÷ 7 = 12\\); Step 3: Larger share = \\(4 × 12 = 48\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": true,
        "feedback": "Correct. Every step is correct: step \\(1\\) adds the ratio numbers to find \\(7\\) parts; step \\(2\\) divides \\(84\\) by \\(7\\) to find the value of one part; step \\(3\\) multiplies one part by \\(4\\), the larger ratio number."
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it adds the ratio numbers to find \\(7\\) parts.",
        "misconceptionId": "G9-STEP:d13-B"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 is correct: it multiplies one part by \\(4\\), the larger ratio number.",
        "misconceptionId": "G9-STEP:d13-C"
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: it divides \\(84\\) by \\(7\\) to find the value of one part.",
        "misconceptionId": "G9-STEP:d13-D"
      }
    ],
    "backward": "Sharing an amount in a ratio, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in finding the first mistake in a ratio calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d13-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it adds the ratio numbers to find \\(7\\) parts.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d13-C",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 is correct: it multiplies one part by \\(4\\), the larger ratio number.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d13-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it divides \\(84\\) by \\(7\\) to find the value of one part.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto x^{3}\\). The table shows some values. \\(x\\): \\(2\\), \\(3\\), \\(5\\). \\(y\\): \\(48\\), \\(162\\), ?. Find the missing value of \\(y\\).",
    "options": [
      {
        "text": "\\(276\\)",
        "correct": false,
        "feedback": "Chose \\(276\\). It continues the \\(y\\)-values in equal steps, but the \\(x\\)-values do not go up in equal steps.",
        "misconceptionId": "G9-OTHER:d14-A"
      },
      {
        "text": "\\(270\\)",
        "correct": false,
        "feedback": "Chose \\(270\\). It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root.",
        "misconceptionId": "G9-INDEX:d14-B"
      },
      {
        "text": "\\(750\\)",
        "correct": true,
        "feedback": "Correct. The constant is \\(k = 6\\), found from \\(x = 2\\) and \\(y = 48\\). When \\(x = 5\\), \\(y = 750\\)."
      },
      {
        "text": "\\(97.2\\)",
        "correct": false,
        "feedback": "Chose \\(97.2\\). It treats \\(y\\) as inversely proportional to \\(x\\). Here \\(y\\) increases as \\(x\\) increases.",
        "misconceptionId": "G9-PROPORTION:d14-D"
      }
    ],
    "backward": "Powers of whole numbers, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same skill again for finding a missing value in a table when \\(y\\) depends on a power of \\(x\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-OTHER:d14-A",
        "description": "Chose \\(276\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It continues the \\(y\\)-values in equal steps, but the \\(x\\)-values do not go up in equal steps.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-INDEX:d14-B",
        "description": "Chose \\(270\\)",
        "rootCause": "Exponent Rule Confused — It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-PROPORTION:d14-D",
        "description": "Chose \\(97.2\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It treats \\(y\\) as inversely proportional to \\(x\\).",
        "remediation": "Here \\(y\\) increases as \\(x\\) increases."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "The number of days a job takes is inversely proportional to the number of workers. The number of workers is decreased by \\(20\\%\\). By what percentage does the number of days increase?",
    "options": [
      {
        "text": "\\(125\\%\\)",
        "correct": false,
        "feedback": "Chose \\(125\\%\\). It is the percentage that the number of days becomes, not the increase.",
        "misconceptionId": "G9-WRONGQ:d15-A"
      },
      {
        "text": "\\(20\\%\\)",
        "correct": false,
        "feedback": "Chose \\(20\\%\\). It uses the same percentage as the decrease. A decrease of \\(20\\%\\) in one quantity does not give an increase of \\(20\\%\\) in the other.",
        "misconceptionId": "G9-MULTIPLIER:d15-B"
      },
      {
        "text": "\\(25\\%\\)",
        "correct": true,
        "feedback": "Correct. The number of workers is multiplied by \\(0.8\\), so the number of days is divided by \\(0.8\\). That is \\(125\\%\\) of the old amount, which is an increase of \\(25\\%\\)."
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). It is \\(80\\%\\), the number of workers as a percentage of the old amount.",
        "misconceptionId": "G9-MULTIPLIER:d15-D"
      }
    ],
    "backward": "Inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a proportion such as \\(y = kx^{2}\\) is written as a function \\(f(x) = kx^{2}\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d15-A",
        "description": "Chose \\(125\\%\\)",
        "rootCause": "Wrong Value Reported — It is the percentage that the number of days becomes, not the increase.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d15-B",
        "description": "Chose \\(20\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It uses the same percentage as the decrease.",
        "remediation": "A decrease of \\(20\\%\\) in one quantity does not give an increase of \\(20\\%\\) in the other."
      },
      {
        "misconceptionId": "G9-MULTIPLIER:d15-D",
        "description": "Chose \\(80\\%\\)",
        "rootCause": "Percentage Multiplier Misapplied — It is \\(80\\%\\), the number of workers as a percentage of the old amount.",
        "remediation": "Turn each percentage change into a multiplier (e.g. +5% → 1.05, −20% → 0.80) and multiply the multipliers."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "A heater uses \\(1.5\\) units of electricity each hour. Each unit costs ₹\\(8\\). What is the cost of running it for \\(8\\) hours?",
    "options": [
      {
        "text": "₹\\(96\\)",
        "correct": true,
        "feedback": "Correct. Each hour it uses \\(1.5\\) units of electricity, which costs \\(1.5 ×\\) ₹\\(8 =\\) ₹\\(12\\). For \\(8\\) hours the cost is ₹\\(12 × 8 =\\) ₹\\(96\\)."
      },
      {
        "text": "₹\\(64\\)",
        "correct": false,
        "feedback": "Chose ₹\\(64\\). It ignores the \\(1.5\\) units of electricity used each hour.",
        "misconceptionId": "G9-TIME:d16-B"
      },
      {
        "text": "₹\\(76\\)",
        "correct": false,
        "feedback": "Chose ₹\\(76\\). It multiplies the sum \\(1.5 + 8\\) by \\(8\\). The number of units of electricity must be multiplied by the cost of each unit.",
        "misconceptionId": "G9-WRONGOP:d16-C"
      },
      {
        "text": "₹\\(12\\)",
        "correct": false,
        "feedback": "Chose ₹\\(12\\). It is the cost for \\(1\\) hour only. It must be multiplied by \\(8\\).",
        "misconceptionId": "G9-WRONGQ:d16-D"
      }
    ],
    "backward": "Multiplying money by a quantity, from earlier years.",
    "forward": "In a later chapter a price per unit is the gradient of a straight-line graph of cost against quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d16-B",
        "description": "Chose ₹\\(64\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It ignores the \\(1.5\\) units of electricity used each hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGOP:d16-C",
        "description": "Chose ₹\\(76\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies the sum \\(1.5 + 8\\) by \\(8\\).",
        "remediation": "The number of units of electricity must be multiplied by the cost of each unit."
      },
      {
        "misconceptionId": "G9-WRONGQ:d16-D",
        "description": "Chose ₹\\(12\\)",
        "rootCause": "Wrong Value Reported — It is the cost for \\(1\\) hour only.",
        "remediation": "It must be multiplied by \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "The time in Doha is \\(2\\) hours \\(30\\) minutes behind the time in Hyderabad. A parcel is scanned at \\(01{:}45\\) Hyderabad time. What is the time and day in Doha, compared with the day in Hyderabad?",
    "options": [
      {
        "text": "\\(23{:}27\\) the day before",
        "correct": false,
        "feedback": "Chose \\(23{:}27\\) the day before. It treats \\(30\\) minutes as \\(30\\) hundredths of an hour.",
        "misconceptionId": "G9-TIME:d17-A"
      },
      {
        "text": "\\(23{:}15\\) the day before",
        "correct": true,
        "feedback": "Correct. Doha is \\(2\\) hours \\(30\\) minutes behind Hyderabad, so \\(01{:}45 − 2\\) hours \\(30\\) minutes = \\(23{:}15\\), which is the day before."
      },
      {
        "text": "\\(04{:}15\\) the same day",
        "correct": false,
        "feedback": "Chose \\(04{:}15\\) the same day. It moves the clock the wrong way. Doha is behind, so its time is earlier.",
        "misconceptionId": "G9-OTHER:d17-C"
      },
      {
        "text": "\\(23{:}45\\) the day before",
        "correct": false,
        "feedback": "Chose \\(23{:}45\\) the day before. It uses only the \\(2\\) whole hours and ignores the \\(30\\) minutes.",
        "misconceptionId": "G9-TIME:d17-D"
      }
    ],
    "backward": "The \\(12\\)-hour and \\(24\\)-hour clock, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding the time and the day in another time zone.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:d17-A",
        "description": "Chose \\(23{:}27\\) the day before",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats \\(30\\) minutes as \\(30\\) hundredths of an hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-OTHER:d17-C",
        "description": "Chose \\(04{:}15\\) the same day",
        "rootCause": "Not Yet Grouped (Grade 9) — It moves the clock the wrong way.",
        "remediation": "Doha is behind, so its time is earlier."
      },
      {
        "misconceptionId": "G9-TIME:d17-D",
        "description": "Chose \\(23{:}45\\) the day before",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It uses only the \\(2\\) whole hours and ignores the \\(30\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Town A has \\(7500\\) people in an area of \\(15\\) km². Town B has \\(3600\\) people, but its area is not given. Which town is more densely populated?",
    "options": [
      {
        "text": "Town A",
        "correct": false,
        "feedback": "Chose Town A. It takes the \\(500\\) people per km² of town A as the larger density without knowing the density of town B, which needs the area of town B.",
        "misconceptionId": "G9-RATE:d18-A"
      },
      {
        "text": "Same density",
        "correct": false,
        "feedback": "Chose Same density. It assumes the two densities are equal, but the density of town B cannot be worked out without its area.",
        "misconceptionId": "G9-RATE:d18-B"
      },
      {
        "text": "Not enough information",
        "correct": true,
        "feedback": "Correct. Population density is the number of people divided by the area. The area of town B is not given, so its density cannot be found and the two towns cannot be compared."
      },
      {
        "text": "Town B",
        "correct": false,
        "feedback": "Chose Town B. It guesses that the smaller town is denser. Without the area of town B its density cannot be found.",
        "misconceptionId": "G9-COMPARE:d18-D"
      }
    ],
    "backward": "Dividing one measure by another to make a rate, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter frequency density is a frequency divided by a class width, a rate like population density.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d18-A",
        "description": "Chose Town A",
        "rootCause": "Rate Misread (Speed, Density, Average) — It takes the \\(500\\) people per km² of town A as the larger density without knowing the density of town B, which needs the area of town B.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-RATE:d18-B",
        "description": "Chose Same density",
        "rootCause": "Rate Misread (Speed, Density, Average) — It assumes the two densities are equal, but the density of town B cannot be worked out without its area.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-COMPARE:d18-D",
        "description": "Chose Town B",
        "rootCause": "Values Not Actually Compared — It guesses that the smaller town is denser.",
        "remediation": "Without the area of town B its density cannot be found."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A channel shows a \\(30\\)-minute programme \\(7\\) times, one straight after the other, starting at \\(16{:}50\\). At what time does the last showing finish?",
    "options": [
      {
        "text": "\\(20{:}50\\)",
        "correct": false,
        "feedback": "Chose \\(20{:}50\\). It adds \\(8\\) showings instead of \\(7\\).",
        "misconceptionId": "G9-WRONGOP:d19-A"
      },
      {
        "text": "\\(22{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(22{:}40\\). It treats \\(3.5\\) hours as \\(350\\) minutes.",
        "misconceptionId": "G9-TIME:d19-B"
      },
      {
        "text": "\\(19{:}50\\)",
        "correct": false,
        "feedback": "Chose \\(19{:}50\\). It adds only \\(6\\) showings. The last showing must also be counted.",
        "misconceptionId": "G9-INCOMPLETE:d19-C"
      },
      {
        "text": "\\(20{:}20\\)",
        "correct": true,
        "feedback": "Correct. The total time is \\(7 × 30 = 210\\) minutes, which is \\(3\\) h \\(30\\) min. \\(16{:}50 + 3\\) h \\(30\\) min = \\(20{:}20\\)."
      }
    ],
    "backward": "Multiplying a duration by a number of repeats, from earlier years.",
    "forward": "In a later chapter repeating the same amount each time gives a linear sequence with a common difference.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:d19-A",
        "description": "Chose \\(20{:}50\\)",
        "rootCause": "Wrong Operation Substituted — It adds \\(8\\) showings instead of \\(7\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-TIME:d19-B",
        "description": "Chose \\(22{:}40\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats \\(3.5\\) hours as \\(350\\) minutes.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-INCOMPLETE:d19-C",
        "description": "Chose \\(19{:}50\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It adds only \\(6\\) showings.",
        "remediation": "The last showing must also be counted."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "A train travels at \\(144\\) km/h. A learner changes this speed to metres per second. Step 1: Metres travelled in \\(1\\) hour = \\(144 × 1000 = 144\\,000\\); Step 2: Seconds in \\(1\\) hour = \\(60 + 60 = 120\\); Step 3: Speed in m/s = \\(144\\,000 ÷ 120 = 1200\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose “There is no mistake”. Step 2 is wrong: there are \\(60 × 60 = 3600\\) seconds in \\(1\\) hour, not \\(60 + 60\\).",
        "misconceptionId": "G9-STEP:d20-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 correctly uses the line before it, so it is not the first mistake. The first false line is Step 2.",
        "misconceptionId": "G9-STEP:d20-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it multiplies \\(144\\) km by \\(1000\\) to get metres.",
        "misconceptionId": "G9-STEP:d20-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 2 is where the working goes wrong: there are \\(60 × 60 = 3600\\) seconds in \\(1\\) hour, not \\(60 + 60\\). Later lines can look tidy because they build on the wrong line; the mistake is still the first line that is false."
      }
    ],
    "backward": "Checking each line of a calculation, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding the first mistake in a unit conversion.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d20-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: there are \\(60 × 60 = 3600\\) seconds in \\(1\\) hour, not \\(60 + 60\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d20-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 correctly uses the line before it, so it is not the first mistake.",
        "remediation": "The first false line is Step 2."
      },
      {
        "misconceptionId": "G9-STEP:d20-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it multiplies \\(144\\) km by \\(1000\\) to get metres.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "The time to make an order is inversely proportional to the number of machines. The table shows Machines: \\(3\\), \\(4\\), \\(10\\) and Time (hours): \\(40\\), \\(30\\), ?. Work out the missing value.",
    "options": [
      {
        "text": "\\(12\\) hours",
        "correct": true,
        "feedback": "Correct. The product is \\(3 × 40 = 120\\), so the missing value is \\(120 ÷ 10 = 12\\)."
      },
      {
        "text": "\\(10\\) hours",
        "correct": false,
        "feedback": "Chose \\(10\\) hours. It is the last value in the first row.",
        "misconceptionId": "G9-WRONGQ:d21-B"
      },
      {
        "text": "\\(75\\) hours",
        "correct": false,
        "feedback": "Chose \\(75\\) hours. It uses direct proportion. A larger first-row value gives a smaller second-row value.",
        "misconceptionId": "G9-PROPORTION:d21-C"
      },
      {
        "text": "\\(20\\) hours",
        "correct": false,
        "feedback": "Chose \\(20\\) hours. It continues the second row going down in equal steps. The first row does not go up in equal steps.",
        "misconceptionId": "G9-TIME:d21-D"
      }
    ],
    "backward": "Finding a fixed product, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a table of values is checked against a rule by testing whether \\(y ÷ x\\) or \\(x × y\\) stays constant.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:d21-B",
        "description": "Chose \\(10\\) hours",
        "rootCause": "Wrong Value Reported — It is the last value in the first row.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-PROPORTION:d21-C",
        "description": "Chose \\(75\\) hours",
        "rootCause": "Direct and Inverse Proportion Confused — It uses direct proportion.",
        "remediation": "A larger first-row value gives a smaller second-row value."
      },
      {
        "misconceptionId": "G9-TIME:d21-D",
        "description": "Chose \\(20\\) hours",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It continues the second row going down in equal steps.",
        "remediation": "The first row does not go up in equal steps."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto \\frac{1}{x^{2}}\\). When \\(x = 6\\), \\(y = 8\\). A learner finds \\(y\\) when \\(x = 2\\). Step 1: Value of \\(6^{2} = 6 × 6 = 36\\); Step 2: Value of \\(k = 8 × 36 = 288\\); Step 3: \\(y\\) when \\(x = 2 = 288 ÷ 2 = 144\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose “There is no mistake”. Step 3 is wrong: \\(2^{2} = 4\\), so the calculation must use \\(4\\), not \\(2\\).",
        "misconceptionId": "G9-STEP:d22-A"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it finds \\(6^{2}\\) as \\(36\\).",
        "misconceptionId": "G9-STEP:d22-B"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: \\(2^{2} = 4\\), so the calculation must use \\(4\\), not \\(2\\)."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: it finds \\(k = 288\\).",
        "misconceptionId": "G9-STEP:d22-D"
      }
    ],
    "backward": "Checking each line of a calculation, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding the first mistake in a proportion calculation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:d22-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: \\(2^{2} = 4\\), so the calculation must use \\(4\\), not \\(2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d22-B",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it finds \\(6^{2}\\) as \\(36\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:d22-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it finds \\(k = 288\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "\\(1\\) Singapore dollar = ₹\\(65\\) and \\(1\\) Thai baht = ₹\\(2.5\\). How many Thai baht are equal in value to \\(120\\) Singapore dollars?",
    "options": [
      {
        "text": "\\(300\\)",
        "correct": false,
        "feedback": "Chose \\(300\\). It uses the rate of the Thai baht only.",
        "misconceptionId": "G9-RATE:d23-A"
      },
      {
        "text": "\\(3120\\)",
        "correct": true,
        "feedback": "Correct. \\(120\\) Singapore dollars are worth \\(120 × 65 =\\) ₹\\(7800\\). This is ₹\\(7800 ÷ 2.5 = 3120\\) Thai baht."
      },
      {
        "text": "\\(19\\,500\\)",
        "correct": false,
        "feedback": "Chose \\(19\\,500\\). It multiplies by \\(2.5\\) instead of dividing.",
        "misconceptionId": "G9-OPSWAP:d23-C"
      },
      {
        "text": "\\(7800\\)",
        "correct": false,
        "feedback": "Chose \\(7800\\). It is the value in rupees. The question asks for the number of Thai baht.",
        "misconceptionId": "G9-WRONGQ:d23-D"
      }
    ],
    "backward": "The unitary method, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter you use the same skill again for changing between two foreign currencies by way of rupees.",
    "misconceptions": [
      {
        "misconceptionId": "G9-RATE:d23-A",
        "description": "Chose \\(300\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses the rate of the Thai baht only.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      },
      {
        "misconceptionId": "G9-OPSWAP:d23-C",
        "description": "Chose \\(19\\,500\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(2.5\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGQ:d23-D",
        "description": "Chose \\(7800\\)",
        "rootCause": "Wrong Value Reported — It is the value in rupees.",
        "remediation": "The question asks for the number of Thai baht."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "\\(\\frac{2}{5}\\) of the members of a club are girls. The rest are boys. Write the ratio of boys to girls in simplest form.",
    "options": [
      {
        "text": "\\(2 : 3\\)",
        "correct": false,
        "feedback": "Chose \\(2 : 3\\). It has the parts the wrong way round. It is girls to boys.",
        "misconceptionId": "G9-ROUND:d24-A"
      },
      {
        "text": "\\(5 : 2\\)",
        "correct": false,
        "feedback": "Chose \\(5 : 2\\). It is the whole club to the girls.",
        "misconceptionId": "G9-OTHER:d24-B"
      },
      {
        "text": "\\(3 : 2\\)",
        "correct": true,
        "feedback": "Correct. The boys are \\(5 − 2 = 3\\) out of \\(5\\). So there are \\(3\\) parts of boys to \\(2\\) parts of girls, and the ratio is \\(3 : 2\\)."
      },
      {
        "text": "\\(3 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(3 : 5\\). It is boys to the whole club.",
        "misconceptionId": "G9-WRONGQ:d24-D"
      }
    ],
    "backward": "Finding the rest of a whole, from Stage 9 (S9-Ch8).",
    "forward": "In a later chapter a ratio of favourable to unfavourable outcomes is converted to a probability.",
    "misconceptions": [
      {
        "misconceptionId": "G9-ROUND:d24-A",
        "description": "Chose \\(2 : 3\\)",
        "rootCause": "Rounding or Significant Figures Error — It has the parts the wrong way round.",
        "remediation": "It is girls to boys."
      },
      {
        "misconceptionId": "G9-OTHER:d24-B",
        "description": "Chose \\(5 : 2\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It is the whole club to the girls.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G9-WRONGQ:d24-D",
        "description": "Chose \\(3 : 5\\)",
        "rootCause": "Wrong Value Reported — It is boys to the whole club.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "In a drink, the ratio of milk to water is \\(3 : 1\\). What percentage of the mixture is milk?",
    "options": [
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). It multiplies \\(3\\) by \\(10\\). The percentage is \\(3\\) out of \\(4\\), multiplied by \\(100\\).",
        "misconceptionId": "G9-WRONGOP:r1-A"
      },
      {
        "text": "\\(25\\%\\)",
        "correct": false,
        "feedback": "Chose \\(25\\%\\). It is the percentage of water.",
        "misconceptionId": "G9-WRONGQ:r1-B"
      },
      {
        "text": "\\(300\\%\\)",
        "correct": false,
        "feedback": "Chose \\(300\\%\\). It compares milk with water, a part to a part. The percentage is out of the whole mixture, \\(4\\) parts.",
        "misconceptionId": "G9-RATIO:r1-C"
      },
      {
        "text": "\\(75\\%\\)",
        "correct": true,
        "feedback": "Correct. There are \\(3 + 1 = 4\\) parts altogether. The milk is \\(\\frac{3}{4} = 0.75\\) of the mixture, which is \\(75\\%\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing one share of a ratio as a percentage.",
    "forward": "In a later chapter a ratio of favourable to unfavourable outcomes is converted to a probability.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r1-A",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies \\(3\\) by \\(10\\).",
        "remediation": "The percentage is \\(3\\) out of \\(4\\), multiplied by \\(100\\)."
      },
      {
        "misconceptionId": "G9-WRONGQ:r1-B",
        "description": "Chose \\(25\\%\\)",
        "rootCause": "Wrong Value Reported — It is the percentage of water.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-RATIO:r1-C",
        "description": "Chose \\(300\\%\\)",
        "rootCause": "Ratio Parts or Order Mixed Up — It compares milk with water, a part to a part.",
        "remediation": "The percentage is out of the whole mixture, \\(4\\) parts."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "\\(1\\) UAE dirham = ₹\\(24\\) and \\(1\\) Thai baht = ₹\\(2.5\\). How many Thai baht are equal in value to \\(50\\) UAE dirhams?",
    "options": [
      {
        "text": "\\(3000\\)",
        "correct": false,
        "feedback": "Chose \\(3000\\). It multiplies by \\(2.5\\) instead of dividing.",
        "misconceptionId": "G9-OPSWAP:r2-A"
      },
      {
        "text": "\\(480\\)",
        "correct": true,
        "feedback": "Correct. \\(50\\) UAE dirham is worth \\(50 × 24 =\\) ₹\\(1200\\). This is ₹\\(1200 ÷ 2.5 = 480\\) Thai baht."
      },
      {
        "text": "\\(1200\\)",
        "correct": false,
        "feedback": "Chose \\(1200\\). It is the value in rupees. The question asks for the number of Thai baht.",
        "misconceptionId": "G9-WRONGQ:r2-C"
      },
      {
        "text": "\\(125\\)",
        "correct": false,
        "feedback": "Chose \\(125\\). It uses the rate of the Thai baht only.",
        "misconceptionId": "G9-RATE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing between two foreign currencies by way of rupees.",
    "forward": "In a later chapter a conversion graph is used to read money or units in the other currency or unit.",
    "misconceptions": [
      {
        "misconceptionId": "G9-OPSWAP:r2-A",
        "description": "Chose \\(3000\\)",
        "rootCause": "Wrong Operation Substituted — It multiplies by \\(2.5\\) instead of dividing.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGQ:r2-C",
        "description": "Chose \\(1200\\)",
        "rootCause": "Wrong Value Reported — It is the value in rupees.",
        "remediation": "The question asks for the number of Thai baht."
      },
      {
        "misconceptionId": "G9-RATE:r2-D",
        "description": "Chose \\(125\\)",
        "rootCause": "Rate Misread (Speed, Density, Average) — It uses the rate of the Thai baht only.",
        "remediation": "Write the rate with its units (km/h, g/cm³) and use total quantity ÷ total time."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "A flight leaves Hyderabad at \\(22{:}30\\) and takes \\(2\\) h \\(45\\) min. Dhaka time is \\(30\\) minutes ahead of Hyderabad time. What is the local time in Dhaka when the flight lands?",
    "options": [
      {
        "text": "\\(23{:}00\\)",
        "correct": false,
        "feedback": "Chose \\(23{:}00\\). It applies the time difference to the departure time but leaves out the length of the flight.",
        "misconceptionId": "G9-INCOMPLETE:r3-A"
      },
      {
        "text": "\\(01{:}45\\)",
        "correct": true,
        "feedback": "Correct. The flight lands at \\(22{:}30 + 2\\) h \\(45\\) min = \\(01{:}15\\) Hyderabad time. Dhaka is \\(30\\) minutes ahead, so the local time is \\(01{:}45\\)."
      },
      {
        "text": "\\(00{:}45\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}45\\). It applies the time difference the wrong way round. Dhaka is \\(30\\) minutes ahead of Hyderabad.",
        "misconceptionId": "G9-ROUND:r3-C"
      },
      {
        "text": "\\(01{:}15\\)",
        "correct": false,
        "feedback": "Chose \\(01{:}15\\). It is the arrival time in Hyderabad time, not the local time in Dhaka.",
        "misconceptionId": "G9-WRONGQ:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the local arrival time after a flight.",
    "forward": "In a later chapter an average speed is read from a distance–time graph as total distance over total time.",
    "misconceptions": [
      {
        "misconceptionId": "G9-INCOMPLETE:r3-A",
        "description": "Chose \\(23{:}00\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — It applies the time difference to the departure time but leaves out the length of the flight.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G9-ROUND:r3-C",
        "description": "Chose \\(00{:}45\\)",
        "rootCause": "Rounding or Significant Figures Error — It applies the time difference the wrong way round.",
        "remediation": "Dhaka is \\(30\\) minutes ahead of Hyderabad."
      },
      {
        "misconceptionId": "G9-WRONGQ:r3-D",
        "description": "Chose \\(01{:}15\\)",
        "rootCause": "Wrong Value Reported — It is the arrival time in Hyderabad time, not the local time in Dhaka.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "\\(6\\) workers can finish a job in \\(20\\) days. After \\(4\\) days, \\(2\\) more workers join. A learner finds how many more days are needed. Step 1: Worker-days left = \\(6 × (20 − 4) = 96\\); Step 2: Workers now = \\(6 + 2 = 8\\); Step 3: Days to finish = \\(96 × 8 = 768\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: it finds the number of workers now as \\(8\\).",
        "misconceptionId": "G9-STEP:r4-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose “There is no mistake”. Step 3 is wrong: the days are found by dividing the worker-days by the number of workers, \\(96 ÷ 8 = 12\\), not by multiplying.",
        "misconceptionId": "G9-STEP:r4-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it finds the worker-days left as \\(96\\).",
        "misconceptionId": "G9-STEP:r4-C"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: the days are found by dividing the worker-days by the number of workers, \\(96 ÷ 8 = 12\\), not by multiplying."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in an inverse-proportion calculation.",
    "forward": "In a later chapter a solution to an equation is checked by substituting it back.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r4-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it finds the number of workers now as \\(8\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r4-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the days are found by dividing the worker-days by the number of workers, \\(96 ÷ 8 = 12\\), not by multiplying.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r4-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it finds the worker-days left as \\(96\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C4",
    "clusterName": "Time",
    "question": "It is \\(01{:}00\\) in Hyderabad. The time in Dubai is \\(1\\) hour \\(30\\) minutes behind the time in Hyderabad. What is the day and time in Dubai, compared with the day in Hyderabad?",
    "options": [
      {
        "text": "\\(23{:}30\\) the day before",
        "correct": true,
        "feedback": "Correct. Dubai is \\(1\\) hour \\(30\\) minutes behind Hyderabad, so \\(01{:}00 − 1\\) hour \\(30\\) minutes = \\(23{:}30\\), which is the day before."
      },
      {
        "text": "\\(23{:}42\\) the day before",
        "correct": false,
        "feedback": "Chose \\(23{:}42\\) the day before. It treats \\(30\\) minutes as \\(30\\) hundredths of an hour.",
        "misconceptionId": "G9-TIME:r5-B"
      },
      {
        "text": "\\(23{:}30\\) the same day",
        "correct": false,
        "feedback": "Chose \\(23{:}30\\) the same day. It has the right clock time but the wrong day.",
        "misconceptionId": "G9-WRONGQ:r5-C"
      },
      {
        "text": "\\(02{:}30\\) the same day",
        "correct": false,
        "feedback": "Chose \\(02{:}30\\) the same day. It moves the clock the wrong way. Dubai is behind, so its time is earlier.",
        "misconceptionId": "G9-OTHER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the time and the day in another time zone.",
    "forward": "In a later chapter the time axis of a distance-time graph is read in hours and minutes.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r5-B",
        "description": "Chose \\(23{:}42\\) the day before",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It treats \\(30\\) minutes as \\(30\\) hundredths of an hour.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      },
      {
        "misconceptionId": "G9-WRONGQ:r5-C",
        "description": "Chose \\(23{:}30\\) the same day",
        "rootCause": "Wrong Value Reported — It has the right clock time but the wrong day.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G9-OTHER:r5-D",
        "description": "Chose \\(02{:}30\\) the same day",
        "rootCause": "Not Yet Grouped (Grade 9) — It moves the clock the wrong way.",
        "remediation": "Dubai is behind, so its time is earlier."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "Bus A covers \\(120\\) km in \\(2\\) hours and bus B covers \\(192\\) km in \\(4\\) hours. How many km/h faster, on average, is bus A than bus B?",
    "options": [
      {
        "text": "\\(60\\) km/h",
        "correct": false,
        "feedback": "Chose \\(60\\) km/h. It is the speed of bus A. The question asks for the difference between the two speeds.",
        "misconceptionId": "G9-WRONGQ:r6-A"
      },
      {
        "text": "\\(36\\) km/h",
        "correct": false,
        "feedback": "Chose \\(36\\) km/h. It divides the difference in distance by the difference in time.",
        "misconceptionId": "G9-WRONGOP:r6-B"
      },
      {
        "text": "\\(48\\) km/h",
        "correct": false,
        "feedback": "Chose \\(48\\) km/h. It is the speed of bus B. The question asks for the difference between the two speeds.",
        "misconceptionId": "G9-WRONGQ:r6-C"
      },
      {
        "text": "\\(12\\) km/h",
        "correct": true,
        "feedback": "Correct. Bus A: \\(120 ÷ 2 = 60\\) km/h. Bus B: \\(192 ÷ 4 = 48\\) km/h. The difference is \\(60 − 48 = 12\\) km/h."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing the average speeds of two vehicles.",
    "forward": "In a later chapter speed is the gradient of a distance–time graph.",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGQ:r6-A",
        "description": "Chose \\(60\\) km/h",
        "rootCause": "Wrong Value Reported — It is the speed of bus A.",
        "remediation": "The question asks for the difference between the two speeds."
      },
      {
        "misconceptionId": "G9-WRONGOP:r6-B",
        "description": "Chose \\(36\\) km/h",
        "rootCause": "Wrong Operation Substituted — It divides the difference in distance by the difference in time.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-WRONGQ:r6-C",
        "description": "Chose \\(48\\) km/h",
        "rootCause": "Wrong Value Reported — It is the speed of bus B.",
        "remediation": "The question asks for the difference between the two speeds."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto x^{3}\\). When \\(x = 3\\), \\(y = 162\\). A learner finds \\(y\\) when \\(x = 2\\). Step 1: Value of \\(3^{3} = 3 × 3 × 3 = 27\\); Step 2: Value of \\(k = 162 × 27 = 4374\\); Step 3: \\(y\\) when \\(x = 2 = 4374 × 8 = 34\\,992\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose “There is no mistake”. Step 2 is wrong: \\(k\\) is found by dividing \\(y\\) by \\(27\\), so \\(k = 162 ÷ 27 = 6\\), not by multiplying.",
        "misconceptionId": "G9-STEP:r7-A"
      },
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 correctly uses the line before it, so it is not the first mistake. The first false line is Step 2.",
        "misconceptionId": "G9-STEP:r7-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it finds \\(3^{3}\\) as \\(27\\).",
        "misconceptionId": "G9-STEP:r7-C"
      },
      {
        "text": "Step 2",
        "correct": true,
        "feedback": "Correct. Step 2 is where the working goes wrong: \\(k\\) is found by dividing \\(y\\) by \\(27\\), so \\(k = 162 ÷ 27 = 6\\), not by multiplying. The steps after it are carried out correctly on the wrong line, so the mistake is the first false line."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a proportion calculation.",
    "forward": "In a later chapter a solution to an equation is checked by substituting it back.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r7-A",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 2 is wrong: \\(k\\) is found by dividing \\(y\\) by \\(27\\), so \\(k = 162 ÷ 27 = 6\\), not by multiplying.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r7-B",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 correctly uses the line before it, so it is not the first mistake.",
        "remediation": "The first false line is Step 2."
      },
      {
        "misconceptionId": "G9-STEP:r7-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it finds \\(3^{3}\\) as \\(27\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C2",
    "clusterName": "Rates, money and exchange",
    "question": "Fatima is paid ₹\\(3750\\) for \\(25\\) hours of work and Priya is paid ₹\\(6000\\) for \\(50\\) hours of work. How much more per hour does Fatima earn than Priya?",
    "options": [
      {
        "text": "₹\\(30\\)",
        "correct": true,
        "feedback": "Correct. Fatima earns ₹\\(3750 ÷ 25 =\\) ₹\\(150\\) per hour and Priya earns ₹\\(6000 ÷ 50 =\\) ₹\\(120\\) per hour. The difference is ₹\\(150 −\\) ₹\\(120 =\\) ₹\\(30\\) per hour."
      },
      {
        "text": "₹\\(120\\)",
        "correct": false,
        "feedback": "Chose ₹\\(120\\). It is Priya's pay per hour. The question asks how much more Fatima earns than Priya.",
        "misconceptionId": "G9-TIME:r8-B"
      },
      {
        "text": "₹\\(150\\)",
        "correct": false,
        "feedback": "Chose ₹\\(150\\). It is Fatima's pay per hour. The question asks how much more Fatima earns than Priya.",
        "misconceptionId": "G9-TIME:r8-C"
      },
      {
        "text": "₹\\(90\\)",
        "correct": false,
        "feedback": "Chose ₹\\(90\\). It divides the difference in the total pay by the difference in the hours.",
        "misconceptionId": "G9-TIME:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two rates of pay.",
    "forward": "In a later chapter a price per unit is the gradient of a straight-line graph of cost against quantity.",
    "misconceptions": [
      {
        "misconceptionId": "G9-TIME:r8-B",
        "description": "Chose ₹\\(120\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It is Priya's pay per hour.",
        "remediation": "The question asks how much more Fatima earns than Priya."
      },
      {
        "misconceptionId": "G9-TIME:r8-C",
        "description": "Chose ₹\\(150\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It is Fatima's pay per hour.",
        "remediation": "The question asks how much more Fatima earns than Priya."
      },
      {
        "misconceptionId": "G9-TIME:r8-D",
        "description": "Chose ₹\\(90\\)",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — It divides the difference in the total pay by the difference in the hours.",
        "remediation": "An hour has 60 minutes, not 100; for time zones add or subtract the difference and say which clock the answer uses."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C6",
    "clusterName": "Proportion with the proportional-to sign",
    "question": "\\(y \\propto x^{2}\\). The table shows some values. \\(x\\): \\(2\\), \\(3\\), \\(8\\). \\(y\\): \\(8\\), \\(18\\), ?. Find the missing value of \\(y\\).",
    "options": [
      {
        "text": "\\(128\\)",
        "correct": true,
        "feedback": "Correct. The constant is \\(k = 2\\), found from \\(x = 2\\) and \\(y = 8\\). When \\(x = 8\\), \\(y = 128\\)."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It multiplies the constant of proportionality, \\(2\\), by \\(x = 8\\), not by \\(x^{2} = 64\\).",
        "misconceptionId": "G9-PROPORTION:r9-B"
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root.",
        "misconceptionId": "G9-INDEX:r9-C"
      },
      {
        "text": "\\(28\\)",
        "correct": false,
        "feedback": "Chose \\(28\\). It continues the \\(y\\)-values in equal steps, but the \\(x\\)-values do not go up in equal steps.",
        "misconceptionId": "G9-OTHER:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing value in a table when \\(y\\) depends on a power of \\(x\\).",
    "forward": "In a later chapter \\(y = kx^{3}\\) is drawn as a cubic curve.",
    "misconceptions": [
      {
        "misconceptionId": "G9-PROPORTION:r9-B",
        "description": "Chose \\(16\\)",
        "rootCause": "Direct and Inverse Proportion Confused — It multiplies the constant of proportionality, \\(2\\), by \\(x = 8\\), not by \\(x^{2} = 64\\).",
        "remediation": "Direct: both grow together (y = kx). Inverse: one grows as the other shrinks (y = k/x). Find k first."
      },
      {
        "misconceptionId": "G9-INDEX:r9-C",
        "description": "Chose \\(48\\)",
        "rootCause": "Exponent Rule Confused — It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root.",
        "remediation": "Write the power out as repeated multiplication to check: multiply → add the powers, divide → subtract, power of a power → multiply."
      },
      {
        "misconceptionId": "G9-OTHER:r9-D",
        "description": "Chose \\(28\\)",
        "rootCause": "Not Yet Grouped (Grade 9) — It continues the \\(y\\)-values in equal steps, but the \\(x\\)-values do not go up in equal steps.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C3",
    "clusterName": "Speed, density and compound measures",
    "question": "A train travels at \\(72\\) km/h. A learner changes this speed to metres per second. Step 1: Metres travelled in \\(1\\) hour = \\(72 × 100 = 7200\\); Step 2: Seconds in \\(1\\) hour = \\(60 × 60 = 3600\\); Step 3: Speed in m/s = \\(7200 ÷ 3600 = 2\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 3",
        "correct": false,
        "feedback": "Chose Step 3. Step 3 correctly uses the line before it, so it is not the first mistake. The first false line is Step 1.",
        "misconceptionId": "G9-STEP:r10-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose “There is no mistake”. Step 1 is wrong: there are \\(1000\\) metres in \\(1\\) kilometre, so the distance is found by multiplying by \\(1000\\), not \\(100\\).",
        "misconceptionId": "G9-STEP:r10-B"
      },
      {
        "text": "Step 1",
        "correct": true,
        "feedback": "Correct. Step 1 is where the working goes wrong: there are \\(1000\\) metres in \\(1\\) kilometre, so the distance is found by multiplying by \\(1000\\), not \\(100\\). Later lines can look tidy because they build on the wrong line; the mistake is still the first line that is false."
      },
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 correctly uses the line before it, so it is not the first mistake. The first false line is Step 1.",
        "misconceptionId": "G9-STEP:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a unit conversion.",
    "forward": "In a later chapter a solution to an equation is checked by substituting it back.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r10-A",
        "description": "Chose Step 3",
        "rootCause": "Error Location Misidentified — Step 3 correctly uses the line before it, so it is not the first mistake.",
        "remediation": "The first false line is Step 1."
      },
      {
        "misconceptionId": "G9-STEP:r10-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 1 is wrong: there are \\(1000\\) metres in \\(1\\) kilometre, so the distance is found by multiplying by \\(1000\\), not \\(100\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r10-D",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 correctly uses the line before it, so it is not the first mistake.",
        "remediation": "The first false line is Step 1."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C5",
    "clusterName": "Direct and inverse proportion in context",
    "question": "A car travels \\(176\\) km on \\(8\\) litres of petrol. How much petrol does it need for \\(462\\) km, at the same rate?",
    "options": [
      {
        "text": "\\(57.75\\) litres",
        "correct": false,
        "feedback": "Chose \\(57.75\\) litres. It divides \\(462\\) by \\(8\\).",
        "misconceptionId": "G9-WRONGOP:r11-A"
      },
      {
        "text": "\\(21\\) litres",
        "correct": true,
        "feedback": "Correct. It uses \\(8 ÷ 176\\) of a litre for each km, so for \\(462\\) km it uses \\(462 × 8 ÷ 176 = 21\\) litres."
      },
      {
        "text": "\\(10\\,164\\) litres",
        "correct": false,
        "feedback": "Chose \\(10\\,164\\) litres. It multiplies \\(176\\) by \\(462\\) and divides by \\(8\\), the wrong way round.",
        "misconceptionId": "G9-ROUND:r11-C"
      },
      {
        "text": "\\(42\\) litres",
        "correct": false,
        "feedback": "Chose \\(42\\) litres. It is double the correct amount.",
        "misconceptionId": "G9-OTHER:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the value of one unit and then scaling it up.",
    "forward": "In a later chapter \\(y = kx\\) is drawn as a straight line through the origin with gradient \\(k\\).",
    "misconceptions": [
      {
        "misconceptionId": "G9-WRONGOP:r11-A",
        "description": "Chose \\(57.75\\) litres",
        "rootCause": "Wrong Operation Substituted — It divides \\(462\\) by \\(8\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G9-ROUND:r11-C",
        "description": "Chose \\(10\\,164\\) litres",
        "rootCause": "Rounding or Significant Figures Error — It multiplies \\(176\\) by \\(462\\) and divides by \\(8\\), the wrong way round.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      },
      {
        "misconceptionId": "G9-OTHER:r11-D",
        "description": "Chose \\(42\\) litres",
        "rootCause": "Not Yet Grouped (Grade 9) — It is double the correct amount.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C1",
    "clusterName": "Ratio and sharing",
    "question": "₹\\(126\\) is shared in the ratio \\(2 : 7\\). A learner works out the larger share. Step 1: Number of equal parts = \\(2 + 7 = 9\\); Step 2: Value of one part = \\(126 ÷ 9 = 14\\); Step 3: Larger share = \\(2 × 14 = 28\\). Which step contains the first mistake?",
    "options": [
      {
        "text": "Step 2",
        "correct": false,
        "feedback": "Chose Step 2. Step 2 is correct: it divides \\(126\\) by \\(9\\) to find the value of one part.",
        "misconceptionId": "G9-STEP:r12-A"
      },
      {
        "text": "There is no mistake",
        "correct": false,
        "feedback": "Chose “There is no mistake”. Step 3 is wrong: the larger share has \\(7\\) parts, not \\(2\\).",
        "misconceptionId": "G9-STEP:r12-B"
      },
      {
        "text": "Step 1",
        "correct": false,
        "feedback": "Chose Step 1. Step 1 is correct: it adds the ratio numbers to find \\(9\\) parts.",
        "misconceptionId": "G9-STEP:r12-C"
      },
      {
        "text": "Step 3",
        "correct": true,
        "feedback": "Correct. Step 3 is where the working goes wrong: the larger share has \\(7\\) parts, not \\(2\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a ratio calculation.",
    "forward": "In a later chapter an unknown quantity in a ratio problem is found by forming and solving an equation.",
    "misconceptions": [
      {
        "misconceptionId": "G9-STEP:r12-A",
        "description": "Chose Step 2",
        "rootCause": "Error Location Misidentified — Step 2 is correct: it divides \\(126\\) by \\(9\\) to find the value of one part.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r12-B",
        "description": "Chose There is no mistake",
        "rootCause": "Error Location Misidentified — Step 3 is wrong: the larger share has \\(7\\) parts, not \\(2\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G9-STEP:r12-C",
        "description": "Chose Step 1",
        "rootCause": "Error Location Misidentified — Step 1 is correct: it adds the ratio numbers to find \\(9\\) parts.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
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
  title: "Ratio, Rate and Proportion — Synthesis",
  subtitle: "Grade 9 · Level 3 · Synthesis",
  description: "Ratio and sharing, rates and exchange, speed and density, time, and direct and inverse proportion — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This diagnostic asks for more steps than Level 2: many questions take three. Before you calculate, decide what the question is really asking, then plan the order of your steps. There is no calculator and no time limit: the thinking is the point. If you get stuck, ask which amount is the one you know and which is the one you need.</p><p>Some questions show a learner's working: look for the first line that is not true. A few questions join two ideas, for example a ratio written as a percentage, or a time zone with a journey time. You will meet all six topics, mixed together.</p>",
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
