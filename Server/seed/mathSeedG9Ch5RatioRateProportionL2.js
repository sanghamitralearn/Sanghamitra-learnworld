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
        "feedback": "Chose \\(1 : 4.5\\). It has the \\(1\\) in the wrong place. The form \\(n : 1\\) has the \\(1\\) second."
      },
      {
        "text": "\\(35 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(35 : 1\\). It subtracts \\(10\\) from \\(45\\). Making the second part \\(1\\) needs dividing by \\(10\\), not subtracting."
      },
      {
        "text": "\\(45 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(45 : 1\\). It changes the second part to \\(1\\) but leaves the first part as \\(45\\). Both parts must be divided by \\(10\\)."
      }
    ],
    "retryHint": "To write a ratio as \\(1 : n\\), divide both parts by the first part. To write it as \\(n : 1\\), divide both parts by the second part.",
    "backward": "Dividing a number by a decimal or a whole number, from Stage 9 (S9-Ch1).",
    "forward": "In a later chapter an enlargement is described by the ratio of an image length to the object length."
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
        "feedback": "Chose \\(3.36\\). It writes the \\(36\\) minutes after the decimal point. \\(36\\) minutes is \\(\\frac{36}{60}\\) of an hour."
      },
      {
        "text": "\\(3.6\\)",
        "correct": true,
        "feedback": "Correct. \\(36\\) minutes is \\(\\frac{36}{60} = 0.6\\) of an hour, so the time is \\(3 + 0.6 = 3.6\\) hours."
      },
      {
        "text": "\\(6.6\\)",
        "correct": false,
        "feedback": "Chose \\(6.6\\). It turns \\(36\\) minutes into \\(3.6\\) hours by moving the decimal point, then puts that with the \\(3\\) whole hours. The minutes must be divided by \\(60\\): \\(36\\) minutes is \\(0.6\\) hours."
      },
      {
        "text": "\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(39\\). It adds \\(3\\) and \\(36\\)."
      }
    ],
    "retryHint": "Divide the minutes by \\(60\\) to get a fraction of an hour. Write that fraction as a decimal and add it to the whole hours.",
    "backward": "Changing minutes to a fraction of an hour, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter the gradient of a straight line is its rise divided by its run, a rate of change."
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
        "feedback": "Chose ₹\\(25\\). It gives the number of dirhams received. The question asks for the value of \\(1\\) dirham in rupees."
      },
      {
        "text": "₹\\(240\\)",
        "correct": false,
        "feedback": "Chose ₹\\(240\\). It moves the decimal point one place to the right."
      },
      {
        "text": "₹\\(24\\)",
        "correct": true,
        "feedback": "Correct. \\(1\\) UAE dirham is worth ₹\\(600 ÷ 25 =\\) ₹\\(24\\)."
      },
      {
        "text": "₹\\(150\\)",
        "correct": false,
        "feedback": "Chose ₹\\(150\\). It multiplies \\(600\\) by \\(25\\) and divides by \\(100\\)."
      }
    ],
    "retryHint": "To find the value of \\(1\\) unit of a currency, divide the other amount by the number of units of that currency. Check which currency the question asks you to find one of.",
    "backward": "Finding the value of one unit by dividing, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a conversion such as rupees to another currency is drawn as a straight line through the origin."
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
        "feedback": "Chose ₹\\(607\\). It adds \\(7\\), the change in the first row. The second row changes by multiplying."
      },
      {
        "text": "₹\\(720\\)",
        "correct": false,
        "feedback": "Chose ₹\\(720\\). It continues the cost going up in equal steps. The length values do not go up in equal steps."
      },
      {
        "text": "₹\\(250\\)",
        "correct": false,
        "feedback": "Chose ₹\\(250\\). It uses inverse proportion. A larger first-row value gives a larger second-row value."
      }
    ],
    "retryHint": "Find what one unit gives in the second row. Then multiply that by the new first-row value.",
    "backward": "Finding the value of one unit, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter \\(y = kx\\) is drawn as a straight line through the origin with gradient \\(k\\)."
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
        "feedback": "Chose \\(576.3\\) g. It multiplies the density by \\(51\\) instead of \\(50\\)."
      },
      {
        "text": "\\(565\\) g",
        "correct": true,
        "feedback": "Correct. Mass = density × volume = \\(11.3 × 50 = 565\\) g."
      },
      {
        "text": "\\(553.7\\) g",
        "correct": false,
        "feedback": "Chose \\(553.7\\) g. It multiplies the density by \\(49\\) instead of \\(50\\)."
      },
      {
        "text": "\\(615\\) g",
        "correct": false,
        "feedback": "Chose \\(615\\) g. It uses \\(12.3\\) instead of \\(11.3\\) as the density."
      }
    ],
    "retryHint": "Density = mass ÷ volume, so mass = density × volume. Check that the volume is in the same unit as the density.",
    "backward": "Volume in cm³, from Stage 9 (S9-Ch7).",
    "forward": "In a later chapter capacity in litres is linked to volume in cm³ and m³."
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
        "feedback": "Chose \\(36\\). It multiplies \\(y\\) by \\(x\\). The equation has \\(x^{2}\\), which is \\(16\\)."
      },
      {
        "text": "\\(72\\)",
        "correct": false,
        "feedback": "Chose \\(72\\). It multiplies \\(y\\) by \\(4 × 2\\). \\(x^{2}\\) means \\(4\\) multiplied by itself, not \\(4 × 2\\)."
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). It is \\(x^{2}\\), not \\(k\\)."
      }
    ],
    "retryHint": "Write the equation with \\(k\\), such as \\(y = \\frac{k}{x^{2}}\\). Put the given \\(x\\) and \\(y\\) into it, work out the power, then multiply \\(y\\) by that number to get \\(k\\).",
    "backward": "Multiplying whole numbers and decimals, from earlier years.",
    "forward": "In a later chapter \\(y = \\frac{k}{x}\\) is drawn as a curve in two parts that gets close to the axes without touching them."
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
        "feedback": "Chose \\(13{:}40\\). It is a time in the afternoon one hour later. The hour just after noon is \\(12\\)."
      },
      {
        "text": "\\(12{:}40\\)",
        "correct": true,
        "feedback": "Correct. \\(12{:}40\\) p.m. is just after noon, and the hour on the \\(24\\)-hour clock stays \\(12\\). The time is \\(12{:}40\\)."
      },
      {
        "text": "\\(00{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(00{:}40\\). It adds \\(12\\) hours to \\(12\\) and starts again, giving a time just after midnight. \\(12\\):xx p.m. is just after noon."
      },
      {
        "text": "\\(24{:}40\\)",
        "correct": false,
        "feedback": "Chose \\(24{:}40\\). It adds \\(12\\) hours to \\(12\\). The hour just after noon is still \\(12\\) on the \\(24\\)-hour clock."
      }
    ],
    "retryHint": "For a p.m. time, add \\(12\\) to the hour. Remember that \\(12\\):xx p.m. stays \\(12\\):xx and \\(12\\):xx a.m. becomes \\(00\\):xx.",
    "backward": "Telling the time in hours and minutes, from earlier years.",
    "forward": "In a later chapter a journey time read from a travel graph is combined with a start time to find an arrival time."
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
        "feedback": "Chose \\(36\\) minutes. It is the time for \\(6\\) taps."
      },
      {
        "text": "\\(4\\) minutes",
        "correct": false,
        "feedback": "Chose \\(4\\) minutes. It divides \\(36\\) by \\(9\\)."
      },
      {
        "text": "\\(216\\) minutes",
        "correct": false,
        "feedback": "Chose \\(216\\) minutes. It is the time for one tap."
      },
      {
        "text": "\\(24\\) minutes",
        "correct": true,
        "feedback": "Correct. \\(6 × 36 = 216\\) minutes for one tap, so \\(9\\) taps take \\(216 ÷ 9 = 24\\) minutes."
      }
    ],
    "retryHint": "More of them working means less time, so this is not direct proportion. Find the time for one of them by multiplying, then divide by the new number.",
    "backward": "Inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in inverse proportion in a real context."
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
        "feedback": "Chose \\(1\\) h. It ignores the minutes."
      },
      {
        "text": "\\(1\\) h \\(30\\) min",
        "correct": false,
        "feedback": "Chose \\(1\\) h \\(30\\) min. It adds the minutes \\(25\\) and \\(5\\)."
      },
      {
        "text": "\\(1\\) h \\(20\\) min",
        "correct": false,
        "feedback": "Chose \\(1\\) h \\(20\\) min. It subtracts the minutes the wrong way round, \\(25 − 5 = 20\\), instead of borrowing an hour for \\(5 − 25\\)."
      }
    ],
    "backward": "Counting on to the next hour and then the minutes, from earlier years.",
    "forward": "Later in this chapter the same skill returns in finding how long there is between two times on the same day."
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
        "feedback": "Chose \\(1 : 4\\). It changes litres to ml using \\(100\\) instead of \\(1000\\). There are \\(1000\\) ml in \\(1\\) litre."
      },
      {
        "text": "\\(25 : 1\\)",
        "correct": false,
        "feedback": "Chose \\(25 : 1\\). It writes the numbers \\(30\\) and \\(1.2\\) as a ratio and ignores the units. \\(1.2\\) litres is \\(1200\\) ml, so both parts must be in the same unit first."
      },
      {
        "text": "\\(1 : 40\\)",
        "correct": true,
        "feedback": "Correct. Change \\(1.2\\) litres to ml: \\(1.2 × 1000 = 1200\\). The ratio is \\(30 : 1200\\), and dividing both parts by \\(30\\) gives \\(1 : 40\\)."
      },
      {
        "text": "\\(30 : 1200\\)",
        "correct": false,
        "feedback": "Chose \\(30 : 1200\\). It changes the units correctly but does not simplify. Both parts can be divided by \\(30\\)."
      }
    ],
    "backward": "Changing between metric units, from Stage 9 (S9-Ch7).",
    "forward": "Later in this chapter the same skill returns in simplifying a ratio given in different units."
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
        "feedback": "Chose \\(y = \\frac{12}{\\sqrt{x}}\\). It uses \\(12\\), which is \\(y\\), as the constant of proportionality. The constant is found by substituting."
      },
      {
        "text": "\\(y = \\frac{60}{\\sqrt{x}}\\)",
        "correct": true,
        "feedback": "Correct. The equation has the form \\(y = \\frac{k}{\\sqrt{x}}\\). Substituting \\(x = 25\\) and \\(y = 12\\) gives \\(k = 60\\), so the equation is \\(y = \\frac{60}{\\sqrt{x}}\\)."
      },
      {
        "text": "\\(y = \\frac{7500}{x^{2}}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{7500}{x^{2}}\\). It fits \\(y = 12\\) when \\(x = 25\\) but has the form \\(y \\propto \\frac{1}{x^{2}}\\). The relationship is \\(y \\propto \\frac{1}{\\sqrt{x}}\\)."
      },
      {
        "text": "\\(y = \\frac{300}{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{300}{x}\\). It fits \\(y = 12\\) when \\(x = 25\\) but has the form \\(y \\propto \\frac{1}{x}\\). The relationship is \\(y \\propto \\frac{1}{\\sqrt{x}}\\)."
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch2).",
    "forward": "Later in this chapter the same skill returns in writing the equation of a proportion from one pair of values."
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
        "feedback": "Chose “The volume of petrol bought and the amount paid, at a fixed price per litre”. It is in direct proportion: when one quantity doubles, the other doubles too."
      },
      {
        "text": "The cost of a taxi ride and the distance travelled, when there is a fixed starting charge",
        "correct": false,
        "feedback": "Chose “The cost of a taxi ride and the distance travelled, when there is a fixed starting charge”. It is in neither direct nor inverse proportion: the starting charge is paid even for no distance, so the cost is not a fixed multiple of the distance."
      },
      {
        "text": "The height of a tree and its age",
        "correct": false,
        "feedback": "Chose “The height of a tree and its age”. It is in neither direct nor inverse proportion: a tree does not grow by a fixed multiple of its age, and it does not shrink as it ages."
      }
    ],
    "backward": "Doubling one quantity halves the other, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a table of values is checked against a rule by testing whether \\(y ÷ x\\) or \\(x × y\\) stays constant."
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
        "feedback": "Chose \\(3\\) h. It rounds \\(165\\) minutes up to the next whole hour."
      },
      {
        "text": "\\(165\\) h",
        "correct": false,
        "feedback": "Chose \\(165\\) h. It treats \\(165\\) as a number of hours."
      },
      {
        "text": "\\(3\\) h \\(15\\) min",
        "correct": false,
        "feedback": "Chose \\(3\\) h \\(15\\) min. It reads \\(2.75\\) hours as \\(2\\) hours \\(75\\) minutes. The part after the decimal point is a fraction of an hour, not a number of minutes."
      }
    ],
    "backward": "Changing minutes to hours and minutes, from Stage 9 (S9-Ch7).",
    "forward": "Later in this chapter you use the same skill again for finding how long a rate takes to make a total."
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
        "feedback": "Chose \\(25\\) m. It multiplies \\(5\\) by \\(5\\) without changing minutes to seconds."
      },
      {
        "text": "\\(300\\) m",
        "correct": false,
        "feedback": "Chose \\(300\\) m. It uses \\(1\\) minute only."
      },
      {
        "text": "\\(1500\\) m",
        "correct": true,
        "feedback": "Correct. \\(5\\) minutes is \\(5 × 60 = 300\\) seconds, so the distance is \\(5 × 300 = 1500\\) m."
      },
      {
        "text": "\\(2500\\) m",
        "correct": false,
        "feedback": "Chose \\(2500\\) m. It treats \\(5\\) minutes as \\(500\\) seconds. There are \\(60\\) seconds in a minute."
      }
    ],
    "backward": "Multiplying a rate by an amount of time, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for finding a distance from a speed in m/s and a time in minutes."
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
        "feedback": "Chose \\(2\\) kg for ₹\\(114\\). It has the same price per unit as the other pack, ₹\\(57\\) per kg, so it is not the better value."
      },
      {
        "text": "Not enough information",
        "correct": false,
        "feedback": "Chose “Not enough information”. It thinks the packs cannot be compared because they are different sizes. Dividing each price by its mass gives the price per kg for both."
      },
      {
        "text": "\\(10\\) kg for ₹\\(570\\)",
        "correct": false,
        "feedback": "Chose \\(10\\) kg for ₹\\(570\\). It costs ₹\\(57\\) per kg, which is no less per unit than the first pack, so it is not the better value."
      },
      {
        "text": "They are equal value",
        "correct": true,
        "feedback": "Correct. The first pack costs ₹\\(57\\) per kg and the second costs ₹\\(57\\) per kg. They cost the same per unit, so they are the same value."
      }
    ],
    "backward": "Comparing amounts of money, from earlier years.",
    "forward": "In a later chapter a price per unit is the gradient of a straight-line graph of cost against quantity."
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
        "feedback": "Chose \\(18{:}18\\). It treats \\(30\\) minutes as \\(30\\) hundredths of an hour."
      },
      {
        "text": "\\(18{:}00\\)",
        "correct": false,
        "feedback": "Chose \\(18{:}00\\). It uses only the \\(1\\) whole hour and ignores the \\(30\\) minutes."
      },
      {
        "text": "\\(15{:}30\\)",
        "correct": false,
        "feedback": "Chose \\(15{:}30\\). It subtracts the difference. Bangkok is ahead of Hyderabad, so its time is later."
      },
      {
        "text": "\\(18{:}30\\)",
        "correct": true,
        "feedback": "Correct. Bangkok is \\(1\\) hour \\(30\\) minutes ahead of Hyderabad, so add \\(1\\) hour \\(30\\) minutes: \\(17{:}00 + 1\\) hour \\(30\\) minutes = \\(18{:}30\\)."
      }
    ],
    "backward": "Adding and subtracting hours on a clock, from earlier years.",
    "forward": "In a later chapter minutes are changed to hours before a speed or a rate of change is worked out from a graph."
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
        "feedback": "Chose \\(2\\). It is the constant of proportionality, not the value of \\(V\\)."
      },
      {
        "text": "\\(64\\)",
        "correct": false,
        "feedback": "Chose \\(64\\). It treats \\(V\\) as directly proportional to \\(r\\), ignoring the power or root."
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. \\(V = kr^{3}\\). When \\(r = 4\\), \\(128 = k × 64\\), so \\(k = 2\\). When \\(r = 2\\), \\(V = 2 × 8 = 16\\)."
      },
      {
        "text": "\\(4\\)",
        "correct": false,
        "feedback": "Chose \\(4\\). It multiplies the constant of proportionality, \\(2\\), by \\(r = 2\\), not by \\(r^{3} = 8\\)."
      }
    ],
    "backward": "Substituting values into a formula, from Stage 9 (S9-Ch2).",
    "forward": "In a later chapter a power such as \\(y = kx^{2}\\) or \\(y = kx^{3}\\) is drawn as a curve and read for values of \\(x\\) and \\(y\\)."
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
        "feedback": "Chose \\(9\\) seconds. It multiplies \\(0.6\\) by \\(15\\). Time is distance divided by speed."
      },
      {
        "text": "\\(40\\) seconds",
        "correct": true,
        "feedback": "Correct. \\(0.6\\) km is \\(0.6 × 1000 = 600\\) m, so the time is \\(600 ÷ 15 = 40\\) seconds."
      },
      {
        "text": "\\(20\\) seconds",
        "correct": false,
        "feedback": "Chose \\(20\\) seconds. It divides by twice the speed, \\(30\\) m/s."
      },
      {
        "text": "\\(4\\) seconds",
        "correct": false,
        "feedback": "Chose \\(4\\) seconds. It changes \\(0.6\\) km to metres using \\(100\\). There are \\(1000\\) metres in a kilometre."
      }
    ],
    "backward": "Changing kilometres to metres, from Stage 9 (S9-Ch7).",
    "forward": "Later in this chapter the same skill returns in finding a time in seconds from a speed in m/s and a distance in km."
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
        "feedback": "Chose \\(15\\) days. It is the number of days for the original number."
      },
      {
        "text": "\\(60\\) days",
        "correct": false,
        "feedback": "Chose \\(60\\) days. It divides by \\(6\\), the number who arrive."
      },
      {
        "text": "\\(12\\) days",
        "correct": true,
        "feedback": "Correct. The supply is \\(24 × 15 = 360\\) hen-days. There are now \\(30\\) hens, so it lasts \\(360 ÷ 30 = 12\\) days."
      },
      {
        "text": "\\(18.75\\) days",
        "correct": false,
        "feedback": "Chose \\(18.75\\) days. It uses direct proportion. More hens use the supply up faster."
      }
    ],
    "backward": "Inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter the same skill returns in inverse proportion in a real context."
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
        "feedback": "Chose ₹\\(15\\). It is the share of \\(3\\) parts, not of \\(7\\) parts. Karthik has \\(7\\) parts."
      },
      {
        "text": "₹\\(5\\)",
        "correct": false,
        "feedback": "Chose ₹\\(5\\). It is the value of one part. It must be multiplied by the number of parts."
      },
      {
        "text": "₹\\(35\\)",
        "correct": true,
        "feedback": "Correct. There are \\(2 + 7 + 3 = 12\\) parts. One part is ₹\\(60 ÷ 12 =\\) ₹\\(5\\), so Karthik gets \\(7 ×\\) ₹\\(5 =\\) ₹\\(35\\)."
      },
      {
        "text": "₹\\(20\\)",
        "correct": false,
        "feedback": "Chose ₹\\(20\\). It divides the money equally between three people. The ratio is not \\(1 : 1 : 1\\)."
      }
    ],
    "backward": "Sharing an amount in a ratio, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter the angles of a pie chart are found by sharing \\(360\\)° in the ratio of the data."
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
        "feedback": "Chose \\(2\\) cm³. It divides by \\(10\\) times the density."
      },
      {
        "text": "\\(18\\) cm³",
        "correct": false,
        "feedback": "Chose \\(18\\) cm³. It is the mass of the sample. The question asks for its volume."
      },
      {
        "text": "\\(16.2\\) cm³",
        "correct": false,
        "feedback": "Chose \\(16.2\\) cm³. It multiplies the mass by the density. Volume is mass divided by density."
      }
    ],
    "backward": "Dividing a total by a rate, from earlier years.",
    "forward": "In a later chapter the volume of a prism or cylinder is found so that a mass can be worked out from a density."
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
        "feedback": "Chose \\(6{:}00\\) p.m. the same day. It moves the clock the wrong way. Tokyo is ahead, so its time is later."
      },
      {
        "text": "\\(1{:}00\\) a.m. the next day",
        "correct": true,
        "feedback": "Correct. Tokyo is \\(3\\) hours \\(30\\) minutes ahead of Hyderabad, so \\(9{:}30\\) p.m. + \\(3\\) hours \\(30\\) minutes = \\(1{:}00\\) a.m., which is the next day."
      },
      {
        "text": "\\(12{:}48\\) a.m. the next day",
        "correct": false,
        "feedback": "Chose \\(12{:}48\\) a.m. the next day. It treats \\(30\\) minutes as \\(30\\) hundredths of an hour."
      },
      {
        "text": "\\(12{:}30\\) a.m. the next day",
        "correct": false,
        "feedback": "Chose \\(12{:}30\\) a.m. the next day. It uses only the \\(3\\) whole hours and ignores the \\(30\\) minutes."
      }
    ],
    "backward": "The \\(12\\)-hour and \\(24\\)-hour clock, from earlier years.",
    "forward": "In a later chapter the time axis of a distance-time graph is read in hours and minutes."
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
        "feedback": "Chose \\(1.5\\) seconds. It treats \\(y\\) as inversely proportional to \\(x\\). Here \\(y\\) increases as \\(x\\) increases."
      },
      {
        "text": "\\(72\\) seconds",
        "correct": false,
        "feedback": "Chose \\(72\\) seconds. It multiplies the constant of proportionality, \\(2\\), by \\(x = 36\\), not by \\(\\sqrt{x} = 6\\)."
      },
      {
        "text": "\\(2\\) seconds",
        "correct": false,
        "feedback": "Chose \\(2\\) seconds. It is the constant of proportionality, not the value of \\(y\\)."
      },
      {
        "text": "\\(12\\) seconds",
        "correct": true,
        "feedback": "Correct. \\(y = k\\sqrt{x}\\). \\(6\\) seconds when \\(x = 9\\) gives \\(k = 6 ÷ 3 = 2\\). When \\(x = 36\\), \\(y = 2 × 6 = 12\\) seconds."
      }
    ],
    "backward": "Powers and roots of whole numbers, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same skill again for a proportion with a power or a root in a real context."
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
        "feedback": "Chose \\(120\\) litres. It uses \\(30\\) minutes as an hour. There are \\(60\\) minutes in an hour."
      },
      {
        "text": "\\(900\\) litres",
        "correct": false,
        "feedback": "Chose \\(900\\) litres. It multiplies the litres by the minutes, \\(60 × 15\\)."
      },
      {
        "text": "\\(400\\) litres",
        "correct": false,
        "feedback": "Chose \\(400\\) litres. It uses \\(100\\) minutes as an hour. There are \\(60\\) minutes in an hour."
      }
    ],
    "backward": "Changing a time in hours and minutes into hours, from earlier years.",
    "forward": "In a later chapter the gradient of a straight line is its rise divided by its run, a rate of change."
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
        "feedback": "Chose \\(25\\%\\). It uses the same percentage as the increase. An increase of \\(25\\%\\) in one quantity does not give a decrease of \\(25\\%\\) in the other."
      },
      {
        "text": "\\(125\\%\\)",
        "correct": false,
        "feedback": "Chose \\(125\\%\\). It is \\(125\\%\\), the number of pumps as a percentage of the old amount."
      },
      {
        "text": "\\(20\\%\\)",
        "correct": true,
        "feedback": "Correct. The number of pumps is multiplied by \\(1.25\\), so the time taken is divided by \\(1.25\\). That is \\(80\\%\\) of the old amount, which is a decrease of \\(20\\%\\)."
      },
      {
        "text": "\\(80\\%\\)",
        "correct": false,
        "feedback": "Chose \\(80\\%\\). It is the percentage that the time taken becomes, not the decrease."
      }
    ],
    "backward": "Inverse proportion, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter a proportion such as \\(y = kx^{2}\\) is written as a function \\(f(x) = kx^{2}\\)."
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
        "feedback": "Chose \\(50\\). It divides \\(50\\) by \\(1\\) only. First find one part by dividing by all \\(10\\) parts."
      },
      {
        "text": "\\(5\\)",
        "correct": true,
        "feedback": "Correct. There are \\(2 + 7 + 1 = 10\\) parts. One part is \\(50 ÷ 10 = 5\\) litres, so the syrup is \\(1 × 5 = 5\\) litres."
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). It is the amount of juice, not of syrup."
      },
      {
        "text": "\\(35\\)",
        "correct": false,
        "feedback": "Chose \\(35\\). It is the amount of water, not of syrup."
      }
    ],
    "backward": "Sharing an amount in a ratio, from Stage 9 (S9-Ch11).",
    "forward": "In a later chapter (Chapter 19) the lengths of similar shapes are in the same ratio."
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
        "feedback": "Chose \\(48\\) min. It divides the speed by the distance, \\(32 ÷ 40\\), instead of the distance by the speed."
      },
      {
        "text": "\\(2\\) h \\(5\\) min",
        "correct": false,
        "feedback": "Chose \\(2\\) h \\(5\\) min. It treats \\(1.25\\) hours as \\(125\\) minutes."
      },
      {
        "text": "\\(1\\) h",
        "correct": false,
        "feedback": "Chose \\(1\\) h. It ignores the part of an hour after the \\(1\\) whole hour."
      },
      {
        "text": "\\(1\\) h \\(15\\) min",
        "correct": true,
        "feedback": "Correct. Time = distance ÷ speed = \\(40 ÷ 32 = 1.25\\) hours, which is \\(1\\) h \\(15\\) min."
      }
    ],
    "backward": "Dividing a distance by a speed, from earlier years.",
    "forward": "In a later chapter a journey time read from a travel graph is combined with a start time to find an arrival time."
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
        "feedback": "Chose \\(6\\). It is the number of men at the start, not the number of women."
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). It is the number of men after the new ones join."
      },
      {
        "text": "\\(42\\)",
        "correct": false,
        "feedback": "Chose \\(42\\). It adds the new men to the women. Only the men increase."
      }
    ],
    "backward": "Equivalent ratios, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter you use the same skill again for a ratio that changes when some are added or removed."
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
        "feedback": "Chose ₹\\(2\\). It is the constant of proportionality, not the value of \\(y\\)."
      },
      {
        "text": "₹\\(24\\)",
        "correct": false,
        "feedback": "Chose ₹\\(24\\). It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root."
      },
      {
        "text": "₹\\(18\\)",
        "correct": true,
        "feedback": "Correct. \\(y = kx^{2}\\). ₹\\(32\\) when \\(x = 4\\) gives \\(k = 32 ÷ 16 = 2\\). When \\(x = 3\\), \\(y = 2 × 9 =\\) ₹\\(18\\)."
      },
      {
        "text": "₹\\(6\\)",
        "correct": false,
        "feedback": "Chose ₹\\(6\\). It multiplies the constant of proportionality, \\(2\\), by \\(x = 3\\), not by \\(x^{2} = 9\\)."
      }
    ],
    "backward": "Powers and roots of whole numbers, from Chapter 1 (Ch1).",
    "forward": "Later in this chapter you use the same skill again for a proportion with a power or a root in a real context."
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
        "feedback": "Chose \\(20\\) minutes. It uses direct proportion. A larger first-row value gives a smaller second-row value."
      },
      {
        "text": "\\(12\\) minutes",
        "correct": false,
        "feedback": "Chose \\(12\\) minutes. It is the last value in the first row."
      },
      {
        "text": "\\(8\\) minutes",
        "correct": false,
        "feedback": "Chose \\(8\\) minutes. It continues the second row going down in equal steps. The first row does not go up in equal steps."
      }
    ],
    "backward": "Finding a fixed product, from Stage 9 (S9-Ch11).",
    "forward": "Later in this chapter you use the same skill again for finding a missing value in a table of inverse proportion."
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
        "feedback": "Chose ₹\\(700\\). It is the number of Bangladeshi taka left. The question asks for rupees."
      },
      {
        "text": "₹\\(1225\\)",
        "correct": false,
        "feedback": "Chose ₹\\(1225\\). It multiplies by \\(1.75\\) instead of \\(0.75\\) in the last step."
      },
      {
        "text": "₹\\(900\\)",
        "correct": false,
        "feedback": "Chose ₹\\(900\\). It is the amount changed at the start. It does not allow for the \\(500\\) Bangladeshi taka spent."
      },
      {
        "text": "₹\\(525\\)",
        "correct": true,
        "feedback": "Correct. Aditi receives \\(900 ÷ 0.75 = 1200\\) Bangladeshi taka. After spending \\(500\\), \\(700\\) Bangladeshi taka are left. This is worth \\(700 × 0.75 =\\) ₹\\(525\\)."
      }
    ],
    "backward": "Subtracting what has been spent, from earlier years.",
    "forward": "Later in this chapter you use the same skill again for changing money into a currency and back again."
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
        "feedback": "Chose \\(8\\) h \\(45\\) min. It counts from the start of the hour of departure, ignoring the minutes."
      },
      {
        "text": "\\(15\\) h \\(50\\) min",
        "correct": false,
        "feedback": "Chose \\(15\\) h \\(50\\) min. It subtracts \\(06{:}45\\) from \\(22{:}35\\). The journey goes past midnight, so the arrival is on the next day."
      },
      {
        "text": "\\(8\\) h \\(10\\) min",
        "correct": true,
        "feedback": "Correct. From \\(22{:}35\\) to midnight is \\(85\\) minutes, and from midnight to \\(06{:}45\\) is \\(405\\) minutes. The total is \\(490\\) minutes, which is \\(8\\) h \\(10\\) min."
      },
      {
        "text": "\\(9\\) h \\(10\\) min",
        "correct": false,
        "feedback": "Chose \\(9\\) h \\(10\\) min. It does not borrow an hour: it takes \\(2\\) h \\(25\\) min to midnight, but the time to midnight is \\(1\\) h \\(25\\) min."
      }
    ],
    "backward": "Counting on to the next hour and then the minutes, from earlier years.",
    "forward": "Later in this chapter the same skill returns in finding how long there is between two times either side of midnight."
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
        "feedback": "Chose \\(1\\) h \\(50\\) min. It reads \\(1.5\\) hours as \\(1\\) hour \\(50\\) minutes. The part after the decimal point is a fraction of an hour, not a number of minutes."
      },
      {
        "text": "\\(1\\) h",
        "correct": false,
        "feedback": "Chose \\(1\\) h. It ignores the \\(30\\) minutes left over after the whole hours."
      },
      {
        "text": "\\(2\\) h",
        "correct": false,
        "feedback": "Chose \\(2\\) h. It rounds \\(90\\) minutes up to the next whole hour."
      },
      {
        "text": "\\(1\\) h \\(30\\) min",
        "correct": true,
        "feedback": "Correct. The time in minutes is \\(2700 ÷ 30 = 90\\). \\(90\\) minutes is \\(1\\) hour \\(30\\) minutes."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long a rate takes to make a total.",
    "forward": "In a later chapter a formula is rearranged to find any one of its quantities."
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
        "feedback": "Chose \\(240\\) seconds. It changes \\(0.6\\) km to metres using \\(10\\,000\\). There are \\(1000\\) metres in a kilometre."
      },
      {
        "text": "\\(15\\) seconds",
        "correct": false,
        "feedback": "Chose \\(15\\) seconds. It multiplies \\(0.6\\) by \\(25\\). Time is distance divided by speed."
      },
      {
        "text": "\\(0.4\\) seconds",
        "correct": false,
        "feedback": "Chose \\(0.4\\) seconds. It gives the time in minutes. The question asks for seconds."
      },
      {
        "text": "\\(24\\) seconds",
        "correct": true,
        "feedback": "Correct. \\(0.6\\) km is \\(0.6 × 1000 = 600\\) m, so the time is \\(600 ÷ 25 = 24\\) seconds."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a time in seconds from a speed in m/s and a distance in km.",
    "forward": "In a later chapter a formula is rearranged to find any one of its quantities."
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
        "feedback": "Chose \\(10\\). It is the number of red counters at the start, not the number of blue counters."
      },
      {
        "text": "\\(40\\)",
        "correct": true,
        "feedback": "Correct. Let one part be \\(x\\). At the start there are \\(x\\) red counters and \\(4x\\) blue counters. After \\(38\\) more join, \\((x + 38) : 4x = 6 : 5\\), so \\(5 × (x + 38) = 6 × 4x\\), which gives \\(x = 10\\). The number of blue counters is \\(4 × 10 = 40\\)."
      },
      {
        "text": "\\(78\\)",
        "correct": false,
        "feedback": "Chose \\(78\\). It adds the new red counters to the blue counters. Only the red counters increase."
      },
      {
        "text": "\\(48\\)",
        "correct": false,
        "feedback": "Chose \\(48\\). It is the number of red counters after the new ones join."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a ratio that changes when some are added or removed.",
    "forward": "In a later chapter two unknowns with two conditions are found by solving simultaneous equations."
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
        "feedback": "Chose \\(48\\) J. It treats \\(y\\) as directly proportional to \\(x\\), ignoring the power or root."
      },
      {
        "text": "\\(128\\) J",
        "correct": true,
        "feedback": "Correct. \\(y = kx^{2}\\). \\(18\\) J when \\(x = 3\\) gives \\(k = 18 ÷ 9 = 2\\). When \\(x = 8\\), \\(y = 2 × 64 = 128\\) J."
      },
      {
        "text": "\\(6.75\\) J",
        "correct": false,
        "feedback": "Chose \\(6.75\\) J. It treats \\(y\\) as inversely proportional to \\(x\\). Here \\(y\\) increases as \\(x\\) increases."
      },
      {
        "text": "\\(16\\) J",
        "correct": false,
        "feedback": "Chose \\(16\\) J. It multiplies the constant of proportionality, \\(2\\), by \\(x = 8\\), not by \\(x^{2} = 64\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a proportion with a power or a root in a real context.",
    "forward": "In a later chapter a power such as \\(y = kx^{2}\\) or \\(y = kx^{3}\\) is drawn as a curve and read for values of \\(x\\) and \\(y\\)."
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
        "feedback": "Chose \\(12\\) hours. It continues the second row going down in equal steps. The first row does not go up in equal steps."
      },
      {
        "text": "\\(86.4\\) hours",
        "correct": false,
        "feedback": "Chose \\(86.4\\) hours. It uses direct proportion. A larger first-row value gives a smaller second-row value."
      },
      {
        "text": "\\(180\\) hours",
        "correct": false,
        "feedback": "Chose \\(180\\) hours. It is the product, not the missing value."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing value in a table of inverse proportion.",
    "forward": "In a later chapter \\(y = \\frac{k}{x}\\) is drawn as a curve in two parts that gets close to the axes without touching them."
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
        "feedback": "Chose ₹\\(1500\\). It is the number of Thai baht left. The question asks for rupees."
      },
      {
        "text": "₹\\(600\\)",
        "correct": false,
        "feedback": "Chose ₹\\(600\\). It divides by the rate in the last step. Changing Thai baht into rupees means multiplying by \\(2.5\\)."
      },
      {
        "text": "₹\\(3750\\)",
        "correct": true,
        "feedback": "Correct. Divya receives \\(5000 ÷ 2.5 = 2000\\) Thai baht. After spending \\(500\\), \\(1500\\) Thai baht are left. This is worth \\(1500 × 2.5 =\\) ₹\\(3750\\)."
      },
      {
        "text": "₹\\(5250\\)",
        "correct": false,
        "feedback": "Chose ₹\\(5250\\). It multiplies by \\(3.5\\) instead of \\(2.5\\) in the last step."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for changing money into a currency and back again.",
    "forward": "In a later chapter a conversion graph is used to read money or units in the other currency or unit."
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
        "feedback": "Chose \\(y = 180x\\). It uses \\(180\\), which is \\(y\\), as the constant of proportionality. The constant is found by substituting."
      },
      {
        "text": "\\(y = \\frac{2160}{x}\\)",
        "correct": false,
        "feedback": "Chose \\(y = \\frac{2160}{x}\\). It fits \\(y = 180\\) when \\(x = 12\\) but is inversely proportional to \\(x\\). The relationship is directly proportional to \\(x\\)."
      },
      {
        "text": "\\(y = 2160x\\)",
        "correct": false,
        "feedback": "Chose \\(y = 2160x\\). It has the right form but the wrong constant. Substitute the values to check."
      },
      {
        "text": "\\(y = 15x\\)",
        "correct": true,
        "feedback": "Correct. The equation has the form \\(y = kx\\). Substituting \\(x = 12\\) and \\(y = 180\\) gives \\(k = 15\\), so the equation is \\(y = 15x\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for writing the equation of a proportion from one pair of values.",
    "forward": "In a later chapter \\(y = kx\\) is drawn as a straight line through the origin with gradient \\(k\\)."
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
        "feedback": "Chose \\(0.2\\) m. It divides by \\(60\\) instead of multiplying."
      },
      {
        "text": "\\(240\\) m",
        "correct": false,
        "feedback": "Chose \\(240\\) m. It uses \\(1\\) minute only."
      },
      {
        "text": "\\(720\\) m",
        "correct": true,
        "feedback": "Correct. \\(3\\) minutes is \\(3 × 60 = 180\\) seconds, so the distance is \\(4 × 180 = 720\\) m."
      },
      {
        "text": "\\(1200\\) m",
        "correct": false,
        "feedback": "Chose \\(1200\\) m. It treats \\(3\\) minutes as \\(300\\) seconds. There are \\(60\\) seconds in a minute."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a distance from a speed in m/s and a time in minutes.",
    "forward": "In a later chapter the area under a speed–time graph is a distance."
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
        "feedback": "Chose \\(25 : 3\\). It has the two parts the wrong way round."
      },
      {
        "text": "\\(3 : 25\\)",
        "correct": true,
        "feedback": "Correct. Change \\(2.5\\) kg to g: \\(2.5 × 1000 = 2500\\). The ratio is \\(300 : 2500\\), and dividing both parts by \\(100\\) gives \\(3 : 25\\)."
      },
      {
        "text": "\\(6 : 5\\)",
        "correct": false,
        "feedback": "Chose \\(6 : 5\\). It changes kg to g using \\(100\\) instead of \\(1000\\). There are \\(1000\\) g in \\(1\\) kg."
      },
      {
        "text": "\\(300 : 2500\\)",
        "correct": false,
        "feedback": "Chose \\(300 : 2500\\). It changes the units correctly but does not simplify. Both parts can be divided by \\(100\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for simplifying a ratio given in different units.",
    "forward": "In a later chapter the ratio of matching lengths of two similar shapes is the scale factor."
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
        "feedback": "Chose \\(3\\) h \\(55\\) min. It does not borrow an hour: it takes \\(1\\) h \\(15\\) min to midnight, but the time to midnight is \\(0\\) h \\(15\\) min."
      },
      {
        "text": "\\(2\\) h \\(55\\) min",
        "correct": true,
        "feedback": "Correct. From \\(23{:}45\\) to midnight is \\(15\\) minutes, and from midnight to \\(02{:}40\\) is \\(160\\) minutes. The total is \\(175\\) minutes, which is \\(2\\) h \\(55\\) min."
      },
      {
        "text": "\\(21\\) h \\(5\\) min",
        "correct": false,
        "feedback": "Chose \\(21\\) h \\(5\\) min. It subtracts \\(02{:}40\\) from \\(23{:}45\\). The journey goes past midnight, so the arrival is on the next day."
      },
      {
        "text": "\\(3\\) h \\(40\\) min",
        "correct": false,
        "feedback": "Chose \\(3\\) h \\(40\\) min. It counts from the start of the hour of departure, ignoring the minutes."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long there is between two times either side of midnight.",
    "forward": "In a later chapter the difference between two times on a graph axis gives the time taken for one stage of a journey."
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
        "feedback": "Chose \\(4.5\\) days. It uses direct proportion. Fewer cows make the supply last longer."
      },
      {
        "text": "\\(19.2\\) days",
        "correct": false,
        "feedback": "Chose \\(19.2\\) days. It divides by \\(15\\), the number who leave."
      },
      {
        "text": "\\(288\\) days",
        "correct": false,
        "feedback": "Chose \\(288\\) days. It is the total number of cow-days, not the number of days."
      },
      {
        "text": "\\(32\\) days",
        "correct": true,
        "feedback": "Correct. The supply is \\(24 × 12 = 288\\) cow-days. There are now \\(9\\) cows, so it lasts \\(288 ÷ 9 = 32\\) days."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for inverse proportion in a real context.",
    "forward": "In a later chapter a proportion such as \\(y = kx^{2}\\) is written as a function \\(f(x) = kx^{2}\\)."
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
        "feedback": "Chose \\(4\\) h. It ignores the minutes."
      },
      {
        "text": "\\(5\\) h \\(25\\) min",
        "correct": false,
        "feedback": "Chose \\(5\\) h \\(25\\) min. It adds the minutes \\(50\\) and \\(35\\)."
      },
      {
        "text": "\\(4\\) h \\(15\\) min",
        "correct": false,
        "feedback": "Chose \\(4\\) h \\(15\\) min. It subtracts the minutes the wrong way round, \\(50 − 35 = 15\\), instead of borrowing an hour for \\(35 − 50\\)."
      },
      {
        "text": "\\(3\\) h \\(45\\) min",
        "correct": true,
        "feedback": "Correct. From \\(13{:}50\\) to \\(17{:}00\\) is \\(190\\) minutes, and then \\(35\\) more minutes gives \\(225\\) minutes, which is \\(3\\) h \\(45\\) min."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how long there is between two times on the same day.",
    "forward": "In a later chapter minutes are changed to hours before a speed or a rate of change is worked out from a graph."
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
