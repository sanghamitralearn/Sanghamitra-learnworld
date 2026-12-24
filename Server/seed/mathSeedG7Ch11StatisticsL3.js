// Statistics — Grade 7, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-statistics-level-3.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch11StatisticsL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-11-statistics";
const CHAPTER_NAME = "Statistics";
const LEVEL = 3;

const CLUSTER_NAMES = {
  "C1": "Collecting data and sampling",
  "C2": "Organising data",
  "C3": "Averages and range",
  "C4": "Comparing two distributions",
  "C5": "Bar and pie charts",
  "C6": "Line graphs, scatter graphs and stem-and-leaf"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "A library takes \\(8\\) of \\(40\\) children and \\(12\\) of \\(60\\) adults. Which method?",
    "options": [
      {
        "text": "a share chosen from each group: random sample",
        "correct": false,
        "feedback": "Chose a share chosen from each group: random sample. A random sample draws from all members with no groups; here children and adults are sampled separately, so it is stratified.",
        "misconceptionId": "G7-SAMPLE:w1-A"
      },
      {
        "text": "a share chosen from each group: systematic sample",
        "correct": false,
        "feedback": "Chose a share chosen from each group: systematic sample. A systematic sample takes members at a fixed gap from one list; here each group has its own share, so it is stratified.",
        "misconceptionId": "G7-SAMPLE:w1-B"
      },
      {
        "text": "a share chosen from each group: stratified sample",
        "correct": true,
        "feedback": "Correct. The library takes a share from each group, \\(8\\) of \\(40\\) children and \\(12\\) of \\(60\\) adults, which is \\(1\\) in \\(5\\) of each, so it is stratified."
      },
      {
        "text": "a share chosen from each group: convenience sample",
        "correct": false,
        "feedback": "Chose a share chosen from each group: convenience sample. A convenience sample takes whoever is easy to reach; here each group has a planned share, \\(1\\) in \\(5\\) of each, so it is stratified.",
        "misconceptionId": "G7-SAMPLE:w1-D"
      }
    ],
    "retryHint": "Check whether the sample takes a planned share from every group.",
    "backward": "No Stage 7 source covers sampling methods; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:w1-A",
        "description": "Chose a share chosen from each group: random sample",
        "rootCause": "Biased or Too-Small Sample Trusted — A random sample draws from all members with no groups; here children and adults are sampled separately, so it is stratified.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:w1-B",
        "description": "Chose a share chosen from each group: systematic sample",
        "rootCause": "Biased or Too-Small Sample Trusted — A systematic sample takes members at a fixed gap from one list; here each group has its own share, so it is stratified.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:w1-D",
        "description": "Chose a share chosen from each group: convenience sample",
        "rootCause": "Biased or Too-Small Sample Trusted — A convenience sample takes whoever is easy to reach; here each group has a planned share, \\(1\\) in \\(5\\) of each, so it is stratified.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "How much greater is the median of Rani than that of Dev? Data Rani (marks): \\(78\\), \\(92\\), \\(85\\), \\(70\\), \\(88\\) Data Dev (marks): \\(56\\), \\(48\\), \\(61\\), \\(52\\), \\(57\\)",
    "options": [
      {
        "text": "\\(24\\) marks",
        "correct": false,
        "feedback": "Chose \\(24\\) marks. Took the middle value of each list as it is printed (\\(85\\) and \\(61\\)); in order the medians are \\(85\\) marks and \\(56\\) marks, and the difference is \\(29\\) marks.",
        "misconceptionId": "G7-AVGTYPE:w2-A"
      },
      {
        "text": "\\(9\\) marks",
        "correct": false,
        "feedback": "Chose \\(9\\) marks. Took the difference of the ranges \\((22 − 13 = 9)\\); the question asks for the medians.",
        "misconceptionId": "G7-WRONGQ:w2-B"
      },
      {
        "text": "\\(31\\) marks",
        "correct": false,
        "feedback": "Chose \\(31\\) marks. Took the difference of the largest values \\((92 − 61 = 31)\\); the question asks for the medians.",
        "misconceptionId": "G7-WRONGQ:w2-C"
      },
      {
        "text": "\\(29\\) marks",
        "correct": true,
        "feedback": "Correct. In order Rani is \\(70\\), \\(78\\), \\(85\\), \\(88\\), \\(92\\) with median \\(85\\) marks, and Dev is \\(48\\), \\(52\\), \\(56\\), \\(57\\), \\(61\\) with median \\(56\\) marks; \\(85 − 56 = 29\\) marks."
      }
    ],
    "retryHint": "Find the median of each group first, then take the smaller median from the larger.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w2-A",
        "description": "Chose \\(24\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the middle value of each list as it is printed (\\(85\\) and \\(61\\)); in order the medians are \\(85\\) marks and \\(56\\) marks, and the difference is \\(29\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-WRONGQ:w2-B",
        "description": "Chose \\(9\\) marks",
        "rootCause": "Wrong Value Reported — Took the difference of the ranges \\((22 − 13 = 9)\\); the question asks for the medians.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:w2-C",
        "description": "Chose \\(31\\) marks",
        "rootCause": "Wrong Value Reported — Took the difference of the largest values \\((92 − 61 = 31)\\); the question asks for the medians.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Library books lent. How many on Monday and Wednesday? Tally: Mon ||||/ ||||/ ||, Tue ||||/ ||||/ ||||/ ||, Wed ||||/ ||||",
    "options": [
      {
        "text": "\\(21\\) books",
        "correct": true,
        "feedback": "Correct. Monday is \\(5 + 5 + 2 = 12\\) and Wednesday is \\(5 + 4 = 9\\), so together they are \\(12 + 9 = 21\\) books."
      },
      {
        "text": "\\(38\\) books",
        "correct": false,
        "feedback": "Chose \\(38\\) books. Added all three days, \\(12 + 17 + 9 = 38\\), which includes Tuesday. Monday and Wednesday only: \\(12 + 9 = 21\\) books.",
        "misconceptionId": "G7-INCOMPLETE:w3-B"
      },
      {
        "text": "\\(29\\) books",
        "correct": false,
        "feedback": "Chose \\(29\\) books. Added Monday and Tuesday, \\(12 + 17 = 29\\), instead of Monday and Wednesday. Wednesday is \\(5 + 4 = 9\\), so \\(12 + 9 = 21\\) books.",
        "misconceptionId": "G7-WRONGOP:w3-C"
      },
      {
        "text": "\\(18\\) books",
        "correct": false,
        "feedback": "Chose \\(18\\) books. Counted each struck bundle as \\(4\\): Monday is \\(4 + 4 + 2 = 10\\) and Wednesday is \\(4 + 4 = 8\\), so \\(10 + 8 = 18\\). A bundle is \\(5\\) strokes, so Monday is \\(12\\), Wednesday is \\(9\\) and \\(12 + 9 = 21\\) books.",
        "misconceptionId": "G7-TALLY:w3-D"
      }
    ],
    "retryHint": "Turn each tally into a number first, then add only the two days asked for.",
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w3-B",
        "description": "Chose \\(38\\) books",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added all three days, \\(12 + 17 + 9 = 38\\), which includes Tuesday.",
        "remediation": "Monday and Wednesday only: \\(12 + 9 = 21\\) books."
      },
      {
        "misconceptionId": "G7-WRONGOP:w3-C",
        "description": "Chose \\(29\\) books",
        "rootCause": "Wrong Operation Substituted — Added Monday and Tuesday, \\(12 + 17 = 29\\), instead of Monday and Wednesday.",
        "remediation": "Wednesday is \\(5 + 4 = 9\\), so \\(12 + 9 = 21\\) books."
      },
      {
        "misconceptionId": "G7-TALLY:w3-D",
        "description": "Chose \\(18\\) books",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted each struck bundle as \\(4\\): Monday is \\(4 + 4 + 2 = 10\\) and Wednesday is \\(4 + 4 = 8\\), so \\(10 + 8 = 18\\).",
        "remediation": "A bundle is \\(5\\) strokes, so Monday is \\(12\\), Wednesday is \\(9\\) and \\(12 + 9 = 21\\) books."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "\\(12\\) of \\(40\\) pupils chose rice. Find the angle of the rice sector.",
    "options": [
      {
        "text": "\\(12\\)°",
        "correct": false,
        "feedback": "Chose \\(12\\)°. Gave the count of pupils as the angle; \\(12 ÷ 40 × 360 = 108\\)°.",
        "misconceptionId": "G7-PIEANGLE:w4-A"
      },
      {
        "text": "\\(108\\)°",
        "correct": true,
        "feedback": "Correct. Rice is \\(12 ÷ 40 = \\frac{3}{10}\\) of the pupils, so its angle is \\(\\frac{3}{10}\\) of \\(360\\)°: \\(12 ÷ 40 × 360 = 108\\)°."
      },
      {
        "text": "\\(9\\)°",
        "correct": false,
        "feedback": "Chose \\(9\\)°. Found the angle for one pupil, \\(360 ÷ 40 = 9\\), and stopped; rice has \\(12\\) pupils, and \\(12 × 9 = 108\\)°.",
        "misconceptionId": "G7-PIEANGLE:w4-C"
      },
      {
        "text": "\\(252\\)°",
        "correct": false,
        "feedback": "Chose \\(252\\)°. Found the angle of the other pupils, \\(28 × 9 = 252\\)°; rice is \\(12\\) pupils, and \\(12 × 9 = 108\\)°.",
        "misconceptionId": "G7-PIEANGLE:w4-D"
      }
    ],
    "retryHint": "Find the share of the pupils first, then take that share of \\(360\\).",
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:w4-A",
        "description": "Chose \\(12\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Gave the count of pupils as the angle; \\(12 ÷ 40 × 360 = 108\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:w4-C",
        "description": "Chose \\(9\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the angle for one pupil, \\(360 ÷ 40 = 9\\), and stopped; rice has \\(12\\) pupils, and \\(12 × 9 = 108\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:w4-D",
        "description": "Chose \\(252\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the angle of the other pupils, \\(28 × 9 = 252\\)°; rice is \\(12\\) pupils, and \\(12 × 9 = 108\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mean of \\(12\\), \\(18\\), \\(25\\), \\(33\\), \\(42\\), \\(50\\) marks.",
    "options": [
      {
        "text": "\\(180\\) marks",
        "correct": false,
        "feedback": "Chose \\(180\\) marks. Stopped at the total \\((12 + 18 + 25 + 33 + 42 + 50 = 180)\\); the mean shares it between the \\(6\\) values, \\(180 ÷ 6 = 30\\).",
        "misconceptionId": "G7-AVGTYPE:w5-A"
      },
      {
        "text": "\\(36\\) marks",
        "correct": false,
        "feedback": "Chose \\(36\\) marks. Divided the total by \\(5\\) \\((180 ÷ 5 = 36)\\), one fewer than the number of values; there are \\(6\\) values, so \\(180 ÷ 6 = 30\\).",
        "misconceptionId": "G7-MEANCOUNT:w5-B"
      },
      {
        "text": "\\(30\\) marks",
        "correct": true,
        "feedback": "Correct. The total is \\(12 + 18 + 25 + 33 + 42 + 50 = 180\\) and there are \\(6\\) values, so \\(180 ÷ 6 = 30\\) marks."
      },
      {
        "text": "\\(29\\) marks",
        "correct": false,
        "feedback": "Chose \\(29\\) marks. Found the median \\(((25 + 33) ÷ 2 = 29)\\); the mean is the total shared between the values, \\(180 ÷ 6 = 30\\).",
        "misconceptionId": "G7-AVGTYPE:w5-D"
      }
    ],
    "retryHint": "Add all six values, then share the total between \\(6\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w5-A",
        "description": "Chose \\(180\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Stopped at the total \\((12 + 18 + 25 + 33 + 42 + 50 = 180)\\); the mean shares it between the \\(6\\) values, \\(180 ÷ 6 = 30\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w5-B",
        "description": "Chose \\(36\\) marks",
        "rootCause": "Mean Shared by the Wrong Count — Divided the total by \\(5\\) \\((180 ÷ 5 = 36)\\), one fewer than the number of values; there are \\(6\\) values, so \\(180 ÷ 6 = 30\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w5-D",
        "description": "Chose \\(29\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the median \\(((25 + 33) ÷ 2 = 29)\\); the mean is the total shared between the values, \\(180 ÷ 6 = 30\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the median of the sprint times. Stem-and-leaf: \\(2\\) | \\(4\\) \\(6\\) \\(9\\); \\(3\\) | \\(3\\) \\(5\\) \\(5\\); \\(4\\) | \\(1\\) Key: \\(3\\) | \\(3\\) means \\(33\\) seconds",
    "options": [
      {
        "text": "\\(29\\) seconds",
        "correct": false,
        "feedback": "Chose \\(29\\) seconds. Counted only to the 3rd value; with \\(7\\) values the middle is the 4th, which is \\(33\\) seconds.",
        "misconceptionId": "G7-COUNT:w6-A"
      },
      {
        "text": "\\(30\\) seconds",
        "correct": false,
        "feedback": "Chose \\(30\\) seconds. Took the middle stem, \\(3\\), and wrote it as \\(30\\); the median is a value of the data, and the 4th value is \\(33\\) seconds.",
        "misconceptionId": "G7-AVGTYPE:w6-B"
      },
      {
        "text": "\\(3\\) seconds",
        "correct": false,
        "feedback": "Chose \\(3\\) seconds. Took the middle leaf and ignored the stem; the middle value is \\(3\\) | \\(3\\), which is \\(33\\) seconds.",
        "misconceptionId": "G7-INCOMPLETE:w6-C"
      },
      {
        "text": "\\(33\\) seconds",
        "correct": true,
        "feedback": "Correct. There are \\(7\\) values, so the median is the 4th: \\(24\\), \\(26\\), \\(29\\), \\(33\\). The 4th value is stem \\(3\\) with leaf \\(3\\), which is \\(33\\) seconds."
      }
    ],
    "retryHint": "Count the values, then count along to the middle one.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:w6-A",
        "description": "Chose \\(29\\) seconds",
        "rootCause": "Counting Off-By-One — Counted only to the 3rd value; with \\(7\\) values the middle is the 4th, which is \\(33\\) seconds.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w6-B",
        "description": "Chose \\(30\\) seconds",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the middle stem, \\(3\\), and wrote it as \\(30\\); the median is a value of the data, and the 4th value is \\(33\\) seconds.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:w6-C",
        "description": "Chose \\(3\\) seconds",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the middle leaf and ignored the stem; the middle value is \\(3\\) | \\(3\\), which is \\(33\\) seconds.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mode. Data (marks): \\(25\\), \\(7\\), \\(12\\), \\(25\\), \\(7\\), \\(25\\), \\(15\\)",
    "options": [
      {
        "text": "\\(25\\) marks",
        "correct": true,
        "feedback": "Correct. The value \\(25\\) appears \\(3\\) times and \\(7\\) appears \\(2\\) times, so the mode is \\(25\\) marks."
      },
      {
        "text": "\\(7\\) marks",
        "correct": false,
        "feedback": "Chose \\(7\\) marks. Picked a value that repeats, but \\(7\\) appears \\(2\\) times and \\(25\\) appears \\(3\\) times; the mode is \\(25\\) marks.",
        "misconceptionId": "G7-AVGTYPE:w7-B"
      },
      {
        "text": "\\(3\\) marks",
        "correct": false,
        "feedback": "Chose \\(3\\) marks. Gave how many times \\(25\\) appears (\\(3\\) times) and not the value; the mode is the value itself, \\(25\\) marks.",
        "misconceptionId": "G7-AVGTYPE:w7-C"
      },
      {
        "text": "\\(15\\) marks",
        "correct": false,
        "feedback": "Chose \\(15\\) marks. Found the median of the sorted list (\\(7\\), \\(7\\), \\(12\\), \\(15\\), \\(25\\), \\(25\\), \\(25\\)); the mode is the value that appears most often, \\(25\\) marks.",
        "misconceptionId": "G7-AVGTYPE:w7-D"
      }
    ],
    "retryHint": "Count how many times each value appears and choose the value that appears most.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w7-B",
        "description": "Chose \\(7\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Picked a value that repeats, but \\(7\\) appears \\(2\\) times and \\(25\\) appears \\(3\\) times; the mode is \\(25\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w7-C",
        "description": "Chose \\(3\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave how many times \\(25\\) appears (\\(3\\) times) and not the value; the mode is the value itself, \\(25\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w7-D",
        "description": "Chose \\(15\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the median of the sorted list (\\(7\\), \\(7\\), \\(12\\), \\(15\\), \\(25\\), \\(25\\), \\(25\\)); the mode is the value that appears most often, \\(25\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the range of the masses. Stem-and-leaf: \\(1\\) | \\(4\\) \\(8\\); \\(2\\) | \\(0\\) \\(5\\) \\(5\\); \\(3\\) | \\(2\\) \\(9\\); \\(4\\) | \\(7\\) Key: \\(2\\) | \\(0\\) means \\(20\\) grams",
    "options": [
      {
        "text": "\\(61\\) grams",
        "correct": false,
        "feedback": "Chose \\(61\\) grams. Added the greatest and smallest values, \\(47 + 14 = 61\\), instead of subtracting; the range is \\(47 − 14 = 33\\) grams.",
        "misconceptionId": "G7-OPSWAP:w8-A"
      },
      {
        "text": "\\(33\\) grams",
        "correct": true,
        "feedback": "Correct. The smallest value is \\(1\\) | \\(4\\), which is \\(14\\) grams, and the greatest is \\(4\\) | \\(7\\), which is \\(47\\) grams, so the range is \\(47 − 14 = 33\\) grams."
      },
      {
        "text": "\\(3\\) grams",
        "correct": false,
        "feedback": "Chose \\(3\\) grams. Took the range of the stems alone, \\(4 − 1 = 3\\), and ignored the leaves; the ends are \\(14\\) grams and \\(47\\) grams, so the range is \\(47 − 14 = 33\\) grams.",
        "misconceptionId": "G7-AVGTYPE:w8-C"
      },
      {
        "text": "\\(47\\) grams",
        "correct": false,
        "feedback": "Chose \\(47\\) grams. Gave the greatest value as the range; the range is the greatest value minus the smallest, \\(47 − 14 = 33\\) grams.",
        "misconceptionId": "G7-AVGTYPE:w8-D"
      }
    ],
    "retryHint": "Read the smallest and the greatest value with the key, then subtract.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:w8-A",
        "description": "Chose \\(61\\) grams",
        "rootCause": "Wrong Operation Substituted — Added the greatest and smallest values, \\(47 + 14 = 61\\), instead of subtracting; the range is \\(47 − 14 = 33\\) grams.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w8-C",
        "description": "Chose \\(3\\) grams",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the range of the stems alone, \\(4 − 1 = 3\\), and ignored the leaves; the ends are \\(14\\) grams and \\(47\\) grams, so the range is \\(47 − 14 = 33\\) grams.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w8-D",
        "description": "Chose \\(47\\) grams",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the greatest value as the range; the range is the greatest value minus the smallest, \\(47 − 14 = 33\\) grams.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "A school has \\(90\\) girls and \\(60\\) boys. Which plan fairly represents the whole school?",
    "options": [
      {
        "text": "ask the \\(30\\) pupils nearest the gate",
        "correct": false,
        "feedback": "Chose ask the \\(30\\) pupils nearest the gate. The size is fine, but pupils at the gate are those easy to reach, a convenience sample that can leave out whole kinds of pupil; a lottery within each group is needed.",
        "misconceptionId": "G7-SAMPLE:d1-A"
      },
      {
        "text": "ask \\(18\\) girls and \\(12\\) boys, chosen by lottery within each group",
        "correct": true,
        "feedback": "Correct. The groups are \\(90\\) girls and \\(60\\) boys, so \\(18\\) girls and \\(12\\) boys is \\(1\\) in \\(5\\) of each, matching the school, and a lottery within each group gives every pupil an equal chance."
      },
      {
        "text": "ask \\(15\\) girls and \\(15\\) boys, chosen by lottery within each group",
        "correct": false,
        "feedback": "Chose ask \\(15\\) girls and \\(15\\) boys, chosen by lottery within each group. The lottery is fair, but equal numbers do not match the school, where girls are \\(90\\) of \\(150\\), so the shares should be \\(18\\) girls and \\(12\\) boys.",
        "misconceptionId": "G7-OTHER:d1-C"
      },
      {
        "text": "ask \\(18\\) girls and \\(12\\) boys, all from the cricket team",
        "correct": false,
        "feedback": "Chose ask \\(18\\) girls and \\(12\\) boys, all from the cricket team. The numbers match the groups, but one team is not like the whole school, so the choice is biased; a lottery within each group is needed.",
        "misconceptionId": "G7-OTHER:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers choosing a sampling plan for an aim; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d1-A",
        "description": "Chose ask the \\(30\\) pupils nearest the gate",
        "rootCause": "Biased or Too-Small Sample Trusted — The size is fine, but pupils at the gate are those easy to reach, a convenience sample that can leave out whole kinds of pupil; a lottery within each group is needed.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-OTHER:d1-C",
        "description": "Chose ask \\(15\\) girls and \\(15\\) boys, chosen by lottery within each group",
        "rootCause": "Not Yet Grouped (Grade 7) — The lottery is fair, but equal numbers do not match the school, where girls are \\(90\\) of \\(150\\), so the shares should be \\(18\\) girls and \\(12\\) boys.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d1-D",
        "description": "Chose ask \\(18\\) girls and \\(12\\) boys, all from the cricket team",
        "rootCause": "Not Yet Grouped (Grade 7) — The numbers match the groups, but one team is not like the whole school, so the choice is biased; a lottery within each group is needed.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which conclusion do the medians and means together support? Data A (runs): \\(12\\), \\(60\\), \\(10\\), \\(15\\), \\(13\\) Data B (runs): \\(20\\), \\(18\\), \\(22\\), \\(19\\), \\(21\\)",
    "options": [
      {
        "text": "B is usually higher: its median is greater (\\(20\\) runs to \\(13\\) runs) although A's mean is greater (\\(22\\) runs to \\(20\\) runs)",
        "correct": true,
        "feedback": "Correct. In order A is \\(10\\), \\(12\\), \\(13\\), \\(15\\), \\(60\\) with median \\(13\\) runs and mean \\(110 ÷ 5 = 22\\) runs, and B is \\(18\\), \\(19\\), \\(20\\), \\(21\\), \\(22\\) with median \\(20\\) runs and mean \\(100 ÷ 5 = 20\\) runs; the single value \\(60\\) lifts the mean of A, so the medians show B is usually higher."
      },
      {
        "text": "A is usually higher: its range is greater (\\(50\\) runs to \\(4\\) runs), which shows higher scores",
        "correct": false,
        "feedback": "Chose the answer that a greater range means higher scores. The range only shows spread (\\(60 − 10 = 50\\) and \\(22 − 18 = 4\\)); compare the medians, \\(13\\) runs and \\(20\\) runs, to see which group is higher.",
        "misconceptionId": "G7-AVGTYPE:d2-B"
      },
      {
        "text": "A is usually higher: its mean is greater (\\(22\\) runs to \\(20\\) runs), so its median is greater too",
        "correct": false,
        "feedback": "Chose the answer that a greater mean means a greater median. The medians are \\(13\\) runs for A and \\(20\\) runs for B: one value, \\(60\\), lifts the mean of A but not its median.",
        "misconceptionId": "G7-AVGTYPE:d2-C"
      },
      {
        "text": "Neither is usually higher: the means are close (\\(22\\) runs to \\(20\\) runs), so the groups match",
        "correct": false,
        "feedback": "Chose the answer that close means make the groups match. The medians differ by \\(7\\) runs \\((20 − 13)\\), so the groups do not match: B is usually higher.",
        "misconceptionId": "G7-AVGTYPE:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8; fw: Level 4 D8 weighs a conclusion drawn from one measure.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d2-B",
        "description": "Chose A is usually higher: its range is greater (\\(50\\) runs to \\(4\\) runs), which shows higher scores",
        "rootCause": "Mean, Median, Mode and Range Confused — The range only shows spread (\\(60 − 10 = 50\\) and \\(22 − 18 = 4\\)); compare the medians, \\(13\\) runs and \\(20\\) runs, to see which group is higher.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d2-C",
        "description": "Chose A is usually higher: its mean is greater (\\(22\\) runs to \\(20\\) runs), so its median is greater too",
        "rootCause": "Mean, Median, Mode and Range Confused — The medians are \\(13\\) runs for A and \\(20\\) runs for B: one value, \\(60\\), lifts the mean of A but not its median.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d2-D",
        "description": "Chose Neither is usually higher: the means are close (\\(22\\) runs to \\(20\\) runs), so the groups match",
        "rootCause": "Mean, Median, Mode and Range Confused — The medians differ by \\(7\\) runs \\((20 − 13)\\), so the groups do not match: B is usually higher.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Children were asked about tea and milk. How many like milk? Venn: only tea \\(7\\), both \\(4\\), only milk ☐, neither \\(3\\), total \\(26\\)",
    "options": [
      {
        "text": "\\(12\\) children",
        "correct": false,
        "feedback": "Chose \\(12\\) children. Found only milk, \\(26 − 7 − 4 − 3 = 12\\), and stopped. Everyone who likes milk includes the \\(4\\) who like both: \\(12 + 4 = 16\\) children.",
        "misconceptionId": "G7-INCOMPLETE:d3-A"
      },
      {
        "text": "\\(20\\) children",
        "correct": false,
        "feedback": "Chose \\(20\\) children. Added the both region twice, \\(12 + 4 + 4 = 20\\). The both region is counted once in the milk set: \\(12 + 4 = 16\\) children.",
        "misconceptionId": "G7-OVERLAP:d3-B"
      },
      {
        "text": "\\(19\\) children",
        "correct": false,
        "feedback": "Chose \\(19\\) children. Took only the tea region from the total, \\(26 − 7 = 19\\), and ignored the other regions. Only milk is \\(26 − 7 − 4 − 3 = 12\\), and milk is \\(12 + 4 = 16\\) children.",
        "misconceptionId": "G7-PROBTOTAL:d3-C"
      },
      {
        "text": "\\(16\\) children",
        "correct": true,
        "feedback": "Correct. Only milk is \\(26 − 7 − 4 − 3 = 12\\), and the \\(4\\) who like both also like milk, so \\(12 + 4 = 16\\) children."
      }
    ],
    "backward": "No Stage 7 source covers the number in a region of a Venn diagram; new at Stage 8; fw: Level 4 D9 works back to the both region from the totals of two sets.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:d3-A",
        "description": "Chose \\(12\\) children",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only milk, \\(26 − 7 − 4 − 3 = 12\\), and stopped.",
        "remediation": "Everyone who likes milk includes the \\(4\\) who like both: \\(12 + 4 = 16\\) children."
      },
      {
        "misconceptionId": "G7-OVERLAP:d3-B",
        "description": "Chose \\(20\\) children",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the both region twice, \\(12 + 4 + 4 = 20\\).",
        "remediation": "The both region is counted once in the milk set: \\(12 + 4 = 16\\) children."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d3-C",
        "description": "Chose \\(19\\) children",
        "rootCause": "Probability Not Put Over All the Outcomes — Took only the tea region from the total, \\(26 − 7 = 19\\), and ignored the other regions.",
        "remediation": "Only milk is \\(26 − 7 − 4 − 3 = 12\\), and milk is \\(12 + 4 = 16\\) children."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many pupils chose auto?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 279 305\" width=\"279\" height=\"305\" role=\"img\" aria-label=\"A pie chart titled “How we travel” of 60 pupils, with sectors for walk, bus, cycle and auto, drawn clockwise from the top in that order; angles: walk 84°, bus 120°, cycle 54°; the sector for auto is labelled with its name only, for its angle to be read or worked out.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “How we travel” of 60 pupils, with sectors for walk, bus, cycle and auto, drawn clockwise from the top in that order; angles: walk 84°, bus 120°, cycle 54°; the sector for auto is labelled with its name only, for its angle to be read or worked out.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"279\" height=\"305\" fill=\"#ffffff\"/>\n<defs><pattern id=\"che6f9ba75-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"che6f9ba75-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"139.05\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">How we travel</text>\n<text class=\"of\" x=\"139.05\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">60 pupils in all</text>\n<path class=\"sector\" data-cat=\"walk\" d=\"M 149.56 174 L 149.56 64 A 110 110 0 0 1 258.95 162.5 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"bus\" d=\"M 149.56 174 L 258.95 162.5 A 110 110 0 0 1 104.82 274.49 Z\" fill=\"url(#che6f9ba75-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"cycle\" d=\"M 149.56 174 L 104.82 274.49 A 110 110 0 0 1 41.96 196.87 Z\" fill=\"url(#che6f9ba75-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"auto\" d=\"M 149.56 174 L 41.96 196.87 A 110 110 0 0 1 149.56 64 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"229.85\" y=\"80.82\" font-size=\"13\" text-anchor=\"start\" data-cat=\"walk\" fill=\"#1f2937\">walk</text>\n<text class=\"angle\" x=\"195.19\" y=\"127.82\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"walk\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">84°</text>\n<text class=\"cat-label\" x=\"220.09\" y=\"285.08\" font-size=\"13\" text-anchor=\"start\" data-cat=\"bus\" fill=\"#1f2937\">bus</text>\n<text class=\"angle\" x=\"189.64\" y=\"233.67\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"bus\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">120°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"263.52\" font-size=\"13\" text-anchor=\"end\" data-cat=\"cycle\" fill=\"#1f2937\">cycle</text>\n<text class=\"angle\" x=\"96.56\" y=\"221.42\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"cycle\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">54°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"94.48\" font-size=\"13\" text-anchor=\"end\" data-cat=\"auto\" fill=\"#1f2937\">auto</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(26\\) pupils",
        "correct": false,
        "feedback": "Chose \\(26\\) pupils. Left the cycle sector out of the angle sum, \\(360 − 84 − 120 = 156\\)°, and found \\(156 ÷ 360 × 60 = 26\\); the three angles that show add to \\(258\\), so auto is \\(102\\)°, and \\(102 ÷ 360 × 60 = 17\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:d4-A"
      },
      {
        "text": "\\(43\\) pupils",
        "correct": false,
        "feedback": "Chose \\(43\\) pupils. Added the counts of the other three sectors, \\(14 + 20 + 9 = 43\\), instead of finding the auto count; \\(60 − 43 = 17\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:d4-B"
      },
      {
        "text": "\\(17\\) pupils",
        "correct": true,
        "feedback": "Correct. The three angles that show add to \\(84 + 120 + 54 = 258\\), so auto is \\(360 − 258 = 102\\)°, and \\(102 ÷ 360 × 60 = 17\\) pupils."
      },
      {
        "text": "\\(20\\) pupils",
        "correct": false,
        "feedback": "Chose \\(20\\) pupils. Found the count of the bus sector, \\(120 ÷ 360 × 60 = 20\\), the largest sector that shows; auto is \\(360 − 258 = 102\\)°, and \\(102 ÷ 360 × 60 = 17\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:d4-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:d4-A",
        "description": "Chose \\(26\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Left the cycle sector out of the angle sum, \\(360 − 84 − 120 = 156\\)°, and found \\(156 ÷ 360 × 60 = 26\\); the three angles that show add to \\(258\\), so auto is \\(102\\)°, and \\(102 ÷ 360 × 60 = 17\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d4-B",
        "description": "Chose \\(43\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Added the counts of the other three sectors, \\(14 + 20 + 9 = 43\\), instead of finding the auto count; \\(60 − 43 = 17\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d4-D",
        "description": "Chose \\(20\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the count of the bus sector, \\(120 ÷ 360 × 60 = 20\\), the largest sector that shows; auto is \\(360 − 258 = 102\\)°, and \\(102 ÷ 360 × 60 = 17\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "The mean is \\(16\\) runs. Find the missing value. Data (runs): \\(12\\), \\(20\\), ☐, \\(5\\), \\(15\\), \\(14\\)",
    "options": [
      {
        "text": "\\(14\\) runs",
        "correct": false,
        "feedback": "Chose \\(14\\) runs. Used a total of \\(5 × 16 = 80\\) and left the missing value out of the count \\((80 − 66 = 14)\\); the list has \\(6\\) values, so the total is \\(6 × 16 = 96\\) and the missing value is \\(96 − 66 = 30\\).",
        "misconceptionId": "G7-MEANCOUNT:d5-A"
      },
      {
        "text": "\\(35\\) runs",
        "correct": false,
        "feedback": "Chose \\(35\\) runs. Left the \\(5\\) out when adding the known values (\\(12 + 20 + 15 + 14 = 61\\), then \\(96 − 61 = 35\\)); all five known values count, they add to \\(66\\), so the missing value is \\(96 − 66 = 30\\).",
        "misconceptionId": "G7-OTHER:d5-B"
      },
      {
        "text": "\\(30\\) runs",
        "correct": true,
        "feedback": "Correct. With \\(6\\) values and a mean of \\(16\\) the total is \\(6 × 16 = 96\\); the known values add to \\(12 + 20 + 5 + 15 + 14 = 66\\), so the missing value is \\(96 − 66 = 30\\) runs."
      },
      {
        "text": "\\(66\\) runs",
        "correct": false,
        "feedback": "Chose \\(66\\) runs. Gave the total of the known values; the missing value is what makes the total \\(6 × 16 = 96\\), so \\(96 − 66 = 30\\).",
        "misconceptionId": "G7-PROBTOTAL:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing value from a given mean; new at Stage 8.",
    "forward": "Level 4 D5 finds a missing value from a median.",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEANCOUNT:d5-A",
        "description": "Chose \\(14\\) runs",
        "rootCause": "Mean Shared by the Wrong Count — Used a total of \\(5 × 16 = 80\\) and left the missing value out of the count \\((80 − 66 = 14)\\); the list has \\(6\\) values, so the total is \\(6 × 16 = 96\\) and the missing value is \\(96 − 66 = 30\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-OTHER:d5-B",
        "description": "Chose \\(35\\) runs",
        "rootCause": "Not Yet Grouped (Grade 7) — Left the \\(5\\) out when adding the known values (\\(12 + 20 + 15 + 14 = 61\\), then \\(96 − 61 = 35\\)); all five known values count, they add to \\(66\\), so the missing value is \\(96 − 66 = 30\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d5-D",
        "description": "Chose \\(66\\) runs",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave the total of the known values; the missing value is what makes the total \\(6 × 16 = 96\\), so \\(96 − 66 = 30\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the median of the times below the mean. Stem-and-leaf: \\(1\\) | \\(8\\) \\(9\\); \\(2\\) | \\(3\\) \\(4\\) \\(5\\) \\(9\\); \\(3\\) | \\(2\\) \\(4\\) \\(6\\); \\(4\\) | \\(0\\) Key: \\(2\\) | \\(3\\) means \\(23\\) seconds",
    "options": [
      {
        "text": "\\(23\\) seconds",
        "correct": true,
        "feedback": "Correct. The \\(10\\) times total \\(280\\) seconds, so the mean is \\(280 ÷ 10 = 28\\) seconds. The times below \\(28\\) seconds are \\(18\\), \\(19\\), \\(23\\), \\(24\\) and \\(25\\), which is \\(5\\) values. The middle is the 3rd, so the median is \\(23\\) seconds."
      },
      {
        "text": "\\(27\\) seconds",
        "correct": false,
        "feedback": "Chose \\(27\\) seconds. Found the median of all \\(10\\) times, the mean of \\(25\\) and \\(29\\), and ignored the condition; the times below the mean are \\(18\\), \\(19\\), \\(23\\), \\(24\\) and \\(25\\), and their median is \\(23\\) seconds.",
        "misconceptionId": "G7-AVGTYPE:d6-B"
      },
      {
        "text": "\\(28\\) seconds",
        "correct": false,
        "feedback": "Chose \\(28\\) seconds. Gave the mean itself; the question asks for the median of the times below the mean, and that median is \\(23\\) seconds.",
        "misconceptionId": "G7-WRONGQ:d6-C"
      },
      {
        "text": "\\(34\\) seconds",
        "correct": false,
        "feedback": "Chose \\(34\\) seconds. Worked on the times above the mean, the wrong side of it; the question asks for the times below the mean, and their median is \\(23\\) seconds.",
        "misconceptionId": "G7-WRONGQ:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers the median of the part of a stem-and-leaf diagram below its mean; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d6-B",
        "description": "Chose \\(27\\) seconds",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the median of all \\(10\\) times, the mean of \\(25\\) and \\(29\\), and ignored the condition; the times below the mean are \\(18\\), \\(19\\), \\(23\\), \\(24\\) and \\(25\\), and their median is \\(23\\) seconds.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-WRONGQ:d6-C",
        "description": "Chose \\(28\\) seconds",
        "rootCause": "Wrong Value Reported — Gave the mean itself; the question asks for the median of the times below the mean, and that median is \\(23\\) seconds.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:d6-D",
        "description": "Chose \\(34\\) seconds",
        "rootCause": "Wrong Value Reported — Worked on the times above the mean, the wrong side of it; the question asks for the times below the mean, and their median is \\(23\\) seconds.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "A stratified sample has \\(10\\) girls. How many boys does it have? Table: girls \\(60\\), boys \\(48\\)",
    "options": [
      {
        "text": "\\(10\\) boys in the sample",
        "correct": false,
        "feedback": "Chose \\(10\\) boys in the sample. Gave the girls' number for the boys; the sample takes \\(10\\) of the \\(60\\) girls, which is \\(1\\) in \\(6\\), so the boys give \\(48 ÷ 6 = 8\\).",
        "misconceptionId": "G7-SAMPLE:d7-A"
      },
      {
        "text": "\\(8\\) boys in the sample",
        "correct": true,
        "feedback": "Correct. The sample takes \\(10\\) of the \\(60\\) girls, which is \\(1\\) in \\(6\\) of each group, so the \\(48\\) boys give \\(48 ÷ 6 = 8\\) in the sample."
      },
      {
        "text": "\\(18\\) boys in the sample",
        "correct": false,
        "feedback": "Chose \\(18\\) boys in the sample. Gave the whole sample, \\(10 + 8 = 18\\), for the boys; the boys are only one group of it, \\(48 ÷ 6 = 8\\).",
        "misconceptionId": "G7-SAMPLE:d7-C"
      },
      {
        "text": "\\(6\\) boys in the sample",
        "correct": false,
        "feedback": "Chose \\(6\\) boys in the sample. Divided the \\(60\\) girls by the \\(10\\) in the sample \\((60 ÷ 10 = 6)\\) and gave that gap as the answer; the gap must still be used on the boys, \\(48 ÷ 6 = 8\\).",
        "misconceptionId": "G7-SAMPLE:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers working back to the number from a group in a stratified sample; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d7-A",
        "description": "Chose \\(10\\) boys in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Gave the girls' number for the boys; the sample takes \\(10\\) of the \\(60\\) girls, which is \\(1\\) in \\(6\\), so the boys give \\(48 ÷ 6 = 8\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d7-C",
        "description": "Chose \\(18\\) boys in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Gave the whole sample, \\(10 + 8 = 18\\), for the boys; the boys are only one group of it, \\(48 ÷ 6 = 8\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d7-D",
        "description": "Chose \\(6\\) boys in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Divided the \\(60\\) girls by the \\(10\\) in the sample \\((60 ÷ 10 = 6)\\) and gave that gap as the answer; the gap must still be used on the boys, \\(48 ÷ 6 = 8\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "A has mean \\(40\\) marks. How much greater is its median than B's? Data A (marks): \\(36\\), ☐, \\(52\\), \\(44\\), \\(41\\) Data B (marks): \\(13\\), \\(22\\), \\(17\\), \\(15\\), \\(19\\)",
    "options": [
      {
        "text": "\\(35\\) marks",
        "correct": false,
        "feedback": "Chose \\(35\\) marks. Found the blank but did not put A in order, and took its middle value as printed \\((52 − 17 = 35)\\); the median of A is \\(41\\) marks.",
        "misconceptionId": "G7-AVGTYPE:d8-A"
      },
      {
        "text": "\\(16\\) marks",
        "correct": false,
        "feedback": "Chose \\(16\\) marks. Took the difference of the ranges \\((25 − 9 = 16)\\); the question asks for the medians.",
        "misconceptionId": "G7-WRONGQ:d8-B"
      },
      {
        "text": "\\(58\\) marks",
        "correct": false,
        "feedback": "Chose \\(58\\) marks. Added the two medians \\((41 + 17 = 58)\\) instead of taking one from the other.",
        "misconceptionId": "G7-AVGTYPE:d8-C"
      },
      {
        "text": "\\(24\\) marks",
        "correct": true,
        "feedback": "Correct. A has \\(5\\) values with total \\(5 × 40 = 200\\), and the shown values total \\(173\\), so the blank is \\(200 − 173 = 27\\). In order A is \\(27\\), \\(36\\), \\(41\\), \\(44\\), \\(52\\) with median \\(41\\) marks, B is \\(13\\), \\(15\\), \\(17\\), \\(19\\), \\(22\\) with median \\(17\\) marks, and \\(41 − 17 = 24\\) marks."
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d8-A",
        "description": "Chose \\(35\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the blank but did not put A in order, and took its middle value as printed \\((52 − 17 = 35)\\); the median of A is \\(41\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-WRONGQ:d8-B",
        "description": "Chose \\(16\\) marks",
        "rootCause": "Wrong Value Reported — Took the difference of the ranges \\((25 − 9 = 16)\\); the question asks for the medians.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d8-C",
        "description": "Chose \\(58\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the two medians \\((41 + 17 = 58)\\) instead of taking one from the other.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "How many like art or music, but not both? Venn: only art ☐, both \\(6\\), only music \\(8\\), neither \\(5\\), total \\(32\\)",
    "options": [
      {
        "text": "\\(27\\) students",
        "correct": false,
        "feedback": "Chose \\(27\\) students. Added the both region as well, \\(13 + 6 + 8 = 27\\), which is art or music with the both region included. The words but not both leave the \\(6\\) out: \\(13 + 8 = 21\\) students.",
        "misconceptionId": "G7-OVERLAP:d9-A"
      },
      {
        "text": "\\(13\\) students",
        "correct": false,
        "feedback": "Chose \\(13\\) students. Found only art, \\(32 − 6 − 8 − 5 = 13\\), and stopped. Add only music: \\(13 + 8 = 21\\) students.",
        "misconceptionId": "G7-OVERLAP:d9-B"
      },
      {
        "text": "\\(26\\) students",
        "correct": false,
        "feedback": "Chose \\(26\\) students. Took the both region from the total, \\(32 − 6 = 26\\), and kept the \\(5\\) who like neither. Those \\(5\\) like neither subject: \\(32 − 6 − 5 = 21\\) students.",
        "misconceptionId": "G7-PROBTOTAL:d9-C"
      },
      {
        "text": "\\(21\\) students",
        "correct": true,
        "feedback": "Correct. Only art is \\(32 − 6 − 8 − 5 = 13\\). Exactly one subject means only art and only music, so \\(13 + 8 = 21\\) students."
      }
    ],
    "backward": "No Stage 7 source covers the number in a region of a Venn diagram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d9-A",
        "description": "Chose \\(27\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the both region as well, \\(13 + 6 + 8 = 27\\), which is art or music with the both region included.",
        "remediation": "The words but not both leave the \\(6\\) out: \\(13 + 8 = 21\\) students."
      },
      {
        "misconceptionId": "G7-OVERLAP:d9-B",
        "description": "Chose \\(13\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found only art, \\(32 − 6 − 8 − 5 = 13\\), and stopped.",
        "remediation": "Add only music: \\(13 + 8 = 21\\) students."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d9-C",
        "description": "Chose \\(26\\) students",
        "rootCause": "Probability Not Put Over All the Outcomes — Took the both region from the total, \\(32 − 6 = 26\\), and kept the \\(5\\) who like neither.",
        "remediation": "Those \\(5\\) like neither subject: \\(32 − 6 − 5 = 21\\) students."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many more pupils are in Class VII than the mean class size?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 225 434\" width=\"225\" height=\"434\" role=\"img\" aria-label=\"A vertical compound bar chart titled “Pupils in each class”, showing pupils for Class VI, Class VII and Class VIII, each bar split into Boys (bottom) and Girls (top); one square is 2 pupils and the axis is numbered every 2 from 0 to 30; Boys: Class VI 14, Class VII 16, Class VIII 12; Girls: Class VI 10, Class VIII 12; the Girls part of the Class VII bar is drawn 7 squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical compound bar chart titled “Pupils in each class”, showing pupils for Class VI, Class VII and Class VIII, each bar split into Boys (bottom) and Girls (top); one square is 2 pupils and the axis is numbered every 2 from 0 to 30; Boys: Class VI 14, Class VII 16, Class VIII 12; Girls: Class VI 10, Class VIII 12; the Girls part of the Class VII bar is drawn 7 squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"225\" height=\"434\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch5fd42eba-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"112.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Pupils in each class</text>\n<rect class=\"swatch\" data-series=\"Boys\" x=\"49.96\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"69.96\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Boys\" fill=\"#1f2937\">Boys</text>\n<rect class=\"swatch\" data-series=\"Girls\" x=\"117.72\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch5fd42eba-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"137.72\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Girls\" fill=\"#1f2937\">Girls</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"388\" x2=\"210.88\" y2=\"388\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"368\" x2=\"210.88\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"210.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"210.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"210.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"210.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"210.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"210.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"210.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"210.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"210.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"210.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"210.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"210.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"210.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"210.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">pupils</text>\n<text class=\"tick\" x=\"30.88\" y=\"392\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"65.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class VI\" fill=\"#1f2937\">Class</text>\n<text class=\"cat-label\" x=\"65.88\" y=\"418\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class VI\" fill=\"#1f2937\">VI</text>\n<text class=\"cat-label\" x=\"123.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class VII\" fill=\"#1f2937\">Class</text>\n<text class=\"cat-label\" x=\"123.88\" y=\"418\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class VII\" fill=\"#1f2937\">VII</text>\n<text class=\"cat-label\" x=\"181.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class VIII\" fill=\"#1f2937\">Class</text>\n<text class=\"cat-label\" x=\"181.88\" y=\"418\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class VIII\" fill=\"#1f2937\">VIII</text>\n<rect class=\"bar\" data-cat=\"Class VI\" data-series=\"Boys\" x=\"48.88\" y=\"248\" width=\"34\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VI\" data-series=\"Girls\" x=\"48.88\" y=\"148\" width=\"34\" height=\"100\" fill=\"url(#ch5fd42eba-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VII\" data-series=\"Boys\" x=\"106.88\" y=\"228\" width=\"34\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VII\" data-series=\"Girls\" x=\"106.88\" y=\"88\" width=\"34\" height=\"140\" fill=\"url(#ch5fd42eba-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VIII\" data-series=\"Boys\" x=\"164.88\" y=\"268\" width=\"34\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VIII\" data-series=\"Girls\" x=\"164.88\" y=\"148\" width=\"34\" height=\"120\" fill=\"url(#ch5fd42eba-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"388\" x2=\"210.88\" y2=\"388\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"388\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(30\\) pupils",
        "correct": false,
        "feedback": "Chose \\(30\\) pupils. Gave the whole Class VII bar; the question asks how many more than the mean, and the three classes add to \\(24 + 30 + 24 = 78\\), so the mean is \\(26\\) and \\(30 − 26 = 4\\) pupils.",
        "misconceptionId": "G7-WRONGQ:d10-A"
      },
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Compared Class VII, \\(30\\), with Class VI, \\(24\\); the question asks about the mean class size, \\(78 ÷ 3 = 26\\), and \\(30 − 26 = 4\\) pupils.",
        "misconceptionId": "G7-WRONGQ:d10-B"
      },
      {
        "text": "\\(4\\) pupils",
        "correct": true,
        "feedback": "Correct. The three bars are \\(24\\), \\(30\\) and \\(24\\) pupils, which add to \\(78\\), so the mean class size is \\(78 ÷ 3 = 26\\), and Class VII has \\(30 − 26 = 4\\) more."
      },
      {
        "text": "\\(16\\) pupils",
        "correct": false,
        "feedback": "Chose \\(16\\) pupils. Read the Boys part of Class VII as the whole bar; the bar shows boys and girls together, \\(30\\) pupils, and \\(30 − 26 = 4\\) pupils.",
        "misconceptionId": "G7-BARREAD:d10-D"
      }
    ],
    "backward": "No Stage 7 source covers a part of a compound bar chart; new at Stage 8; fw: Level 4 D16 reads a part of a compound bar chart again.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d10-A",
        "description": "Chose \\(30\\) pupils",
        "rootCause": "Wrong Value Reported — Gave the whole Class VII bar; the question asks how many more than the mean, and the three classes add to \\(24 + 30 + 24 = 78\\), so the mean is \\(26\\) and \\(30 − 26 = 4\\) pupils.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:d10-B",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Wrong Value Reported — Compared Class VII, \\(30\\), with Class VI, \\(24\\); the question asks about the mean class size, \\(78 ÷ 3 = 26\\), and \\(30 − 26 = 4\\) pupils.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-BARREAD:d10-D",
        "description": "Chose \\(16\\) pupils",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the Boys part of Class VII as the whole bar; the bar shows boys and girls together, \\(30\\) pupils, and \\(30 − 26 = 4\\) pupils.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Which average best shows the typical value of this data, and why? Data (runs): \\(14\\), \\(12\\), \\(69\\), \\(13\\), \\(12\\)",
    "options": [
      {
        "text": "median, \\(13\\) runs: the \\(69\\) runs pulls the mean up to \\(24\\) runs but not the median",
        "correct": true,
        "feedback": "Correct. The total is \\(14 + 12 + 69 + 13 + 12 = 120\\), so the mean is \\(120 ÷ 5 = 24\\) runs, far above four of the five scores because of the outlier \\(69\\). Sorted, the list is \\(12\\), \\(12\\), \\(13\\), \\(14\\), \\(69\\), so the median is \\(13\\) runs and the outlier does not move it."
      },
      {
        "text": "mode, \\(12\\) runs: it is the value that appears twice, more than any other",
        "correct": false,
        "feedback": "Chose mode, \\(12\\) runs. The mode, \\(12\\), appears only twice and ignores the sizes of the other scores; the median, \\(13\\) runs, uses the order of every score and is not pulled by the outlier \\(69\\).",
        "misconceptionId": "G7-AVGTYPE:d11-B"
      },
      {
        "text": "median, \\(69\\) runs: it is the middle value of the five runs as they are given",
        "correct": false,
        "feedback": "Chose median, \\(69\\) runs. Took the middle score of the list as it is written without sorting it; sorted, the list is \\(12\\), \\(12\\), \\(13\\), \\(14\\), \\(69\\) and the median is \\(13\\) runs.",
        "misconceptionId": "G7-MEDIANORDER:d11-C"
      },
      {
        "text": "mean, \\(24\\) runs: it adds every value, including the \\(69\\) runs, into one share",
        "correct": false,
        "feedback": "Chose mean, \\(24\\) runs. The mean does use every value, but that is the problem here: the outlier \\(69\\) drags it to \\(24\\) runs, higher than four of the five scores; the median, \\(13\\) runs, is not moved by it.",
        "misconceptionId": "G7-AVGTYPE:d11-D"
      }
    ],
    "backward": "No Stage 7 source covers choosing the best average for data with an outlier; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d11-B",
        "description": "Chose mode, \\(12\\) runs: it is the value that appears twice, more than any other",
        "rootCause": "Mean, Median, Mode and Range Confused — \\(12\\) runs.",
        "remediation": "The mode, \\(12\\), appears only twice and ignores the sizes of the other scores; the median, \\(13\\) runs, uses the order of every score and is not pulled by the outlier \\(69\\)."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:d11-C",
        "description": "Chose median, \\(69\\) runs: it is the middle value of the five runs as they are given",
        "rootCause": "Median Taken Without Ordering the Data — \\(69\\) runs.",
        "remediation": "Took the middle score of the list as it is written without sorting it; sorted, the list is \\(12\\), \\(12\\), \\(13\\), \\(14\\), \\(69\\) and the median is \\(13\\) runs."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d11-D",
        "description": "Chose mean, \\(24\\) runs: it adds every value, including the \\(69\\) runs, into one share",
        "rootCause": "Mean, Median, Mode and Range Confused — \\(24\\) runs.",
        "remediation": "The mean does use every value, but that is the problem here: the outlier \\(69\\) drags it to \\(24\\) runs, higher than four of the five scores; the median, \\(13\\) runs, is not moved by it."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "A coach has these scores. Which display keeps every score and gives the median? Data (runs): \\(35\\), \\(22\\), \\(28\\), \\(19\\), \\(27\\), \\(40\\), \\(24\\), \\(31\\)",
    "options": [
      {
        "text": "a pie chart, median \\(27.5\\) runs",
        "correct": false,
        "feedback": "Chose a pie chart, median \\(27.5\\) runs. The median is right, but a pie chart shows shares of one total, so the scores themselves are lost; a stem-and-leaf diagram keeps every score.",
        "misconceptionId": "G7-PIEANGLE:d12-A"
      },
      {
        "text": "a stem-and-leaf diagram, median \\(27.5\\) runs",
        "correct": true,
        "feedback": "Correct. A stem-and-leaf diagram lists every score in order. The \\(8\\) scores in order are \\(19\\), \\(22\\), \\(24\\), \\(27\\), \\(28\\), \\(31\\), \\(35\\), \\(40\\), so the median is the mean of the 4th and 5th, \\(27\\) and \\(28\\), which is \\(27.5\\) runs."
      },
      {
        "text": "a stem-and-leaf diagram, median \\(27\\) runs",
        "correct": false,
        "feedback": "Chose a stem-and-leaf diagram, median \\(27\\) runs. The display is right, but only the 4th score was taken; with \\(8\\) scores the median is the mean of the 4th and 5th, \\(27\\) and \\(28\\), which is \\(27.5\\) runs.",
        "misconceptionId": "G7-AVGTYPE:d12-C"
      },
      {
        "text": "an infographic, median \\(31\\) runs",
        "correct": false,
        "feedback": "Chose an infographic, median \\(31\\) runs. An infographic with one fact hides the other scores, and \\(31\\) is the 6th score in order; the median of the \\(8\\) scores is \\(27.5\\) runs, read from a display that keeps every score.",
        "misconceptionId": "G7-AVGTYPE:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers choosing a display that keeps every value and shows the median; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:d12-A",
        "description": "Chose a pie chart, median \\(27.5\\) runs",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — The median is right, but a pie chart shows shares of one total, so the scores themselves are lost; a stem-and-leaf diagram keeps every score.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d12-C",
        "description": "Chose a stem-and-leaf diagram, median \\(27\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — The display is right, but only the 4th score was taken; with \\(8\\) scores the median is the mean of the 4th and 5th, \\(27\\) and \\(28\\), which is \\(27.5\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d12-D",
        "description": "Chose an infographic, median \\(31\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — An infographic with one fact hides the other scores, and \\(31\\) is the 6th score in order; the median of the \\(8\\) scores is \\(27.5\\) runs, read from a display that keeps every score.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "A stratified sample has \\(15\\) from Year eight. How many from Year seven? Table: Year six \\(24\\), Year seven \\(36\\), Year eight \\(60\\)",
    "options": [
      {
        "text": "\\(15\\) pupils in the sample",
        "correct": false,
        "feedback": "Chose \\(15\\) pupils in the sample. Gave the Year eight count for Year seven; the sample takes \\(15\\) of the \\(60\\) in Year eight, which is \\(1\\) in \\(4\\), so Year seven gives \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G7-SAMPLE:d13-A"
      },
      {
        "text": "\\(36\\) pupils in the sample",
        "correct": false,
        "feedback": "Chose \\(36\\) pupils in the sample. Used the size of the year as the sample count; only \\(1\\) in \\(4\\) of Year seven is taken, so \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G7-SAMPLE:d13-B"
      },
      {
        "text": "\\(9\\) pupils in the sample",
        "correct": true,
        "feedback": "Correct. The sample takes \\(15\\) of the \\(60\\) in Year eight, which is \\(1\\) in \\(4\\) of each year, so Year seven, with \\(36\\) pupils, gives \\(36 ÷ 4 = 9\\) in the sample."
      },
      {
        "text": "\\(30\\) pupils in the sample",
        "correct": false,
        "feedback": "Chose \\(30\\) pupils in the sample. Gave the whole sample, \\(6 + 9 + 15 = 30\\), for Year seven; Year seven is only one part of it, \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G7-SAMPLE:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers working back to the number from a group in a stratified sample; new at Stage 8.",
    "forward": "Level 4 D13 checks written working on a stratified count.",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d13-A",
        "description": "Chose \\(15\\) pupils in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Gave the Year eight count for Year seven; the sample takes \\(15\\) of the \\(60\\) in Year eight, which is \\(1\\) in \\(4\\), so Year seven gives \\(36 ÷ 4 = 9\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d13-B",
        "description": "Chose \\(36\\) pupils in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Used the size of the year as the sample count; only \\(1\\) in \\(4\\) of Year seven is taken, so \\(36 ÷ 4 = 9\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d13-D",
        "description": "Chose \\(30\\) pupils in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Gave the whole sample, \\(6 + 9 + 15 = 30\\), for Year seven; Year seven is only one part of it, \\(36 ÷ 4 = 9\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "The means are equal. Which group is more consistent, meaning a smaller range? Data A (runs): \\(10\\), \\(24\\), \\(16\\), \\(20\\), \\(14\\), \\(18\\) Data B (runs): \\(14\\), \\(16\\), ☐, \\(15\\), \\(17\\)",
    "options": [
      {
        "text": "A has the smaller range (\\(14\\) runs to \\(26\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with ranges \\(14\\) runs and \\(26\\) runs. Used \\(6\\), the number of values in A, for the total of B \\((6 × 17 = 102)\\), so the blank became \\(40\\); B has \\(5\\) values, so its total is \\(85\\) and the blank is \\(23\\).",
        "misconceptionId": "G7-PROBTOTAL:d14-A"
      },
      {
        "text": "B has the smaller range (\\(9\\) runs to \\(14\\) runs)",
        "correct": true,
        "feedback": "Correct. The total of A is \\(102\\) and \\(102 ÷ 6 = 17\\), so B has total \\(5 × 17 = 85\\) and its blank is \\(85 − 62 = 23\\). The range of A is \\(24 − 10 = 14\\) runs and the range of B is \\(23 − 14 = 9\\) runs, so B is more consistent."
      },
      {
        "text": "A has the smaller range (\\(9\\) runs to \\(14\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with ranges \\(9\\) runs and \\(14\\) runs. Found both ranges but named the wrong group; the smaller range, \\(9\\) runs, belongs to B, not A.",
        "misconceptionId": "G7-AVGTYPE:d14-C"
      },
      {
        "text": "B has the smaller range (\\(3\\) runs to \\(14\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with ranges \\(3\\) runs and \\(14\\) runs. Left the blank out and took the range of the four shown values \\((17 − 14 = 3)\\); the blank is \\(23\\), which stretches the range of B.",
        "misconceptionId": "G7-AVGTYPE:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d14-A",
        "description": "Chose A has the smaller range (\\(14\\) runs to \\(26\\) runs)",
        "rootCause": "Probability Not Put Over All the Outcomes — Used \\(6\\), the number of values in A, for the total of B \\((6 × 17 = 102)\\), so the blank became \\(40\\); B has \\(5\\) values, so its total is \\(85\\) and the blank is \\(23\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d14-C",
        "description": "Chose A has the smaller range (\\(9\\) runs to \\(14\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Found both ranges but named the wrong group; the smaller range, \\(9\\) runs, belongs to B, not A.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d14-D",
        "description": "Chose B has the smaller range (\\(3\\) runs to \\(14\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Left the blank out and took the range of the four shown values \\((17 − 14 = 3)\\); the blank is \\(23\\), which stretches the range of B.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "How many like music? Step 1 totals the known cells. Which step is first wrong? Venn: only art \\(8\\), both \\(5\\), only music ☐, neither \\(4\\), total \\(30\\) Step 1: \\(8 + 5 = 13\\) Step 2: \\(30 − 13 = 17\\) Step 3: \\(17 + 5 = 22\\)",
    "options": [
      {
        "text": "Step 1: \\(8 + 5 = 13\\)",
        "correct": true,
        "feedback": "Correct. Step 1 adds only \\(8 + 5 = 13\\) and leaves out the \\(4\\) who like neither, who are part of the \\(30\\). The known cells are \\(8 + 5 + 4 = 17\\), so only music is \\(30 − 17 = 13\\) and music is \\(13 + 5 = 18\\) pupils."
      },
      {
        "text": "No step is wrong: \\(17 + 5 = 22\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(17 + 5 = 22\\). Checked that each sum and subtraction works, but did not ask what Step 1 adds. The known cells are \\(8 + 5 + 4 = 17\\), because the \\(4\\) who like neither are part of the \\(30\\).",
        "misconceptionId": "G7-STEP:d15-B"
      },
      {
        "text": "Step 3: \\(17 + 5 = 22\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(17 + 5 = 22\\). Blamed the last line because \\(22\\) is bigger than the \\(17\\) before it. Adding the \\(5\\) who like both is the right idea and \\(17 + 5 = 22\\) is correct arithmetic, so the slip is earlier: Step 1 left out the \\(4\\) who like neither.",
        "misconceptionId": "G7-LINEJUDGE:d15-C"
      },
      {
        "text": "Step 2: \\(30 − 13 = 17\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(30 − 13 = 17\\). Thought the \\(4\\) who like neither should be taken away in the subtraction. \\(30 − 13 = 17\\) is correct arithmetic, and the slip is in Step 1, which left the \\(4\\) out of the known cells.",
        "misconceptionId": "G7-OVERLAP:d15-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in a Venn working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d15-B",
        "description": "Chose No step is wrong: \\(17 + 5 = 22\\)",
        "rootCause": "Error Location Misidentified — Checked that each sum and subtraction works, but did not ask what Step 1 adds.",
        "remediation": "The known cells are \\(8 + 5 + 4 = 17\\), because the \\(4\\) who like neither are part of the \\(30\\)."
      },
      {
        "misconceptionId": "G7-LINEJUDGE:d15-C",
        "description": "Chose Step 3: \\(17 + 5 = 22\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the last line because \\(22\\) is bigger than the \\(17\\) before it.",
        "remediation": "Adding the \\(5\\) who like both is the right idea and \\(17 + 5 = 22\\) is correct arithmetic, so the slip is earlier: Step 1 left out the \\(4\\) who like neither."
      },
      {
        "misconceptionId": "G7-OVERLAP:d15-D",
        "description": "Chose Step 2: \\(30 − 13 = 17\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Thought the \\(4\\) who like neither should be taken away in the subtraction.",
        "remediation": "\\(30 − 13 = 17\\) is correct arithmetic, and the slip is in Step 1, which left the \\(4\\) out of the known cells."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "Axis starts at \\(40\\). Ravi: \\(45\\) marks; Anil's bar is \\(3\\) times as tall. Anil's value?",
    "options": [
      {
        "text": "\\(15\\) marks",
        "correct": false,
        "feedback": "Chose \\(15\\) marks. Found the height of Anil's bar above \\(40\\), \\(3 × 5 = 15\\), and did not add the \\(40\\) back; Anil's value is \\(40 + 15 = 55\\) marks.",
        "misconceptionId": "G7-BARREAD:d16-A"
      },
      {
        "text": "\\(135\\) marks",
        "correct": false,
        "feedback": "Chose \\(135\\) marks. Took \\(3\\) times Ravi's whole value, \\(3 × 45 = 135\\), as if the bars began at \\(0\\); the bars begin at \\(40\\), so Ravi's bar shows \\(5\\), Anil's shows \\(15\\), and Anil's value is \\(55\\) marks.",
        "misconceptionId": "G7-BARREAD:d16-B"
      },
      {
        "text": "\\(60\\) marks",
        "correct": false,
        "feedback": "Chose \\(60\\) marks. Added the height of Anil's bar to Ravi's value, \\(45 + 15 = 60\\), instead of to the start of the axis; \\(40 + 15 = 55\\) marks.",
        "misconceptionId": "G7-BARREAD:d16-C"
      },
      {
        "text": "\\(55\\) marks",
        "correct": true,
        "feedback": "Correct. The bars are drawn from \\(40\\), so Ravi's bar shows \\(45 − 40 = 5\\) and Anil's shows \\(3 × 5 = 15\\), and Anil's value is \\(40 + 15 = 55\\) marks."
      }
    ],
    "backward": "No Stage 7 source covers a vertical axis that does not start at \\(0\\); new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d16-A",
        "description": "Chose \\(15\\) marks",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Found the height of Anil's bar above \\(40\\), \\(3 × 5 = 15\\), and did not add the \\(40\\) back; Anil's value is \\(40 + 15 = 55\\) marks.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d16-B",
        "description": "Chose \\(135\\) marks",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took \\(3\\) times Ravi's whole value, \\(3 × 45 = 135\\), as if the bars began at \\(0\\); the bars begin at \\(40\\), so Ravi's bar shows \\(5\\), Anil's shows \\(15\\), and Anil's value is \\(55\\) marks.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d16-C",
        "description": "Chose \\(60\\) marks",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the height of Anil's bar to Ravi's value, \\(45 + 15 = 60\\), instead of to the start of the axis; \\(40 + 15 = 55\\) marks.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "The mean rises by \\(5\\) runs from Data A to Data B. Find the missing value. Data A (runs): \\(22\\), \\(14\\), \\(8\\), \\(11\\), \\(15\\) Data B (runs): \\(22\\), \\(14\\), \\(8\\), \\(11\\), ☐",
    "options": [
      {
        "text": "\\(40\\) runs",
        "correct": true,
        "feedback": "Correct. Data A has total \\(70\\), so its mean is \\(70 ÷ 5 = 14\\) runs; Data B has mean \\(14 + 5 = 19\\) runs, so its total is \\(5 × 19 = 95\\). The known values of Data B add to \\(22 + 14 + 8 + 11 = 55\\), so the missing value is \\(95 − 55 = 40\\) runs."
      },
      {
        "text": "\\(35\\) runs",
        "correct": false,
        "feedback": "Chose \\(35\\) runs. Shared the rise over the \\(4\\) known values \\((4 × 5 = 20)\\) and added it to the value it replaces \\((15 + 20 = 35)\\); the total must rise by \\(5 × 5 = 25\\), so the missing value is \\(15 + 25 = 40\\) runs.",
        "misconceptionId": "G7-MEANCOUNT:d17-B"
      },
      {
        "text": "\\(19\\) runs",
        "correct": false,
        "feedback": "Chose \\(19\\) runs. Found the mean of Data B \\((14 + 5 = 19)\\) and stopped; that mean makes the total \\(5 × 19 = 95\\), so the missing value is \\(95 − 55 = 40\\) runs.",
        "misconceptionId": "G7-AVGTYPE:d17-C"
      },
      {
        "text": "\\(20\\) runs",
        "correct": false,
        "feedback": "Chose \\(20\\) runs. Added the rise in the mean \\((5)\\) to the value it replaces \\((15)\\); the total must rise by \\(5 × 5 = 25\\), so the missing value is \\(15 + 25 = 40\\) runs.",
        "misconceptionId": "G7-AVGTYPE:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers the effect of one changed value on the mean; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEANCOUNT:d17-B",
        "description": "Chose \\(35\\) runs",
        "rootCause": "Mean Shared by the Wrong Count — Shared the rise over the \\(4\\) known values \\((4 × 5 = 20)\\) and added it to the value it replaces \\((15 + 20 = 35)\\); the total must rise by \\(5 × 5 = 25\\), so the missing value is \\(15 + 25 = 40\\) runs.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d17-C",
        "description": "Chose \\(19\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the mean of Data B \\((14 + 5 = 19)\\) and stopped; that mean makes the total \\(5 × 19 = 95\\), so the missing value is \\(95 − 55 = 40\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d17-D",
        "description": "Chose \\(20\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the rise in the mean \\((5)\\) to the value it replaces \\((15)\\); the total must rise by \\(5 × 5 = 25\\), so the missing value is \\(15 + 25 = 40\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "The graph plots game hours and test marks. Which conclusion is justified?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 372\" width=\"348\" height=\"372\" role=\"img\" aria-label=\"A game hours and test marks drawn on a coordinate grid with g from 0 to 10 and m from 0 to 50; one square across is 1 and one square up is 5; 10 points are plotted at (1, 46), (2, 44), (3, 40), (4, 41), (5, 33), (6, 30), (7, 26), (8, 21), (9, 20), (10, 12).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A game hours and test marks drawn on a coordinate grid with g from 0 to 10 and m from 0 to 50; one square across is 1 and one square up is 5; 10 points are plotted at (1, 46), (2, 44), (3, 40), (4, 41), (5, 33), (6, 30), (7, 26), (8, 21), (9, 20), (10, 12).</title>\n<text class=\"caption\" x=\"174.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">game hours and test marks</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"338\" x2=\"326\" y2=\"338\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,338 323,333 323,343\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"348\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"358\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">g</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">m</text>\n<text class=\"xt\" x=\"62\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"origin\" x=\"29\" y=\"353\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"dot\" cx=\"62\" cy=\"80.4\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"90\" cy=\"91.6\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"118\" cy=\"114\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"146\" cy=\"108.4\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"153.2\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"202\" cy=\"170\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"230\" cy=\"192.4\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"258\" cy=\"220.4\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"286\" cy=\"226\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"314\" cy=\"270.8\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "positive relationship: marks rise as game hours rise, not proof of cause",
        "correct": false,
        "feedback": "Chose positive relationship: marks rise as game hours rise, not proof of cause. Turned the pattern round; the dots fall from the upper left to the lower right, so more game hours go with fewer marks.",
        "misconceptionId": "G7-LINEREAD:d18-A"
      },
      {
        "text": "no relationship: marks stay about the same as game hours rise",
        "correct": false,
        "feedback": "Chose no relationship: marks stay about the same as game hours rise. Missed the pattern; the dots fall from \\(46\\) marks at \\(1\\) hour to \\(12\\) marks at \\(10\\) hours, so the marks fall steadily.",
        "misconceptionId": "G7-LINEREAD:d18-B"
      },
      {
        "text": "negative relationship: marks fall as game hours rise, so game hours cause it",
        "correct": false,
        "feedback": "Chose negative relationship: marks fall as game hours rise, so game hours cause it. Read the pattern correctly but claimed that the game hours cause the lower marks; a scatter graph shows that two things go together, not that one makes the other happen.",
        "misconceptionId": "G7-REPCHOICE:d18-C"
      },
      {
        "text": "negative relationship: marks fall as game hours rise, not proof of cause",
        "correct": true,
        "feedback": "Correct. The dots fall from \\(46\\) marks at \\(1\\) hour to \\(12\\) marks at \\(10\\) hours, a fall of \\(34\\) marks over \\(9\\) hours, about \\(4\\) marks for each extra hour; the graph shows the two go together but cannot show that one causes the other."
      }
    ],
    "backward": "No Stage 7 source covers a conclusion from a scatter graph and its limit; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEREAD:d18-A",
        "description": "Chose positive relationship: marks rise as game hours rise, not proof of cause",
        "rootCause": "Line Graph Point or Change Misread — Turned the pattern round; the dots fall from the upper left to the lower right, so more game hours go with fewer marks.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:d18-B",
        "description": "Chose no relationship: marks stay about the same as game hours rise",
        "rootCause": "Line Graph Point or Change Misread — Missed the pattern; the dots fall from \\(46\\) marks at \\(1\\) hour to \\(12\\) marks at \\(10\\) hours, so the marks fall steadily.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-REPCHOICE:d18-C",
        "description": "Chose negative relationship: marks fall as game hours rise, so game hours cause it",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — Read the pattern correctly but claimed that the game hours cause the lower marks; a scatter graph shows that two things go together, not that one makes the other happen.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "Which sample gives the most reliable view of the whole school?",
    "options": [
      {
        "text": "\\(25\\) pupils drawn by lottery from the register",
        "correct": false,
        "feedback": "Chose \\(25\\) pupils drawn by lottery from the register. The lottery is fair, but \\(25\\) pupils is a small sample that chance can change a lot; \\(200\\) drawn the same way are more reliable.",
        "misconceptionId": "G7-SAMPLE:d19-A"
      },
      {
        "text": "\\(200\\) pupils drawn by lottery from the register",
        "correct": true,
        "feedback": "Correct. Every pupil has an equal chance in the draw, so nobody is left out, and \\(200\\) pupils make chance matter less than \\(25\\) would."
      },
      {
        "text": "\\(400\\) pupils from the football club only",
        "correct": false,
        "feedback": "Chose \\(400\\) pupils from the football club only. The sample is large, but it holds one kind of pupil only, so it leaves others out; a larger size does not remove that bias.",
        "misconceptionId": "G7-SAMPLE:d19-C"
      },
      {
        "text": "\\(250\\) pupils who stay behind for the school fair",
        "correct": false,
        "feedback": "Chose \\(250\\) pupils who stay behind for the school fair. The size is larger than the lottery sample, but only pupils who stay behind are asked, so others are left out and the sample is biased.",
        "misconceptionId": "G7-SAMPLE:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers judging a sample by its size and its bias; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d19-A",
        "description": "Chose \\(25\\) pupils drawn by lottery from the register",
        "rootCause": "Biased or Too-Small Sample Trusted — The lottery is fair, but \\(25\\) pupils is a small sample that chance can change a lot; \\(200\\) drawn the same way are more reliable.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d19-C",
        "description": "Chose \\(400\\) pupils from the football club only",
        "rootCause": "Biased or Too-Small Sample Trusted — The sample is large, but it holds one kind of pupil only, so it leaves others out; a larger size does not remove that bias.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d19-D",
        "description": "Chose \\(250\\) pupils who stay behind for the school fair",
        "rootCause": "Biased or Too-Small Sample Trusted — The size is larger than the lottery sample, but only pupils who stay behind are asked, so others are left out and the sample is biased.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which team has the greater mean?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 483 414\" width=\"483\" height=\"414\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Runs in six games”, showing runs for Game one, Game two, Game three, Game four, Game five and Game six, with two bars for each: Hawks and Eagles; one square is 2 runs and the axis is numbered every 2 from 0 to 28; Hawks: Game one 12, Game two 26, Game three 6, Game four 20, Game five 24, Game six 8; Eagles: Game one 21, Game two 3, Game three 17, Game four 8, Game five 22, Game six 19.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Runs in six games”, showing runs for Game one, Game two, Game three, Game four, Game five and Game six, with two bars for each: Hawks and Eagles; one square is 2 runs and the axis is numbered every 2 from 0 to 28; Hawks: Game one 12, Game two 26, Game three 6, Game four 20, Game five 24, Game six 8; Eagles: Game one 21, Game two 3, Game three 17, Game four 8, Game five 22, Game six 19.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"483\" height=\"414\" fill=\"#ffffff\"/>\n<defs><pattern id=\"cheda46f55-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"241.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs in six games</text>\n<rect class=\"swatch\" data-series=\"Hawks\" x=\"171.52\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"191.52\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Hawks\" fill=\"#1f2937\">Hawks</text>\n<rect class=\"swatch\" data-series=\"Eagles\" x=\"246.72\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#cheda46f55-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"266.72\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Eagles\" fill=\"#1f2937\">Eagles</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"368\" x2=\"468.88\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"468.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"468.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"468.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"468.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"468.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"468.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"468.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"468.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"468.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"468.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"468.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"468.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"468.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"468.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n<text class=\"tick\" x=\"30.88\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game one\" fill=\"#1f2937\">Game</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game one\" fill=\"#1f2937\">one</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game two\" fill=\"#1f2937\">Game</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game two\" fill=\"#1f2937\">two</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game three\" fill=\"#1f2937\">Game</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game three\" fill=\"#1f2937\">three</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game four\" fill=\"#1f2937\">Game</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game four\" fill=\"#1f2937\">four</text>\n<text class=\"cat-label\" x=\"360.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game five\" fill=\"#1f2937\">Game</text>\n<text class=\"cat-label\" x=\"360.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game five\" fill=\"#1f2937\">five</text>\n<text class=\"cat-label\" x=\"432.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game six\" fill=\"#1f2937\">Game</text>\n<text class=\"cat-label\" x=\"432.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Game six\" fill=\"#1f2937\">six</text>\n<rect class=\"bar\" data-cat=\"Game one\" data-series=\"Hawks\" x=\"48.88\" y=\"248\" width=\"24\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game one\" data-series=\"Eagles\" x=\"72.88\" y=\"158\" width=\"24\" height=\"210\" fill=\"url(#cheda46f55-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game two\" data-series=\"Hawks\" x=\"120.88\" y=\"108\" width=\"24\" height=\"260\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game two\" data-series=\"Eagles\" x=\"144.88\" y=\"338\" width=\"24\" height=\"30\" fill=\"url(#cheda46f55-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game three\" data-series=\"Hawks\" x=\"192.88\" y=\"308\" width=\"24\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game three\" data-series=\"Eagles\" x=\"216.88\" y=\"198\" width=\"24\" height=\"170\" fill=\"url(#cheda46f55-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game four\" data-series=\"Hawks\" x=\"264.88\" y=\"168\" width=\"24\" height=\"200\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game four\" data-series=\"Eagles\" x=\"288.88\" y=\"288\" width=\"24\" height=\"80\" fill=\"url(#cheda46f55-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game five\" data-series=\"Hawks\" x=\"336.88\" y=\"128\" width=\"24\" height=\"240\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game five\" data-series=\"Eagles\" x=\"360.88\" y=\"148\" width=\"24\" height=\"220\" fill=\"url(#cheda46f55-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game six\" data-series=\"Hawks\" x=\"408.88\" y=\"288\" width=\"24\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Game six\" data-series=\"Eagles\" x=\"432.88\" y=\"178\" width=\"24\" height=\"190\" fill=\"url(#cheda46f55-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"368\" x2=\"468.88\" y2=\"368\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"368\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Eagles have the greater mean (\\(18\\) runs to \\(16\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with values \\(18\\) runs and \\(16\\) runs. Compared the medians (Eagles \\(18\\), Hawks \\(16\\)); the question asks for the means, and the six bars of each team must be added.",
        "misconceptionId": "G7-WRONGQ:d20-A"
      },
      {
        "text": "Hawks have the greater mean (\\(26\\) runs to \\(22\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with values \\(26\\) runs and \\(22\\) runs. Compared the tallest bars; the mean uses every bar, \\(96 ÷ 6 = 16\\) runs for Hawks and \\(90 ÷ 6 = 15\\) runs for Eagles.",
        "misconceptionId": "G7-BARREAD:d20-B"
      },
      {
        "text": "Hawks have the greater mean (\\(16\\) runs to \\(15\\) runs)",
        "correct": true,
        "feedback": "Correct. The Hawks bars total \\(12 + 26 + 6 + 20 + 24 + 8 = 96\\) and \\(96 ÷ 6 = 16\\) runs; the Eagles bars total \\(21 + 3 + 17 + 8 + 22 + 19 = 90\\) and \\(90 ÷ 6 = 15\\) runs, so Hawks are greater even though the Eagles have the greater median."
      },
      {
        "text": "Eagles have the greater mean (\\(19\\) runs to \\(8\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with values \\(19\\) runs and \\(8\\) runs. Compared the last game only (Eagles \\(19\\), Hawks \\(8\\)); the mean uses all six games.",
        "misconceptionId": "G7-AVGTYPE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d20-A",
        "description": "Chose Eagles have the greater mean (\\(18\\) runs to \\(16\\) runs)",
        "rootCause": "Wrong Value Reported — Compared the medians (Eagles \\(18\\), Hawks \\(16\\)); the question asks for the means, and the six bars of each team must be added.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-BARREAD:d20-B",
        "description": "Chose Hawks have the greater mean (\\(26\\) runs to \\(22\\) runs)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Compared the tallest bars; the mean uses every bar, \\(96 ÷ 6 = 16\\) runs for Hawks and \\(90 ÷ 6 = 15\\) runs for Eagles.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d20-D",
        "description": "Chose Eagles have the greater mean (\\(19\\) runs to \\(8\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the last game only (Eagles \\(19\\), Hawks \\(8\\)); the mean uses all six games.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "All \\(78\\) students chose one sport. How many more chose kabaddi than cricket?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 195 420\" width=\"195\" height=\"420\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Sport chosen”, showing students for Cricket and Kabaddi, with two bars for each: Boys and Girls; one square is 2 students and the axis is numbered every 2 from 0 to 30; Boys: Cricket 18, Kabaddi 24; Girls: Cricket 8; the Girls bar for Kabaddi is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Sport chosen”, showing students for Cricket and Kabaddi, with two bars for each: Boys and Girls; one square is 2 students and the axis is numbered every 2 from 0 to 30; Boys: Cricket 18, Kabaddi 24; Girls: Cricket 8; the Girls bar for Kabaddi is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"195\" height=\"420\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch14865b39-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"97.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Sport chosen</text>\n<rect class=\"swatch\" data-series=\"Boys\" x=\"34.96\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"54.96\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Boys\" fill=\"#1f2937\">Boys</text>\n<rect class=\"swatch\" data-series=\"Girls\" x=\"102.72\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch14865b39-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"122.72\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Girls\" fill=\"#1f2937\">Girls</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"388\" x2=\"180.88\" y2=\"388\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"368\" x2=\"180.88\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"180.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"180.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"180.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"180.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"180.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"180.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"180.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"180.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"180.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"180.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"180.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"180.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"180.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"180.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">students</text>\n<text class=\"tick\" x=\"30.88\" y=\"392\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Cricket\" fill=\"#1f2937\">Cricket</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Kabaddi\" fill=\"#1f2937\">Kabaddi</text>\n<rect class=\"bar\" data-cat=\"Cricket\" data-series=\"Boys\" x=\"48.88\" y=\"208\" width=\"24\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Cricket\" data-series=\"Girls\" x=\"72.88\" y=\"308\" width=\"24\" height=\"80\" fill=\"url(#ch14865b39-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kabaddi\" data-series=\"Boys\" x=\"120.88\" y=\"148\" width=\"24\" height=\"240\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kabaddi\" data-series=\"Girls\" x=\"144.88\" y=\"108\" width=\"24\" height=\"280\" fill=\"url(#ch14865b39-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"388\" x2=\"180.88\" y2=\"388\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"388\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(52\\) students",
        "correct": false,
        "feedback": "Chose \\(52\\) students. Found how many chose kabaddi, \\(78 − 18 − 8 = 52\\), and stopped. Cricket has \\(18 + 8 = 26\\) students, so kabaddi has \\(52 − 26 = 26\\) students more.",
        "misconceptionId": "G7-OTHER:d21-A"
      },
      {
        "text": "\\(26\\) students",
        "correct": true,
        "feedback": "Correct. The cricket bars are \\(18\\) and \\(8\\), which is \\(26\\) students, so kabaddi is the rest of the \\(78\\): \\(78 − 26 = 52\\) students. Kabaddi has \\(52 − 26 = 26\\) students more."
      },
      {
        "text": "\\(20\\) students",
        "correct": false,
        "feedback": "Chose \\(20\\) students. Compared the girls' bars only, \\(28 − 8 = 20\\), and read one series. Both series count: kabaddi is \\(24 + 28 = 52\\) and cricket is \\(18 + 8 = 26\\), so \\(52 − 26 = 26\\) students.",
        "misconceptionId": "G7-COMPARE:d21-C"
      },
      {
        "text": "\\(6\\) students",
        "correct": false,
        "feedback": "Chose \\(6\\) students. Compared the boys' bars only, \\(24 − 18 = 6\\), and read one series. Both series count: \\(52 − 26 = 26\\) students.",
        "misconceptionId": "G7-COMPARE:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing cell found from the totals of a two-way chart; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d21-A",
        "description": "Chose \\(52\\) students",
        "rootCause": "Not Yet Grouped (Grade 7) — Found how many chose kabaddi, \\(78 − 18 − 8 = 52\\), and stopped.",
        "remediation": "Cricket has \\(18 + 8 = 26\\) students, so kabaddi has \\(52 − 26 = 26\\) students more."
      },
      {
        "misconceptionId": "G7-COMPARE:d21-C",
        "description": "Chose \\(20\\) students",
        "rootCause": "Values Not Actually Compared — Compared the girls' bars only, \\(28 − 8 = 20\\), and read one series.",
        "remediation": "Both series count: kabaddi is \\(24 + 28 = 52\\) and cricket is \\(18 + 8 = 26\\), so \\(52 − 26 = 26\\) students."
      },
      {
        "misconceptionId": "G7-COMPARE:d21-D",
        "description": "Chose \\(6\\) students",
        "rootCause": "Values Not Actually Compared — Compared the boys' bars only, \\(24 − 18 = 6\\), and read one series.",
        "remediation": "Both series count: \\(52 − 26 = 26\\) students."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many more pupils chose tea than milk?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 324 328\" width=\"324\" height=\"328\" role=\"img\" aria-label=\"A pie chart titled “Drinks we chose” of 72 pupils, with sectors for tea, juice, lassi and milk, drawn clockwise from the top in that order; angles: tea 140°, juice 80°, lassi 65°; the sector for milk is labelled with its name only, for its angle to be read or worked out.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Drinks we chose” of 72 pupils, with sectors for tea, juice, lassi and milk, drawn clockwise from the top in that order; angles: tea 140°, juice 80°, lassi 65°; the sector for milk is labelled with its name only, for its angle to be read or worked out.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"324\" height=\"328\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch41c21c08-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch41c21c08-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"161.84\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Drinks we chose</text>\n<text class=\"of\" x=\"161.84\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">72 pupils in all</text>\n<path class=\"sector\" data-cat=\"tea\" d=\"M 170.75 174.25 L 170.75 64.25 A 110 110 0 0 1 241.45 258.52 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"juice\" d=\"M 170.75 174.25 L 241.45 258.52 A 110 110 0 0 1 100.04 258.52 Z\" fill=\"url(#ch41c21c08-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"lassi\" d=\"M 170.75 174.25 L 100.04 258.52 A 110 110 0 0 1 64.49 145.78 Z\" fill=\"url(#ch41c21c08-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"milk\" d=\"M 170.75 174.25 L 64.49 145.78 A 110 110 0 0 1 170.75 64.25 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"283.51\" y=\"129.21\" font-size=\"13\" text-anchor=\"start\" data-cat=\"tea\" fill=\"#1f2937\">tea</text>\n<text class=\"angle\" x=\"234.83\" y=\"155.43\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"tea\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">140°</text>\n<text class=\"cat-label\" x=\"170.75\" y=\"308.25\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"juice\" fill=\"#1f2937\">juice</text>\n<text class=\"angle\" x=\"170.75\" y=\"246.95\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"juice\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">80°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"224.34\" font-size=\"13\" text-anchor=\"end\" data-cat=\"lassi\" fill=\"#1f2937\">lassi</text>\n<text class=\"angle\" x=\"105.7\" y=\"199.26\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"lassi\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">65°</text>\n<text class=\"cat-label\" x=\"97.69\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"milk\" fill=\"#1f2937\">milk</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(13\\) pupils",
        "correct": true,
        "feedback": "Correct. The three angles that show add to \\(140 + 80 + 65 = 285\\), so milk is \\(360 − 285 = 75\\)°; tea is \\(140 ÷ 360 × 72 = 28\\) pupils, milk is \\(75 ÷ 360 × 72 = 15\\) pupils, and \\(28 − 15 = 13\\) pupils."
      },
      {
        "text": "\\(28\\) pupils",
        "correct": false,
        "feedback": "Chose \\(28\\) pupils. Found the tea count, \\(140 ÷ 360 × 72 = 28\\), and stopped; milk is \\(15\\) pupils, and \\(28 − 15 = 13\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:d22-B"
      },
      {
        "text": "\\(43\\) pupils",
        "correct": false,
        "feedback": "Chose \\(43\\) pupils. Added the tea and milk counts, \\(28 + 15 = 43\\), instead of finding the difference; \\(28 − 15 = 13\\) pupils.",
        "misconceptionId": "G7-WRONGOP:d22-C"
      },
      {
        "text": "\\(12\\) pupils",
        "correct": false,
        "feedback": "Chose \\(12\\) pupils. Compared tea with the juice sector, which is drawn beside it, \\(28 − 16 = 12\\); tea is \\(140 ÷ 360 × 72 = 28\\) pupils, milk is \\(75 ÷ 360 × 72 = 15\\) pupils, and \\(28 − 15 = 13\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:d22-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:d22-B",
        "description": "Chose \\(28\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the tea count, \\(140 ÷ 360 × 72 = 28\\), and stopped; milk is \\(15\\) pupils, and \\(28 − 15 = 13\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-WRONGOP:d22-C",
        "description": "Chose \\(43\\) pupils",
        "rootCause": "Wrong Operation Substituted — Added the tea and milk counts, \\(28 + 15 = 43\\), instead of finding the difference; \\(28 − 15 = 13\\) pupils.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d22-D",
        "description": "Chose \\(12\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Compared tea with the juice sector, which is drawn beside it, \\(28 − 16 = 12\\); tea is \\(140 ÷ 360 × 72 = 28\\) pupils, milk is \\(75 ÷ 360 × 72 = 15\\) pupils, and \\(28 − 15 = 13\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "The mean is \\(23\\) books. Which average best shows the typical value, and what is it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 331 236\" width=\"331\" height=\"236\" role=\"img\" aria-label=\"A vertical bar chart titled “Library books”, showing books for Imran, Jaya, Kiran, Lata and Manoj; one square is 10 books and the axis is numbered every 10 from 0 to 70; values: Imran 20, Jaya 10, Kiran 60, Manoj 10; the bar for Lata is drawn 1 and a half squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Library books”, showing books for Imran, Jaya, Kiran, Lata and Manoj; one square is 10 books and the axis is numbered every 10 from 0 to 70; values: Imran 20, Jaya 10, Kiran 60, Manoj 10; the bar for Lata is drawn 1 and a half squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"331\" height=\"236\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"165.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Library books</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"316.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"316.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"316.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"316.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"316.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"316.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"316.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"316.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">books</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Imran\" fill=\"#1f2937\">Imran</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Jaya\" fill=\"#1f2937\">Jaya</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Kiran\" fill=\"#1f2937\">Kiran</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Lata\" fill=\"#1f2937\">Lata</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Manoj\" fill=\"#1f2937\">Manoj</text>\n<rect class=\"bar\" data-cat=\"Imran\" x=\"48.88\" y=\"164\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Jaya\" x=\"104.88\" y=\"184\" width=\"32\" height=\"20\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kiran\" x=\"160.88\" y=\"84\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Lata\" x=\"216.88\" y=\"174\" width=\"32\" height=\"30\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Manoj\" x=\"272.88\" y=\"184\" width=\"32\" height=\"20\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"204\" x2=\"316.88\" y2=\"204\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"204\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "mode, \\(10\\) books: it is the value of the two bars that match, more than any other",
        "correct": false,
        "feedback": "Chose mode, \\(10\\) books. The mode, \\(10\\), appears only twice and ignores the sizes of the other bars; the median, \\(15\\) books, uses the order of every bar and is not pulled by the outlier.",
        "misconceptionId": "G7-BARREAD:d23-A"
      },
      {
        "text": "mean, \\(23\\) books: it adds every bar, including the tallest, into one share",
        "correct": false,
        "feedback": "Chose mean, \\(23\\) books. The mean does use every value, but the outlier drags it to \\(23\\) books, higher than four of the five bars; the median, \\(15\\) books, is not moved by it.",
        "misconceptionId": "G7-AVGTYPE:d23-B"
      },
      {
        "text": "median, \\(15\\) books: the tallest bar pulls the mean up but not the median",
        "correct": true,
        "feedback": "Correct. The five bars add to \\(5 × 23 = 115\\) books and the known bars add to \\(20 + 10 + 60 + 10 = 100\\), so the hidden bar is \\(115 − 100 = 15\\) books. Sorted, the values are \\(10\\), \\(10\\), \\(15\\), \\(20\\), \\(60\\), so the median is \\(15\\) books; the outlier \\(60\\) pulls the mean up to \\(23\\) books but does not move the median."
      },
      {
        "text": "median, \\(20\\) books: it is the middle bar of the five once they are sorted",
        "correct": false,
        "feedback": "Chose median, \\(20\\) books. Left the \\(20\\) out of the known total (\\(10 + 60 + 10 = 80\\), then \\(115 − 80 = 35\\) for the hidden bar); the known bars add to \\(100\\), so the hidden bar is \\(15\\) books and the median of \\(10\\), \\(10\\), \\(15\\), \\(20\\), \\(60\\) is \\(15\\) books.",
        "misconceptionId": "G7-BARREAD:d23-D"
      }
    ],
    "backward": "No Stage 7 source covers choosing the best average for data with an outlier; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d23-A",
        "description": "Chose mode, \\(10\\) books: it is the value of the two bars that match, more than any other",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — \\(10\\) books.",
        "remediation": "The mode, \\(10\\), appears only twice and ignores the sizes of the other bars; the median, \\(15\\) books, uses the order of every bar and is not pulled by the outlier."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d23-B",
        "description": "Chose mean, \\(23\\) books: it adds every bar, including the tallest, into one share",
        "rootCause": "Mean, Median, Mode and Range Confused — \\(23\\) books.",
        "remediation": "The mean does use every value, but the outlier drags it to \\(23\\) books, higher than four of the five bars; the median, \\(15\\) books, is not moved by it."
      },
      {
        "misconceptionId": "G7-BARREAD:d23-D",
        "description": "Chose median, \\(20\\) books: it is the middle bar of the five once they are sorted",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — \\(20\\) books.",
        "remediation": "Left the \\(20\\) out of the known total (\\(10 + 60 + 10 = 80\\), then \\(115 − 80 = 35\\) for the hidden bar); the known bars add to \\(100\\), so the hidden bar is \\(15\\) books and the median of \\(10\\), \\(10\\), \\(15\\), \\(20\\), \\(60\\) is \\(15\\) books."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the change from the end of the greatest rise to day \\(6\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289 652\" width=\"289\" height=\"652\" role=\"img\" aria-label=\"A river depth graph drawn on a coordinate grid with d from 0 to 6 and c from 0 to 40; one square across is 1 day and one square up is 2 cm; a graph is drawn in straight sections through (0, 10), (1, 12), (2, 28), (3, 22), (4, 26), (5, 30), (6, 36).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A river depth graph drawn on a coordinate grid with d from 0 to 6 and c from 0 to 40; one square across is 1 day and one square up is 2 cm; a graph is drawn in straight sections through (0, 10), (1, 12), (2, 28), (3, 22), (4, 26), (5, 30), (6, 36).</title>\n<text class=\"caption\" x=\"144.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">river depth graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"202\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"202\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"202\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"202\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"202\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"214\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,618 211,613 211,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">c (cm)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,478 62,450 90,226 118,310 146,254 174,198 202,114\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"478\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"450\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"310\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"254\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Gave the greatest rise itself, from \\(12\\) cm to \\(28\\) cm; the question asks for the change after that rise ends, from \\(28\\) cm to \\(36\\) cm, which is \\(8\\) cm.",
        "misconceptionId": "G7-WRONGQ:d24-A"
      },
      {
        "text": "\\(24\\) cm",
        "correct": false,
        "feedback": "Chose \\(24\\) cm. Started from the beginning of the greatest rise, \\(12\\) cm, in place of its end; \\(36 − 12 = 24\\), but the rise ends at \\(28\\) cm, so the change is \\(36 − 28 = 8\\) cm.",
        "misconceptionId": "G7-LINEREAD:d24-B"
      },
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Found the change over the whole graph, \\(36 − 10 = 26\\); the question starts at the end of the greatest rise, \\(28\\) cm, so the change is \\(36 − 28 = 8\\) cm.",
        "misconceptionId": "G7-LINEREAD:d24-C"
      },
      {
        "text": "\\(8\\) cm",
        "correct": true,
        "feedback": "Correct. The rises are \\(2\\) cm, \\(16\\) cm, then a fall, then \\(4\\) cm, \\(4\\) cm and \\(6\\) cm; the greatest rise ends at \\(28\\) cm on day \\(2\\). From \\(28\\) cm to \\(36\\) cm on day \\(6\\) is \\(36 − 28 = 8\\) cm."
      }
    ],
    "backward": "No Stage 7 source covers the change from the end of the greatest rise on a line graph; new at Stage 8.",
    "forward": "Level 4 D18 finds the difference between the start of the greatest rise and the end of the greatest fall.",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d24-A",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Wrong Value Reported — Gave the greatest rise itself, from \\(12\\) cm to \\(28\\) cm; the question asks for the change after that rise ends, from \\(28\\) cm to \\(36\\) cm, which is \\(8\\) cm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-LINEREAD:d24-B",
        "description": "Chose \\(24\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Started from the beginning of the greatest rise, \\(12\\) cm, in place of its end; \\(36 − 12 = 24\\), but the rise ends at \\(28\\) cm, so the change is \\(36 − 28 = 8\\) cm.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:d24-C",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Found the change over the whole graph, \\(36 − 10 = 26\\); the question starts at the end of the greatest rise, \\(28\\) cm, so the change is \\(36 − 28 = 8\\) cm.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "Which sample gives the most reliable view of the whole village?",
    "options": [
      {
        "text": "\\(280\\) men drawn by lottery from the list of men",
        "correct": false,
        "feedback": "Chose \\(280\\) men drawn by lottery from the list of men. The draw is fair and the size is similar, but the women have no chance of being chosen, so the sample leaves out half the village.",
        "misconceptionId": "G7-SAMPLE:r1-A"
      },
      {
        "text": "\\(40\\) villagers drawn by lottery from the village register of every villager",
        "correct": false,
        "feedback": "Chose \\(40\\) villagers drawn by lottery from the village register of every villager. The draw is fair, but \\(40\\) villagers is a small sample that chance can change a lot; \\(300\\) drawn the same way are more reliable.",
        "misconceptionId": "G7-SAMPLE:r1-B"
      },
      {
        "text": "\\(320\\) people picked by the headman from his friends",
        "correct": false,
        "feedback": "Chose \\(320\\) people picked by the headman from his friends. The size is larger, but friends are one kind of person picked by one man, so the sample is biased.",
        "misconceptionId": "G7-SAMPLE:r1-C"
      },
      {
        "text": "\\(300\\) villagers drawn by lottery from the village register of every villager",
        "correct": true,
        "feedback": "Correct. Every villager has an equal chance in the draw, so nobody is left out, and \\(300\\) villagers make chance matter less than \\(40\\) would."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a sample by its size and its bias.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:r1-A",
        "description": "Chose \\(280\\) men drawn by lottery from the list of men",
        "rootCause": "Biased or Too-Small Sample Trusted — The draw is fair and the size is similar, but the women have no chance of being chosen, so the sample leaves out half the village.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:r1-B",
        "description": "Chose \\(40\\) villagers drawn by lottery from the village register of every villager",
        "rootCause": "Biased or Too-Small Sample Trusted — The draw is fair, but \\(40\\) villagers is a small sample that chance can change a lot; \\(300\\) drawn the same way are more reliable.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:r1-C",
        "description": "Chose \\(320\\) people picked by the headman from his friends",
        "rootCause": "Biased or Too-Small Sample Trusted — The size is larger, but friends are one kind of person picked by one man, so the sample is biased.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which side has the greater mean?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 483 434\" width=\"483\" height=\"434\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Points scored”, showing points for Round one, Round two, Round three, Round four, Round five and Round six, with two bars for each: Tigers and Lions; one square is 2 points and the axis is numbered every 2 from 0 to 30; Tigers: Round one 8, Round two 28, Round three 14, Round four 24, Round five 10, Round six 24; Lions: Round one 4, Round two 12, Round three 20, Round four 22, Round five 24, Round six 20.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Points scored”, showing points for Round one, Round two, Round three, Round four, Round five and Round six, with two bars for each: Tigers and Lions; one square is 2 points and the axis is numbered every 2 from 0 to 30; Tigers: Round one 8, Round two 28, Round three 14, Round four 24, Round five 10, Round six 24; Lions: Round one 4, Round two 12, Round three 20, Round four 22, Round five 24, Round six 20.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"483\" height=\"434\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch73f35b77-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"241.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Points scored</text>\n<rect class=\"swatch\" data-series=\"Tigers\" x=\"171.52\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"191.52\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Tigers\" fill=\"#1f2937\">Tigers</text>\n<rect class=\"swatch\" data-series=\"Lions\" x=\"254.16\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch73f35b77-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"274.16\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Lions\" fill=\"#1f2937\">Lions</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"388\" x2=\"468.88\" y2=\"388\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"368\" x2=\"468.88\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"468.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"468.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"468.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"468.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"468.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"468.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"468.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"468.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"468.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"468.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"468.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"468.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"468.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"468.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">points</text>\n<text class=\"tick\" x=\"30.88\" y=\"392\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round one\" fill=\"#1f2937\">Round</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"418\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round one\" fill=\"#1f2937\">one</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round two\" fill=\"#1f2937\">Round</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"418\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round two\" fill=\"#1f2937\">two</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round three\" fill=\"#1f2937\">Round</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"418\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round three\" fill=\"#1f2937\">three</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round four\" fill=\"#1f2937\">Round</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"418\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round four\" fill=\"#1f2937\">four</text>\n<text class=\"cat-label\" x=\"360.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round five\" fill=\"#1f2937\">Round</text>\n<text class=\"cat-label\" x=\"360.88\" y=\"418\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round five\" fill=\"#1f2937\">five</text>\n<text class=\"cat-label\" x=\"432.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round six\" fill=\"#1f2937\">Round</text>\n<text class=\"cat-label\" x=\"432.88\" y=\"418\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Round six\" fill=\"#1f2937\">six</text>\n<rect class=\"bar\" data-cat=\"Round one\" data-series=\"Tigers\" x=\"48.88\" y=\"308\" width=\"24\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round one\" data-series=\"Lions\" x=\"72.88\" y=\"348\" width=\"24\" height=\"40\" fill=\"url(#ch73f35b77-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round two\" data-series=\"Tigers\" x=\"120.88\" y=\"108\" width=\"24\" height=\"280\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round two\" data-series=\"Lions\" x=\"144.88\" y=\"268\" width=\"24\" height=\"120\" fill=\"url(#ch73f35b77-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round three\" data-series=\"Tigers\" x=\"192.88\" y=\"248\" width=\"24\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round three\" data-series=\"Lions\" x=\"216.88\" y=\"188\" width=\"24\" height=\"200\" fill=\"url(#ch73f35b77-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round four\" data-series=\"Tigers\" x=\"264.88\" y=\"148\" width=\"24\" height=\"240\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round four\" data-series=\"Lions\" x=\"288.88\" y=\"168\" width=\"24\" height=\"220\" fill=\"url(#ch73f35b77-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round five\" data-series=\"Tigers\" x=\"336.88\" y=\"288\" width=\"24\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round five\" data-series=\"Lions\" x=\"360.88\" y=\"148\" width=\"24\" height=\"240\" fill=\"url(#ch73f35b77-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round six\" data-series=\"Tigers\" x=\"408.88\" y=\"148\" width=\"24\" height=\"240\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Round six\" data-series=\"Lions\" x=\"432.88\" y=\"188\" width=\"24\" height=\"200\" fill=\"url(#ch73f35b77-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"388\" x2=\"468.88\" y2=\"388\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"388\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Lions have the greater mean (\\(20\\) points to \\(19\\) points)",
        "correct": false,
        "feedback": "Chose the answer with values \\(20\\) points and \\(19\\) points. Compared the medians (Lions \\(20\\), Tigers \\(19\\)); the question asks for the means, so every bar is added.",
        "misconceptionId": "G7-WRONGQ:r2-A"
      },
      {
        "text": "Tigers have the greater mean (\\(18\\) points to \\(17\\) points)",
        "correct": true,
        "feedback": "Correct. The Tigers bars total \\(8 + 28 + 14 + 24 + 10 + 24 = 108\\) and \\(108 ÷ 6 = 18\\) points; the Lions bars total \\(4 + 12 + 20 + 22 + 24 + 20 = 102\\) and \\(102 ÷ 6 = 17\\) points, so Tigers are greater."
      },
      {
        "text": "Lions have the greater mean (\\(18\\) points to \\(17\\) points)",
        "correct": false,
        "feedback": "Chose the answer with means \\(18\\) points and \\(17\\) points. Found both means but named the wrong side; the Tigers total \\(108\\) and \\(108 ÷ 6 = 18\\), more than \\(102 ÷ 6 = 17\\) for the Lions.",
        "misconceptionId": "G7-OVERLAP:r2-C"
      },
      {
        "text": "Tigers have the greater mean (\\(24\\) points to \\(20\\) points)",
        "correct": false,
        "feedback": "Chose the answer with values \\(24\\) points and \\(20\\) points. Gave the most common value of each side (\\(24\\) and \\(20\\)) instead of the mean, which uses every bar.",
        "misconceptionId": "G7-BARREAD:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two distributions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r2-A",
        "description": "Chose Lions have the greater mean (\\(20\\) points to \\(19\\) points)",
        "rootCause": "Wrong Value Reported — Compared the medians (Lions \\(20\\), Tigers \\(19\\)); the question asks for the means, so every bar is added.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-OVERLAP:r2-C",
        "description": "Chose Lions have the greater mean (\\(18\\) points to \\(17\\) points)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found both means but named the wrong side; the Tigers total \\(108\\) and \\(108 ÷ 6 = 18\\), more than \\(102 ÷ 6 = 17\\) for the Lions.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-BARREAD:r2-D",
        "description": "Chose Tigers have the greater mean (\\(24\\) points to \\(20\\) points)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave the most common value of each side (\\(24\\) and \\(20\\)) instead of the mean, which uses every bar.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "A stall sold \\(74\\) fruits in all. How many more were mangoes than apples?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 209 360\" width=\"209\" height=\"360\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Fruit sold”, showing fruits for Apples and Mangoes, with two bars for each: Morning and Evening; one square is 2 fruits and the axis is numbered every 2 from 0 to 24; Morning: Apples 20, Mangoes 22; Evening: Apples 14; the Evening bar for Mangoes is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Fruit sold”, showing fruits for Apples and Mangoes, with two bars for each: Morning and Evening; one square is 2 fruits and the axis is numbered every 2 from 0 to 24; Morning: Apples 20, Mangoes 22; Evening: Apples 14; the Evening bar for Mangoes is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"209\" height=\"360\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch0f0c9419-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"104.08\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Fruit sold</text>\n<rect class=\"swatch\" data-series=\"Morning\" x=\"23\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"43\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Morning\" fill=\"#1f2937\">Morning</text>\n<rect class=\"swatch\" data-series=\"Evening\" x=\"113.08\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch0f0c9419-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"133.08\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Evening\" fill=\"#1f2937\">Evening</text>\n<line class=\"grid\" x1=\"43.52\" y1=\"328\" x2=\"187.52\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"308\" x2=\"187.52\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"288\" x2=\"187.52\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"268\" x2=\"187.52\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"248\" x2=\"187.52\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"228\" x2=\"187.52\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"208\" x2=\"187.52\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"188\" x2=\"187.52\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"168\" x2=\"187.52\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"148\" x2=\"187.52\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"128\" x2=\"187.52\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"108\" x2=\"187.52\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"43.52\" y1=\"88\" x2=\"187.52\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"20.64\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">fruits</text>\n<text class=\"tick\" x=\"37.52\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"37.52\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"37.52\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"37.52\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"37.52\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"37.52\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"37.52\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"37.52\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"37.52\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"37.52\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"37.52\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"37.52\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"37.52\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"cat-label\" x=\"79.52\" y=\"344\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Apples\" fill=\"#1f2937\">Apples</text>\n<text class=\"cat-label\" x=\"151.52\" y=\"344\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Mangoes\" fill=\"#1f2937\">Mangoes</text>\n<rect class=\"bar\" data-cat=\"Apples\" data-series=\"Morning\" x=\"55.52\" y=\"128\" width=\"24\" height=\"200\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Apples\" data-series=\"Evening\" x=\"79.52\" y=\"188\" width=\"24\" height=\"140\" fill=\"url(#ch0f0c9419-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Mangoes\" data-series=\"Morning\" x=\"127.52\" y=\"108\" width=\"24\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Mangoes\" data-series=\"Evening\" x=\"151.52\" y=\"148\" width=\"24\" height=\"180\" fill=\"url(#ch0f0c9419-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"43.52\" y1=\"328\" x2=\"187.52\" y2=\"328\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"43.52\" y1=\"328\" x2=\"43.52\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) fruits",
        "correct": false,
        "feedback": "Chose \\(40\\) fruits. Found the mangoes, \\(74 − 20 − 14 = 40\\), and stopped. Apples are \\(20 + 14 = 34\\), so mangoes are \\(40 − 34 = 6\\) fruits more.",
        "misconceptionId": "G7-OTHER:r3-A"
      },
      {
        "text": "\\(10\\) fruits",
        "correct": false,
        "feedback": "Chose \\(10\\) fruits. Took the hidden bar to be the same as the morning mango bar, \\(22 + 22 = 44\\), so \\(44 − 34 = 10\\). The hidden bar is found from the total: \\(74 − 20 − 14 − 22 = 18\\), so mangoes are \\(40\\) and \\(40 − 34 = 6\\) fruits.",
        "misconceptionId": "G7-BARREAD:r3-B"
      },
      {
        "text": "\\(6\\) fruits",
        "correct": true,
        "feedback": "Correct. The apple bars are \\(20\\) and \\(14\\), which is \\(34\\) fruits, so mangoes are the rest of the \\(74\\): \\(74 − 34 = 40\\) fruits. Mangoes are \\(40 − 34 = 6\\) fruits more."
      },
      {
        "text": "\\(16\\) fruits",
        "correct": false,
        "feedback": "Chose \\(16\\) fruits. Took the hidden bar \\(18\\) from the apples total \\(34\\), \\(34 − 18 = 16\\), mixing one bar with a whole fruit. Mangoes are \\(22 + 18 = 40\\) and apples are \\(20 + 14 = 34\\), so \\(40 − 34 = 6\\) fruits.",
        "misconceptionId": "G7-BARREAD:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to a hidden bar of a double bar chart, then comparing two categories.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r3-A",
        "description": "Chose \\(40\\) fruits",
        "rootCause": "Not Yet Grouped (Grade 7) — Found the mangoes, \\(74 − 20 − 14 = 40\\), and stopped.",
        "remediation": "Apples are \\(20 + 14 = 34\\), so mangoes are \\(40 − 34 = 6\\) fruits more."
      },
      {
        "misconceptionId": "G7-BARREAD:r3-B",
        "description": "Chose \\(10\\) fruits",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the hidden bar to be the same as the morning mango bar, \\(22 + 22 = 44\\), so \\(44 − 34 = 10\\).",
        "remediation": "The hidden bar is found from the total: \\(74 − 20 − 14 − 22 = 18\\), so mangoes are \\(40\\) and \\(40 − 34 = 6\\) fruits."
      },
      {
        "misconceptionId": "G7-BARREAD:r3-D",
        "description": "Chose \\(16\\) fruits",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the hidden bar \\(18\\) from the apples total \\(34\\), \\(34 − 18 = 16\\), mixing one bar with a whole fruit.",
        "remediation": "Mangoes are \\(22 + 18 = 40\\) and apples are \\(20 + 14 = 34\\), so \\(40 − 34 = 6\\) fruits."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many more pupils chose walk than cycle?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 340\" width=\"336\" height=\"340\" role=\"img\" aria-label=\"A pie chart titled “How we travel” of 40 pupils, with sectors for walk, bus, cycle and auto, drawn clockwise from the top in that order; angles: walk 135°, bus 90°, auto 54°; the sector for cycle is labelled with its name only, for its angle to be read or worked out.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “How we travel” of 40 pupils, with sectors for walk, bus, cycle and auto, drawn clockwise from the top in that order; angles: walk 135°, bus 90°, auto 54°; the sector for cycle is labelled with its name only, for its angle to be read or worked out.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"336\" height=\"340\" fill=\"#ffffff\"/>\n<defs><pattern id=\"che6491ea1-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"che6491ea1-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"167.52\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">How we travel</text>\n<text class=\"of\" x=\"167.52\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">40 pupils in all</text>\n<path class=\"sector\" data-cat=\"walk\" d=\"M 175.93 185.97 L 175.93 75.97 A 110 110 0 0 1 253.71 263.75 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"bus\" d=\"M 175.93 185.97 L 253.71 263.75 A 110 110 0 0 1 98.15 263.75 Z\" fill=\"url(#che6491ea1-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"cycle\" d=\"M 175.93 185.97 L 98.15 263.75 A 110 110 0 0 1 86.94 121.31 Z\" fill=\"url(#che6491ea1-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"auto\" d=\"M 175.93 185.97 L 86.94 121.31 A 110 110 0 0 1 175.93 75.97 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"286.8\" y=\"136.05\" font-size=\"13\" text-anchor=\"start\" data-cat=\"walk\" fill=\"#1f2937\">walk</text>\n<text class=\"angle\" x=\"238.94\" y=\"164.37\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"walk\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">135°</text>\n<text class=\"cat-label\" x=\"175.93\" y=\"319.97\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"bus\" fill=\"#1f2937\">bus</text>\n<text class=\"angle\" x=\"175.93\" y=\"258.67\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"bus\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"199.39\" font-size=\"13\" text-anchor=\"end\" data-cat=\"cycle\" fill=\"#1f2937\">cycle</text>\n<text class=\"cat-label\" x=\"121.45\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"auto\" fill=\"#1f2937\">auto</text>\n<text class=\"angle\" x=\"144.97\" y=\"129.7\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"auto\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">54°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) pupils",
        "correct": true,
        "feedback": "Correct. The three angles that show add to \\(135 + 90 + 54 = 279\\), so cycle is \\(360 − 279 = 81\\)°; walk is \\(135 ÷ 360 × 40 = 15\\) pupils, cycle is \\(81 ÷ 360 × 40 = 9\\) pupils, and \\(15 − 9 = 6\\) pupils."
      },
      {
        "text": "\\(5\\) pupils",
        "correct": false,
        "feedback": "Chose \\(5\\) pupils. Used the bus sector, which is drawn beside cycle, \\(15 − 10 = 5\\); cycle is \\(360 − 279 = 81\\)°, \\(81 ÷ 360 × 40 = 9\\) pupils, and \\(15 − 9 = 6\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:r4-B"
      },
      {
        "text": "\\(16\\) pupils",
        "correct": false,
        "feedback": "Chose \\(16\\) pupils. Took the walk and cycle counts away from the \\(40\\) pupils, \\(40 − 15 − 9 = 16\\), which is the other two sectors; the difference is \\(15 − 9 = 6\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:r4-C"
      },
      {
        "text": "\\(9\\) pupils",
        "correct": false,
        "feedback": "Chose \\(9\\) pupils. Found the cycle count, \\(81 ÷ 360 × 40 = 9\\), and stopped; walk is \\(15\\) pupils, and \\(15 − 9 = 6\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a hidden sector and the counts of two sectors.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:r4-B",
        "description": "Chose \\(5\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used the bus sector, which is drawn beside cycle, \\(15 − 10 = 5\\); cycle is \\(360 − 279 = 81\\)°, \\(81 ÷ 360 × 40 = 9\\) pupils, and \\(15 − 9 = 6\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:r4-C",
        "description": "Chose \\(16\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Took the walk and cycle counts away from the \\(40\\) pupils, \\(40 − 15 − 9 = 16\\), which is the other two sectors; the difference is \\(15 − 9 = 6\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:r4-D",
        "description": "Chose \\(9\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the cycle count, \\(81 ÷ 360 × 40 = 9\\), and stopped; walk is \\(15\\) pupils, and \\(15 − 9 = 6\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "The mean is \\(20\\) kg. Which average best shows the typical value, and what is it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 206 322\" width=\"206\" height=\"322\" role=\"img\" aria-label=\"A horizontal bar chart titled “Apples sold”, showing kg for Mon, Tue, Wed, Thu, Fri and Sat; one square is 10 kg and the axis is numbered every 10 from 0 to 70; values: Tue 5, Wed 25, Thu 60, Fri 5, Sat 10; the bar for Mon is drawn 1 and a half squares long, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Apples sold”, showing kg for Mon, Tue, Wed, Thu, Fri and Sat; one square is 10 kg and the axis is numbered every 10 from 0 to 70; values: Tue 5, Wed 25, Thu 60, Fri 5, Sat 10; the bar for Mon is drawn 1 and a half squares long, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"206\" height=\"322\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"102.88\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Apples sold</text>\n<line class=\"grid\" x1=\"44.32\" y1=\"44\" x2=\"44.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"64.32\" y1=\"44\" x2=\"64.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"84.32\" y1=\"44\" x2=\"84.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"104.32\" y1=\"44\" x2=\"104.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"124.32\" y1=\"44\" x2=\"124.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"144.32\" y1=\"44\" x2=\"144.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"164.32\" y1=\"44\" x2=\"164.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"184.32\" y1=\"44\" x2=\"184.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"44.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"64.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"84.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"104.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"124.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"144.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"164.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"184.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Mon\" fill=\"#1f2937\">Mon</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Tue\" fill=\"#1f2937\">Tue</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Wed\" fill=\"#1f2937\">Wed</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Thu\" fill=\"#1f2937\">Thu</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"219\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Fri\" fill=\"#1f2937\">Fri</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"257\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Sat\" fill=\"#1f2937\">Sat</text>\n<rect class=\"bar\" data-cat=\"Mon\" x=\"44.32\" y=\"51\" width=\"30\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tue\" x=\"44.32\" y=\"89\" width=\"10\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wed\" x=\"44.32\" y=\"127\" width=\"50\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thu\" x=\"44.32\" y=\"165\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Fri\" x=\"44.32\" y=\"203\" width=\"10\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sat\" x=\"44.32\" y=\"241\" width=\"20\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"44.32\" y1=\"44\" x2=\"44.32\" y2=\"272\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"44.32\" y1=\"272\" x2=\"184.32\" y2=\"272\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"114.32\" y=\"306\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">kg</text>\n</svg></div>",
    "options": [
      {
        "text": "median, \\(12.5\\) kg: the tallest bar pulls the mean up but not the median",
        "correct": true,
        "feedback": "Correct. The six bars add to \\(6 × 20 = 120\\) and the known bars add to \\(5 + 25 + 60 + 5 + 10 = 105\\), so the hidden bar is \\(15\\) kg. Sorted, the values are \\(5\\), \\(5\\), \\(10\\), \\(15\\), \\(25\\), \\(60\\), so the median is \\((10 + 15) ÷ 2 = 12.5\\) kg; the outlier \\(60\\) pulls the mean up but does not move the median."
      },
      {
        "text": "median, \\(15\\) kg: it is the middle of the six bars once sorted",
        "correct": false,
        "feedback": "Chose median, \\(15\\) kg. Took the hidden bar to be the mean, \\(20\\) kg (sorted \\(5\\), \\(5\\), \\(10\\), \\(20\\), \\(25\\), \\(60\\)); the six bars add to \\(6 × 20 = 120\\) and the known bars add to \\(105\\), so the hidden bar is \\(15\\) kg and the median is \\(12.5\\) kg.",
        "misconceptionId": "G7-BARREAD:r5-B"
      },
      {
        "text": "mean, \\(20\\) kg: it shares the total between all six bars",
        "correct": false,
        "feedback": "Chose mean, \\(20\\) kg. The mean does use every value, but the outlier drags it to \\(20\\) kg, higher than four of the six bars; the median, \\(12.5\\) kg, is not moved by it.",
        "misconceptionId": "G7-AVGTYPE:r5-C"
      },
      {
        "text": "median, \\(10\\) kg: it is the middle of the five bars that can be read",
        "correct": false,
        "feedback": "Chose median, \\(10\\) kg. Found the median of the five bars that can be read (\\(5\\), \\(5\\), \\(10\\), \\(25\\), \\(60\\)) and left the hidden bar out; there are six bars and the hidden one is \\(15\\) kg, so the median is \\((10 + 15) ÷ 2 = 12.5\\) kg.",
        "misconceptionId": "G7-BARREAD:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the best average for data with an outlier.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:r5-B",
        "description": "Chose median, \\(15\\) kg: it is the middle of the six bars once sorted",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — \\(15\\) kg.",
        "remediation": "Took the hidden bar to be the mean, \\(20\\) kg (sorted \\(5\\), \\(5\\), \\(10\\), \\(20\\), \\(25\\), \\(60\\)); the six bars add to \\(6 × 20 = 120\\) and the known bars add to \\(105\\), so the hidden bar is \\(15\\) kg and the median is \\(12.5\\) kg."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r5-C",
        "description": "Chose mean, \\(20\\) kg: it shares the total between all six bars",
        "rootCause": "Mean, Median, Mode and Range Confused — \\(20\\) kg.",
        "remediation": "The mean does use every value, but the outlier drags it to \\(20\\) kg, higher than four of the six bars; the median, \\(12.5\\) kg, is not moved by it."
      },
      {
        "misconceptionId": "G7-BARREAD:r5-D",
        "description": "Chose median, \\(10\\) kg: it is the middle of the five bars that can be read",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — \\(10\\) kg.",
        "remediation": "Found the median of the five bars that can be read (\\(5\\), \\(5\\), \\(10\\), \\(25\\), \\(60\\)) and left the hidden bar out; there are six bars and the hidden one is \\(15\\) kg, so the median is \\((10 + 15) ÷ 2 = 12.5\\) kg."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the change from the end of the greatest rise to day \\(6\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289 792\" width=\"289\" height=\"792\" role=\"img\" aria-label=\"A depot parcels graph drawn on a coordinate grid with d from 0 to 6 and p from 0 to 50; one square across is 1 day and one square up is 2 parcels; a graph is drawn in straight sections through (0, 9), (1, 14), (2, 11), (3, 33), (4, 30), (5, 37), (6, 46).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A depot parcels graph drawn on a coordinate grid with d from 0 to 6 and p from 0 to 50; one square across is 1 day and one square up is 2 parcels; a graph is drawn in straight sections through (0, 9), (1, 14), (2, 11), (3, 33), (4, 30), (5, 37), (6, 46).</title>\n<text class=\"caption\" x=\"144.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">depot parcels graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"758\" x2=\"202\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"730\" x2=\"202\" y2=\"730\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"702\" x2=\"202\" y2=\"702\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"674\" x2=\"202\" y2=\"674\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"646\" x2=\"202\" y2=\"646\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"202\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"202\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"202\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"202\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"202\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"758\" x2=\"214\" y2=\"758\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,758 211,753 211,763\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"768\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"778\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">p (parcels)</text>\n<text class=\"xt\" x=\"62\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"734\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"706\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"678\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"650\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"622\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">42</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">44</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">46</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">48</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"origin\" x=\"29\" y=\"773\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,632 62,562 90,604 118,296 146,338 174,240 202,114\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"632\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"562\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"604\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"296\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"338\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"240\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) parcels",
        "correct": false,
        "feedback": "Chose \\(16\\) parcels. Began at the corner after the greatest rise ends, \\(30\\) parcels, so the sum was \\(46 − 30 = 16\\); the rise ends at \\(33\\) parcels, so the change is \\(46 − 33 = 13\\) parcels.",
        "misconceptionId": "G7-LINEREAD:r6-A"
      },
      {
        "text": "\\(13\\) parcels",
        "correct": true,
        "feedback": "Correct. The rises are \\(5\\), \\(22\\), \\(7\\) and \\(9\\) parcels, with two falls; the greatest rise is \\(22\\) parcels, from \\(11\\) to \\(33\\) on day \\(3\\). From \\(33\\) to \\(46\\) parcels on day \\(6\\) is \\(46 − 33 = 13\\) parcels."
      },
      {
        "text": "\\(9\\) parcels",
        "correct": false,
        "feedback": "Chose \\(9\\) parcels. Looked only at the last section, from day \\(5\\) to day \\(6\\), which is \\(46 − 37 = 9\\); the question runs from the end of the greatest rise, \\(33\\) parcels, so the change is \\(46 − 33 = 13\\) parcels.",
        "misconceptionId": "G7-LINEREAD:r6-C"
      },
      {
        "text": "\\(22\\) parcels",
        "correct": false,
        "feedback": "Chose \\(22\\) parcels. Stopped after finding the greatest rise, \\(22\\) parcels; the question then asks how much the depot gains after that rise, which is \\(46 − 33 = 13\\) parcels.",
        "misconceptionId": "G7-LINEREAD:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the change from the end of the greatest rise on a line graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEREAD:r6-A",
        "description": "Chose \\(16\\) parcels",
        "rootCause": "Line Graph Point or Change Misread — Began at the corner after the greatest rise ends, \\(30\\) parcels, so the sum was \\(46 − 30 = 16\\); the rise ends at \\(33\\) parcels, so the change is \\(46 − 33 = 13\\) parcels.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:r6-C",
        "description": "Chose \\(9\\) parcels",
        "rootCause": "Line Graph Point or Change Misread — Looked only at the last section, from day \\(5\\) to day \\(6\\), which is \\(46 − 37 = 9\\); the question runs from the end of the greatest rise, \\(33\\) parcels, so the change is \\(46 − 33 = 13\\) parcels.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:r6-D",
        "description": "Chose \\(22\\) parcels",
        "rootCause": "Line Graph Point or Change Misread — Stopped after finding the greatest rise, \\(22\\) parcels; the question then asks how much the depot gains after that rise, which is \\(46 − 33 = 13\\) parcels.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "A stratified sample has \\(10\\) elders. How many are adults? Table: children \\(12\\), adults \\(24\\), elders \\(40\\)",
    "options": [
      {
        "text": "\\(4\\) adults in the sample",
        "correct": false,
        "feedback": "Chose \\(4\\) adults in the sample. Divided the \\(40\\) elders by the \\(10\\) in the sample \\((40 ÷ 10 = 4)\\) and gave that gap as the answer; the gap must still be used on the adults, \\(24 ÷ 4 = 6\\).",
        "misconceptionId": "G7-SAMPLE:r7-A"
      },
      {
        "text": "\\(3\\) adults in the sample",
        "correct": false,
        "feedback": "Chose \\(3\\) adults in the sample. Took the children's count \\((12 ÷ 4 = 3)\\) instead of the adults' count; adults are \\(24\\), so \\(24 ÷ 4 = 6\\).",
        "misconceptionId": "G7-WRONGOP:r7-B"
      },
      {
        "text": "\\(6\\) adults in the sample",
        "correct": true,
        "feedback": "Correct. The sample takes \\(10\\) of the \\(40\\) elders, which is \\(1\\) in \\(4\\) of each group, so the \\(24\\) adults give \\(24 ÷ 4 = 6\\) in the sample."
      },
      {
        "text": "\\(9\\) adults in the sample",
        "correct": false,
        "feedback": "Chose \\(9\\) adults in the sample. Gave the adults and the children together \\((6 + 3 = 9)\\) for the adults; the children are a different group, and the adults alone give \\(24 ÷ 4 = 6\\).",
        "misconceptionId": "G7-SAMPLE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to the number from a group in a stratified sample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:r7-A",
        "description": "Chose \\(4\\) adults in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Divided the \\(40\\) elders by the \\(10\\) in the sample \\((40 ÷ 10 = 4)\\) and gave that gap as the answer; the gap must still be used on the adults, \\(24 ÷ 4 = 6\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-WRONGOP:r7-B",
        "description": "Chose \\(3\\) adults in the sample",
        "rootCause": "Wrong Operation Substituted — Took the children's count \\((12 ÷ 4 = 3)\\) instead of the adults' count; adults are \\(24\\), so \\(24 ÷ 4 = 6\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-SAMPLE:r7-D",
        "description": "Chose \\(9\\) adults in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Gave the adults and the children together \\((6 + 3 = 9)\\) for the adults; the children are a different group, and the adults alone give \\(24 ÷ 4 = 6\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "The means are equal. Which group is more consistent, meaning a smaller range? Data Girls (marks): \\(28\\), \\(50\\), \\(44\\), \\(36\\), \\(48\\), \\(34\\) Data Boys (marks): \\(36\\), \\(42\\), \\(38\\), ☐, \\(40\\)",
    "options": [
      {
        "text": "Girls have the smaller range (\\(22\\) marks to \\(48\\) marks)",
        "correct": false,
        "feedback": "Chose the answer with ranges \\(22\\) marks and \\(48\\) marks. Used \\(6\\), the number of Girls, for the total of Boys \\((6 × 40 = 240)\\), so the blank became \\(84\\); Boys are \\(5\\) in number, so their total is \\(200\\) and the blank is \\(44\\).",
        "misconceptionId": "G7-PROBTOTAL:r8-A"
      },
      {
        "text": "Neither is more consistent: the means are equal (\\(40\\) marks)",
        "correct": false,
        "feedback": "Chose the answer that equal means make the groups equally consistent. Equal means can hide different spreads: the ranges are \\(22\\) marks for Girls and \\(8\\) marks for Boys.",
        "misconceptionId": "G7-NUMLINE:r8-B"
      },
      {
        "text": "Boys have the smaller range (\\(44\\) marks to \\(50\\) marks)",
        "correct": false,
        "feedback": "Chose the answer with values \\(44\\) marks and \\(50\\) marks. Compared the largest values; the range also uses the smallest value: \\(44 − 36 = 8\\) marks and \\(50 − 28 = 22\\) marks.",
        "misconceptionId": "G7-AVGTYPE:r8-C"
      },
      {
        "text": "Boys have the smaller range (\\(8\\) marks to \\(22\\) marks)",
        "correct": true,
        "feedback": "Correct. The total of Girls is \\(240\\) and \\(240 ÷ 6 = 40\\), so Boys have total \\(5 × 40 = 200\\) and the blank is \\(200 − 156 = 44\\). The range of Girls is \\(50 − 28 = 22\\) marks and the range of Boys is \\(44 − 36 = 8\\) marks, so Boys are more consistent."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two distributions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:r8-A",
        "description": "Chose Girls have the smaller range (\\(22\\) marks to \\(48\\) marks)",
        "rootCause": "Probability Not Put Over All the Outcomes — Used \\(6\\), the number of Girls, for the total of Boys \\((6 × 40 = 240)\\), so the blank became \\(84\\); Boys are \\(5\\) in number, so their total is \\(200\\) and the blank is \\(44\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-NUMLINE:r8-B",
        "description": "Chose Neither is more consistent: the means are equal (\\(40\\) marks)",
        "rootCause": "Number Line Reading Error — Equal means can hide different spreads: the ranges are \\(22\\) marks for Girls and \\(8\\) marks for Boys.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r8-C",
        "description": "Chose Boys have the smaller range (\\(44\\) marks to \\(50\\) marks)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the largest values; the range also uses the smallest value: \\(44 − 36 = 8\\) marks and \\(50 − 28 = 22\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "How many play kabaddi? Step 1 totals the known cells. Which step is first wrong? Venn: only chess \\(9\\), both \\(6\\), only kabaddi ☐, neither \\(5\\), total \\(32\\) Step 1: \\(9 + 6 + 5 = 20\\) Step 2: \\(32 − 20 = 12\\) Step 3: \\(12 + 6 = 18\\)",
    "options": [
      {
        "text": "No step is wrong: \\(12 + 6 = 18\\)",
        "correct": true,
        "feedback": "Correct. The known cells \\(9 + 6 + 5 = 20\\) leave only kabaddi as \\(32 − 20 = 12\\), and the \\(6\\) who play both also play kabaddi, so kabaddi is \\(12 + 6 = 18\\) pupils and no step is wrong."
      },
      {
        "text": "Step 3: \\(12 + 6 = 18\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(12 + 6 = 18\\). Wanted only kabaddi, \\(12\\), as the answer. The question asks for everyone who plays kabaddi, which includes the \\(6\\) who play both, so adding \\(6\\) is correct.",
        "misconceptionId": "G7-INCOMPLETE:r9-B"
      },
      {
        "text": "Step 2: \\(32 − 20 = 12\\)",
        "correct": false,
        "feedback": "Chose Step 2: \\(32 − 20 = 12\\). Thought the answer should be added to the known cells, \\(32 + 20\\), rather than taken away. The total holds every region, so taking the known cells away is correct.",
        "misconceptionId": "G7-WRONGQ:r9-C"
      },
      {
        "text": "Step 1: \\(9 + 6 + 5 = 20\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(9 + 6 + 5 = 20\\). Expected the total \\(32\\) to be part of this first sum. The \\(32\\) is the whole group, not a known cell, so adding the three known cells is correct.",
        "misconceptionId": "G7-PROBTOTAL:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a Venn working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r9-B",
        "description": "Chose Step 3: \\(12 + 6 = 18\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wanted only kabaddi, \\(12\\), as the answer.",
        "remediation": "The question asks for everyone who plays kabaddi, which includes the \\(6\\) who play both, so adding \\(6\\) is correct."
      },
      {
        "misconceptionId": "G7-WRONGQ:r9-C",
        "description": "Chose Step 2: \\(32 − 20 = 12\\)",
        "rootCause": "Wrong Value Reported — Thought the answer should be added to the known cells, \\(32 + 20\\), rather than taken away.",
        "remediation": "The total holds every region, so taking the known cells away is correct."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r9-D",
        "description": "Chose Step 1: \\(9 + 6 + 5 = 20\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Expected the total \\(32\\) to be part of this first sum.",
        "remediation": "The \\(32\\) is the whole group, not a known cell, so adding the three known cells is correct."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "Axis starts at \\(20\\). Sana: \\(23\\) marks; Meena's bar is \\(4\\) times as tall. Meena's value?",
    "options": [
      {
        "text": "\\(15\\) marks",
        "correct": false,
        "feedback": "Chose \\(15\\) marks. Found Meena's height, \\(4 × 3 = 12\\), and added Sana's height, \\(3\\), instead of the start of the axis; \\(20 + 12 = 32\\) marks.",
        "misconceptionId": "G7-BARREAD:r10-A"
      },
      {
        "text": "\\(27\\) marks",
        "correct": false,
        "feedback": "Chose \\(27\\) marks. Read \\(4\\) times as tall as \\(4\\) more, so the height \\(3 + 4 = 7\\), and \\(20 + 7 = 27\\); the height is \\(4 × 3 = 12\\), and \\(20 + 12 = 32\\) marks.",
        "misconceptionId": "G7-WRONGOP:r10-B"
      },
      {
        "text": "\\(32\\) marks",
        "correct": true,
        "feedback": "Correct. The bars are drawn from \\(20\\), so Sana's bar shows \\(23 − 20 = 3\\) and Meena's shows \\(4 × 3 = 12\\), and Meena's value is \\(20 + 12 = 32\\) marks."
      },
      {
        "text": "\\(92\\) marks",
        "correct": false,
        "feedback": "Chose \\(92\\) marks. Took \\(4\\) times Sana's whole value, \\(4 × 23 = 92\\), as if the bars began at \\(0\\); the bars begin at \\(20\\), so Sana's bar shows \\(3\\), Meena's shows \\(12\\), and Meena's value is \\(32\\) marks.",
        "misconceptionId": "G7-BARREAD:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the effect of a vertical axis that does not start at \\(0\\).",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:r10-A",
        "description": "Chose \\(15\\) marks",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Found Meena's height, \\(4 × 3 = 12\\), and added Sana's height, \\(3\\), instead of the start of the axis; \\(20 + 12 = 32\\) marks.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-WRONGOP:r10-B",
        "description": "Chose \\(27\\) marks",
        "rootCause": "Wrong Operation Substituted — Read \\(4\\) times as tall as \\(4\\) more, so the height \\(3 + 4 = 7\\), and \\(20 + 7 = 27\\); the height is \\(4 × 3 = 12\\), and \\(20 + 12 = 32\\) marks.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BARREAD:r10-D",
        "description": "Chose \\(92\\) marks",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took \\(4\\) times Sana's whole value, \\(4 × 23 = 92\\), as if the bars began at \\(0\\); the bars begin at \\(20\\), so Sana's bar shows \\(3\\), Meena's shows \\(12\\), and Meena's value is \\(32\\) marks.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "The mean rises by \\(10\\) marks from Data Before to Data After. Find the missing value. Data Before (marks): \\(25\\), \\(19\\), \\(28\\), \\(22\\), \\(20\\), \\(30\\) Data After (marks): \\(25\\), \\(19\\), \\(28\\), \\(22\\), \\(20\\), ☐",
    "options": [
      {
        "text": "\\(80\\) marks",
        "correct": false,
        "feedback": "Chose \\(80\\) marks. Shared the rise over the \\(5\\) known values \\((5 × 10 = 50)\\) and added it to the value it replaces \\((30 + 50 = 80)\\); the total must rise by \\(6 × 10 = 60\\), so the missing value is \\(30 + 60 = 90\\) marks.",
        "misconceptionId": "G7-MEANCOUNT:r11-A"
      },
      {
        "text": "\\(90\\) marks",
        "correct": true,
        "feedback": "Correct. Data Before has total \\(144\\), so its mean is \\(144 ÷ 6 = 24\\) marks; Data After has mean \\(24 + 10 = 34\\) marks, so its total is \\(6 × 34 = 204\\). The known marks of Data After add to \\(25 + 19 + 28 + 22 + 20 = 114\\), so the missing value is \\(204 − 114 = 90\\) marks."
      },
      {
        "text": "\\(174\\) marks",
        "correct": false,
        "feedback": "Chose \\(174\\) marks. Took the old value away from the new total \\((204 − 30 = 174)\\) and not the other five marks \\((114)\\); the missing value is \\(204 − 114 = 90\\) marks.",
        "misconceptionId": "G7-NUMLINE:r11-C"
      },
      {
        "text": "\\(56\\) marks",
        "correct": false,
        "feedback": "Chose \\(56\\) marks. Shared the new total between \\(5\\) values (\\(5 × 34 = 170\\), then \\(170 − 114 = 56\\)) when there are \\(6\\); the total is \\(6 × 34 = 204\\), so the missing value is \\(204 − 114 = 90\\) marks.",
        "misconceptionId": "G7-MEANCOUNT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the effect of one changed value on the mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEANCOUNT:r11-A",
        "description": "Chose \\(80\\) marks",
        "rootCause": "Mean Shared by the Wrong Count — Shared the rise over the \\(5\\) known values \\((5 × 10 = 50)\\) and added it to the value it replaces \\((30 + 50 = 80)\\); the total must rise by \\(6 × 10 = 60\\), so the missing value is \\(30 + 60 = 90\\) marks.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-NUMLINE:r11-C",
        "description": "Chose \\(174\\) marks",
        "rootCause": "Number Line Reading Error — Took the old value away from the new total \\((204 − 30 = 174)\\) and not the other five marks \\((114)\\); the missing value is \\(204 − 114 = 90\\) marks.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:r11-D",
        "description": "Chose \\(56\\) marks",
        "rootCause": "Mean Shared by the Wrong Count — Shared the new total between \\(5\\) values (\\(5 × 34 = 170\\), then \\(170 − 114 = 56\\)) when there are \\(6\\); the total is \\(6 × 34 = 204\\), so the missing value is \\(204 − 114 = 90\\) marks.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "The graph plots plant height and flower count. Which statement is justified?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 372\" width=\"348\" height=\"372\" role=\"img\" aria-label=\"A plant height and flowers drawn on a coordinate grid with t from 0 to 100 and f from 0 to 20; one square across is 10 and one square up is 2; 10 points are plotted at (10, 2), (20, 3), (30, 6), (40, 5), (50, 9), (60, 10), (70, 12), (80, 11), (90, 16), (100, 18).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A plant height and flowers drawn on a coordinate grid with t from 0 to 100 and f from 0 to 20; one square across is 10 and one square up is 2; 10 points are plotted at (10, 2), (20, 3), (30, 6), (40, 5), (50, 9), (60, 10), (70, 12), (80, 11), (90, 16), (100, 18).</title>\n<text class=\"caption\" x=\"174.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">plant height and flowers</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"338\" x2=\"326\" y2=\"338\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,338 323,333 323,343\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"348\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"358\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">f</text>\n<text class=\"xt\" x=\"62\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"90\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"xt\" x=\"118\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"xt\" x=\"146\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"xt\" x=\"174\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"xt\" x=\"202\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"xt\" x=\"230\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"xt\" x=\"258\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"xt\" x=\"286\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"xt\" x=\"314\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"origin\" x=\"29\" y=\"353\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"dot\" cx=\"62\" cy=\"310\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"90\" cy=\"296\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"118\" cy=\"254\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"146\" cy=\"268\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"212\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"202\" cy=\"198\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"230\" cy=\"170\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"258\" cy=\"184\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"286\" cy=\"114\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"314\" cy=\"86\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "positive relationship: flower count rises with plant height, true for every plant",
        "correct": false,
        "feedback": "Chose positive relationship: flower count rises with plant height, true for every plant. Read the pattern correctly but turned it into a rule for every plant; the dot at \\(40\\) across is lower than the dot at \\(30\\) across, so the pattern holds in general only.",
        "misconceptionId": "G7-INCOMPLETE:r12-A"
      },
      {
        "text": "negative relationship: flower count falls as plant height rises, not proof of cause",
        "correct": false,
        "feedback": "Chose negative relationship: flower count falls as plant height rises, not proof of cause. Got the slope the wrong way; the dots rise to the right, so height and flower count increase together.",
        "misconceptionId": "G7-LINEREAD:r12-B"
      },
      {
        "text": "no relationship: the dots do not lie on one straight line",
        "correct": false,
        "feedback": "Chose no relationship: the dots do not lie on one straight line. Thought a relationship needs every dot exactly on a line; dots may wander a little and still follow a pattern, and these climb steadily.",
        "misconceptionId": "G7-OTHER:r12-C"
      },
      {
        "text": "positive relationship: flower count rises with plant height, not proof of cause",
        "correct": true,
        "feedback": "Correct. The dots climb from \\(2\\) flowers at \\(10\\) across to \\(18\\) flowers at \\(100\\) across, a rise of \\(16\\) flowers over \\(90\\) cm, about \\(2\\) for each extra \\(10\\) cm; the graph shows the two go together but cannot show that one causes the other."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a conclusion from a scatter graph and its limit.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:r12-A",
        "description": "Chose positive relationship: flower count rises with plant height, true for every plant",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read the pattern correctly but turned it into a rule for every plant; the dot at \\(40\\) across is lower than the dot at \\(30\\) across, so the pattern holds in general only.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-LINEREAD:r12-B",
        "description": "Chose negative relationship: flower count falls as plant height rises, not proof of cause",
        "rootCause": "Line Graph Point or Change Misread — Got the slope the wrong way; the dots rise to the right, so height and flower count increase together.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-OTHER:r12-C",
        "description": "Chose no relationship: the dots do not lie on one straight line",
        "rootCause": "Not Yet Grouped (Grade 7) — Thought a relationship needs every dot exactly on a line; dots may wander a little and still follow a pattern, and these climb steadily.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
  title: "Statistics — Synthesis",
  subtitle: "Grade 7 · Level 3 · Synthesis",
  description: "Collecting data and sampling, organising data in tables and Venn diagrams, averages and range, comparing two distributions, bar and pie charts, and line graphs, scatter graphs and stem-and-leaf diagrams — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: working back from a total, a mean or an angle to the missing value that made it, joining two ideas in one question, drawing a conclusion and its limit, and choosing the working that fits. Many join two, so write your working before you choose. It is untimed. In this chapter data are shown in several ways. A Data line lists the values of one group with the unit in brackets, such as Data (runs): 3, 7, 11; a blank ☐ stands for one missing value. A Table line gives each label with its number, such as Table: tea 12, coffee 8; a table with rows and columns writes each row as its name, a dash and its cells, with the rows separated by semicolons. A Tally line shows each stroke | as 1 and each struck bundle ||||/ as 5. A Stem-and-leaf line shows each stem, a bar and its leaves, such as 2 | 0 3 3 8, and the Key line says what one entry means, such as 2 | 3 means 23 kg. A Venn line and a Carroll line give the number in each part of the diagram. A Pie line gives each sector's angle, such as walk 90°; a degree sign is used in this chapter only for these angles. The mean is the total of the values divided by how many there are. The median is the middle value when the values are in order (the mean of the two middle values when there are two). The mode is the value or category that occurs most often. The range is the largest value minus the smallest. Some questions show a chart or a graph; a value that a question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
