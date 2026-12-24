// Statistics and Probability — Grade 6, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-statistics-probability-level-4.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch12StatisticsProbabilityL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-12-statistics-probability";
const CHAPTER_NAME = "Statistics and Probability";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Collecting and organising data",
  "C2": "Pictograms and bar charts",
  "C3": "Averages and range",
  "C4": "Pie charts, waffle diagrams, line graphs and choosing a representation",
  "C5": "Probability",
  "C6": "Synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "tier": "H",
    "question": "Sort these seven scores from lowest to highest. The middle one is in which class? Data (runs): \\(34\\), \\(15\\), \\(41\\), \\(47\\), \\(11\\), \\(30\\), \\(18\\)",
    "options": [
      {
        "text": "\\(30\\)-\\(39\\)",
        "correct": true,
        "feedback": "Correct. In order: \\(11\\), \\(15\\), \\(18\\), \\(30\\), \\(34\\), \\(41\\), \\(47\\). With \\(7\\) scores the middle one is the fourth, \\(30\\), which is in the class \\(30\\)-\\(39\\)."
      },
      {
        "text": "\\(20\\)-\\(29\\)",
        "correct": false,
        "feedback": "Chose \\(20\\)-\\(29\\). Put the middle score, \\(30\\), in the class \\(20\\)-\\(29\\), as if \\(30\\) ended that class. The class \\(20\\)-\\(29\\) stops at \\(29\\), so \\(30\\) belongs in \\(30\\)-\\(39\\).",
        "misconceptionId": "G6-CLASSES:w1-B"
      },
      {
        "text": "\\(10\\)-\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(10\\)-\\(19\\). Picked the busiest class, \\(10\\)-\\(19\\), with \\(11\\), \\(15\\) and \\(18\\), which is the modal class rather than the class of the middle score. In order the fourth score is \\(30\\), in the class \\(30\\)-\\(39\\).",
        "misconceptionId": "G6-WRONGQ:w1-C"
      },
      {
        "text": "\\(40\\)-\\(49\\)",
        "correct": false,
        "feedback": "Chose \\(40\\)-\\(49\\). Took the fourth score as printed, \\(47\\), in the class \\(40\\)-\\(49\\), without ordering the list. In order, \\(11\\), \\(15\\), \\(18\\), \\(30\\), \\(34\\), \\(41\\), \\(47\\), the fourth score is \\(30\\), in the class \\(30\\)-\\(39\\).",
        "misconceptionId": "G6-MEDIANORDER:w1-D"
      }
    ],
    "retryHint": "Line the scores up from smallest to largest before you look at the classes.",
    "backward": "6Dh1, grouped discrete data in classes, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLASSES:w1-B",
        "description": "Chose \\(20\\)-\\(29\\)",
        "rootCause": "Grouped Class Boundary Misread — Put the middle score, \\(30\\), in the class \\(20\\)-\\(29\\), as if \\(30\\) ended that class.",
        "remediation": "The class \\(20\\)-\\(29\\) stops at \\(29\\), so \\(30\\) belongs in \\(30\\)-\\(39\\)."
      },
      {
        "misconceptionId": "G6-WRONGQ:w1-C",
        "description": "Chose \\(10\\)-\\(19\\)",
        "rootCause": "Wrong Value Reported — Picked the busiest class, \\(10\\)-\\(19\\), with \\(11\\), \\(15\\) and \\(18\\), which is the modal class rather than the class of the middle score.",
        "remediation": "In order the fourth score is \\(30\\), in the class \\(30\\)-\\(39\\)."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:w1-D",
        "description": "Chose \\(40\\)-\\(49\\)",
        "rootCause": "Median Taken Without Ordering the Data — Took the fourth score as printed, \\(47\\), in the class \\(40\\)-\\(49\\), without ordering the list.",
        "remediation": "In order, \\(11\\), \\(15\\), \\(18\\), \\(30\\), \\(34\\), \\(41\\), \\(47\\), the fourth score is \\(30\\), in the class \\(30\\)-\\(39\\)."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "tier": "C",
    "question": "In a pie chart of this tally of \\(30\\) beads, what is red's angle? Tally: red 卌 |||, blue 卌 卌, green 卌 卌 ||",
    "options": [
      {
        "text": "\\(84\\)°",
        "correct": false,
        "feedback": "Chose \\(84\\)°. Counted the bundle 卌 as \\(4\\) marks, so red seemed to be \\(4 + 3 = 7\\), and \\(7 × 12 = 84\\); a bundle is five marks, so red is \\(5 + 3 = 8\\).",
        "misconceptionId": "G6-TALLY:w2-A"
      },
      {
        "text": "\\(96\\)°",
        "correct": true,
        "feedback": "Correct. Red has \\(5 + 3 = 8\\) beads. One bead is \\(360 ÷ 30 = 12\\) degrees, and \\(8 × 12 = 96\\), so \\(96\\)°."
      },
      {
        "text": "\\(8\\)°",
        "correct": false,
        "feedback": "Chose \\(8\\)°. Used the \\(8\\) red beads as the angle, one degree for each bead; the whole pie chart is \\(360\\)°, shared among \\(30\\) beads.",
        "misconceptionId": "G6-PIEANGLE:w2-C"
      },
      {
        "text": "\\(120\\)°",
        "correct": false,
        "feedback": "Chose \\(120\\)°. Gave each colour the same share, \\(360 ÷ 3 = 120\\); red has fewer beads than green, so its sector is smaller.",
        "misconceptionId": "G6-PIEANGLE:w2-D"
      }
    ],
    "retryHint": "Count the red marks first, then think what share of all \\(30\\) beads they are.",
    "backward": "New in this chapter; no Stage 6 source covers pie charts; \\(360\\)° about a point from Chapter 9 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TALLY:w2-A",
        "description": "Chose \\(84\\)°",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted the bundle 卌 as \\(4\\) marks, so red seemed to be \\(4 + 3 = 7\\), and \\(7 × 12 = 84\\); a bundle is five marks, so red is \\(5 + 3 = 8\\).",
        "remediation": "Each 卌 is five marks, four upright and one across. Count the bundles in fives, then add the single marks."
      },
      {
        "misconceptionId": "G6-PIEANGLE:w2-C",
        "description": "Chose \\(8\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used the \\(8\\) red beads as the angle, one degree for each bead; the whole pie chart is \\(360\\)°, shared among \\(30\\) beads.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:w2-D",
        "description": "Chose \\(120\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Gave each colour the same share, \\(360 ÷ 3 = 120\\); red has fewer beads than green, so its sector is smaller.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "tier": "H",
    "question": "What is the range of the kites flown? Bar chart (one square = \\(10\\) kites): Neel \\(1\\) square, Uma \\(3\\) squares, Joseph \\(4\\) squares, Lata \\(6\\) squares",
    "options": [
      {
        "text": "\\(60\\) kites",
        "correct": false,
        "feedback": "Chose \\(60\\) kites. Gave Lata's \\(60\\) kites, the largest value, and left out the smallest value, Neel's \\(10\\) kites.",
        "misconceptionId": "G6-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(5\\) kites",
        "correct": false,
        "feedback": "Chose \\(5\\) kites. Found the range of the squares, \\(6 − 1 = 5\\), and stopped before using the scale of \\(10\\) kites a square.",
        "misconceptionId": "G6-BARREAD:w3-B"
      },
      {
        "text": "\\(50\\) kites",
        "correct": true,
        "feedback": "Correct. The largest is Lata's \\(6 × 10 = 60\\) kites and the smallest is Neel's \\(1 × 10 = 10\\) kites, so the range is \\(60 − 10 = 50\\) kites."
      },
      {
        "text": "\\(70\\) kites",
        "correct": false,
        "feedback": "Chose \\(70\\) kites. Added the largest and the smallest, \\(60 + 10 = 70\\), instead of finding the gap between them.",
        "misconceptionId": "G6-WRONGOP:w3-D"
      }
    ],
    "retryHint": "Turn the tallest and the shortest bars into kites first, then think how far apart they are.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w3-A",
        "description": "Chose \\(60\\) kites",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave Lata's \\(60\\) kites, the largest value, and left out the smallest value, Neel's \\(10\\) kites.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G6-BARREAD:w3-B",
        "description": "Chose \\(5\\) kites",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Found the range of the squares, \\(6 − 1 = 5\\), and stopped before using the scale of \\(10\\) kites a square.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-WRONGOP:w3-D",
        "description": "Chose \\(70\\) kites",
        "rootCause": "Wrong Operation Substituted — Added the largest and the smallest, \\(60 + 10 = 70\\), instead of finding the gap between them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "tier": "H",
    "question": "One voter is chosen at random. Write the probability of red as a decimal. Tally: red ||||, blue 卌 卌, green 卌 |",
    "options": [
      {
        "text": "\\(0.4\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\). Wrote the \\(4\\) red votes as \\(4\\) tenths, but there are \\(20\\) votes, not \\(10\\). \\(\\frac{4}{20} = \\frac{2}{10} = 0.2\\).",
        "misconceptionId": "G6-OTHER:w4-A"
      },
      {
        "text": "\\(0.25\\)",
        "correct": false,
        "feedback": "Chose \\(0.25\\). Put the \\(4\\) red votes over the \\(10 + 6 = 16\\) votes for the other colours, \\(\\frac{4}{16} = \\frac{25}{100} = 0.25\\), but the probability is over all \\(20\\) votes. \\(\\frac{4}{20} = 0.2\\).",
        "misconceptionId": "G6-PROBTOTAL:w4-B"
      },
      {
        "text": "\\(0.5\\)",
        "correct": false,
        "feedback": "Chose \\(0.5\\). Divided the total by the red votes, \\(20 ÷ 4 = 5\\), and wrote the \\(5\\) as \\(5\\) tenths, which works the share upside down. \\(4 ÷ 20 = 0.2\\).",
        "misconceptionId": "G6-MEANCOUNT:w4-C"
      },
      {
        "text": "\\(0.2\\)",
        "correct": true,
        "feedback": "Correct. The tally holds \\(4 + 10 + 6 = 20\\) votes, \\(4\\) of them red, so the probability is \\(\\frac{4}{20} = \\frac{2}{10} = 0.2\\)."
      }
    ],
    "retryHint": "Count each 卌 as five marks, add up all the votes, and write red's share with a bottom of \\(10\\).",
    "backward": "New in this chapter; no Stage 6 source covers probability as a number; Chapter 5 of this grade for a fraction as a decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:w4-A",
        "description": "Chose \\(0.4\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the \\(4\\) red votes as \\(4\\) tenths, but there are \\(20\\) votes, not \\(10\\).",
        "remediation": "\\(\\frac{4}{20} = \\frac{2}{10} = 0.2\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:w4-B",
        "description": "Chose \\(0.25\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(4\\) red votes over the \\(10 + 6 = 16\\) votes for the other colours, \\(\\frac{4}{16} = \\frac{25}{100} = 0.25\\), but the probability is over all \\(20\\) votes.",
        "remediation": "\\(\\frac{4}{20} = 0.2\\)."
      },
      {
        "misconceptionId": "G6-MEANCOUNT:w4-C",
        "description": "Chose \\(0.5\\)",
        "rootCause": "Mean Shared by the Wrong Count — Divided the total by the red votes, \\(20 ÷ 4 = 5\\), and wrote the \\(5\\) as \\(5\\) tenths, which works the share upside down.",
        "remediation": "\\(4 ÷ 20 = 0.2\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "tier": "H",
    "question": "The bar chart gives pupils cycling to school each day. Find the median. Bar chart (one square = \\(5\\) pupils): Mon \\(6\\) squares, Tue \\(3\\) squares, Wed \\(8\\) squares, Thu \\(5\\) squares, Fri \\(9\\) squares",
    "options": [
      {
        "text": "\\(6\\)",
        "correct": false,
        "feedback": "Chose \\(6\\). Found the median number of squares, \\(3\\), \\(5\\), \\(6\\), \\(8\\), \\(9\\), and did not turn the squares into pupils. \\(6 × 5 = 30\\), so the median is \\(30\\).",
        "misconceptionId": "G6-AVGTYPE:w5-A"
      },
      {
        "text": "\\(31\\)",
        "correct": false,
        "feedback": "Chose \\(31\\). Shared the total equally, \\(30 + 15 + 40 + 25 + 45 = 155\\) and \\(155 ÷ 5 = 31\\), which is the mean. The median of \\(15\\), \\(25\\), \\(30\\), \\(40\\), \\(45\\) is \\(30\\).",
        "misconceptionId": "G6-AVGTYPE:w5-B"
      },
      {
        "text": "\\(40\\)",
        "correct": false,
        "feedback": "Chose \\(40\\). Took Wednesday, the middle day in the bar chart, \\(8 × 5 = 40\\), without putting the five days in order. In order, \\(15\\), \\(25\\), \\(30\\), \\(40\\), \\(45\\), the median is \\(30\\).",
        "misconceptionId": "G6-BARREAD:w5-C"
      },
      {
        "text": "\\(30\\)",
        "correct": true,
        "feedback": "Correct. One square is \\(5\\) pupils: \\(6 × 5 = 30\\), \\(3 × 5 = 15\\), \\(8 × 5 = 40\\), \\(5 × 5 = 25\\) and \\(9 × 5 = 45\\). In order, \\(15\\), \\(25\\), \\(30\\), \\(40\\), \\(45\\), the median is \\(30\\)."
      }
    ],
    "retryHint": "Change each bar into a number of pupils first, then sort those five numbers.",
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:w5-A",
        "description": "Chose \\(6\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the median number of squares, \\(3\\), \\(5\\), \\(6\\), \\(8\\), \\(9\\), and did not turn the squares into pupils.",
        "remediation": "\\(6 × 5 = 30\\), so the median is \\(30\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:w5-B",
        "description": "Chose \\(31\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Shared the total equally, \\(30 + 15 + 40 + 25 + 45 = 155\\) and \\(155 ÷ 5 = 31\\), which is the mean.",
        "remediation": "The median of \\(15\\), \\(25\\), \\(30\\), \\(40\\), \\(45\\) is \\(30\\)."
      },
      {
        "misconceptionId": "G6-BARREAD:w5-C",
        "description": "Chose \\(40\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took Wednesday, the middle day in the bar chart, \\(8 × 5 = 40\\), without putting the five days in order.",
        "remediation": "In order, \\(15\\), \\(25\\), \\(30\\), \\(40\\), \\(45\\), the median is \\(30\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Find the difference in mango votes between Class C (pie chart) and Class D (pictogram). Pie chart of \\(24\\) pupils: mango \\(195\\)°, guava \\(105\\)°, banana \\(60\\)° Pictogram (one symbol = \\(2\\) pupils): mango \\(5\\), guava \\(4\\), banana \\(3\\)",
    "options": [
      {
        "text": "\\(8\\) pupils",
        "correct": false,
        "feedback": "Chose \\(8\\) pupils. Took Class D's \\(5\\) mango symbols as \\(5\\) pupils, \\(13 − 5 = 8\\); each symbol is \\(2\\) pupils, so Class D has \\(5 × 2 = 10\\) and \\(13 − 10 = 3\\).",
        "misconceptionId": "G6-PICTKEY:w6-A"
      },
      {
        "text": "\\(3\\) pupils",
        "correct": true,
        "feedback": "Correct. In Class C each pupil is \\(360 ÷ 24 = 15\\) degrees, so mango is \\(195 ÷ 15 = 13\\) pupils; Class D has \\(5 × 2 = 10\\); \\(13 − 10 = 3\\), so \\(3\\) pupils."
      },
      {
        "text": "\\(23\\) pupils",
        "correct": false,
        "feedback": "Chose \\(23\\) pupils. Added the two classes' mango votes, \\(13 + 10 = 23\\), when a difference was asked: \\(13 − 10 = 3\\).",
        "misconceptionId": "G6-CLASSES:w6-C"
      },
      {
        "text": "\\(185\\) pupils",
        "correct": false,
        "feedback": "Chose \\(185\\) pupils. Used Class C's angle as a count, \\(195 − 10 = 185\\), far more than the \\(24\\) pupils; \\(195 ÷ 15 = 13\\), and \\(13 − 10 = 3\\).",
        "misconceptionId": "G6-PIEANGLE:w6-D"
      }
    ],
    "retryHint": "Change the pie chart's angle into pupils and the pictogram's symbols into pupils before comparing.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:w6-A",
        "description": "Chose \\(8\\) pupils",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Took Class D's \\(5\\) mango symbols as \\(5\\) pupils, \\(13 − 5 = 8\\); each symbol is \\(2\\) pupils, so Class D has \\(5 × 2 = 10\\) and \\(13 − 10 = 3\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-CLASSES:w6-C",
        "description": "Chose \\(23\\) pupils",
        "rootCause": "Grouped Class Boundary Misread — Added the two classes' mango votes, \\(13 + 10 = 23\\), when a difference was asked: \\(13 − 10 = 3\\).",
        "remediation": "The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only."
      },
      {
        "misconceptionId": "G6-PIEANGLE:w6-D",
        "description": "Chose \\(185\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used Class C's angle as a count, \\(195 − 10 = 185\\), far more than the \\(24\\) pupils; \\(195 ÷ 15 = 13\\), and \\(13 − 10 = 3\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "tier": "H",
    "question": "How many books should one symbol show, for whole symbols and as few as possible? Tally: Telugu 卌 |, Hindi 卌 卌, English 卌 卌 ||||",
    "options": [
      {
        "text": "\\(2\\) books",
        "correct": true,
        "feedback": "Correct. Telugu \\(5 + 1 = 6\\), Hindi \\(5 + 5 = 10\\), English \\(5 + 5 + 4 = 14\\). The largest number dividing \\(6\\), \\(10\\) and \\(14\\) is \\(2\\), so one symbol stands for \\(2\\) books: \\(3\\), \\(5\\) and \\(7\\) symbols."
      },
      {
        "text": "\\(1\\) book",
        "correct": false,
        "feedback": "Chose \\(1\\) book. Gave \\(1\\) symbol to every book, which keeps the symbols whole but uses \\(6 + 10 + 14 = 30\\) of them. \\(2\\) also divides \\(6\\), \\(10\\) and \\(14\\), so a key of \\(2\\) books needs only \\(3 + 5 + 7 = 15\\) symbols.",
        "misconceptionId": "G6-PICTKEY:w7-B"
      },
      {
        "text": "\\(5\\) books",
        "correct": false,
        "feedback": "Chose \\(5\\) books. Matched the key to the tally bundles of five, but only Hindi's \\(10\\) is a whole number of 5s; \\(6\\) and \\(14\\) would need part symbols. The HCF of \\(6\\), \\(10\\) and \\(14\\) is \\(2\\).",
        "misconceptionId": "G6-TALLY:w7-C"
      },
      {
        "text": "\\(6\\) books",
        "correct": false,
        "feedback": "Chose \\(6\\) books. Used Telugu's \\(6\\), the smallest count, as the key, but \\(10\\) and \\(14\\) are not whole numbers of 6s. The HCF of \\(6\\), \\(10\\) and \\(14\\) is \\(2\\).",
        "misconceptionId": "G6-PICTKEY:w7-D"
      }
    ],
    "retryHint": "Try each key in turn and check that every row comes out as a whole number of symbols.",
    "backward": "6Dh1, tallies and pictograms, from earlier years; the HCF is from Chapter 3 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:w7-B",
        "description": "Chose \\(1\\) book",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Gave \\(1\\) symbol to every book, which keeps the symbols whole but uses \\(6 + 10 + 14 = 30\\) of them.",
        "remediation": "\\(2\\) also divides \\(6\\), \\(10\\) and \\(14\\), so a key of \\(2\\) books needs only \\(3 + 5 + 7 = 15\\) symbols."
      },
      {
        "misconceptionId": "G6-TALLY:w7-C",
        "description": "Chose \\(5\\) books",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Matched the key to the tally bundles of five, but only Hindi's \\(10\\) is a whole number of 5s; \\(6\\) and \\(14\\) would need part symbols.",
        "remediation": "The HCF of \\(6\\), \\(10\\) and \\(14\\) is \\(2\\)."
      },
      {
        "misconceptionId": "G6-PICTKEY:w7-D",
        "description": "Chose \\(6\\) books",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Used Telugu's \\(6\\), the smallest count, as the key, but \\(10\\) and \\(14\\) are not whole numbers of 6s.",
        "remediation": "The HCF of \\(6\\), \\(10\\) and \\(14\\) is \\(2\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "tier": "H",
    "question": "Which fact shows the mean of these falling levels is not their middle level? Line graph (cm): day \\(0\\) \\(50\\), day \\(1\\) \\(41\\), day \\(2\\) \\(35\\), day \\(3\\) \\(32\\), day \\(4\\) \\(22\\)",
    "options": [
      {
        "text": "a mean of \\(35\\) cm with a middle level of \\(35\\) cm",
        "correct": false,
        "feedback": "Chose a mean of \\(35\\) cm with a middle level of \\(35\\) cm. Took the middle level as the mean without working it out; \\(50 + 41 + 35 + 32 + 22 = 180\\) and \\(180 ÷ 5 = 36\\).",
        "misconceptionId": "G6-AVGTYPE:w8-A"
      },
      {
        "text": "a total of \\(180\\) cm with a middle level of \\(35\\) cm",
        "correct": false,
        "feedback": "Chose a total of \\(180\\) cm with a middle level of \\(35\\) cm. Gave the sum of the levels, \\(180\\), and stopped; the mean is that total shared by \\(5\\) readings, \\(180 ÷ 5 = 36\\).",
        "misconceptionId": "G6-AVGTYPE:w8-B"
      },
      {
        "text": "a mean of \\(36\\) cm with a middle level of \\(35\\) cm",
        "correct": true,
        "feedback": "Correct. \\(50 + 41 + 35 + 32 + 22 = 180\\) and \\(180 ÷ 5 = 36\\), while the middle of the five levels is \\(35\\) cm, so the mean is not the middle level."
      },
      {
        "text": "a mean of \\(45\\) cm with a middle level of \\(35\\) cm",
        "correct": false,
        "feedback": "Chose a mean of \\(45\\) cm with a middle level of \\(35\\) cm. Shared the total by the \\(4\\) days between the readings, \\(180 ÷ 4 = 45\\), instead of by the \\(5\\) levels: \\(180 ÷ 5 = 36\\).",
        "misconceptionId": "G6-MEANCOUNT:w8-D"
      }
    ],
    "retryHint": "Work out the mean of all five levels, then put it beside the level in the middle of the list.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:w8-A",
        "description": "Chose a mean of \\(35\\) cm with a middle level of \\(35\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the middle level as the mean without working it out; \\(50 + 41 + 35 + 32 + 22 = 180\\) and \\(180 ÷ 5 = 36\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-AVGTYPE:w8-B",
        "description": "Chose a total of \\(180\\) cm with a middle level of \\(35\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the sum of the levels, \\(180\\), and stopped; the mean is that total shared by \\(5\\) readings, \\(180 ÷ 5 = 36\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-MEANCOUNT:w8-D",
        "description": "Chose a mean of \\(45\\) cm with a middle level of \\(35\\) cm",
        "rootCause": "Mean Shared by the Wrong Count — Shared the total by the \\(4\\) days between the readings, \\(180 ÷ 4 = 45\\), instead of by the \\(5\\) levels: \\(180 ÷ 5 = 36\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "tier": "S",
    "question": "Which of these is discrete data?",
    "options": [
      {
        "text": "the length of each pupil's shoe in cm",
        "correct": false,
        "feedback": "Chose the length of each pupil's shoe in cm. Treated shoe lengths as steps because they are often given in whole cm, but a length is measured and can fall anywhere between \\(21\\) cm and \\(22\\) cm, so it is continuous. Shoe sizes go up in fixed steps, so they are discrete.",
        "misconceptionId": "G6-DATATYPE:d1-A"
      },
      {
        "text": "the jersey numbers of a team",
        "correct": false,
        "feedback": "Chose the jersey numbers of a team. Took jersey numbers as numerical data because they are written in digits, but they only name players, so they are categorical. Shoe sizes go up in fixed steps, so they are discrete.",
        "misconceptionId": "G6-DATATYPE:d1-B"
      },
      {
        "text": "the favourite sport of each pupil",
        "correct": false,
        "feedback": "Chose the favourite sport of each pupil. Counted the pupils for each sport and took those whole-number counts as the data, but the data is the name of a sport, so it is categorical. Shoe sizes go up in fixed steps, so they are discrete.",
        "misconceptionId": "G6-DATATYPE:d1-C"
      },
      {
        "text": "the shoe sizes of a class",
        "correct": true,
        "feedback": "Correct. Shoe sizes go up in fixed steps, size \\(4\\), then \\(4\\) and a half, then \\(5\\), with nothing in between, so they are discrete, even though the length of a shoe is continuous."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers data types.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DATATYPE:d1-A",
        "description": "Chose the length of each pupil's shoe in cm",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Treated shoe lengths as steps because they are often given in whole cm, but a length is measured and can fall anywhere between \\(21\\) cm and \\(22\\) cm, so it is continuous.",
        "remediation": "Shoe sizes go up in fixed steps, so they are discrete."
      },
      {
        "misconceptionId": "G6-DATATYPE:d1-B",
        "description": "Chose the jersey numbers of a team",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Took jersey numbers as numerical data because they are written in digits, but they only name players, so they are categorical.",
        "remediation": "Shoe sizes go up in fixed steps, so they are discrete."
      },
      {
        "misconceptionId": "G6-DATATYPE:d1-C",
        "description": "Chose the favourite sport of each pupil",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Counted the pupils for each sport and took those whole-number counts as the data, but the data is the name of a sport, so it is categorical.",
        "remediation": "Shoe sizes go up in fixed steps, so they are discrete."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "tier": "C",
    "question": "Which representation shows whether taller pupils in a class have longer arm spans?",
    "options": [
      {
        "text": "a scatter graph",
        "correct": true,
        "feedback": "Correct. Each pupil gives two measures, a height and an arm span, and a scatter graph is the representation for two measures of the same people."
      },
      {
        "text": "a dual bar chart",
        "correct": false,
        "feedback": "Chose a dual bar chart. Picked a chart that compares two groups across the same categories; height and arm span are two measures of each single pupil, not two groups.",
        "misconceptionId": "G6-REPCHOICE:d2-B"
      },
      {
        "text": "a line graph",
        "correct": false,
        "feedback": "Chose a line graph. Joined the measurements as if they changed over time; the pupils are not times in order, so a line between them means nothing.",
        "misconceptionId": "G6-PROBTOTAL:d2-C"
      },
      {
        "text": "a pie chart",
        "correct": false,
        "feedback": "Chose a pie chart. Picked a chart for the parts of a whole; heights and arm spans are measurements, not shares of one total.",
        "misconceptionId": "G6-REPCHOICE:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers choosing a representation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPCHOICE:d2-B",
        "description": "Chose a dual bar chart",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — Picked a chart that compares two groups across the same categories; height and arm span are two measures of each single pupil, not two groups.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d2-C",
        "description": "Chose a line graph",
        "rootCause": "Probability Not Put Over All the Outcomes — Joined the measurements as if they changed over time; the pupils are not times in order, so a line between them means nothing.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G6-REPCHOICE:d2-D",
        "description": "Chose a pie chart",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — Picked a chart for the parts of a whole; heights and arm spans are measurements, not shares of one total.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "tier": "T",
    "question": "In the bar chart, how many shells did Omar collect?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275 256\" width=\"275\" height=\"256\" role=\"img\" aria-label=\"A vertical bar chart titled “Shells collected”, showing shells for each child: Nisha, Omar, Priya and Tanvi; one square is 10 shells and the axis is numbered every 10 from 0 to 70; values: Nisha 30, Priya 20, Tanvi 60; the bar for Omar is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Shells collected”, showing shells for each child: Nisha, Omar, Priya and Tanvi; one square is 10 shells and the axis is numbered every 10 from 0 to 70; values: Nisha 30, Priya 20, Tanvi 60; the bar for Omar is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"275\" height=\"256\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"137.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Shells collected</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"260.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"260.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"260.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"260.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"260.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"260.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"260.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"260.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">shells</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Nisha\" fill=\"#1f2937\">Nisha</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Omar\" fill=\"#1f2937\">Omar</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Priya\" fill=\"#1f2937\">Priya</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Tanvi\" fill=\"#1f2937\">Tanvi</text>\n<rect class=\"bar\" data-cat=\"Nisha\" x=\"48.88\" y=\"144\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Omar\" x=\"104.88\" y=\"114\" width=\"32\" height=\"90\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Priya\" x=\"160.88\" y=\"164\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tanvi\" x=\"216.88\" y=\"84\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"204\" x2=\"260.88\" y2=\"204\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"204\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"148.88\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">child</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) shells",
        "correct": false,
        "feedback": "Chose \\(40\\) shells. Read Omar's bar at the last whole grid line, \\(4 × 10 = 40\\), and missed the half square on top of it.",
        "misconceptionId": "G6-BARREAD:d3-A"
      },
      {
        "text": "\\(45\\) shells",
        "correct": true,
        "feedback": "Correct. Omar's bar is \\(4\\) whole squares and a half square: \\(4 × 10 = 40\\) and \\(10 ÷ 2 = 5\\), so \\(40 + 5 = 45\\) shells."
      },
      {
        "text": "\\(35\\) shells",
        "correct": false,
        "feedback": "Chose \\(35\\) shells. Put the half square in the gap one square too low, halfway between the lines numbered \\(30\\) and \\(40\\), so \\(30 + 5 = 35\\); the bar's top is between \\(40\\) and \\(50\\).",
        "misconceptionId": "G6-BARREAD:d3-C"
      },
      {
        "text": "\\(50\\) shells",
        "correct": false,
        "feedback": "Chose \\(50\\) shells. Rounded the half square up to a whole one, \\(5 × 10 = 50\\), though it stands for only \\(10 ÷ 2 = 5\\) shells.",
        "misconceptionId": "G6-BARREAD:d3-D"
      }
    ],
    "backward": "6Dh1, reading a bar chart against its scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d3-A",
        "description": "Chose \\(40\\) shells",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read Omar's bar at the last whole grid line, \\(4 × 10 = 40\\), and missed the half square on top of it.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d3-C",
        "description": "Chose \\(35\\) shells",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Put the half square in the gap one square too low, halfway between the lines numbered \\(30\\) and \\(40\\), so \\(30 + 5 = 35\\); the bar's top is between \\(40\\) and \\(50\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d3-D",
        "description": "Chose \\(50\\) shells",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Rounded the half square up to a whole one, \\(5 × 10 = 50\\), though it stands for only \\(10 ÷ 2 = 5\\) shells.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "tier": "S",
    "question": "One dice is rolled. Which of these events is the most likely?",
    "options": [
      {
        "text": "a \\(6\\)",
        "correct": false,
        "feedback": "Chose a \\(6\\). Answered the opposite question and picked the event with the fewest faces, only \\(1\\) of the \\(6\\). The most likely event is the one with the most faces: not a \\(6\\) covers \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\).",
        "misconceptionId": "G6-INCOMPLETE:d4-A"
      },
      {
        "text": "an even number",
        "correct": false,
        "feedback": "Chose an even number. Counted the three even faces, \\(2\\), \\(4\\) and \\(6\\), and stopped without checking the other events. Not a \\(6\\) covers \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\), which is \\(5\\) faces.",
        "misconceptionId": "G6-PROBEVENT:d4-B"
      },
      {
        "text": "not a \\(6\\)",
        "correct": true,
        "feedback": "Correct. Count the faces for each event: a \\(6\\) has \\(1\\), an even number \\(3\\), a number under \\(5\\) has \\(4\\) and not a \\(6\\) has \\(5\\), so not a \\(6\\) is the most likely."
      },
      {
        "text": "a number under \\(5\\)",
        "correct": false,
        "feedback": "Chose a number under \\(5\\). Dropped the \"not\" and read \"not a \\(6\\)\" as \"a \\(6\\)\", only \\(1\\) face, so under \\(5\\) with \\(4\\) faces looked the largest. Not a \\(6\\) is every face but \\(6\\), which is \\(5\\) faces.",
        "misconceptionId": "G6-LINEREAD:d4-D"
      }
    ],
    "backward": "6Db1, using the language of probability, likelihood and risk, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d4-A",
        "description": "Chose a \\(6\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Answered the opposite question and picked the event with the fewest faces, only \\(1\\) of the \\(6\\).",
        "remediation": "The most likely event is the one with the most faces: not a \\(6\\) covers \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\)."
      },
      {
        "misconceptionId": "G6-PROBEVENT:d4-B",
        "description": "Chose an even number",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the three even faces, \\(2\\), \\(4\\) and \\(6\\), and stopped without checking the other events.",
        "remediation": "Not a \\(6\\) covers \\(1\\), \\(2\\), \\(3\\), \\(4\\) and \\(5\\), which is \\(5\\) faces."
      },
      {
        "misconceptionId": "G6-LINEREAD:d4-D",
        "description": "Chose a number under \\(5\\)",
        "rootCause": "Line Graph Point or Change Misread — Dropped the \"not\" and read \"not a \\(6\\)\" as \"a \\(6\\)\", only \\(1\\) face, so under \\(5\\) with \\(4\\) faces looked the largest.",
        "remediation": "Not a \\(6\\) is every face but \\(6\\), which is \\(5\\) faces."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "tier": "C",
    "question": "Find the median number of push-ups for these eight pupils. Data: \\(41\\), \\(36\\), \\(29\\), \\(52\\), \\(33\\), \\(47\\), \\(39\\), \\(30\\)",
    "options": [
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Stopped at the 4th value of the ordered list, as if eight values had one middle value. The middle pair is \\(36\\) and \\(39\\), so \\(36 + 39 = 75\\) and \\(75 ÷ 2 = 37.5\\).",
        "misconceptionId": "G6-MEDIANORDER:d5-A"
      },
      {
        "text": "\\(37.5\\)",
        "correct": true,
        "feedback": "Correct. In order: \\(29\\), \\(30\\), \\(33\\), \\(36\\), \\(39\\), \\(41\\), \\(47\\), \\(52\\). The 4th and 5th values are \\(36\\) and \\(39\\), so \\(36 + 39 = 75\\) and \\(75 ÷ 2 = 37.5\\)."
      },
      {
        "text": "\\(75\\)",
        "correct": false,
        "feedback": "Chose \\(75\\). Totalled the two middle values, \\(36 + 39 = 75\\), without halving to find the point between them. \\(75 ÷ 2 = 37.5\\).",
        "misconceptionId": "G6-MEDIANORDER:d5-C"
      },
      {
        "text": "\\(40.5\\)",
        "correct": false,
        "feedback": "Chose \\(40.5\\). Averaged the smallest and largest counts, \\(29 + 52 = 81\\) and \\(81 ÷ 2 = 40.5\\), which ignores the six values in between. The middle pair of the ordered list gives \\(37.5\\).",
        "misconceptionId": "G6-INCOMPLETE:d5-D"
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years, extended here to the median of an even count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEDIANORDER:d5-A",
        "description": "Chose \\(36\\)",
        "rootCause": "Median Taken Without Ordering the Data — Stopped at the 4th value of the ordered list, as if eight values had one middle value.",
        "remediation": "The middle pair is \\(36\\) and \\(39\\), so \\(36 + 39 = 75\\) and \\(75 ÷ 2 = 37.5\\)."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:d5-C",
        "description": "Chose \\(75\\)",
        "rootCause": "Median Taken Without Ordering the Data — Totalled the two middle values, \\(36 + 39 = 75\\), without halving to find the point between them.",
        "remediation": "\\(75 ÷ 2 = 37.5\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d5-D",
        "description": "Chose \\(40.5\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Averaged the smallest and largest counts, \\(29 + 52 = 81\\) and \\(81 ÷ 2 = 40.5\\), which ignores the six values in between.",
        "remediation": "The middle pair of the ordered list gives \\(37.5\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "After a sixth match, Lakshmi's new mean is \\(13\\) runs. Find her sixth score. Data (runs): \\(9\\), \\(14\\), \\(8\\), \\(12\\), \\(12\\)",
    "options": [
      {
        "text": "\\(10\\) runs",
        "correct": false,
        "feedback": "Chose \\(10\\) runs. Used \\(5\\) matches for the new total as well as the old, \\(5 × 13 = 65\\) and \\(65 − 55 = 10\\); with the sixth match there are \\(6\\) scores, so \\(6 × 13 = 78\\) and \\(78 − 55 = 23\\).",
        "misconceptionId": "G6-OTHER:d6-A"
      },
      {
        "text": "\\(15\\) runs",
        "correct": false,
        "feedback": "Chose \\(15\\) runs. Added the rise in the mean to the new mean, \\(13 − 11 = 2\\) and \\(13 + 2 = 15\\), without using the number of matches; the new total is \\(6 × 13 = 78\\), so the sixth score is \\(78 − 55 = 23\\).",
        "misconceptionId": "G6-AVGTYPE:d6-B"
      },
      {
        "text": "\\(13\\) runs",
        "correct": false,
        "feedback": "Chose \\(13\\) runs. Gave the new mean as the new score; a score equal to the mean leaves the mean where it was, and this one raises it from \\(11\\) to \\(13\\), so it is \\(78 − 55 = 23\\).",
        "misconceptionId": "G6-AVGTYPE:d6-C"
      },
      {
        "text": "\\(23\\) runs",
        "correct": true,
        "feedback": "Correct. The five scores total \\(9 + 14 + 8 + 12 + 12 = 55\\); six scores with mean \\(13\\) total \\(6 × 13 = 78\\), so the sixth score is \\(78 − 55 = 23\\), so \\(23\\) runs."
      }
    ],
    "backward": "Earlier in this chapter: a total from a mean, worked back to a missing value.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d6-A",
        "description": "Chose \\(10\\) runs",
        "rootCause": "Not Yet Grouped (Grade 6) — Used \\(5\\) matches for the new total as well as the old, \\(5 × 13 = 65\\) and \\(65 − 55 = 10\\); with the sixth match there are \\(6\\) scores, so \\(6 × 13 = 78\\) and \\(78 − 55 = 23\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d6-B",
        "description": "Chose \\(15\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the rise in the mean to the new mean, \\(13 − 11 = 2\\) and \\(13 + 2 = 15\\), without using the number of matches; the new total is \\(6 × 13 = 78\\), so the sixth score is \\(78 − 55 = 23\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d6-C",
        "description": "Chose \\(13\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the new mean as the new score; a score equal to the mean leaves the mean where it was, and this one raises it from \\(11\\) to \\(13\\), so it is \\(78 − 55 = 23\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "tier": "C",
    "question": "Vikram asked every class. Which result should be trusted, and what does it show? Table: Asha — asked \\(10\\), like cricket \\(7\\); Vikram — asked \\(60\\), like cricket \\(27\\)",
    "options": [
      {
        "text": "Vikram's: fewer than half the pupils like cricket",
        "correct": true,
        "feedback": "Correct. Vikram's sample is larger, \\(60\\) against \\(10\\), and takes every class, so it is trusted more. Half of \\(60\\) is \\(60 ÷ 2 = 30\\), and \\(27\\) is less than \\(30\\), so fewer than half like cricket."
      },
      {
        "text": "Asha's: most pupils like cricket",
        "correct": false,
        "feedback": "Chose Asha's: most pupils like cricket. Trusted \\(10\\) answers over \\(60\\): \\(7\\) out of \\(10\\) looks like most, but a sample of \\(10\\) is too small to speak for the school. Vikram's \\(60\\) from every class is larger and fair, and \\(27\\) is less than \\(60 ÷ 2 = 30\\).",
        "misconceptionId": "G6-ALWAYSTRUE:d7-B"
      },
      {
        "text": "Neither: the two results do not agree",
        "correct": false,
        "feedback": "Chose Neither: the two results do not agree. Rejected both results because they differ, but samples often give different results; the larger, fairer one is the one to trust. Vikram found \\(27\\) of \\(60\\), and \\(27\\) is less than \\(60 ÷ 2 = 30\\).",
        "misconceptionId": "G6-LINEJUDGE:d7-C"
      },
      {
        "text": "Vikram's: most pupils like cricket",
        "correct": false,
        "feedback": "Chose Vikram's: most pupils like cricket. Compared Vikram's \\(27\\) with Asha's \\(7\\), but most means more than half of the \\(60\\) he asked. \\(60 ÷ 2 = 30\\), and \\(27\\) is less than \\(30\\), so fewer than half like cricket.",
        "misconceptionId": "G6-COMPARE:d7-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers samples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d7-B",
        "description": "Chose Asha's: most pupils like cricket",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted \\(10\\) answers over \\(60\\): \\(7\\) out of \\(10\\) looks like most, but a sample of \\(10\\) is too small to speak for the school.",
        "remediation": "Vikram's \\(60\\) from every class is larger and fair, and \\(27\\) is less than \\(60 ÷ 2 = 30\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d7-C",
        "description": "Chose Neither: the two results do not agree",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Rejected both results because they differ, but samples often give different results; the larger, fairer one is the one to trust.",
        "remediation": "Vikram found \\(27\\) of \\(60\\), and \\(27\\) is less than \\(60 ÷ 2 = 30\\)."
      },
      {
        "misconceptionId": "G6-COMPARE:d7-D",
        "description": "Chose Vikram's: most pupils like cricket",
        "rootCause": "Values Not Actually Compared — Compared Vikram's \\(27\\) with Asha's \\(7\\), but most means more than half of the \\(60\\) he asked.",
        "remediation": "\\(60 ÷ 2 = 30\\), and \\(27\\) is less than \\(30\\), so fewer than half like cricket."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "tier": "C",
    "question": "In the line graph, what was the kite's height just before it first fell?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289 484\" width=\"289\" height=\"484\" role=\"img\" aria-label=\"A kite height graph drawn on a coordinate grid with t from 0 to 6 and h from 0 to 70; one square across is 1 min and one square up is 5 m; a graph is drawn in straight sections through (0, 0), (1, 15), (2, 30), the point at t = 3, (4, 35), the point at t = 5, (6, 45); the h values at t = 3 and 5 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A kite height graph drawn on a coordinate grid with t from 0 to 6 and h from 0 to 70; one square across is 1 min and one square up is 5 m; a graph is drawn in straight sections through (0, 0), (1, 15), (2, 30), the point at t = 3, (4, 35), the point at t = 5, (6, 45); the h values at t = 3 and 5 are to be read from the graph.</title>\n<text class=\"caption\" x=\"144.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">kite height graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"450\" x2=\"214\" y2=\"450\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,450 211,445 211,455\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"460\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"470\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (min)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h (m)</text>\n<text class=\"xt\" x=\"62\" y=\"465\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"465\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"465\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"465\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"465\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"465\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">55</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">65</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"origin\" x=\"29\" y=\"465\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,450 62,366 90,282 118,226 146,254 174,142 202,198\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"450\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"366\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"254\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) m",
        "correct": false,
        "feedback": "Chose \\(10\\) m. Worked out the height gained in the minute before the fall, \\(40 − 30 = 10\\), instead of the height itself at minute \\(3\\).",
        "misconceptionId": "G6-LINEREAD:d8-A"
      },
      {
        "text": "\\(55\\) m",
        "correct": false,
        "feedback": "Chose \\(55\\) m. Read the highest point, at minute \\(5\\), instead of the point where the line first turns down, at minute \\(3\\).",
        "misconceptionId": "G6-LINEREAD:d8-B"
      },
      {
        "text": "\\(40\\) m",
        "correct": true,
        "feedback": "Correct. The line rises until minute \\(3\\) and first falls from minute \\(3\\) to minute \\(4\\). The point at minute \\(3\\) is \\(8\\) squares up, and \\(8 × 5 = 40\\), so \\(40\\) m."
      },
      {
        "text": "\\(35\\) m",
        "correct": false,
        "feedback": "Chose \\(35\\) m. Read the point at minute \\(4\\), after the kite had dropped, instead of the point just before the fall.",
        "misconceptionId": "G6-LINEREAD:d8-D"
      }
    ],
    "backward": "6Dh1, representing, extracting and interpreting data in tables, graphs, charts and diagrams, including line graphs, from earlier years; reading a value from axes from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:d8-A",
        "description": "Chose \\(10\\) m",
        "rootCause": "Line Graph Point or Change Misread — Worked out the height gained in the minute before the fall, \\(40 − 30 = 10\\), instead of the height itself at minute \\(3\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:d8-B",
        "description": "Chose \\(55\\) m",
        "rootCause": "Line Graph Point or Change Misread — Read the highest point, at minute \\(5\\), instead of the point where the line first turns down, at minute \\(3\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:d8-D",
        "description": "Chose \\(35\\) m",
        "rootCause": "Line Graph Point or Change Misread — Read the point at minute \\(4\\), after the kite had dropped, instead of the point just before the fall.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "tier": "C",
    "question": "How many Telugu and Urdu books does the class library have altogether? Pictogram (one symbol = \\(4\\) books): Telugu \\(9\\), Urdu \\(1\\), Hindi \\(6\\), English \\(3\\)",
    "options": [
      {
        "text": "\\(37\\) books",
        "correct": false,
        "feedback": "Chose \\(37\\) books. Used the key on Telugu's row only, \\(9 × 4 = 36\\), then added Urdu's single symbol as \\(1\\) book, \\(36 + 1 = 37\\).",
        "misconceptionId": "G6-PICTKEY:d9-A"
      },
      {
        "text": "\\(40\\) books",
        "correct": true,
        "feedback": "Correct. Telugu is \\(9 × 4 = 36\\) books and Urdu is \\(1 × 4 = 4\\) books, so \\(36 + 4 = 40\\) books."
      },
      {
        "text": "\\(10\\) books",
        "correct": false,
        "feedback": "Chose \\(10\\) books. Added the symbols, \\(9 + 1 = 10\\), and gave the symbol count as the books, leaving out the key of \\(4\\) books.",
        "misconceptionId": "G6-PICTKEY:d9-C"
      },
      {
        "text": "\\(32\\) books",
        "correct": false,
        "feedback": "Chose \\(32\\) books. Took Urdu's \\(4\\) books away from Telugu's \\(36\\), \\(36 − 4 = 32\\), when the question asks for the two rows together.",
        "misconceptionId": "G6-WRONGQ:d9-D"
      }
    ],
    "backward": "6Dh1, reading a pictogram with its key, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d9-A",
        "description": "Chose \\(37\\) books",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Used the key on Telugu's row only, \\(9 × 4 = 36\\), then added Urdu's single symbol as \\(1\\) book, \\(36 + 1 = 37\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:d9-C",
        "description": "Chose \\(10\\) books",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Added the symbols, \\(9 + 1 = 10\\), and gave the symbol count as the books, leaving out the key of \\(4\\) books.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-WRONGQ:d9-D",
        "description": "Chose \\(32\\) books",
        "rootCause": "Wrong Value Reported — Took Urdu's \\(4\\) books away from Telugu's \\(36\\), \\(36 − 4 = 32\\), when the question asks for the two rows together.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Probability",
    "tier": "T",
    "question": "A spinner's seven equal sections show these numbers. Find the probability of an odd number. Data: \\(1\\), \\(3\\), \\(2\\), \\(3\\), \\(1\\), \\(3\\), \\(3\\)",
    "options": [
      {
        "text": "\\(\\frac{6}{7}\\)",
        "correct": true,
        "feedback": "Correct. The \\(1\\) fills \\(2\\) sections and the \\(3\\) fills \\(4\\), so \\(2 + 4 = 6\\) of the \\(7\\) equal sections are odd and the probability is \\(\\frac{6}{7}\\)."
      },
      {
        "text": "\\(\\frac{1}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{7}\\). Gave the probability of an even number: only the one section showing \\(2\\) is even, \\(\\frac{1}{7}\\). The odd sections number \\(2 + 4 = 6\\), so \\(\\frac{6}{7}\\).",
        "misconceptionId": "G6-PROBEVENT:d10-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Listed the different numbers, \\(1\\), \\(2\\) and \\(3\\), and took the \\(2\\) odd ones out of \\(3\\), but the sections are equally likely, not the numbers. The \\(1\\) is on \\(2\\) sections and the \\(3\\) on \\(4\\), so \\(\\frac{6}{7}\\).",
        "misconceptionId": "G6-WRONGQ:d10-C"
      },
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{7}\\). Counted each odd number once, \\(1\\) and \\(3\\), and put the \\(2\\) over all \\(7\\) sections, but a number on several sections counts every time. \\(2 + 4 = 6\\) sections, so \\(\\frac{6}{7}\\).",
        "misconceptionId": "G6-PROBTOTAL:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers theoretical probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBEVENT:d10-B",
        "description": "Chose \\(\\frac{1}{7}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Gave the probability of an even number: only the one section showing \\(2\\) is even, \\(\\frac{1}{7}\\).",
        "remediation": "The odd sections number \\(2 + 4 = 6\\), so \\(\\frac{6}{7}\\)."
      },
      {
        "misconceptionId": "G6-WRONGQ:d10-C",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Wrong Value Reported — Listed the different numbers, \\(1\\), \\(2\\) and \\(3\\), and took the \\(2\\) odd ones out of \\(3\\), but the sections are equally likely, not the numbers.",
        "remediation": "The \\(1\\) is on \\(2\\) sections and the \\(3\\) on \\(4\\), so \\(\\frac{6}{7}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d10-D",
        "description": "Chose \\(\\frac{2}{7}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted each odd number once, \\(1\\) and \\(3\\), and put the \\(2\\) over all \\(7\\) sections, but a number on several sections counts every time.",
        "remediation": "\\(2 + 4 = 6\\) sections, so \\(\\frac{6}{7}\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "tier": "H",
    "question": "Five marks: the mean is \\(14\\), the range is \\(13\\), and \\(8\\) is the smallest. Find the missing mark that is not the largest. Data: \\(8\\), \\(17\\), \\(13\\)",
    "options": [
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Shared what is left equally between the two missing marks, \\(70 − 8 − 17 − 13 = 32\\) and \\(32 ÷ 2 = 16\\), and never used the range. The range makes the largest \\(8 + 13 = 21\\), which leaves \\(70 − 59 = 11\\).",
        "misconceptionId": "G6-AVGTYPE:d11-A"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Counted the range in marks from \\(8\\), calling \\(8\\) the first, so took the largest as \\(8 + 13 − 1 = 20\\) and then \\(70 − 8 − 17 − 13 − 20 = 12\\). The range is the largest take away the smallest, so the largest is \\(8 + 13 = 21\\) and the other mark is \\(70 − 59 = 11\\).",
        "misconceptionId": "G6-AVGTYPE:d11-B"
      },
      {
        "text": "\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(19\\). Used the range itself, \\(13\\), as the largest mark: \\(8 + 17 + 13 + 13 = 51\\) and \\(70 − 51 = 19\\). The largest is \\(8 + 13 = 21\\), which leaves \\(70 − 59 = 11\\).",
        "misconceptionId": "G6-AVGTYPE:d11-C"
      },
      {
        "text": "\\(11\\)",
        "correct": true,
        "feedback": "Correct. The largest is \\(8 + 13 = 21\\). The five marks total \\(5 × 14 = 70\\), and the known four make \\(8 + 17 + 13 + 21 = 59\\), so the other mark is \\(70 − 59 = 11\\)."
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years, extended here to working back from the mean and the range.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:d11-A",
        "description": "Chose \\(16\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Shared what is left equally between the two missing marks, \\(70 − 8 − 17 − 13 = 32\\) and \\(32 ÷ 2 = 16\\), and never used the range.",
        "remediation": "The range makes the largest \\(8 + 13 = 21\\), which leaves \\(70 − 59 = 11\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d11-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Counted the range in marks from \\(8\\), calling \\(8\\) the first, so took the largest as \\(8 + 13 − 1 = 20\\) and then \\(70 − 8 − 17 − 13 − 20 = 12\\).",
        "remediation": "The range is the largest take away the smallest, so the largest is \\(8 + 13 = 21\\) and the other mark is \\(70 − 59 = 11\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d11-C",
        "description": "Chose \\(19\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Used the range itself, \\(13\\), as the largest mark: \\(8 + 17 + 13 + 13 = 51\\) and \\(70 − 51 = 19\\).",
        "remediation": "The largest is \\(8 + 13 = 21\\), which leaves \\(70 − 59 = 11\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "Tara says a random pupil chose chess with probability \\(\\frac{7}{18}\\). Is she right? Pie chart of \\(18\\) pupils: cricket \\(160\\)°, chess \\(140\\)°, kabaddi \\(60\\)°",
    "options": [
      {
        "text": "No: chess has \\(7\\) pupils and the others \\(11\\), so it is \\(\\frac{7}{11}\\)",
        "correct": false,
        "feedback": "Chose No: chess has \\(7\\) pupils and the others \\(11\\), so it is \\(\\frac{7}{11}\\). Put chess over the pupils who did not choose it, \\(7\\) over \\(18 − 7 = 11\\); the bottom is all \\(18\\) pupils, so Tara's \\(\\frac{7}{18}\\) stands.",
        "misconceptionId": "G6-PROBTOTAL:d12-A"
      },
      {
        "text": "No: chess is \\(140\\)° of \\(360\\)°, so it is \\(\\frac{140}{360}\\), not \\(\\frac{7}{18}\\)",
        "correct": false,
        "feedback": "Chose No: chess is \\(140\\)° of \\(360\\)°, so it is \\(\\frac{140}{360}\\), not \\(\\frac{7}{18}\\). Corrected a true statement into a false one: \\(\\frac{140}{360}\\) and \\(\\frac{7}{18}\\) are the same fraction, since \\(140 ÷ 20 = 7\\) and \\(360 ÷ 20 = 18\\).",
        "misconceptionId": "G6-PIEANGLE:d12-B"
      },
      {
        "text": "Yes: \\(360 ÷ 18 = 20\\), and \\(140 ÷ 20 = 7\\), so \\(7\\) of the \\(18\\) pupils chose chess",
        "correct": true,
        "feedback": "Correct. One pupil is \\(360 ÷ 18 = 20\\) degrees, so chess is \\(140 ÷ 20 = 7\\) pupils of \\(18\\), and the probability is \\(\\frac{7}{18}\\): the statement is true."
      },
      {
        "text": "No: there are \\(3\\) games, so each has probability \\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose No: there are \\(3\\) games, so each has probability \\(\\frac{1}{3}\\). Treated the games as equally likely, but the sectors differ: chess is \\(140 ÷ 20 = 7\\) of the \\(18\\) pupils, so \\(\\frac{7}{18}\\).",
        "misconceptionId": "G6-PIEANGLE:d12-D"
      }
    ],
    "backward": "Earlier in this chapter: a pie chart sector as a count, and a probability of picking at random.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:d12-A",
        "description": "Chose No: chess has \\(7\\) pupils and the others \\(11\\), so it is \\(\\frac{7}{11}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put chess over the pupils who did not choose it, \\(7\\) over \\(18 − 7 = 11\\); the bottom is all \\(18\\) pupils, so Tara's \\(\\frac{7}{18}\\) stands.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d12-B",
        "description": "Chose No: chess is \\(140\\)° of \\(360\\)°, so it is \\(\\frac{140}{360}\\), not \\(\\frac{7}{18}\\)",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Corrected a true statement into a false one: \\(\\frac{140}{360}\\) and \\(\\frac{7}{18}\\) are the same fraction, since \\(140 ÷ 20 = 7\\) and \\(360 ÷ 20 = 18\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d12-D",
        "description": "Chose No: there are \\(3\\) games, so each has probability \\(\\frac{1}{3}\\)",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Treated the games as equally likely, but the sectors differ: chess is \\(140 ÷ 20 = 7\\) of the \\(18\\) pupils, so \\(\\frac{7}{18}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "tier": "T",
    "question": "How many batters scored more than \\(15\\) runs? Data (runs): \\(18\\), \\(12\\), \\(15\\), \\(20\\), \\(16\\), \\(15\\), \\(19\\), \\(17\\), \\(21\\)",
    "options": [
      {
        "text": "\\(8\\) batters",
        "correct": false,
        "feedback": "Chose \\(8\\) batters. Counted all \\(8\\) scores of \\(15\\) or more, taking in the two scores of exactly \\(15\\), but those batters scored \\(15\\), which is not more than \\(15\\). The scores above \\(15\\) are \\(18\\), \\(20\\), \\(16\\), \\(19\\), \\(17\\) and \\(21\\), so \\(6\\) batters.",
        "misconceptionId": "G6-COUNT:d13-A"
      },
      {
        "text": "\\(3\\) batters",
        "correct": false,
        "feedback": "Chose \\(3\\) batters. Counted the \\(3\\) scores of \\(15\\) or less, \\(12\\), \\(15\\) and \\(15\\), which is the other side of the limit. The scores above \\(15\\) are \\(18\\), \\(20\\), \\(16\\), \\(19\\), \\(17\\) and \\(21\\), so \\(6\\) batters.",
        "misconceptionId": "G6-PROBEVENT:d13-B"
      },
      {
        "text": "\\(6\\) batters",
        "correct": true,
        "feedback": "Correct. The scores above \\(15\\) are \\(18\\), \\(20\\), \\(16\\), \\(19\\), \\(17\\) and \\(21\\); the two 15s are not more than \\(15\\). \\(1 + 1 + 1 + 1 + 1 + 1 = 6\\), so \\(6\\) batters."
      },
      {
        "text": "\\(2\\) batters",
        "correct": false,
        "feedback": "Chose \\(2\\) batters. Looked only for scores equal to \\(15\\) and found \\(2\\) of them, but the question asks for scores above \\(15\\). Those are \\(18\\), \\(20\\), \\(16\\), \\(19\\), \\(17\\) and \\(21\\), so \\(6\\) batters.",
        "misconceptionId": "G6-WRONGQ:d13-D"
      }
    ],
    "backward": "6Dh1, counting a frequency from a list, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d13-A",
        "description": "Chose \\(8\\) batters",
        "rootCause": "Counting Off-By-One — Counted all \\(8\\) scores of \\(15\\) or more, taking in the two scores of exactly \\(15\\), but those batters scored \\(15\\), which is not more than \\(15\\).",
        "remediation": "The scores above \\(15\\) are \\(18\\), \\(20\\), \\(16\\), \\(19\\), \\(17\\) and \\(21\\), so \\(6\\) batters."
      },
      {
        "misconceptionId": "G6-PROBEVENT:d13-B",
        "description": "Chose \\(3\\) batters",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the \\(3\\) scores of \\(15\\) or less, \\(12\\), \\(15\\) and \\(15\\), which is the other side of the limit.",
        "remediation": "The scores above \\(15\\) are \\(18\\), \\(20\\), \\(16\\), \\(19\\), \\(17\\) and \\(21\\), so \\(6\\) batters."
      },
      {
        "misconceptionId": "G6-WRONGQ:d13-D",
        "description": "Chose \\(2\\) batters",
        "rootCause": "Wrong Value Reported — Looked only for scores equal to \\(15\\) and found \\(2\\) of them, but the question asks for scores above \\(15\\).",
        "remediation": "Those are \\(18\\), \\(20\\), \\(16\\), \\(19\\), \\(17\\) and \\(21\\), so \\(6\\) batters."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "tier": "T",
    "question": "What fraction of the pupils chose art? Pie chart of \\(24\\) pupils: maths \\(165\\)°, science \\(150\\)°, art \\(45\\)°",
    "options": [
      {
        "text": "\\(\\frac{1}{8}\\)",
        "correct": true,
        "feedback": "Correct. The art sector is \\(45\\)° of the whole \\(360\\)°. \\(45 ÷ 45 = 1\\) and \\(360 ÷ 45 = 8\\), so art is \\(\\frac{1}{8}\\) of the pupils."
      },
      {
        "text": "\\(\\frac{9}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{20}\\). Wrote the angle over \\(100\\), \\(\\frac{45}{100} = \\frac{9}{20}\\), as if the pie chart were in percentages; a whole pie chart is \\(360\\)°, so art is \\(\\frac{45}{360}\\).",
        "misconceptionId": "G6-PIEANGLE:d14-B"
      },
      {
        "text": "\\(\\frac{1}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{7}\\). Compared art with the other pupils instead of with all of them: art has \\(45 ÷ 15 = 3\\) pupils and the rest \\(24 − 3 = 21\\), and \\(\\frac{3}{21} = \\frac{1}{7}\\); the fraction of the pupils is \\(3\\) out of \\(24\\).",
        "misconceptionId": "G6-COMPARE:d14-C"
      },
      {
        "text": "\\(\\frac{7}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{8}\\). Found the part of the pie chart that is not art, \\(165 + 150 = 315\\) and \\(\\frac{315}{360} = \\frac{7}{8}\\), instead of the art sector itself.",
        "misconceptionId": "G6-PIEANGLE:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pie charts; fractions in lowest terms from Chapter 4 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:d14-B",
        "description": "Chose \\(\\frac{9}{20}\\)",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Wrote the angle over \\(100\\), \\(\\frac{45}{100} = \\frac{9}{20}\\), as if the pie chart were in percentages; a whole pie chart is \\(360\\)°, so art is \\(\\frac{45}{360}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-COMPARE:d14-C",
        "description": "Chose \\(\\frac{1}{7}\\)",
        "rootCause": "Values Not Actually Compared — Compared art with the other pupils instead of with all of them: art has \\(45 ÷ 15 = 3\\) pupils and the rest \\(24 − 3 = 21\\), and \\(\\frac{3}{21} = \\frac{1}{7}\\); the fraction of the pupils is \\(3\\) out of \\(24\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d14-D",
        "description": "Chose \\(\\frac{7}{8}\\)",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the part of the pie chart that is not art, \\(165 + 150 = 315\\) and \\(\\frac{315}{360} = \\frac{7}{8}\\), instead of the art sector itself.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "tier": "C",
    "question": "The dual bar chart counts chess club members. How many members are girls? Bar chart (one square = \\(5\\) pupils): Class VI — boys \\(2\\) squares, girls \\(3\\) squares; Class VII — boys \\(3\\) squares, girls \\(1\\) square",
    "options": [
      {
        "text": "\\(4\\) girls",
        "correct": false,
        "feedback": "Chose \\(4\\) girls. Added the girls' squares, \\(3 + 1 = 4\\), and left out the scale, which makes each square \\(5\\) pupils.",
        "misconceptionId": "G6-BARREAD:d15-A"
      },
      {
        "text": "\\(45\\) girls",
        "correct": false,
        "feedback": "Chose \\(45\\) girls. Added every bar, \\(10 + 15 + 15 + 5 = 45\\), so the boys were counted along with the girls.",
        "misconceptionId": "G6-BARREAD:d15-B"
      },
      {
        "text": "\\(25\\) girls",
        "correct": false,
        "feedback": "Chose \\(25\\) girls. Swapped the two series and added the boys' bars, \\(10 + 15 = 25\\), instead of the girls' bars.",
        "misconceptionId": "G6-SWAP:d15-C"
      },
      {
        "text": "\\(20\\) girls",
        "correct": true,
        "feedback": "Correct. The girls' bars are \\(3 × 5 = 15\\) in Class VI and \\(1 × 5 = 5\\) in Class VII, so \\(15 + 5 = 20\\) girls."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers dual or compound bar charts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d15-A",
        "description": "Chose \\(4\\) girls",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the girls' squares, \\(3 + 1 = 4\\), and left out the scale, which makes each square \\(5\\) pupils.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d15-B",
        "description": "Chose \\(45\\) girls",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added every bar, \\(10 + 15 + 15 + 5 = 45\\), so the boys were counted along with the girls.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-SWAP:d15-C",
        "description": "Chose \\(25\\) girls",
        "rootCause": "Values Swapped (Order Confused) — Swapped the two series and added the boys' bars, \\(10 + 15 = 25\\), instead of the girls' bars.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Probability",
    "tier": "S",
    "question": "A probability is \\(\\frac{4}{5}\\). Write it as a decimal.",
    "options": [
      {
        "text": "\\(0.45\\)",
        "correct": false,
        "feedback": "Chose \\(0.45\\). Wrote the digits \\(4\\) and \\(5\\) after the decimal point, but \\(45\\) hundredths is not \\(4\\) fifths. \\(\\frac{4}{5} = \\frac{8}{10} = 0.8\\).",
        "misconceptionId": "G6-DECIMAL:d16-A"
      },
      {
        "text": "\\(0.8\\)",
        "correct": true,
        "feedback": "Correct. Make the bottom \\(10\\), so \\(\\frac{4}{5} = \\frac{8}{10} = 0.8\\)."
      },
      {
        "text": "\\(0.4\\)",
        "correct": false,
        "feedback": "Chose \\(0.4\\). Turned the \\(4\\) into \\(4\\) tenths and ignored the \\(5\\) on the bottom, but \\(\\frac{4}{5}\\) is \\(4\\) out of \\(5\\), not \\(4\\) out of \\(10\\). \\(\\frac{4}{5} = \\frac{8}{10} = 0.8\\).",
        "misconceptionId": "G6-INCOMPLETE:d16-C"
      },
      {
        "text": "\\(0.9\\)",
        "correct": false,
        "feedback": "Chose \\(0.9\\). Summed \\(4\\) and \\(5\\) to get \\(9\\) and wrote it as \\(9\\) tenths, treating the fraction as an addition. \\(\\frac{4}{5}\\) means \\(4 ÷ 5\\), and \\(\\frac{4}{5} = \\frac{8}{10} = 0.8\\).",
        "misconceptionId": "G6-OTHER:d16-D"
      }
    ],
    "backward": "Chapter 5 of this grade, a fraction as a decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DECIMAL:d16-A",
        "description": "Chose \\(0.45\\)",
        "rootCause": "Decimal Point Shift — Wrote the digits \\(4\\) and \\(5\\) after the decimal point, but \\(45\\) hundredths is not \\(4\\) fifths.",
        "remediation": "\\(\\frac{4}{5} = \\frac{8}{10} = 0.8\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d16-C",
        "description": "Chose \\(0.4\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Turned the \\(4\\) into \\(4\\) tenths and ignored the \\(5\\) on the bottom, but \\(\\frac{4}{5}\\) is \\(4\\) out of \\(5\\), not \\(4\\) out of \\(10\\).",
        "remediation": "\\(\\frac{4}{5} = \\frac{8}{10} = 0.8\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d16-D",
        "description": "Chose \\(0.9\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Summed \\(4\\) and \\(5\\) to get \\(9\\) and wrote it as \\(9\\) tenths, treating the fraction as an addition.",
        "remediation": "\\(\\frac{4}{5}\\) means \\(4 ÷ 5\\), and \\(\\frac{4}{5} = \\frac{8}{10} = 0.8\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "tier": "H",
    "question": "Six marks, one missing, have a mean of \\(15\\). Which line contains the first mistake? Data: \\(12\\), \\(18\\), \\(9\\), \\(21\\), \\(14\\), ☐ Line \\(1\\): \\(12 + 18 + 9 + 21 + 14 = 74\\) Line \\(2\\): \\(5 × 15 = 75\\), so the missing mark is \\(75 − 74 = 1\\) Line \\(3\\): In order: \\(1\\), \\(9\\), \\(12\\), \\(14\\), \\(18\\), \\(21\\) Line \\(4\\): \\(12 + 14 = 26\\) and \\(26 ÷ 2 = 13\\), so the median is \\(13\\)",
    "options": [
      {
        "text": "Line \\(2\\) (\\(5 × 15 = 75\\), so the missing mark is \\(75 − 74 = 1\\))",
        "correct": true,
        "feedback": "Correct. Six marks with a mean of \\(15\\) total \\(6 × 15 = 90\\), so the missing mark is \\(90 − 74 = 16\\); Line \\(2\\) multiplies by \\(5\\), the number of known marks, instead of \\(6\\). With \\(16\\) the order is \\(9\\), \\(12\\), \\(14\\), \\(16\\), \\(18\\), \\(21\\), and \\(14 + 16 = 30\\) and \\(30 ÷ 2 = 15\\), so the median is \\(15\\)."
      },
      {
        "text": "Line \\(1\\) \\((12 + 18 + 9 + 21 + 14 = 74)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((12 + 18 + 9 + 21 + 14 = 74)\\). Expected the missing mark to be part of this sum, but Line \\(1\\) adds only the five known marks, and \\(12 + 18 + 9 + 21 + 14 = 74\\) is right. The first mistake is in Line \\(2\\).",
        "misconceptionId": "G6-INCOMPLETE:d17-B"
      },
      {
        "text": "Line \\(3\\) (In order: \\(1\\), \\(9\\), \\(12\\), \\(14\\), \\(18\\), \\(21\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (In order: \\(1\\), \\(9\\), \\(12\\), \\(14\\), \\(18\\), \\(21\\)). Thought the found mark should stay out of the ordered list because it was not given, but all six marks belong in it. Line \\(3\\) orders them correctly; the \\(1\\) itself came from Line \\(2\\).",
        "misconceptionId": "G6-MEDIANORDER:d17-C"
      },
      {
        "text": "Line \\(4\\) (\\(12 + 14 = 26\\) and \\(26 ÷ 2 = 13\\), so the median is \\(13\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(12 + 14 = 26\\) and \\(26 ÷ 2 = 13\\), so the median is \\(13\\)). Believed six marks have one middle mark, so averaging the middle pair looked wrong, but halving the middle pair is right for Line \\(3\\)'s list. The first mistake is earlier, in Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:d17-D"
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years, extended here to working back from the mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d17-B",
        "description": "Chose Line \\(1\\) \\((12 + 18 + 9 + 21 + 14 = 74)\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Expected the missing mark to be part of this sum, but Line \\(1\\) adds only the five known marks, and \\(12 + 18 + 9 + 21 + 14 = 74\\) is right.",
        "remediation": "The first mistake is in Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:d17-C",
        "description": "Chose Line \\(3\\) (In order: \\(1\\), \\(9\\), \\(12\\), \\(14\\), \\(18\\), \\(21\\))",
        "rootCause": "Median Taken Without Ordering the Data — Thought the found mark should stay out of the ordered list because it was not given, but all six marks belong in it.",
        "remediation": "Line \\(3\\) orders them correctly; the \\(1\\) itself came from Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d17-D",
        "description": "Chose Line \\(4\\) (\\(12 + 14 = 26\\) and \\(26 ÷ 2 = 13\\), so the median is \\(13\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Believed six marks have one middle mark, so averaging the middle pair looked wrong, but halving the middle pair is right for Line \\(3\\)'s list.",
        "remediation": "The first mistake is earlier, in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "tier": "H",
    "question": "These \\(17\\) classmates have one count missing. Find the probability a random one drinks milk. Venn: only tea \\(5\\), both ☐, only milk \\(4\\), neither \\(2\\)",
    "options": [
      {
        "text": "\\(\\frac{4}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{17}\\). Read only the \"only milk\" region and left the pupils in both out of the top; both is \\(17 − 5 − 4 − 2 = 6\\), so milk drinkers are \\(4 + 6 = 10\\) of \\(17\\), which is \\(\\frac{10}{17}\\).",
        "misconceptionId": "G6-OVERLAP:d18-A"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Left the \\(2\\) pupils who drink neither out of the total, \\(17 − 2 = 15\\), and \\(\\frac{10}{15} = \\frac{2}{3}\\); they can still be picked, so the probability is \\(\\frac{10}{17}\\).",
        "misconceptionId": "G6-PROBTOTAL:d18-B"
      },
      {
        "text": "\\(\\frac{10}{17}\\)",
        "correct": true,
        "feedback": "Correct. The missing count is \\(17 − 5 − 4 − 2 = 6\\) pupils in both; milk drinkers are \\(4 + 6 = 10\\) of the \\(17\\) pupils, so the probability is \\(\\frac{10}{17}\\)."
      },
      {
        "text": "\\(\\frac{12}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{12}{17}\\). Found the missing count without the \\(2\\) who drink neither, \\(17 − 5 − 4 = 8\\), so milk became \\(4 + 8 = 12\\); the neither pupils are part of the \\(17\\), so both is \\(6\\) and milk is \\(\\frac{10}{17}\\).",
        "misconceptionId": "G6-OVERLAP:d18-D"
      }
    ],
    "backward": "Earlier in this chapter: a Venn count worked back from a total, and a probability of picking at random.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d18-A",
        "description": "Chose \\(\\frac{4}{17}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Read only the \"only milk\" region and left the pupils in both out of the top; both is \\(17 − 5 − 4 − 2 = 6\\), so milk drinkers are \\(4 + 6 = 10\\) of \\(17\\), which is \\(\\frac{10}{17}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d18-B",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Left the \\(2\\) pupils who drink neither out of the total, \\(17 − 2 = 15\\), and \\(\\frac{10}{15} = \\frac{2}{3}\\); they can still be picked, so the probability is \\(\\frac{10}{17}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G6-OVERLAP:d18-D",
        "description": "Chose \\(\\frac{12}{17}\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the missing count without the \\(2\\) who drink neither, \\(17 − 5 − 4 = 8\\), so milk became \\(4 + 8 = 12\\); the neither pupils are part of the \\(17\\), so both is \\(6\\) and milk is \\(\\frac{10}{17}\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "tier": "H",
    "question": "Coffee got \\(15\\) fewer votes than tea and milk together. Find its bar's height. Bar chart (one square = \\(10\\) votes): tea \\(4\\) squares, milk \\(3\\) squares",
    "options": [
      {
        "text": "\\(2\\) and a half squares",
        "correct": false,
        "feedback": "Chose \\(2\\) and a half squares. Used tea alone, \\(4 × 10 = 40\\) and \\(40 − 15 = 25\\), which is \\(2\\) squares and half a square, leaving out milk's \\(30\\) votes.",
        "misconceptionId": "G6-BARREAD:d19-A"
      },
      {
        "text": "\\(8\\) and a half squares",
        "correct": false,
        "feedback": "Chose \\(8\\) and a half squares. Read \\(15\\) fewer as \\(15\\) more, \\(70 + 15 = 85\\) votes, which is \\(8\\) squares and half a square.",
        "misconceptionId": "G6-BARREAD:d19-B"
      },
      {
        "text": "\\(6\\) squares",
        "correct": false,
        "feedback": "Chose \\(6\\) squares. Rounded \\(55\\) votes up to \\(60\\), \\(60 ÷ 10 = 6\\) squares, but a bar can end in a half square: \\(55\\) votes is \\(5\\) squares and a half.",
        "misconceptionId": "G6-BARREAD:d19-C"
      },
      {
        "text": "\\(5\\) and a half squares",
        "correct": true,
        "feedback": "Correct. Tea is \\(4 × 10 = 40\\) votes and milk \\(3 × 10 = 30\\), so together \\(40 + 30 = 70\\); coffee has \\(70 − 15 = 55\\) votes; then \\(50 ÷ 10 = 5\\) squares, and the other \\(5\\) votes are half a square, so \\(5\\) and a half squares."
      }
    ],
    "backward": "6Dh1, the scale of a bar chart, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d19-A",
        "description": "Chose \\(2\\) and a half squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Used tea alone, \\(4 × 10 = 40\\) and \\(40 − 15 = 25\\), which is \\(2\\) squares and half a square, leaving out milk's \\(30\\) votes.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d19-B",
        "description": "Chose \\(8\\) and a half squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read \\(15\\) fewer as \\(15\\) more, \\(70 + 15 = 85\\) votes, which is \\(8\\) squares and half a square.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d19-C",
        "description": "Chose \\(6\\) squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Rounded \\(55\\) votes up to \\(60\\), \\(60 ÷ 10 = 6\\) squares, but a bar can end in a half square: \\(55\\) votes is \\(5\\) squares and a half.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Probability",
    "tier": "H",
    "question": "Arjun and Neha dropped the same pin. Find the most trusted probability of landing up. Table: Arjun — up \\(6\\), down \\(4\\); Neha — up \\(34\\), down \\(6\\)",
    "options": [
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Trusted Arjun's \\(6 + 4 = 10\\) drops, \\(\\frac{6}{10} = \\frac{3}{5}\\), but so few trials give the least reliable result here. All \\(10 + 40 = 50\\) drops give \\(\\frac{40}{50} = \\frac{4}{5}\\).",
        "misconceptionId": "G6-ALWAYSTRUE:d20-A"
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": true,
        "feedback": "Correct. Arjun dropped the pin \\(6 + 4 = 10\\) times and Neha \\(34 + 6 = 40\\) times. Pooling every drop gives the most trials: up \\(6 + 34 = 40\\) times in \\(10 + 40 = 50\\) drops, so \\(\\frac{40}{50} = \\frac{4}{5}\\)."
      },
      {
        "text": "\\(\\frac{17}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{17}{20}\\). Used only Neha's \\(34 + 6 = 40\\) drops, \\(\\frac{34}{40} = \\frac{17}{20}\\). Her \\(40\\) drops are better than Arjun's \\(10\\), but pooling both gives \\(50\\) drops, more trials still: \\(\\frac{40}{50} = \\frac{4}{5}\\).",
        "misconceptionId": "G6-EXPPROB:d20-C"
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{5}\\). Pooled the drops correctly but counted the downs, \\(4 + 6 = 10\\), so \\(\\frac{10}{50} = \\frac{1}{5}\\) is the probability of landing down. Up landed \\(6 + 34 = 40\\) times, so \\(\\frac{40}{50} = \\frac{4}{5}\\).",
        "misconceptionId": "G6-EXPPROB:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers experimental probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d20-A",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted Arjun's \\(6 + 4 = 10\\) drops, \\(\\frac{6}{10} = \\frac{3}{5}\\), but so few trials give the least reliable result here.",
        "remediation": "All \\(10 + 40 = 50\\) drops give \\(\\frac{40}{50} = \\frac{4}{5}\\)."
      },
      {
        "misconceptionId": "G6-EXPPROB:d20-C",
        "description": "Chose \\(\\frac{17}{20}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Used only Neha's \\(34 + 6 = 40\\) drops, \\(\\frac{34}{40} = \\frac{17}{20}\\).",
        "remediation": "Her \\(40\\) drops are better than Arjun's \\(10\\), but pooling both gives \\(50\\) drops, more trials still: \\(\\frac{40}{50} = \\frac{4}{5}\\)."
      },
      {
        "misconceptionId": "G6-EXPPROB:d20-D",
        "description": "Chose \\(\\frac{1}{5}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Pooled the drops correctly but counted the downs, \\(4 + 6 = 10\\), so \\(\\frac{10}{50} = \\frac{1}{5}\\) is the probability of landing down.",
        "remediation": "Up landed \\(6 + 34 = 40\\) times, so \\(\\frac{40}{50} = \\frac{4}{5}\\)."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "The dual bar chart shows marbles won. How many did Veer win in round two?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 191 238\" width=\"191\" height=\"238\" role=\"img\" aria-label=\"A horizontal dual bar chart titled “Marbles won”, showing marbles for each round: Round one and Round two, with two bars for each: Veer and Zoya; one square is 20 marbles and the axis is numbered every 20 from 0 to 80; Veer: Round one 60; Zoya: Round one 20, Round two 20; the Veer bar for Round two is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal dual bar chart titled “Marbles won”, showing marbles for each round: Round one and Round two, with two bars for each: Veer and Zoya; one square is 20 marbles and the axis is numbered every 20 from 0 to 80; Veer: Round one 60; Zoya: Round one 20, Round two 20; the Veer bar for Round two is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"191\" height=\"238\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch340f31f9-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"95.2\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Marbles won</text>\n<rect class=\"swatch\" data-series=\"Veer\" x=\"36.44\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"56.44\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Veer\" fill=\"#1f2937\">Veer</text>\n<rect class=\"swatch\" data-series=\"Zoya\" x=\"104.2\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch340f31f9-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"124.2\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Zoya\" fill=\"#1f2937\">Zoya</text>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">round</text>\n<line class=\"grid\" x1=\"88.96\" y1=\"88\" x2=\"88.96\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"108.96\" y1=\"88\" x2=\"108.96\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"128.96\" y1=\"88\" x2=\"128.96\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"148.96\" y1=\"88\" x2=\"148.96\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"168.96\" y1=\"88\" x2=\"168.96\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"88.96\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"108.96\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"128.96\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"148.96\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"168.96\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">80</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"117\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Round one\" fill=\"#1f2937\">Round one</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"167\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Round two\" fill=\"#1f2937\">Round two</text>\n<rect class=\"bar\" data-cat=\"Round one\" data-series=\"Veer\" x=\"88.96\" y=\"95\" width=\"60\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round one\" data-series=\"Zoya\" x=\"88.96\" y=\"113\" width=\"20\" height=\"18\" fill=\"url(#ch340f31f9-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round two\" data-series=\"Veer\" x=\"88.96\" y=\"145\" width=\"50\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round two\" data-series=\"Zoya\" x=\"88.96\" y=\"163\" width=\"20\" height=\"18\" fill=\"url(#ch340f31f9-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"88.96\" y1=\"88\" x2=\"88.96\" y2=\"188\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"88.96\" y1=\"188\" x2=\"168.96\" y2=\"188\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"128.96\" y=\"222\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">marbles</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) marbles",
        "correct": false,
        "feedback": "Chose \\(40\\) marbles. Read Veer's round-two bar at the last whole grid line, \\(2 × 20 = 40\\), and missed the half square at its end.",
        "misconceptionId": "G6-BARREAD:r1-A"
      },
      {
        "text": "\\(20\\) marbles",
        "correct": false,
        "feedback": "Chose \\(20\\) marbles. Read Zoya's bar for round two, the one beside Veer's, which ends at the line numbered \\(20\\).",
        "misconceptionId": "G6-BARREAD:r1-B"
      },
      {
        "text": "\\(50\\) marbles",
        "correct": true,
        "feedback": "Correct. Veer's round-two bar is \\(2\\) squares and a half: \\(2 × 20 = 40\\) and \\(20 ÷ 2 = 10\\), so \\(40 + 10 = 50\\) marbles."
      },
      {
        "text": "\\(30\\) marbles",
        "correct": false,
        "feedback": "Chose \\(30\\) marbles. Gave how far Veer's bar reaches past Zoya's, \\(50 − 20 = 30\\), which is the difference between them, not Veer's own marbles.",
        "misconceptionId": "G6-BARREAD:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a bar that ends in a half square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:r1-A",
        "description": "Chose \\(40\\) marbles",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read Veer's round-two bar at the last whole grid line, \\(2 × 20 = 40\\), and missed the half square at its end.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:r1-B",
        "description": "Chose \\(20\\) marbles",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read Zoya's bar for round two, the one beside Veer's, which ends at the line numbered \\(20\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:r1-D",
        "description": "Chose \\(30\\) marbles",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave how far Veer's bar reaches past Zoya's, \\(50 − 20 = 30\\), which is the difference between them, not Veer's own marbles.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "The table counts seven cards by number. Find the probability a random pick shows \\(4\\). Table: card \\(2\\) \\(1\\), card \\(4\\) \\(2\\), card \\(5\\) \\(1\\), card \\(6\\) \\(3\\)",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Counted four kinds of card, \\(2\\), \\(4\\), \\(5\\) and \\(6\\), and gave the \\(4\\) one of them, but there are \\(2\\) cards showing \\(4\\) among \\(7\\) cards. \\(1 + 2 + 1 + 3 = 7\\), so \\(\\frac{2}{7}\\).",
        "misconceptionId": "G6-COUNT:r2-A"
      },
      {
        "text": "\\(\\frac{4}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{7}\\). Used the number on the card, \\(4\\), as if it were how many cards show it, but the table gives \\(2\\) cards showing \\(4\\). \\(2\\) of the \\(7\\) cards give \\(\\frac{2}{7}\\).",
        "misconceptionId": "G6-MULTIPLES:r2-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Put the \\(2\\) cards showing \\(4\\) over the \\(1 + 1 + 3 = 5\\) other cards, but the bottom must be every card. \\(2 + 5 = 7\\), so \\(\\frac{2}{7}\\).",
        "misconceptionId": "G6-PROBTOTAL:r2-C"
      },
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": true,
        "feedback": "Correct. There are \\(1 + 2 + 1 + 3 = 7\\) cards, all equally likely, and \\(2\\) of them show \\(4\\), so the probability is \\(\\frac{2}{7}\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of a number on a spinner whose sections repeat numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r2-A",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Counting Off-By-One — Counted four kinds of card, \\(2\\), \\(4\\), \\(5\\) and \\(6\\), and gave the \\(4\\) one of them, but there are \\(2\\) cards showing \\(4\\) among \\(7\\) cards.",
        "remediation": "\\(1 + 2 + 1 + 3 = 7\\), so \\(\\frac{2}{7}\\)."
      },
      {
        "misconceptionId": "G6-MULTIPLES:r2-B",
        "description": "Chose \\(\\frac{4}{7}\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Used the number on the card, \\(4\\), as if it were how many cards show it, but the table gives \\(2\\) cards showing \\(4\\).",
        "remediation": "\\(2\\) of the \\(7\\) cards give \\(\\frac{2}{7}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:r2-C",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(2\\) cards showing \\(4\\) over the \\(1 + 1 + 3 = 5\\) other cards, but the bottom must be every card.",
        "remediation": "\\(2 + 5 = 7\\), so \\(\\frac{2}{7}\\)."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "In how many matches did the team score more than \\(2\\) goals? Table: no goals \\(2\\), one goal \\(4\\), two goals \\(6\\), three goals \\(5\\), four goals \\(3\\)",
    "options": [
      {
        "text": "\\(8\\) matches",
        "correct": true,
        "feedback": "Correct. More than \\(2\\) goals means three or four goals: \\(5 + 3 = 8\\), so \\(8\\) matches."
      },
      {
        "text": "\\(7\\) matches",
        "correct": false,
        "feedback": "Chose \\(7\\) matches. Added the goal numbers, \\(3 + 4 = 7\\), instead of the numbers of matches written beside them. Three goals came in \\(5\\) matches and four goals in \\(3\\) matches, and \\(5 + 3 = 8\\), so \\(8\\) matches.",
        "misconceptionId": "G6-WRONGOP:r3-B"
      },
      {
        "text": "\\(20\\) matches",
        "correct": false,
        "feedback": "Chose \\(20\\) matches. Added every row, \\(2 + 4 + 6 + 5 + 3 = 20\\), which is all the matches played, not those with more than \\(2\\) goals. Only three and four goals count: \\(5 + 3 = 8\\).",
        "misconceptionId": "G6-TWOWAY:r3-C"
      },
      {
        "text": "\\(14\\) matches",
        "correct": false,
        "feedback": "Chose \\(14\\) matches. Took in the two goals row as well, \\(6 + 5 + 3 = 14\\), but \\(2\\) goals is not more than \\(2\\). Only three and four goals count: \\(5 + 3 = 8\\), so \\(8\\) matches.",
        "misconceptionId": "G6-TWOWAY:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for counting values above a limit in a raw list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGOP:r3-B",
        "description": "Chose \\(7\\) matches",
        "rootCause": "Wrong Operation Substituted — Added the goal numbers, \\(3 + 4 = 7\\), instead of the numbers of matches written beside them.",
        "remediation": "Three goals came in \\(5\\) matches and four goals in \\(3\\) matches, and \\(5 + 3 = 8\\), so \\(8\\) matches."
      },
      {
        "misconceptionId": "G6-TWOWAY:r3-C",
        "description": "Chose \\(20\\) matches",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added every row, \\(2 + 4 + 6 + 5 + 3 = 20\\), which is all the matches played, not those with more than \\(2\\) goals.",
        "remediation": "Only three and four goals count: \\(5 + 3 = 8\\)."
      },
      {
        "misconceptionId": "G6-TWOWAY:r3-D",
        "description": "Chose \\(14\\) matches",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took in the two goals row as well, \\(6 + 5 + 3 = 14\\), but \\(2\\) goals is not more than \\(2\\).",
        "remediation": "Only three and four goals count: \\(5 + 3 = 8\\), so \\(8\\) matches."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "A pie chart of \\(36\\) books has a \\(150\\)° Hindi sector. What fraction is Hindi?",
    "options": [
      {
        "text": "\\(\\frac{3}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{20}\\). Found the Hindi books, \\(150 ÷ 10 = 15\\), then wrote \\(15\\) over \\(100\\) as if the chart held \\(100\\) books; it holds \\(36\\), and \\(\\frac{15}{36} = \\frac{5}{12}\\).",
        "misconceptionId": "G6-PIEANGLE:r4-A"
      },
      {
        "text": "\\(\\frac{5}{12}\\)",
        "correct": true,
        "feedback": "Correct. The Hindi sector is \\(150\\)° of the whole \\(360\\)°. \\(150 ÷ 30 = 5\\) and \\(360 ÷ 30 = 12\\), so Hindi is \\(\\frac{5}{12}\\) of the books."
      },
      {
        "text": "\\(\\frac{7}{12}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{12}\\). Took the rest of the circle instead of the Hindi sector: \\(360 − 150 = 210\\) and \\(\\frac{210}{360} = \\frac{7}{12}\\); the Hindi sector itself is \\(\\frac{150}{360}\\).",
        "misconceptionId": "G6-PIEANGLE:r4-C"
      },
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{7}\\). Compared the \\(15\\) Hindi books with the \\(21\\) other books, \\(\\frac{15}{21} = \\frac{5}{7}\\); the fraction of all the books is \\(15\\) out of \\(36\\).",
        "misconceptionId": "G6-COMPARE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the fraction of pupils in one sector of a pie chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:r4-A",
        "description": "Chose \\(\\frac{3}{20}\\)",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the Hindi books, \\(150 ÷ 10 = 15\\), then wrote \\(15\\) over \\(100\\) as if the chart held \\(100\\) books; it holds \\(36\\), and \\(\\frac{15}{36} = \\frac{5}{12}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:r4-C",
        "description": "Chose \\(\\frac{7}{12}\\)",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Took the rest of the circle instead of the Hindi sector: \\(360 − 150 = 210\\) and \\(\\frac{210}{360} = \\frac{7}{12}\\); the Hindi sector itself is \\(\\frac{150}{360}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-COMPARE:r4-D",
        "description": "Chose \\(\\frac{5}{7}\\)",
        "rootCause": "Values Not Actually Compared — Compared the \\(15\\) Hindi books with the \\(21\\) other books, \\(\\frac{15}{21} = \\frac{5}{7}\\); the fraction of all the books is \\(15\\) out of \\(36\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Monday's idli plates sold were miscounted; corrected, the mean is \\(15\\) plates. Find Monday's count. Table: Mon \\(11\\), Tue \\(15\\), Wed \\(9\\), Thu \\(17\\)",
    "options": [
      {
        "text": "\\(13\\) plates",
        "correct": false,
        "feedback": "Chose \\(13\\) plates. Added the rise in the mean to Monday's count without multiplying by the \\(4\\) days: the old mean is \\(52 ÷ 4 = 13\\), the rise is \\(15 − 13 = 2\\), and \\(11 + 2 = 13\\); the new total is \\(4 × 15 = 60\\), so Monday is \\(60 − 41 = 19\\).",
        "misconceptionId": "G6-AVGTYPE:r5-A"
      },
      {
        "text": "\\(8\\) plates",
        "correct": false,
        "feedback": "Chose \\(8\\) plates. Found only the rise in the total, \\(60 − 52 = 8\\), and gave it as Monday's count; Monday rises by \\(8\\) from \\(11\\), and \\(11 + 8 = 19\\).",
        "misconceptionId": "G6-LINEREAD:r5-B"
      },
      {
        "text": "\\(4\\) plates",
        "correct": false,
        "feedback": "Chose \\(4\\) plates. Multiplied the new mean by the \\(3\\) other days, \\(15 × 3 = 45\\) and \\(45 − 41 = 4\\); the mean is over all \\(4\\) days, so \\(15 × 4 = 60\\) and \\(60 − 41 = 19\\).",
        "misconceptionId": "G6-AVGTYPE:r5-C"
      },
      {
        "text": "\\(19\\) plates",
        "correct": true,
        "feedback": "Correct. Four days with mean \\(15\\) total \\(4 × 15 = 60\\) plates; Tue, Wed and Thu give \\(15 + 9 + 17 = 41\\), so Monday is \\(60 − 41 = 19\\) plates."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a new value worked back from a changed mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:r5-A",
        "description": "Chose \\(13\\) plates",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the rise in the mean to Monday's count without multiplying by the \\(4\\) days: the old mean is \\(52 ÷ 4 = 13\\), the rise is \\(15 − 13 = 2\\), and \\(11 + 2 = 13\\); the new total is \\(4 × 15 = 60\\), so Monday is \\(60 − 41 = 19\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-LINEREAD:r5-B",
        "description": "Chose \\(8\\) plates",
        "rootCause": "Line Graph Point or Change Misread — Found only the rise in the total, \\(60 − 52 = 8\\), and gave it as Monday's count; Monday rises by \\(8\\) from \\(11\\), and \\(11 + 8 = 19\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-AVGTYPE:r5-C",
        "description": "Chose \\(4\\) plates",
        "rootCause": "Mean, Median, Mode and Range Confused — Multiplied the new mean by the \\(3\\) other days, \\(15 × 3 = 45\\) and \\(45 − 41 = 4\\); the mean is over all \\(4\\) days, so \\(15 × 4 = 60\\) and \\(60 − 41 = 19\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Five runners' times have a mean of \\(18\\) minutes and a range of \\(20\\) minutes. Ena, not listed, was slowest; Dia was fastest. Find Chen's missing time. Table: Ali \\(12\\), Bela \\(17\\), Chen ☐, Dia \\(9\\)",
    "options": [
      {
        "text": "\\(29\\) minutes",
        "correct": false,
        "feedback": "Chose \\(29\\) minutes. Worked out the slowest runner's time, \\(9 + 20 = 29\\), and gave Ena's time in place of Chen's. With Ena on \\(29\\), the five total \\(5 × 18 = 90\\), and \\(90 − 12 − 17 − 9 − 29 = 23\\).",
        "misconceptionId": "G6-TIME:r6-A"
      },
      {
        "text": "\\(23\\) minutes",
        "correct": true,
        "feedback": "Correct. Dia's \\(9\\) is the fastest, so Ena took \\(9 + 20 = 29\\) minutes. The five total \\(5 × 18 = 90\\), and the other four make \\(12 + 17 + 9 + 29 = 67\\), so Chen took \\(90 − 67 = 23\\) minutes."
      },
      {
        "text": "\\(15\\) minutes",
        "correct": false,
        "feedback": "Chose \\(15\\) minutes. Added the range to the longest listed time, \\(17 + 20 = 37\\), so \\(90 − 12 − 17 − 9 − 37 = 15\\). The range runs up from the fastest time, Dia's \\(9\\), so Ena took \\(9 + 20 = 29\\) and Chen \\(23\\) minutes.",
        "misconceptionId": "G6-AVGTYPE:r6-C"
      },
      {
        "text": "\\(18\\) minutes",
        "correct": false,
        "feedback": "Chose \\(18\\) minutes. Assumed a runner who is neither fastest nor slowest must match the mean, so the totals were never used. The five total \\(5 × 18 = 90\\), Ena took \\(29\\), and \\(90 − 12 − 17 − 9 − 29 = 23\\).",
        "misconceptionId": "G6-AVGTYPE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing mark worked back from the mean and the range.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TIME:r6-A",
        "description": "Chose \\(29\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Worked out the slowest runner's time, \\(9 + 20 = 29\\), and gave Ena's time in place of Chen's.",
        "remediation": "With Ena on \\(29\\), the five total \\(5 × 18 = 90\\), and \\(90 − 12 − 17 − 9 − 29 = 23\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:r6-C",
        "description": "Chose \\(15\\) minutes",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the range to the longest listed time, \\(17 + 20 = 37\\), so \\(90 − 12 − 17 − 9 − 37 = 15\\).",
        "remediation": "The range runs up from the fastest time, Dia's \\(9\\), so Ena took \\(9 + 20 = 29\\) and Chen \\(23\\) minutes."
      },
      {
        "misconceptionId": "G6-AVGTYPE:r6-D",
        "description": "Chose \\(18\\) minutes",
        "rootCause": "Mean, Median, Mode and Range Confused — Assumed a runner who is neither fastest nor slowest must match the mean, so the totals were never used.",
        "remediation": "The five total \\(5 × 18 = 90\\), Ena took \\(29\\), and \\(90 − 12 − 17 − 9 − 29 = 23\\)."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Five times, one missing, have a mean of \\(15\\) minutes. Which line contains the first mistake? Table: Farah \\(9\\), Gita \\(16\\), Hamid \\(11\\), Deepa ☐, Irfan \\(12\\) Line \\(1\\): The five times total \\(5 × 15 = 75\\) Line \\(2\\): \\(9 + 16 + 11 + 12 = 48\\) Line \\(3\\): Deepa's time is the others' mean, \\(48 ÷ 4 = 12\\) Line \\(4\\): The range is \\(16 − 9 = 7\\) minutes",
    "options": [
      {
        "text": "Line \\(3\\) (Deepa's time is the others' mean, \\(48 ÷ 4 = 12\\))",
        "correct": true,
        "feedback": "Correct. The missing time need not equal the others' mean: it is whatever brings the five up to \\(75\\). Deepa took \\(75 − 48 = 27\\) minutes, so the range is \\(27 − 9 = 18\\) minutes, and Line \\(3\\) is the first wrong line."
      },
      {
        "text": "Line \\(2\\) \\((9 + 16 + 11 + 12 = 48)\\)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) \\((9 + 16 + 11 + 12 = 48)\\). Wanted the mean, \\(15\\), written into the sum in Deepa's place, but her time is the unknown, so Line \\(2\\) rightly adds the four listed times. The sum \\(48\\) is right; the first mistake comes after it.",
        "misconceptionId": "G6-AVGTYPE:r7-B"
      },
      {
        "text": "Line \\(1\\) (The five times total \\(5 × 15 = 75\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The five times total \\(5 × 15 = 75\\)). Thought only the four listed times should be multiplied, giving \\(4 × 15 = 60\\), but Deepa's time is one of the five the mean covers. \\(5 × 15 = 75\\) is right; the first mistake is in Line \\(3\\).",
        "misconceptionId": "G6-AVGTYPE:r7-C"
      },
      {
        "text": "Line \\(4\\) (The range is \\(16 − 9 = 7\\) minutes)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The range is \\(16 − 9 = 7\\) minutes). Saw that the range comes out too small and blamed the line that finds it, but \\(16 − 9 = 7\\) is right for the times Line \\(3\\) gives. The wrong \\(12\\) for Deepa comes from Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked chain that goes back from the mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:r7-B",
        "description": "Chose Line \\(2\\) \\((9 + 16 + 11 + 12 = 48)\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Wanted the mean, \\(15\\), written into the sum in Deepa's place, but her time is the unknown, so Line \\(2\\) rightly adds the four listed times.",
        "remediation": "The sum \\(48\\) is right; the first mistake comes after it."
      },
      {
        "misconceptionId": "G6-AVGTYPE:r7-C",
        "description": "Chose Line \\(1\\) (The five times total \\(5 × 15 = 75\\))",
        "rootCause": "Mean, Median, Mode and Range Confused — Thought only the four listed times should be multiplied, giving \\(4 × 15 = 60\\), but Deepa's time is one of the five the mean covers.",
        "remediation": "\\(5 × 15 = 75\\) is right; the first mistake is in Line \\(3\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r7-D",
        "description": "Chose Line \\(4\\) (The range is \\(16 − 9 = 7\\) minutes)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Saw that the range comes out too small and blamed the line that finds it, but \\(16 − 9 = 7\\) is right for the times Line \\(3\\) gives.",
        "remediation": "The wrong \\(12\\) for Deepa comes from Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The \\(19\\) pupils' table has one missing cell. Find the probability a random pupil walks. Table: Boys — bus \\(3\\), walk \\(4\\), cycle \\(2\\); Girls — bus \\(5\\), walk ☐, cycle \\(2\\)",
    "options": [
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\). Used the boys' row total, \\(3 + 4 + 2 = 9\\), as if only a boy could be picked; the girls who walk are \\(19 − 3 − 4 − 2 − 5 − 2 = 3\\), so the walkers are \\(4 + 3 = 7\\) of all \\(19\\), which is \\(\\frac{7}{19}\\).",
        "misconceptionId": "G6-TWOWAY:r8-A"
      },
      {
        "text": "\\(\\frac{4}{19}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{19}\\). Took the missing cell as \\(0\\) and counted only the walking boys; the cell is \\(19 − 3 − 4 − 2 − 5 − 2 = 3\\), so \\(4 + 3 = 7\\) pupils walk, and \\(\\frac{7}{19}\\).",
        "misconceptionId": "G6-TWOWAY:r8-B"
      },
      {
        "text": "\\(\\frac{7}{19}\\)",
        "correct": true,
        "feedback": "Correct. The missing cell is \\(19 − 3 − 4 − 2 − 5 − 2 = 3\\) girls who walk; the walkers are \\(4 + 3 = 7\\) of the \\(19\\) pupils, so the probability is \\(\\frac{7}{19}\\)."
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Treated bus, walk and cycle as equally likely, but they hold \\(8\\), \\(7\\) and \\(4\\) pupils; walk is \\(7\\) of the \\(19\\), so \\(\\frac{7}{19}\\).",
        "misconceptionId": "G6-EQUALLIKELY:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a probability of picking at random once a missing count is worked back from the total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TWOWAY:r8-A",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Used the boys' row total, \\(3 + 4 + 2 = 9\\), as if only a boy could be picked; the girls who walk are \\(19 − 3 − 4 − 2 − 5 − 2 = 3\\), so the walkers are \\(4 + 3 = 7\\) of all \\(19\\), which is \\(\\frac{7}{19}\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G6-TWOWAY:r8-B",
        "description": "Chose \\(\\frac{4}{19}\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took the missing cell as \\(0\\) and counted only the walking boys; the cell is \\(19 − 3 − 4 − 2 − 5 − 2 = 3\\), so \\(4 + 3 = 7\\) pupils walk, and \\(\\frac{7}{19}\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G6-EQUALLIKELY:r8-D",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Treated bus, walk and cycle as equally likely, but they hold \\(8\\), \\(7\\) and \\(4\\) pupils; walk is \\(7\\) of the \\(19\\), so \\(\\frac{7}{19}\\).",
        "remediation": "Colours or numbers are equally likely only if they cover the same number of equal sections. Count the sections or items for each."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "One square is \\(10\\) pupils; \\(95\\) voted in all. How tall is coffee's missing bar? Table: tea \\(25\\), milk \\(15\\), juice \\(20\\), coffee ☐",
    "options": [
      {
        "text": "\\(9\\) and a half squares",
        "correct": false,
        "feedback": "Chose \\(9\\) and a half squares. Turned all \\(95\\) pupils into squares, \\(9\\) squares and half a square, which is the height of every vote together, not of coffee.",
        "misconceptionId": "G6-BARREAD:r9-A"
      },
      {
        "text": "\\(3\\) and a half squares",
        "correct": true,
        "feedback": "Correct. The known drinks have \\(25 + 15 + 20 = 60\\) votes, so coffee has \\(95 − 60 = 35\\); then \\(30 ÷ 10 = 3\\) squares, and the other \\(5\\) pupils are half a square, so \\(3\\) and a half squares."
      },
      {
        "text": "\\(6\\) squares",
        "correct": false,
        "feedback": "Chose \\(6\\) squares. Found the three known drinks, \\(25 + 15 + 20 = 60\\), and gave their height, \\(60 ÷ 10 = 6\\), instead of coffee's.",
        "misconceptionId": "G6-WRONGOP:r9-C"
      },
      {
        "text": "\\(4\\) squares",
        "correct": false,
        "feedback": "Chose \\(4\\) squares. Found \\(30 ÷ 10 = 3\\) squares, then rounded the leftover \\(5\\) pupils up to a whole square, \\(3 + 1 = 4\\), but \\(5\\) pupils are only half a square.",
        "misconceptionId": "G6-BARREAD:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a bar's height from a count worked out first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:r9-A",
        "description": "Chose \\(9\\) and a half squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Turned all \\(95\\) pupils into squares, \\(9\\) squares and half a square, which is the height of every vote together, not of coffee.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-WRONGOP:r9-C",
        "description": "Chose \\(6\\) squares",
        "rootCause": "Wrong Operation Substituted — Found the three known drinks, \\(25 + 15 + 20 = 60\\), and gave their height, \\(60 ÷ 10 = 6\\), instead of coffee's.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G6-BARREAD:r9-D",
        "description": "Chose \\(4\\) squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Found \\(30 ÷ 10 = 3\\) squares, then rounded the leftover \\(5\\) pupils up to a whole square, \\(3 + 1 = 4\\), but \\(5\\) pupils are only half a square.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "Asha and Babu spun one spinner \\(10\\) times each, and Chitra spun it \\(20\\) times. What probability of red do they get together? Table: Asha's reds \\(8\\), Babu's reds \\(8\\), Chitra's reds \\(8\\)",
    "options": [
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Used only Chitra's \\(20\\) spins, \\(\\frac{8}{20} = \\frac{2}{5}\\). Hers is the largest single set and better than either set of \\(10\\), but pooling all \\(40\\) spins gives more trials still: \\(\\frac{24}{40} = \\frac{3}{5}\\).",
        "misconceptionId": "G6-EXPPROB:r10-A"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Averaged the three probabilities, \\(\\frac{4}{5} + \\frac{4}{5} + \\frac{2}{5} = \\frac{10}{5} = 2\\) and \\(2 ÷ 3 = \\frac{2}{3}\\), but Chitra spun twice as often, so the three results are not of equal weight. Combining the spins gives \\(\\frac{24}{40} = \\frac{3}{5}\\).",
        "misconceptionId": "G6-PROBTOTAL:r10-B"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": true,
        "feedback": "Correct. Combine every spin: red came up \\(8 + 8 + 8 = 24\\) times in \\(10 + 10 + 20 = 40\\) spins, so \\(\\frac{24}{40} = \\frac{3}{5}\\)."
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\). Trusted the two results that agree, Asha's and Babu's \\(\\frac{8}{10} = \\frac{4}{5}\\), but two small sets that agree are still only \\(20\\) spins. All \\(40\\) spins give \\(\\frac{24}{40} = \\frac{3}{5}\\).",
        "misconceptionId": "G6-ALWAYSTRUE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for pooling every drop of a pin.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EXPPROB:r10-A",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Used only Chitra's \\(20\\) spins, \\(\\frac{8}{20} = \\frac{2}{5}\\).",
        "remediation": "Hers is the largest single set and better than either set of \\(10\\), but pooling all \\(40\\) spins gives more trials still: \\(\\frac{24}{40} = \\frac{3}{5}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:r10-B",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Averaged the three probabilities, \\(\\frac{4}{5} + \\frac{4}{5} + \\frac{2}{5} = \\frac{10}{5} = 2\\) and \\(2 ÷ 3 = \\frac{2}{3}\\), but Chitra spun twice as often, so the three results are not of equal weight.",
        "remediation": "Combining the spins gives \\(\\frac{24}{40} = \\frac{3}{5}\\)."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:r10-D",
        "description": "Chose \\(\\frac{4}{5}\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted the two results that agree, Asha's and Babu's \\(\\frac{8}{10} = \\frac{4}{5}\\), but two small sets that agree are still only \\(20\\) spins.",
        "remediation": "All \\(40\\) spins give \\(\\frac{24}{40} = \\frac{3}{5}\\)."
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
  title: "Statistics and Probability — Speed & Strategy",
  subtitle: "Grade 6 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 26-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every statistics and probability cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 26 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. You will also meet working back from an average or a total to a missing value; finding the first mistake in a worked solution; and deciding whether a statement is true. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. Some questions show a chart or a graph: read it carefully; it is drawn exactly, to its scale.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1560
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
