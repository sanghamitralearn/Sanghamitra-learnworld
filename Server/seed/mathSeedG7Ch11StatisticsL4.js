// Statistics — Grade 7, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-statistics-level-4.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch11StatisticsL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-11-statistics";
const CHAPTER_NAME = "Statistics";
const LEVEL = 4;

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
    "tier": "H",
    "question": "A village has \\(120\\) adults and \\(80\\) children. Which plan fairly represents the village?",
    "options": [
      {
        "text": "ask \\(12\\) adults and \\(8\\) children, chosen by lottery within each group",
        "correct": true,
        "feedback": "Correct. The groups are \\(120\\) adults and \\(80\\) children, so \\(12\\) adults and \\(8\\) children is \\(1\\) in \\(10\\) of each, matching the village, and a lottery within each group is fair."
      },
      {
        "text": "ask the \\(20\\) people nearest the well",
        "correct": false,
        "feedback": "Chose ask the \\(20\\) people nearest the well. People near the well are those easy to reach, a convenience sample that can leave out whole kinds of people; a lottery within each group is needed.",
        "misconceptionId": "G7-SAMPLE:w1-B"
      },
      {
        "text": "ask \\(10\\) adults and \\(10\\) children, chosen by lottery within each group",
        "correct": false,
        "feedback": "Chose ask \\(10\\) adults and \\(10\\) children, chosen by lottery within each group. The lottery is fair, but equal numbers do not match the village, where adults are \\(120\\) of \\(200\\), so the shares should be \\(12\\) adults and \\(8\\) children.",
        "misconceptionId": "G7-OTHER:w1-C"
      },
      {
        "text": "ask \\(12\\) adults and \\(8\\) children, all from the temple choir",
        "correct": false,
        "feedback": "Chose ask \\(12\\) adults and \\(8\\) children, all from the temple choir. The numbers match the groups, but a choir is not like the whole village, so the choice is biased.",
        "misconceptionId": "G7-OTHER:w1-D"
      }
    ],
    "retryHint": "Check that the numbers match the groups and that each person has an equal chance of being chosen.",
    "backward": "No Stage 7 source covers choosing a sampling plan for an aim; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:w1-B",
        "description": "Chose ask the \\(20\\) people nearest the well",
        "rootCause": "Biased or Too-Small Sample Trusted — People near the well are those easy to reach, a convenience sample that can leave out whole kinds of people; a lottery within each group is needed.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-OTHER:w1-C",
        "description": "Chose ask \\(10\\) adults and \\(10\\) children, chosen by lottery within each group",
        "rootCause": "Not Yet Grouped (Grade 7) — The lottery is fair, but equal numbers do not match the village, where adults are \\(120\\) of \\(200\\), so the shares should be \\(12\\) adults and \\(8\\) children.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:w1-D",
        "description": "Chose ask \\(12\\) adults and \\(8\\) children, all from the temple choir",
        "rootCause": "Not Yet Grouped (Grade 7) — The numbers match the groups, but a choir is not like the whole village, so the choice is biased.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "tier": "H",
    "question": "Which statement is supported by the medians and the means? Data Kavya (kg): \\(8\\), \\(9\\), \\(11\\), \\(10\\), \\(52\\) Data Dev (kg): \\(15\\), \\(17\\), \\(16\\), \\(14\\), \\(18\\)",
    "options": [
      {
        "text": "Kavya is higher: her mean is greater (\\(18\\) kg to \\(16\\) kg), so her median is greater too",
        "correct": false,
        "feedback": "Chose the answer that a greater mean means a greater median. The medians are \\(10\\) kg for Kavya and \\(16\\) kg for Dev: the value \\(52\\) lifts Kavya's mean but not her median.",
        "misconceptionId": "G7-AVGTYPE:w2-A"
      },
      {
        "text": "Dev is usually higher: his median is greater (\\(16\\) kg to \\(10\\) kg) although Kavya's mean is greater (\\(18\\) kg to \\(16\\) kg)",
        "correct": true,
        "feedback": "Correct. Kavya in order is \\(8\\), \\(9\\), \\(10\\), \\(11\\), \\(52\\) with median \\(10\\) kg and mean \\(90 ÷ 5 = 18\\) kg, and Dev is \\(14\\), \\(15\\), \\(16\\), \\(17\\), \\(18\\) with median \\(16\\) kg and mean \\(80 ÷ 5 = 16\\) kg; the value \\(52\\) lifts Kavya's mean, so Dev is usually higher."
      },
      {
        "text": "Kavya picked more: her range is greater (\\(44\\) kg to \\(4\\) kg)",
        "correct": false,
        "feedback": "Chose the answer that a greater range means more picked. The range only shows spread (\\(52 − 8 = 44\\) and \\(18 − 14 = 4\\)); compare the medians instead.",
        "misconceptionId": "G7-AVGTYPE:w2-C"
      },
      {
        "text": "Neither is higher: the means (\\(18\\) kg and \\(16\\) kg) are close together",
        "correct": false,
        "feedback": "Chose the answer that close means make the groups equal. The medians differ by \\(6\\) kg \\((16 − 10)\\), so Dev is usually higher.",
        "misconceptionId": "G7-AVGTYPE:w2-D"
      }
    ],
    "retryHint": "Work out the median and the mean of each group and see whether they agree.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w2-A",
        "description": "Chose Kavya is higher: her mean is greater (\\(18\\) kg to \\(16\\) kg), so her median is greater too",
        "rootCause": "Mean, Median, Mode and Range Confused — The medians are \\(10\\) kg for Kavya and \\(16\\) kg for Dev: the value \\(52\\) lifts Kavya's mean but not her median.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w2-C",
        "description": "Chose Kavya picked more: her range is greater (\\(44\\) kg to \\(4\\) kg)",
        "rootCause": "Mean, Median, Mode and Range Confused — The range only shows spread (\\(52 − 8 = 44\\) and \\(18 − 14 = 4\\)); compare the medians instead.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w2-D",
        "description": "Chose Neither is higher: the means (\\(18\\) kg and \\(16\\) kg) are close together",
        "rootCause": "Mean, Median, Mode and Range Confused — The medians differ by \\(6\\) kg \\((16 − 10)\\), so Dev is usually higher.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "tier": "H",
    "question": "Players were asked about cricket and chess. How many like cricket? Venn: only cricket ☐, both \\(6\\), only chess \\(8\\), neither \\(4\\), total \\(33\\)",
    "options": [
      {
        "text": "\\(15\\) players",
        "correct": false,
        "feedback": "Chose \\(15\\) players. Found only cricket, \\(33 − 6 − 8 − 4 = 15\\), and stopped. The \\(6\\) who like both also like cricket: \\(15 + 6 = 21\\) players.",
        "misconceptionId": "G7-INCOMPLETE:w3-A"
      },
      {
        "text": "\\(27\\) players",
        "correct": false,
        "feedback": "Chose \\(27\\) players. Added the both region twice, \\(15 + 6 + 6 = 27\\). The both region is counted once in the cricket set: \\(15 + 6 = 21\\) players.",
        "misconceptionId": "G7-OVERLAP:w3-B"
      },
      {
        "text": "\\(21\\) players",
        "correct": true,
        "feedback": "Correct. Only cricket is \\(33 − 6 − 8 − 4 = 15\\), and the \\(6\\) who like both also like cricket, so \\(15 + 6 = 21\\) players."
      },
      {
        "text": "\\(25\\) players",
        "correct": false,
        "feedback": "Chose \\(25\\) players. Took only chess from the total, \\(33 − 8 = 25\\), and ignored the other regions. Only cricket is \\(33 − 6 − 8 − 4 = 15\\), and cricket is \\(15 + 6 = 21\\) players.",
        "misconceptionId": "G7-PROBTOTAL:w3-D"
      }
    ],
    "retryHint": "Find the missing region from the total first, then ask which regions sit inside the set.",
    "backward": "No Stage 7 source covers the number in a region of a Venn diagram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-INCOMPLETE:w3-A",
        "description": "Chose \\(15\\) players",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only cricket, \\(33 − 6 − 8 − 4 = 15\\), and stopped.",
        "remediation": "The \\(6\\) who like both also like cricket: \\(15 + 6 = 21\\) players."
      },
      {
        "misconceptionId": "G7-OVERLAP:w3-B",
        "description": "Chose \\(27\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the both region twice, \\(15 + 6 + 6 = 27\\).",
        "remediation": "The both region is counted once in the cricket set: \\(15 + 6 = 21\\) players."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w3-D",
        "description": "Chose \\(25\\) players",
        "rootCause": "Probability Not Put Over All the Outcomes — Took only chess from the total, \\(33 − 8 = 25\\), and ignored the other regions.",
        "remediation": "Only cricket is \\(33 − 6 − 8 − 4 = 15\\), and cricket is \\(15 + 6 = 21\\) players."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "tier": "C",
    "question": "How many pupils chose juice? Pie (\\(72\\) pupils): tea \\(100\\)°, milk \\(150\\)°, juice \\(110\\)°",
    "options": [
      {
        "text": "\\(110\\) pupils",
        "correct": false,
        "feedback": "Chose \\(110\\) pupils. Gave the angle of juice as the number of pupils; \\(110 ÷ 360 × 72 = 22\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:w4-A"
      },
      {
        "text": "\\(20\\) pupils",
        "correct": false,
        "feedback": "Chose \\(20\\) pupils. Used the tea sector, \\(100\\)°, and found its count; juice is \\(110\\)°, and \\(110 ÷ 360 × 72 = 22\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:w4-B"
      },
      {
        "text": "\\(30\\) pupils",
        "correct": false,
        "feedback": "Chose \\(30\\) pupils. Used the milk sector, \\(150\\)°, and found its count; juice is \\(110\\)°, and \\(110 ÷ 360 × 72 = 22\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:w4-C"
      },
      {
        "text": "\\(22\\) pupils",
        "correct": true,
        "feedback": "Correct. Juice is \\(110\\)° of the \\(360\\)°, so its count is \\(110 ÷ 360 × 72 = 22\\) pupils."
      }
    ],
    "retryHint": "Write the angle over \\(360\\), then take that fraction of the pupils.",
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:w4-A",
        "description": "Chose \\(110\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Gave the angle of juice as the number of pupils; \\(110 ÷ 360 × 72 = 22\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:w4-B",
        "description": "Chose \\(20\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used the tea sector, \\(100\\)°, and found its count; juice is \\(110\\)°, and \\(110 ÷ 360 × 72 = 22\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:w4-C",
        "description": "Chose \\(30\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used the milk sector, \\(150\\)°, and found its count; juice is \\(110\\)°, and \\(110 ÷ 360 × 72 = 22\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "tier": "H",
    "question": "The mean is \\(20\\) kg. Find the missing value. Data (kg): \\(12\\), \\(14\\), ☐, \\(19\\)",
    "options": [
      {
        "text": "\\(25\\) kg",
        "correct": false,
        "feedback": "Chose \\(25\\) kg. Took the mean away from the total of the known values \\((45 − 20 = 25)\\); the missing value is the total of all \\(4\\) values, \\(80\\), minus the known \\(45\\), which is \\(35\\).",
        "misconceptionId": "G7-AVGTYPE:w5-A"
      },
      {
        "text": "\\(15\\) kg",
        "correct": false,
        "feedback": "Chose \\(15\\) kg. Used a total of \\(3 × 20 = 60\\) and left the missing value out of the count \\((60 − 45 = 15)\\); the list has \\(4\\) values, so the total is \\(4 × 20 = 80\\) and the missing value is \\(80 − 45 = 35\\).",
        "misconceptionId": "G7-MEANCOUNT:w5-B"
      },
      {
        "text": "\\(45\\) kg",
        "correct": false,
        "feedback": "Chose \\(45\\) kg. Gave the total of the known values; the missing value is what makes the total \\(4 × 20 = 80\\), so \\(80 − 45 = 35\\).",
        "misconceptionId": "G7-PROBTOTAL:w5-C"
      },
      {
        "text": "\\(35\\) kg",
        "correct": true,
        "feedback": "Correct. With \\(4\\) values and a mean of \\(20\\) the total is \\(4 × 20 = 80\\); the known values add to \\(12 + 14 + 19 = 45\\), so the missing value is \\(80 − 45 = 35\\) kg."
      }
    ],
    "retryHint": "Find the total of all the values from the mean, then take away the known values.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w5-A",
        "description": "Chose \\(25\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the mean away from the total of the known values \\((45 − 20 = 25)\\); the missing value is the total of all \\(4\\) values, \\(80\\), minus the known \\(45\\), which is \\(35\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:w5-B",
        "description": "Chose \\(15\\) kg",
        "rootCause": "Mean Shared by the Wrong Count — Used a total of \\(3 × 20 = 60\\) and left the missing value out of the count \\((60 − 45 = 15)\\); the list has \\(4\\) values, so the total is \\(4 × 20 = 80\\) and the missing value is \\(80 − 45 = 35\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w5-C",
        "description": "Chose \\(45\\) kg",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave the total of the known values; the missing value is what makes the total \\(4 × 20 = 80\\), so \\(80 − 45 = 35\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "tier": "H",
    "question": "Find the median of the plank lengths. Stem-and-leaf: \\(1\\) | \\(5\\) \\(8\\); \\(2\\) | \\(1\\) \\(8\\); \\(3\\) | \\(3\\) \\(4\\) \\(7\\); \\(4\\) | \\(1\\) \\(4\\) \\(4\\) Key: \\(2\\) | \\(1\\) means \\(21\\) mm",
    "options": [
      {
        "text": "\\(34\\) mm",
        "correct": false,
        "feedback": "Chose \\(34\\) mm. Took the 6th value only; with \\(10\\) values the median needs the 5th and the 6th, \\(33\\) mm and \\(34\\) mm, and their mean is \\(33.5\\) mm.",
        "misconceptionId": "G7-AVGTYPE:w6-A"
      },
      {
        "text": "\\(33.5\\) mm",
        "correct": true,
        "feedback": "Correct. There are \\(2 + 2 + 3 + 3 = 10\\) values, so the median is the mean of the 5th and 6th in order. These are \\(33\\) mm and \\(34\\) mm, and \\(67 ÷ 2 = 33.5\\) mm."
      },
      {
        "text": "\\(67\\) mm",
        "correct": false,
        "feedback": "Chose \\(67\\) mm. Added the two middle values, \\(33 + 34 = 67\\), and stopped; the median is their mean, \\(67 ÷ 2 = 33.5\\) mm.",
        "misconceptionId": "G7-AVGTYPE:w6-C"
      },
      {
        "text": "\\(33\\) mm",
        "correct": false,
        "feedback": "Chose \\(33\\) mm. Took the 5th value only; with \\(10\\) values the median needs the 5th and the 6th, \\(33\\) mm and \\(34\\) mm, and their mean is \\(33.5\\) mm.",
        "misconceptionId": "G7-AVGTYPE:w6-D"
      }
    ],
    "retryHint": "Count the values, find the two middle ones, then take their mean.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w6-A",
        "description": "Chose \\(34\\) mm",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the 6th value only; with \\(10\\) values the median needs the 5th and the 6th, \\(33\\) mm and \\(34\\) mm, and their mean is \\(33.5\\) mm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w6-C",
        "description": "Chose \\(67\\) mm",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the two middle values, \\(33 + 34 = 67\\), and stopped; the median is their mean, \\(67 ÷ 2 = 33.5\\) mm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w6-D",
        "description": "Chose \\(33\\) mm",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the 5th value only; with \\(10\\) values the median needs the 5th and the 6th, \\(33\\) mm and \\(34\\) mm, and their mean is \\(33.5\\) mm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "tier": "H",
    "question": "A stratified sample has \\(15\\) adults. How many children does it have? Table: adults \\(60\\), children \\(40\\)",
    "options": [
      {
        "text": "\\(10\\) children in the sample",
        "correct": true,
        "feedback": "Correct. The sample takes \\(15\\) of the \\(60\\) adults, which is \\(1\\) in \\(4\\) of each group, so the \\(40\\) children give \\(40 ÷ 4 = 10\\) in the sample."
      },
      {
        "text": "\\(40\\) children in the sample",
        "correct": false,
        "feedback": "Chose \\(40\\) children in the sample. Used the size of the group as the sample count; only \\(1\\) in \\(4\\) of the children is taken, so \\(40 ÷ 4 = 10\\).",
        "misconceptionId": "G7-SAMPLE:w7-B"
      },
      {
        "text": "\\(25\\) children in the sample",
        "correct": false,
        "feedback": "Chose \\(25\\) children in the sample. Gave the whole sample, \\(15 + 10 = 25\\), for the children; the children are only one group of it, \\(40 ÷ 4 = 10\\).",
        "misconceptionId": "G7-SAMPLE:w7-C"
      },
      {
        "text": "\\(15\\) children in the sample",
        "correct": false,
        "feedback": "Chose \\(15\\) children in the sample. Gave the adults' number for the children; the sample takes \\(15\\) of the \\(60\\) adults, which is \\(1\\) in \\(4\\), so the children give \\(40 ÷ 4 = 10\\).",
        "misconceptionId": "G7-SAMPLE:w7-D"
      }
    ],
    "retryHint": "Find what fraction of the adults is taken, then use it on the children.",
    "backward": "No Stage 7 source covers working back to the number from a group in a stratified sample; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:w7-B",
        "description": "Chose \\(40\\) children in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Used the size of the group as the sample count; only \\(1\\) in \\(4\\) of the children is taken, so \\(40 ÷ 4 = 10\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:w7-C",
        "description": "Chose \\(25\\) children in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Gave the whole sample, \\(15 + 10 = 25\\), for the children; the children are only one group of it, \\(40 ÷ 4 = 10\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:w7-D",
        "description": "Chose \\(15\\) children in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Gave the adults' number for the children; the sample takes \\(15\\) of the \\(60\\) adults, which is \\(1\\) in \\(4\\), so the children give \\(40 ÷ 4 = 10\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "tier": "H",
    "question": "A teacher has \\(12\\) test marks. Which display keeps every mark and shows the range?",
    "options": [
      {
        "text": "a pie chart: the marks shown as parts of a whole",
        "correct": false,
        "feedback": "Chose a pie chart: the marks shown as parts of a whole. A pie chart shows shares of one total, so the smallest and greatest marks cannot be read from it.",
        "misconceptionId": "G7-PIEANGLE:w8-A"
      },
      {
        "text": "an infographic: only the top mark shown",
        "correct": false,
        "feedback": "Chose an infographic: only the top mark shown. One mark hides the other \\(11\\), and the range needs both the smallest and the greatest.",
        "misconceptionId": "G7-AVGTYPE:w8-B"
      },
      {
        "text": "a stem-and-leaf diagram: every mark kept, smallest and greatest easy to read",
        "correct": true,
        "feedback": "Correct. A stem-and-leaf diagram lists every mark in order, so the smallest and the greatest are at the two ends and the range can be found."
      },
      {
        "text": "a scatter graph: each mark paired with a second measure",
        "correct": false,
        "feedback": "Chose a scatter graph: each mark paired with a second measure. A scatter graph needs two measures for every point and the teacher has only one mark for each pupil, so there is nothing to pair.",
        "misconceptionId": "G7-REPCHOICE:w8-D"
      }
    ],
    "retryHint": "Ask which display keeps every value in order.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:w8-A",
        "description": "Chose a pie chart: the marks shown as parts of a whole",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — A pie chart shows shares of one total, so the smallest and greatest marks cannot be read from it.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w8-B",
        "description": "Chose an infographic: only the top mark shown",
        "rootCause": "Mean, Median, Mode and Range Confused — One mark hides the other \\(11\\), and the range needs both the smallest and the greatest.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-REPCHOICE:w8-D",
        "description": "Chose a scatter graph: each mark paired with a second measure",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — A scatter graph needs two measures for every point and the teacher has only one mark for each pupil, so there is nothing to pair.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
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
    "tier": "S",
    "question": "Which is a fair way to ask about canteen food?",
    "options": [
      {
        "text": "Don't you agree the canteen food is awful?",
        "correct": false,
        "feedback": "Chose the don't-you-agree question. The word awful and the push to agree steer the pupil, so the question is leading; the fair one just asks for a rating.",
        "misconceptionId": "G7-WRONGQ:d1-A"
      },
      {
        "text": "Surely the canteen food could be better?",
        "correct": false,
        "feedback": "Chose the surely question. Surely tells the pupil that the food is not good enough, so the question is loaded; the fair one just asks for a rating.",
        "misconceptionId": "G7-WRONGQ:d1-B"
      },
      {
        "text": "Is the canteen food as bad as everyone says?",
        "correct": false,
        "feedback": "Chose the as-bad-as-everyone-says question. This says the food is bad and that everyone agrees, so it steers the pupil; the fair one just asks for a rating.",
        "misconceptionId": "G7-WRONGQ:d1-C"
      },
      {
        "text": "How would you rate the canteen food?",
        "correct": true,
        "feedback": "Correct. Asking for a rating names no opinion in advance and lets the pupil answer freely, so the question is fair."
      }
    ],
    "backward": "No Stage 7 source covers a fair question; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d1-A",
        "description": "Chose Don't you agree the canteen food is awful?",
        "rootCause": "Wrong Value Reported — The word awful and the push to agree steer the pupil, so the question is leading; the fair one just asks for a rating.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:d1-B",
        "description": "Chose Surely the canteen food could be better?",
        "rootCause": "Wrong Value Reported — Surely tells the pupil that the food is not good enough, so the question is loaded; the fair one just asks for a rating.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:d1-C",
        "description": "Chose Is the canteen food as bad as everyone says?",
        "rootCause": "Wrong Value Reported — This says the food is bad and that everyone agrees, so it steers the pupil; the fair one just asks for a rating.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "tier": "S",
    "question": "Which class has the greater median?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 326 418\" width=\"326\" height=\"418\" role=\"img\" aria-label=\"A horizontal dual bar chart titled “Pupils present”, showing pupils for Jun, Jul, Aug, Sep, Oct and Nov, with two bars for each: Class A and Class B; one square is 5 pupils and the axis is numbered every 5 from 0 to 65; Class A: Jun 60, Jul 20, Aug 30, Sep 20, Oct 60, Nov 20; Class B: Jun 40, Jul 10, Aug 40, Sep 30, Oct 20, Nov 40.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal dual bar chart titled “Pupils present”, showing pupils for Jun, Jul, Aug, Sep, Oct and Nov, with two bars for each: Class A and Class B; one square is 5 pupils and the axis is numbered every 5 from 0 to 65; Class A: Jun 60, Jul 20, Aug 30, Sep 20, Oct 60, Nov 20; Class B: Jun 40, Jul 10, Aug 40, Sep 30, Oct 20, Nov 40.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"326\" height=\"418\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch39af6cbd-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"162.88\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Pupils present</text>\n<rect class=\"swatch\" data-series=\"Class A\" x=\"81.8\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"101.8\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Class A\" fill=\"#1f2937\">Class A</text>\n<rect class=\"swatch\" data-series=\"Class B\" x=\"171.88\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch39af6cbd-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"191.88\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Class B\" fill=\"#1f2937\">Class B</text>\n<line class=\"grid\" x1=\"44.32\" y1=\"68\" x2=\"44.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"64.32\" y1=\"68\" x2=\"64.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"84.32\" y1=\"68\" x2=\"84.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"104.32\" y1=\"68\" x2=\"104.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"124.32\" y1=\"68\" x2=\"124.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"144.32\" y1=\"68\" x2=\"144.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"164.32\" y1=\"68\" x2=\"164.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"184.32\" y1=\"68\" x2=\"184.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"204.32\" y1=\"68\" x2=\"204.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"224.32\" y1=\"68\" x2=\"224.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"244.32\" y1=\"68\" x2=\"244.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"264.32\" y1=\"68\" x2=\"264.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"284.32\" y1=\"68\" x2=\"284.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"304.32\" y1=\"68\" x2=\"304.32\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"44.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"64.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"84.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"104.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"124.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"144.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"164.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"184.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"204.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"224.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"244.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"264.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">55</text>\n<text class=\"tick\" x=\"284.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"304.32\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">65</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"97\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Jun\" fill=\"#1f2937\">Jun</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"147\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Jul\" fill=\"#1f2937\">Jul</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"197\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Aug\" fill=\"#1f2937\">Aug</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"247\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Sep\" fill=\"#1f2937\">Sep</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"297\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Oct\" fill=\"#1f2937\">Oct</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"347\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Nov\" fill=\"#1f2937\">Nov</text>\n<rect class=\"bar\" data-cat=\"Jun\" data-series=\"Class A\" x=\"44.32\" y=\"75\" width=\"240\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Jun\" data-series=\"Class B\" x=\"44.32\" y=\"93\" width=\"160\" height=\"18\" fill=\"url(#ch39af6cbd-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Jul\" data-series=\"Class A\" x=\"44.32\" y=\"125\" width=\"80\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Jul\" data-series=\"Class B\" x=\"44.32\" y=\"143\" width=\"40\" height=\"18\" fill=\"url(#ch39af6cbd-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Aug\" data-series=\"Class A\" x=\"44.32\" y=\"175\" width=\"120\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Aug\" data-series=\"Class B\" x=\"44.32\" y=\"193\" width=\"160\" height=\"18\" fill=\"url(#ch39af6cbd-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sep\" data-series=\"Class A\" x=\"44.32\" y=\"225\" width=\"80\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sep\" data-series=\"Class B\" x=\"44.32\" y=\"243\" width=\"120\" height=\"18\" fill=\"url(#ch39af6cbd-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Oct\" data-series=\"Class A\" x=\"44.32\" y=\"275\" width=\"240\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Oct\" data-series=\"Class B\" x=\"44.32\" y=\"293\" width=\"80\" height=\"18\" fill=\"url(#ch39af6cbd-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Nov\" data-series=\"Class A\" x=\"44.32\" y=\"325\" width=\"80\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Nov\" data-series=\"Class B\" x=\"44.32\" y=\"343\" width=\"160\" height=\"18\" fill=\"url(#ch39af6cbd-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"44.32\" y1=\"68\" x2=\"44.32\" y2=\"368\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"44.32\" y1=\"368\" x2=\"304.32\" y2=\"368\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"174.32\" y=\"402\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">pupils</text>\n</svg></div>",
    "options": [
      {
        "text": "Class B has the greater median (\\(35\\) pupils to \\(25\\) pupils)",
        "correct": true,
        "feedback": "Correct. In order Class A is \\(20\\), \\(20\\), \\(20\\), \\(30\\), \\(60\\), \\(60\\) with median \\((20 + 30) ÷ 2 = 25\\) pupils, and Class B is \\(10\\), \\(20\\), \\(30\\), \\(40\\), \\(40\\), \\(40\\) with median \\((30 + 40) ÷ 2 = 35\\) pupils, so Class B is greater even though Class A has the greater mean."
      },
      {
        "text": "Class B has the greater median (\\(40\\) pupils to \\(30\\) pupils)",
        "correct": false,
        "feedback": "Chose the answer with values \\(40\\) pupils and \\(30\\) pupils. Took the larger of the two middle values of each class; with six values the median is the mean of the two middle ones.",
        "misconceptionId": "G7-MEDIANORDER:d2-B"
      },
      {
        "text": "Class A has the greater median (\\(60\\) pupils to \\(40\\) pupils)",
        "correct": false,
        "feedback": "Chose the answer with values \\(60\\) pupils and \\(40\\) pupils. Compared the tallest bars; the median is the middle of the values in order.",
        "misconceptionId": "G7-AVGTYPE:d2-C"
      },
      {
        "text": "Class A has the greater median (\\(35\\) pupils to \\(30\\) pupils)",
        "correct": false,
        "feedback": "Chose the answer with values \\(35\\) pupils and \\(30\\) pupils. Found the means (\\(210 ÷ 6 = 35\\) and \\(180 ÷ 6 = 30\\)); the question asks for the medians, \\(25\\) pupils and \\(35\\) pupils.",
        "misconceptionId": "G7-WRONGQ:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEDIANORDER:d2-B",
        "description": "Chose Class B has the greater median (\\(40\\) pupils to \\(30\\) pupils)",
        "rootCause": "Median Taken Without Ordering the Data — Took the larger of the two middle values of each class; with six values the median is the mean of the two middle ones.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d2-C",
        "description": "Chose Class A has the greater median (\\(60\\) pupils to \\(40\\) pupils)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the tallest bars; the median is the middle of the values in order.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-WRONGQ:d2-D",
        "description": "Chose Class A has the greater median (\\(35\\) pupils to \\(30\\) pupils)",
        "rootCause": "Wrong Value Reported — Found the means (\\(210 ÷ 6 = 35\\) and \\(180 ÷ 6 = 30\\)); the question asks for the medians, \\(25\\) pupils and \\(35\\) pupils.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "tier": "T",
    "question": "Pupils chose tea or milk. How many chose tea? Venn: only tea \\(11\\), both ☐, only milk \\(9\\), neither \\(5\\), total \\(40\\)",
    "options": [
      {
        "text": "\\(24\\) pupils",
        "correct": false,
        "feedback": "Chose \\(24\\) pupils. Found how many chose milk, \\(9 + 15 = 24\\), instead of tea. Tea is only tea and both: \\(11 + 15 = 26\\) pupils.",
        "misconceptionId": "G7-WRONGOP:d3-A"
      },
      {
        "text": "\\(26\\) pupils",
        "correct": true,
        "feedback": "Correct. The both region is \\(40 − 11 − 9 − 5 = 15\\), and tea is only tea and both, so \\(11 + 15 = 26\\) pupils."
      },
      {
        "text": "\\(35\\) pupils",
        "correct": false,
        "feedback": "Chose \\(35\\) pupils. Gave everyone who chose tea or milk, \\(40 − 5 = 35\\). The question asks about tea alone, with the both region, so \\(11 + 15 = 26\\) pupils.",
        "misconceptionId": "G7-WRONGQ:d3-C"
      },
      {
        "text": "\\(15\\) pupils",
        "correct": false,
        "feedback": "Chose \\(15\\) pupils. Found the both region, \\(40 − 11 − 9 − 5 = 15\\), and stopped. The tea set is only tea and both together: \\(11 + 15 = 26\\) pupils.",
        "misconceptionId": "G7-OVERLAP:d3-D"
      }
    ],
    "backward": "No Stage 7 source covers the number in a set of a Venn diagram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d3-A",
        "description": "Chose \\(24\\) pupils",
        "rootCause": "Wrong Operation Substituted — Found how many chose milk, \\(9 + 15 = 24\\), instead of tea.",
        "remediation": "Tea is only tea and both: \\(11 + 15 = 26\\) pupils."
      },
      {
        "misconceptionId": "G7-WRONGQ:d3-C",
        "description": "Chose \\(35\\) pupils",
        "rootCause": "Wrong Value Reported — Gave everyone who chose tea or milk, \\(40 − 5 = 35\\).",
        "remediation": "The question asks about tea alone, with the both region, so \\(11 + 15 = 26\\) pupils."
      },
      {
        "misconceptionId": "G7-OVERLAP:d3-D",
        "description": "Chose \\(15\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the both region, \\(40 − 11 − 9 − 5 = 15\\), and stopped.",
        "remediation": "The tea set is only tea and both together: \\(11 + 15 = 26\\) pupils."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "tier": "H",
    "question": "Milk and juice are equal. How many votes did milk get?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 326 325\" width=\"326\" height=\"325\" role=\"img\" aria-label=\"A pie chart titled “Our class vote” of 72 votes, with sectors for tea, milk, juice and lassi, drawn clockwise from the top in that order; angles: tea 150°, lassi 140°; the sectors for milk and juice are labelled with their names only, for their angles to be read or worked out.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Our class vote” of 72 votes, with sectors for tea, milk, juice and lassi, drawn clockwise from the top in that order; angles: tea 150°, lassi 140°; the sectors for milk and juice are labelled with their names only, for their angles to be read or worked out.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"326\" height=\"325\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch79bd2b3c-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch79bd2b3c-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"162.58\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Our class vote</text>\n<text class=\"of\" x=\"162.58\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">72 votes in all</text>\n<path class=\"sector\" data-cat=\"tea\" d=\"M 169.06 174 L 169.06 64 A 110 110 0 0 1 224.06 269.26 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"milk\" d=\"M 169.06 174 L 224.06 269.26 A 110 110 0 0 1 159.48 283.58 Z\" fill=\"url(#ch79bd2b3c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"juice\" d=\"M 169.06 174 L 159.48 283.58 A 110 110 0 0 1 98.36 258.26 Z\" fill=\"url(#ch79bd2b3c-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"lassi\" d=\"M 169.06 174 L 98.36 258.26 A 110 110 0 0 1 169.06 64 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"284.97\" y=\"146.94\" font-size=\"13\" text-anchor=\"start\" data-cat=\"tea\" fill=\"#1f2937\">tea</text>\n<text class=\"angle\" x=\"234.94\" y=\"160.85\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"tea\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">150°</text>\n<text class=\"cat-label\" x=\"195.04\" y=\"305.16\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"milk\" fill=\"#1f2937\">milk</text>\n<text class=\"cat-label\" x=\"123.14\" y=\"298.87\" font-size=\"13\" text-anchor=\"end\" data-cat=\"juice\" fill=\"#1f2937\">juice</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"128.96\" font-size=\"13\" text-anchor=\"end\" data-cat=\"lassi\" fill=\"#1f2937\">lassi</text>\n<text class=\"angle\" x=\"104.98\" y=\"155.17\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"lassi\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">140°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(14\\) votes",
        "correct": false,
        "feedback": "Chose \\(14\\) votes. Found the votes for milk and juice together, \\(70\\)° of the \\(360\\)°, and did not share them between the two sectors; milk is half of that, \\(7\\) votes.",
        "misconceptionId": "G7-PIEANGLE:d4-A"
      },
      {
        "text": "\\(36\\) votes",
        "correct": false,
        "feedback": "Chose \\(36\\) votes. Shared all \\(72\\) votes between milk and juice, \\(72 ÷ 2 = 36\\); the two sectors are only part of the pie, and milk is \\(35\\)° out of \\(360\\)°: \\(35 ÷ 360 × 72 = 7\\) votes.",
        "misconceptionId": "G7-PIEANGLE:d4-B"
      },
      {
        "text": "\\(7\\) votes",
        "correct": true,
        "feedback": "Correct. The angles that show add to \\(150 + 140 = 290\\), so milk and juice share \\(360 − 290 = 70\\)°, which is \\(35\\)° each, and \\(35 ÷ 360 × 72 = 7\\) votes."
      },
      {
        "text": "\\(30\\) votes",
        "correct": false,
        "feedback": "Chose \\(30\\) votes. Read the tea sector, \\(150\\)°, which shows its angle; milk is \\(35\\)°, and \\(35 ÷ 360 × 72 = 7\\) votes.",
        "misconceptionId": "G7-PIEANGLE:d4-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:d4-A",
        "description": "Chose \\(14\\) votes",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the votes for milk and juice together, \\(70\\)° of the \\(360\\)°, and did not share them between the two sectors; milk is half of that, \\(7\\) votes.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d4-B",
        "description": "Chose \\(36\\) votes",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Shared all \\(72\\) votes between milk and juice, \\(72 ÷ 2 = 36\\); the two sectors are only part of the pie, and milk is \\(35\\)° out of \\(360\\)°: \\(35 ÷ 360 × 72 = 7\\) votes.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d4-D",
        "description": "Chose \\(30\\) votes",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Read the tea sector, \\(150\\)°, which shows its angle; milk is \\(35\\)°, and \\(35 ÷ 360 × 72 = 7\\) votes.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "tier": "C",
    "question": "The median is \\(16\\) runs. Find the missing value. Data (runs): \\(4\\), \\(9\\), ☐, \\(17\\), \\(22\\), \\(30\\)",
    "options": [
      {
        "text": "\\(32\\) runs",
        "correct": false,
        "feedback": "Chose \\(32\\) runs. Found the total of the two middle values \\((2 × 16 = 32)\\) and stopped; one of the two is \\(17\\), so the missing value is \\(32 − 17 = 15\\) runs.",
        "misconceptionId": "G7-PROBTOTAL:d5-A"
      },
      {
        "text": "\\(15\\) runs",
        "correct": true,
        "feedback": "Correct. The list has \\(6\\) values, so the median is halfway between the 3rd and 4th values. These are the missing value and \\(17\\), so their total is \\(2 × 16 = 32\\) and the missing value is \\(32 − 17 = 15\\) runs. Check: sorted, \\(4\\), \\(9\\), \\(15\\), \\(17\\), \\(22\\), \\(30\\) has median \\((15 + 17) ÷ 2 = 16\\)."
      },
      {
        "text": "\\(14\\) runs",
        "correct": false,
        "feedback": "Chose \\(14\\) runs. Treated \\(16\\) as the mean (\\(6 × 16 = 96\\), then \\(96 − 82 = 14\\)); the median is not a share of the total, it is halfway between the middle two values, so the missing value is \\(32 − 17 = 15\\) runs.",
        "misconceptionId": "G7-MEDIANORDER:d5-C"
      },
      {
        "text": "\\(16\\) runs",
        "correct": false,
        "feedback": "Chose \\(16\\) runs. Gave the median itself as the missing value; the median is halfway between the missing value and \\(17\\), so the missing value is \\(2 × 16 − 17 = 15\\) runs.",
        "misconceptionId": "G7-MEDIANORDER:d5-D"
      }
    ],
    "backward": "No Stage 7 source covers a missing value from a given median; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d5-A",
        "description": "Chose \\(32\\) runs",
        "rootCause": "Probability Not Put Over All the Outcomes — Found the total of the two middle values \\((2 × 16 = 32)\\) and stopped; one of the two is \\(17\\), so the missing value is \\(32 − 17 = 15\\) runs.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:d5-C",
        "description": "Chose \\(14\\) runs",
        "rootCause": "Median Taken Without Ordering the Data — Treated \\(16\\) as the mean (\\(6 × 16 = 96\\), then \\(96 − 82 = 14\\)); the median is not a share of the total, it is halfway between the middle two values, so the missing value is \\(32 − 17 = 15\\) runs.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:d5-D",
        "description": "Chose \\(16\\) runs",
        "rootCause": "Median Taken Without Ordering the Data — Gave the median itself as the missing value; the median is halfway between the missing value and \\(17\\), so the missing value is \\(2 × 16 − 17 = 15\\) runs.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "tier": "T",
    "question": "Find the median of the masses over \\(25\\) kg. Stem-and-leaf: \\(1\\) | \\(2\\) \\(6\\) \\(9\\); \\(2\\) | \\(3\\) \\(8\\) \\(8\\); \\(3\\) | \\(1\\) \\(3\\) \\(6\\) \\(9\\); \\(4\\) | \\(3\\) Key: \\(2\\) | \\(3\\) means \\(23\\) kg",
    "options": [
      {
        "text": "\\(28\\) kg",
        "correct": false,
        "feedback": "Chose \\(28\\) kg. Found the median of all \\(11\\) masses and ignored the condition; only the masses over \\(25\\) kg count, and their median is \\(33\\) kg.",
        "misconceptionId": "G7-AVGTYPE:d6-A"
      },
      {
        "text": "\\(31\\) kg",
        "correct": false,
        "feedback": "Chose \\(31\\) kg. Halved the \\(7\\) masses to \\(3.5\\) and took the 3rd; the middle of \\(7\\) values is the 4th, since \\((7 + 1) ÷ 2 = 4\\), and that is \\(33\\) kg.",
        "misconceptionId": "G7-OTHER:d6-B"
      },
      {
        "text": "\\(23\\) kg",
        "correct": false,
        "feedback": "Chose \\(23\\) kg. Counted to the 4th value from the start of the whole diagram; the count starts at the first mass over \\(25\\) kg, \\(28\\) kg, so the 4th is \\(33\\) kg.",
        "misconceptionId": "G7-MEANCOUNT:d6-C"
      },
      {
        "text": "\\(33\\) kg",
        "correct": true,
        "feedback": "Correct. The masses over \\(25\\) kg are \\(28\\), \\(28\\), \\(31\\), \\(33\\), \\(36\\), \\(39\\) and \\(43\\), which is \\(7\\) values. The middle is at position \\((7 + 1) ÷ 2 = 4\\), so the median is the 4th value, \\(33\\) kg."
      }
    ],
    "backward": "No Stage 7 source covers the median of part of a stem-and-leaf diagram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d6-A",
        "description": "Chose \\(28\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the median of all \\(11\\) masses and ignored the condition; only the masses over \\(25\\) kg count, and their median is \\(33\\) kg.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-OTHER:d6-B",
        "description": "Chose \\(31\\) kg",
        "rootCause": "Not Yet Grouped (Grade 7) — Halved the \\(7\\) masses to \\(3.5\\) and took the 3rd; the middle of \\(7\\) values is the 4th, since \\((7 + 1) ÷ 2 = 4\\), and that is \\(33\\) kg.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d6-C",
        "description": "Chose \\(23\\) kg",
        "rootCause": "Mean Shared by the Wrong Count — Counted to the 4th value from the start of the whole diagram; the count starts at the first mass over \\(25\\) kg, \\(28\\) kg, so the 4th is \\(33\\) kg.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "tier": "S",
    "question": "Which type of data is named correctly?",
    "options": [
      {
        "text": "number of siblings: discrete data",
        "correct": true,
        "feedback": "Correct. Siblings are counted in whole numbers with nothing between, so the data are discrete."
      },
      {
        "text": "height of a pupil: discrete data",
        "correct": false,
        "feedback": "Chose height of a pupil: discrete data. A height is measured and can take any value between two readings, so it is continuous; discrete data are counted.",
        "misconceptionId": "G7-DATATYPE:d7-B"
      },
      {
        "text": "favourite colour: continuous data",
        "correct": false,
        "feedback": "Chose favourite colour: continuous data. A colour is a label, not a number, so it is categorical; continuous data are measured.",
        "misconceptionId": "G7-DATATYPE:d7-C"
      },
      {
        "text": "number of books in a bag: categorical data",
        "correct": false,
        "feedback": "Chose number of books in a bag: categorical data. Books are counted as numbers, so the data are discrete; categorical data are labels.",
        "misconceptionId": "G7-DATATYPE:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers the type of data; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DATATYPE:d7-B",
        "description": "Chose height of a pupil: discrete data",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — A height is measured and can take any value between two readings, so it is continuous; discrete data are counted.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G7-DATATYPE:d7-C",
        "description": "Chose favourite colour: continuous data",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — A colour is a label, not a number, so it is categorical; continuous data are measured.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G7-DATATYPE:d7-D",
        "description": "Chose number of books in a bag: categorical data",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Books are counted as numbers, so the data are discrete; categorical data are labels.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "tier": "C",
    "question": "Which statement is supported by the data? More consistent means a smaller range. Data A (marks): \\(40\\), \\(43\\), \\(41\\), \\(44\\), \\(42\\) Data B (marks): \\(56\\), \\(10\\), \\(44\\), \\(70\\), \\(30\\)",
    "options": [
      {
        "text": "The groups are the same, since both means are \\(42\\) marks",
        "correct": false,
        "feedback": "Chose the answer that equal means make the groups the same. Equal means can hide different spreads: the range of A is \\(4\\) marks and the range of B is \\(60\\) marks.",
        "misconceptionId": "G7-AVGTYPE:d8-A"
      },
      {
        "text": "B is more consistent, since its range is greater (\\(60\\) marks to \\(4\\) marks)",
        "correct": false,
        "feedback": "Chose the answer that a greater range is more consistent. A smaller range means more consistent: \\(4\\) marks for A is smaller than \\(60\\) marks for B.",
        "misconceptionId": "G7-AVGTYPE:d8-B"
      },
      {
        "text": "A is more consistent (range \\(4\\) marks to \\(60\\) marks), though the means are equal (\\(42\\) marks)",
        "correct": true,
        "feedback": "Correct. Both groups total \\(210\\) and \\(210 ÷ 5 = 42\\) marks, so the means are equal; the range of A is \\(44 − 40 = 4\\) marks and the range of B is \\(70 − 10 = 60\\) marks, so A is more consistent."
      },
      {
        "text": "B is the better group, since its median is greater (\\(44\\) marks to \\(42\\) marks)",
        "correct": false,
        "feedback": "Chose the answer that a greater median makes B the better group. That uses one measure only; B's values run from \\(10\\) marks to \\(70\\) marks, so A is the more consistent group.",
        "misconceptionId": "G7-INCOMPLETE:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d8-A",
        "description": "Chose The groups are the same, since both means are \\(42\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Equal means can hide different spreads: the range of A is \\(4\\) marks and the range of B is \\(60\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d8-B",
        "description": "Chose B is more consistent, since its range is greater (\\(60\\) marks to \\(4\\) marks)",
        "rootCause": "Mean, Median, Mode and Range Confused — A smaller range means more consistent: \\(4\\) marks for A is smaller than \\(60\\) marks for B.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d8-D",
        "description": "Chose B is the better group, since its median is greater (\\(44\\) marks to \\(42\\) marks)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — That uses one measure only; B's values run from \\(10\\) marks to \\(70\\) marks, so A is the more consistent group.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Organising data",
    "tier": "H",
    "question": "Of \\(36\\) students, \\(24\\) take art, \\(20\\) music, \\(3\\) neither. How many take both?",
    "options": [
      {
        "text": "\\(8\\) students",
        "correct": false,
        "feedback": "Chose \\(8\\) students. Took the \\(36\\) from the two sets, \\(24 + 20 − 36 = 8\\), and forgot that \\(3\\) students take neither. Only \\(36 − 3 = 33\\) take at least one, so both is \\(44 − 33 = 11\\) students.",
        "misconceptionId": "G7-OVERLAP:d9-A"
      },
      {
        "text": "\\(11\\) students",
        "correct": true,
        "feedback": "Correct. At least one subject: \\(36 − 3 = 33\\). Art and music add to \\(24 + 20 = 44\\), which counts the both group twice, so both is \\(44 − 33 = 11\\) students."
      },
      {
        "text": "\\(44\\) students",
        "correct": false,
        "feedback": "Chose \\(44\\) students. Added the two sets, \\(24 + 20 = 44\\), which counts the both group twice. Only \\(33\\) students take at least one, so both is \\(44 − 33 = 11\\) students.",
        "misconceptionId": "G7-OVERLAP:d9-C"
      },
      {
        "text": "\\(33\\) students",
        "correct": false,
        "feedback": "Chose \\(33\\) students. Found the students who take at least one, \\(36 − 3 = 33\\), and stopped. Art and music add to \\(44\\), which counts the both group twice: \\(44 − 33 = 11\\) students.",
        "misconceptionId": "G7-OVERLAP:d9-D"
      }
    ],
    "backward": "No Stage 7 source covers the number in both sets of a Venn diagram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d9-A",
        "description": "Chose \\(8\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(36\\) from the two sets, \\(24 + 20 − 36 = 8\\), and forgot that \\(3\\) students take neither.",
        "remediation": "Only \\(36 − 3 = 33\\) take at least one, so both is \\(44 − 33 = 11\\) students."
      },
      {
        "misconceptionId": "G7-OVERLAP:d9-C",
        "description": "Chose \\(44\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two sets, \\(24 + 20 = 44\\), which counts the both group twice.",
        "remediation": "Only \\(33\\) students take at least one, so both is \\(44 − 33 = 11\\) students."
      },
      {
        "misconceptionId": "G7-OVERLAP:d9-D",
        "description": "Chose \\(33\\) students",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the students who take at least one, \\(36 − 3 = 33\\), and stopped.",
        "remediation": "Art and music add to \\(44\\), which counts the both group twice: \\(44 − 33 = 11\\) students."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "tier": "T",
    "question": "Week two sold how many more kg than week one?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 339 400\" width=\"339\" height=\"400\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Fruit sold”, showing kg for mango, banana, guava and papaya, with two bars for each: Week one and Week two; one square is 2 kg and the axis is numbered every 2 from 0 to 28; Week one: mango 20, banana 14, guava 8, papaya 10; Week two: mango 18, banana 26, papaya 20; the Week two bar for guava is drawn 7 and a half squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Fruit sold”, showing kg for mango, banana, guava and papaya, with two bars for each: Week one and Week two; one square is 2 kg and the axis is numbered every 2 from 0 to 28; Week one: mango 20, banana 14, guava 8, papaya 10; Week two: mango 18, banana 26, papaya 20; the Week two bar for guava is drawn 7 and a half squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"339\" height=\"400\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch56a16a31-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"169.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Fruit sold</text>\n<rect class=\"swatch\" data-series=\"Week one\" x=\"80.92\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"100.92\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Week one\" fill=\"#1f2937\">Week one</text>\n<rect class=\"swatch\" data-series=\"Week two\" x=\"178.44\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch56a16a31-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"198.44\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Week two\" fill=\"#1f2937\">Week two</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"368\" x2=\"324.88\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"324.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"324.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"324.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"324.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"324.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"324.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"324.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"324.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"324.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"324.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"324.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"324.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"324.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"324.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">kg</text>\n<text class=\"tick\" x=\"30.88\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"mango\" fill=\"#1f2937\">mango</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"banana\" fill=\"#1f2937\">banana</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"guava\" fill=\"#1f2937\">guava</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"papaya\" fill=\"#1f2937\">papaya</text>\n<rect class=\"bar\" data-cat=\"mango\" data-series=\"Week one\" x=\"48.88\" y=\"168\" width=\"24\" height=\"200\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"mango\" data-series=\"Week two\" x=\"72.88\" y=\"188\" width=\"24\" height=\"180\" fill=\"url(#ch56a16a31-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"banana\" data-series=\"Week one\" x=\"120.88\" y=\"228\" width=\"24\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"banana\" data-series=\"Week two\" x=\"144.88\" y=\"108\" width=\"24\" height=\"260\" fill=\"url(#ch56a16a31-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"guava\" data-series=\"Week one\" x=\"192.88\" y=\"288\" width=\"24\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"guava\" data-series=\"Week two\" x=\"216.88\" y=\"218\" width=\"24\" height=\"150\" fill=\"url(#ch56a16a31-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"papaya\" data-series=\"Week one\" x=\"264.88\" y=\"268\" width=\"24\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"papaya\" data-series=\"Week two\" x=\"288.88\" y=\"168\" width=\"24\" height=\"200\" fill=\"url(#ch56a16a31-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"368\" x2=\"324.88\" y2=\"368\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"368\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(27\\) kg",
        "correct": true,
        "feedback": "Correct. Week one adds to \\(20 + 14 + 8 + 10 = 52\\); the guava bar of week two stops half way between the 7th and 8th squares, \\(15\\) kg, so week two adds to \\(18 + 26 + 15 + 20 = 79\\); and \\(79 − 52 = 27\\) kg."
      },
      {
        "text": "\\(12\\) kg",
        "correct": false,
        "feedback": "Chose \\(12\\) kg. Added the three bars of week two that show their values, \\(18 + 26 + 20 = 64\\), and left the guava bar out; \\(64 − 52 = 12\\), but guava adds \\(15\\) kg, so \\(79 − 52 = 27\\) kg.",
        "misconceptionId": "G7-BARREAD:d10-B"
      },
      {
        "text": "\\(26\\) kg",
        "correct": false,
        "feedback": "Chose \\(26\\) kg. Read the guava bar of week two as \\(7\\) squares, \\(14\\) kg; it stops half way to the 8th square, \\(15\\) kg, so week two is \\(79\\) kg and \\(79 − 52 = 27\\) kg.",
        "misconceptionId": "G7-BARREAD:d10-C"
      },
      {
        "text": "\\(131\\) kg",
        "correct": false,
        "feedback": "Chose \\(131\\) kg. Added the two weeks, \\(52 + 79 = 131\\), instead of finding how many more; \\(79 − 52 = 27\\) kg.",
        "misconceptionId": "G7-WRONGOP:d10-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d10-B",
        "description": "Chose \\(12\\) kg",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the three bars of week two that show their values, \\(18 + 26 + 20 = 64\\), and left the guava bar out; \\(64 − 52 = 12\\), but guava adds \\(15\\) kg, so \\(79 − 52 = 27\\) kg.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d10-C",
        "description": "Chose \\(26\\) kg",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the guava bar of week two as \\(7\\) squares, \\(14\\) kg; it stops half way to the 8th square, \\(15\\) kg, so week two is \\(79\\) kg and \\(79 − 52 = 27\\) kg.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-WRONGOP:d10-D",
        "description": "Chose \\(131\\) kg",
        "rootCause": "Wrong Operation Substituted — Added the two weeks, \\(52 + 79 = 131\\), instead of finding how many more; \\(79 − 52 = 27\\) kg.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "tier": "C",
    "question": "The tallest bar is removed. By how much does the range fall?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 363 322\" width=\"363\" height=\"322\" role=\"img\" aria-label=\"A horizontal bar chart titled “Rainfall in mm”, showing mm for Adoni, Banda, Cuddapah, Dhone, Eluru and Guntur; one square is 5 mm and the axis is numbered every 5 from 0 to 65; values: Adoni 15, Banda 60, Cuddapah 5, Dhone 20, Eluru 10, Guntur 10.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Rainfall in mm”, showing mm for Adoni, Banda, Cuddapah, Dhone, Eluru and Guntur; one square is 5 mm and the axis is numbered every 5 from 0 to 65; values: Adoni 15, Banda 60, Cuddapah 5, Dhone 20, Eluru 10, Guntur 10.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"363\" height=\"322\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"181.48\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Rainfall in mm</text>\n<line class=\"grid\" x1=\"81.52\" y1=\"44\" x2=\"81.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"101.52\" y1=\"44\" x2=\"101.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"121.52\" y1=\"44\" x2=\"121.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"141.52\" y1=\"44\" x2=\"141.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"161.52\" y1=\"44\" x2=\"161.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"181.52\" y1=\"44\" x2=\"181.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"201.52\" y1=\"44\" x2=\"201.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"221.52\" y1=\"44\" x2=\"221.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"241.52\" y1=\"44\" x2=\"241.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"261.52\" y1=\"44\" x2=\"261.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"281.52\" y1=\"44\" x2=\"281.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"301.52\" y1=\"44\" x2=\"301.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"321.52\" y1=\"44\" x2=\"321.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"341.52\" y1=\"44\" x2=\"341.52\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"81.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"101.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"121.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"141.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"161.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"181.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"201.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"221.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"241.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"261.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"281.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"301.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">55</text>\n<text class=\"tick\" x=\"321.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"341.52\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">65</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Adoni\" fill=\"#1f2937\">Adoni</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Banda\" fill=\"#1f2937\">Banda</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Cuddapah\" fill=\"#1f2937\">Cuddapah</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Dhone\" fill=\"#1f2937\">Dhone</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"219\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Eluru\" fill=\"#1f2937\">Eluru</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"257\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Guntur\" fill=\"#1f2937\">Guntur</text>\n<rect class=\"bar\" data-cat=\"Adoni\" x=\"81.52\" y=\"51\" width=\"60\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Banda\" x=\"81.52\" y=\"89\" width=\"240\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Cuddapah\" x=\"81.52\" y=\"127\" width=\"20\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Dhone\" x=\"81.52\" y=\"165\" width=\"80\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Eluru\" x=\"81.52\" y=\"203\" width=\"40\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Guntur\" x=\"81.52\" y=\"241\" width=\"40\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"81.52\" y1=\"44\" x2=\"81.52\" y2=\"272\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"81.52\" y1=\"272\" x2=\"341.52\" y2=\"272\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"211.52\" y=\"306\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">mm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(45\\) mm",
        "correct": false,
        "feedback": "Chose \\(45\\) mm. Subtracted the third-tallest bar from the tallest \\((60 − 15 = 45)\\) instead of the second-tallest; the fall is the old range minus the new range, \\(55 − 15 = 40\\) mm.",
        "misconceptionId": "G7-BARREAD:d11-A"
      },
      {
        "text": "\\(15\\) mm",
        "correct": false,
        "feedback": "Chose \\(15\\) mm. Gave the new range \\((20 − 5 = 15)\\) and stopped; the question asks how much the range falls, \\(55 − 15 = 40\\) mm.",
        "misconceptionId": "G7-WRONGQ:d11-B"
      },
      {
        "text": "\\(55\\) mm",
        "correct": false,
        "feedback": "Chose \\(55\\) mm. Gave the range before the bar was removed \\((60 − 5 = 55)\\); the range falls from \\(55\\) mm to \\(15\\) mm, which is \\(40\\) mm.",
        "misconceptionId": "G7-BARREAD:d11-C"
      },
      {
        "text": "\\(40\\) mm",
        "correct": true,
        "feedback": "Correct. The range is \\(60 − 5 = 55\\) mm. With the \\(60\\) mm bar removed the largest is \\(20\\) mm, so the new range is \\(20 − 5 = 15\\) mm. The range falls by \\(55 − 15 = 40\\) mm."
      }
    ],
    "backward": "No Stage 7 source covers the effect of removing an outlier on the range; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d11-A",
        "description": "Chose \\(45\\) mm",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Subtracted the third-tallest bar from the tallest \\((60 − 15 = 45)\\) instead of the second-tallest; the fall is the old range minus the new range, \\(55 − 15 = 40\\) mm.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-WRONGQ:d11-B",
        "description": "Chose \\(15\\) mm",
        "rootCause": "Wrong Value Reported — Gave the new range \\((20 − 5 = 15)\\) and stopped; the question asks how much the range falls, \\(55 − 15 = 40\\) mm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-BARREAD:d11-C",
        "description": "Chose \\(55\\) mm",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave the range before the bar was removed \\((60 − 5 = 55)\\); the range falls from \\(55\\) mm to \\(15\\) mm, which is \\(40\\) mm.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "tier": "S",
    "question": "Find the mass of the one dot that breaks the pattern.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 652\" width=\"348\" height=\"652\" role=\"img\" aria-label=\"An age and mass drawn on a coordinate grid with a from 0 to 10 and m from 0 to 40; one square across is 1 and one square up is 2; 10 points are plotted at grid points, for their coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An age and mass drawn on a coordinate grid with a from 0 to 10 and m from 0 to 40; one square across is 1 and one square up is 2; 10 points are plotted at grid points, for their coordinates to be read from the picture.</title>\n<text class=\"caption\" x=\"174.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">age and mass</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"314\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"314\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"314\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"314\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"314\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"314\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"314\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"314\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"314\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"314\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"326\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,618 323,613 323,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">a</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">m</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"dot\" cx=\"62\" cy=\"562\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"90\" cy=\"534\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"118\" cy=\"478\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"146\" cy=\"450\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"422\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"202\" cy=\"226\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"230\" cy=\"310\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"258\" cy=\"282\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"286\" cy=\"254\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"314\" cy=\"198\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) kg",
        "correct": false,
        "feedback": "Chose \\(6\\) kg. Read the number across the bottom, which is the age, \\(6\\); the mass is how high the dot stands, which is \\(28\\) kg.",
        "misconceptionId": "G7-OTHER:d12-A"
      },
      {
        "text": "\\(18\\) kg",
        "correct": false,
        "feedback": "Chose \\(18\\) kg. Gave the mass that fits the pattern between its neighbours; the dot far from the rest stands higher, at \\(28\\) kg.",
        "misconceptionId": "G7-ORDER:d12-B"
      },
      {
        "text": "\\(28\\) kg",
        "correct": true,
        "feedback": "Correct. Every dot but one follows the climbing pattern; the one dot above the pattern is \\(14\\) squares up and each square is \\(2\\) kg, so its mass is \\(14 × 2 = 28\\) kg."
      },
      {
        "text": "\\(30\\) kg",
        "correct": false,
        "feedback": "Chose \\(30\\) kg. Took the highest dot, but that dot follows the pattern; the dot far from the rest is lower, at \\(28\\) kg.",
        "misconceptionId": "G7-OTHER:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers reading the outlier of a scatter graph; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:d12-A",
        "description": "Chose \\(6\\) kg",
        "rootCause": "Not Yet Grouped (Grade 7) — Read the number across the bottom, which is the age, \\(6\\); the mass is how high the dot stands, which is \\(28\\) kg.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-ORDER:d12-B",
        "description": "Chose \\(18\\) kg",
        "rootCause": "Numbers Compared or Ordered Incorrectly — Gave the mass that fits the pattern between its neighbours; the dot far from the rest stands higher, at \\(28\\) kg.",
        "remediation": "Compare the number of digits first, then the digits place by place from the left."
      },
      {
        "misconceptionId": "G7-OTHER:d12-D",
        "description": "Chose \\(30\\) kg",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the highest dot, but that dot follows the pattern; the dot far from the rest is lower, at \\(28\\) kg.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "tier": "H",
    "question": "Stratified sample of \\(15\\) (\\(36\\) girls, \\(24\\) boys): girls' count; first wrong step? Step 1: \\(36 + 24 = 60\\) Step 2: \\(24 × 15 = 360\\) Step 3: \\(360 ÷ 60 = 6\\)",
    "options": [
      {
        "text": "Step 1: \\(36 + 24 = 60\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(36 + 24 = 60\\). Expected the sample size to be added to the total as well, but the total is the number of pupils in the school, \\(36 + 24 = 60\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:d13-A"
      },
      {
        "text": "Step 3: \\(360 ÷ 60 = 6\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(360 ÷ 60 = 6\\). Thought the division should be by the sample size \\((360 ÷ 15 = 24)\\); the division by the school's total, \\(60\\), is right, and the fault is already in Step 2.",
        "misconceptionId": "G7-STEP:d13-B"
      },
      {
        "text": "Step 2: \\(24 × 15 = 360\\)",
        "correct": true,
        "feedback": "Correct. The girls' share needs the girls' own number, \\(36 × 15 = 540\\), but Step 2 uses the \\(24\\) boys, so Step 2 is the first wrong step."
      },
      {
        "text": "No step is wrong: \\(360 ÷ 60 = 6\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(360 ÷ 60 = 6\\). The arithmetic of every line is true, but Step 2 multiplies the boys' \\(24\\) by the sample, not the girls' \\(36\\), so the girls' count is \\(540 ÷ 60 = 9\\), not \\(6\\).",
        "misconceptionId": "G7-STEP:d13-D"
      }
    ],
    "backward": "No Stage 7 source covers checking a stratified count; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d13-A",
        "description": "Chose Step 1: \\(36 + 24 = 60\\)",
        "rootCause": "Error Location Misidentified — Expected the sample size to be added to the total as well, but the total is the number of pupils in the school, \\(36 + 24 = 60\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d13-B",
        "description": "Chose Step 3: \\(360 ÷ 60 = 6\\)",
        "rootCause": "Error Location Misidentified — Thought the division should be by the sample size \\((360 ÷ 15 = 24)\\); the division by the school's total, \\(60\\), is right, and the fault is already in Step 2.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d13-D",
        "description": "Chose No step is wrong: \\(360 ÷ 60 = 6\\)",
        "rootCause": "Error Location Misidentified — The arithmetic of every line is true, but Step 2 multiplies the boys' \\(24\\) by the sample, not the girls' \\(36\\), so the girls' count is \\(540 ÷ 60 = 9\\), not \\(6\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "tier": "T",
    "question": "Which step is first wrong, if any, in comparing the means? Data A (runs): \\(12\\), \\(16\\), \\(20\\), \\(8\\) Data B (runs): \\(10\\), \\(15\\), \\(14\\), \\(12\\), \\(9\\) Step 1: \\(12 + 16 + 20 + 8 = 56\\) Step 2: \\(56 ÷ 4 = 14\\) Step 3: \\((10 + 15 + 14 + 12 + 9) ÷ 5 = 12\\) Step 4: \\(14\\) is greater than \\(12\\), so A has the greater mean",
    "options": [
      {
        "text": "No step is wrong: A has the greater mean (\\(14\\) runs to \\(12\\) runs)",
        "correct": true,
        "feedback": "Correct. The total of A is \\(56\\) and \\(56 ÷ 4 = 14\\), the total of B is \\(60\\) and \\(60 ÷ 5 = 12\\), and \\(14\\) is greater than \\(12\\), so every step is right and A has the greater mean."
      },
      {
        "text": "Step 3: \\((10 + 15 + 14 + 12 + 9) ÷ 5 = 12\\)",
        "correct": false,
        "feedback": "Chose Step 3. Thought B's total should be divided by \\(4\\), the number of values in A; B has \\(5\\) values, so dividing by \\(5\\) is right: \\(60 ÷ 5 = 12\\).",
        "misconceptionId": "G7-MEANCOUNT:d14-B"
      },
      {
        "text": "Step 1: \\(12 + 16 + 20 + 8 = 56\\)",
        "correct": false,
        "feedback": "Chose Step 1. Thought the values had to be put in order before they were added; the order does not change a total, and \\(12 + 16 + 20 + 8 = 56\\) is correct.",
        "misconceptionId": "G7-STEP:d14-C"
      },
      {
        "text": "Step 4: \\(14\\) is greater than \\(12\\), so A has the greater mean",
        "correct": false,
        "feedback": "Chose Step 4. Thought the group with the greater total, B (\\(60\\) to \\(56\\)), must have the greater mean; the means are compared, \\(14\\) and \\(12\\), so A is greater.",
        "misconceptionId": "G7-AVGTYPE:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEANCOUNT:d14-B",
        "description": "Chose Step 3: \\((10 + 15 + 14 + 12 + 9) ÷ 5 = 12\\)",
        "rootCause": "Mean Shared by the Wrong Count — Thought B's total should be divided by \\(4\\), the number of values in A; B has \\(5\\) values, so dividing by \\(5\\) is right: \\(60 ÷ 5 = 12\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-STEP:d14-C",
        "description": "Chose Step 1: \\(12 + 16 + 20 + 8 = 56\\)",
        "rootCause": "Error Location Misidentified — Thought the values had to be put in order before they were added; the order does not change a total, and \\(12 + 16 + 20 + 8 = 56\\) is correct.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d14-D",
        "description": "Chose Step 4: \\(14\\) is greater than \\(12\\), so A has the greater mean",
        "rootCause": "Mean, Median, Mode and Range Confused — Thought the group with the greater total, B (\\(60\\) to \\(56\\)), must have the greater mean; the means are compared, \\(14\\) and \\(12\\), so A is greater.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Organising data",
    "tier": "C",
    "question": "Pupils chose a way to school. How many girls go by bus? Table: Boys — walk \\(17\\), bus \\(14\\), total \\(31\\); Girls — walk \\(19\\), bus ☐; total — walk \\(36\\), bus \\(40\\), total \\(76\\)",
    "options": [
      {
        "text": "\\(40\\) girls",
        "correct": false,
        "feedback": "Chose \\(40\\) girls. Gave the bus column total, which counts the boys who go by bus as well. Take the boys' \\(14\\) away: \\(40 − 14 = 26\\) girls.",
        "misconceptionId": "G7-TWOWAY:d15-A"
      },
      {
        "text": "\\(45\\) girls",
        "correct": false,
        "feedback": "Chose \\(45\\) girls. Added the boys' row total and the boys' bus cell, \\(31 + 14 = 45\\). The girls by bus are the bus column total less the boys: \\(40 − 14 = 26\\) girls.",
        "misconceptionId": "G7-TWOWAY:d15-B"
      },
      {
        "text": "\\(21\\) girls",
        "correct": false,
        "feedback": "Chose \\(21\\) girls. Took the girls' walk cell from the bus column total, \\(40 − 19 = 21\\), mixing a row with a column. Take the boys' bus cell away: \\(40 − 14 = 26\\) girls.",
        "misconceptionId": "G7-TWOWAY:d15-C"
      },
      {
        "text": "\\(26\\) girls",
        "correct": true,
        "feedback": "Correct. The bus column total is \\(40\\) and the boys use \\(14\\) of it, so the girls by bus are \\(40 − 14 = 26\\) girls."
      }
    ],
    "backward": "No Stage 7 source covers a missing cell of a two-way table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d15-A",
        "description": "Chose \\(40\\) girls",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Gave the bus column total, which counts the boys who go by bus as well.",
        "remediation": "Take the boys' \\(14\\) away: \\(40 − 14 = 26\\) girls."
      },
      {
        "misconceptionId": "G7-TWOWAY:d15-B",
        "description": "Chose \\(45\\) girls",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added the boys' row total and the boys' bus cell, \\(31 + 14 = 45\\).",
        "remediation": "The girls by bus are the bus column total less the boys: \\(40 − 14 = 26\\) girls."
      },
      {
        "misconceptionId": "G7-TWOWAY:d15-C",
        "description": "Chose \\(21\\) girls",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took the girls' walk cell from the bus column total, \\(40 − 19 = 21\\), mixing a row with a column.",
        "remediation": "Take the boys' bus cell away: \\(40 − 14 = 26\\) girls."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "tier": "S",
    "question": "How many boys are in Class VIII?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 418 238\" width=\"418\" height=\"238\" role=\"img\" aria-label=\"A horizontal compound bar chart titled “Club members”, showing pupils for Class VI, Class VII and Class VIII, each bar split into Boys (left) and Girls (right); one square is 2 pupils and the axis is numbered every 2 from 0 to 30; Boys: Class VI 14, Class VII 18; Girls: Class VI 10, Class VII 8, Class VIII 16; the Boys part of the Class VIII bar is drawn 6 squares long, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal compound bar chart titled “Club members”, showing pupils for Class VI, Class VII and Class VIII, each bar split into Boys (left) and Girls (right); one square is 2 pupils and the axis is numbered every 2 from 0 to 30; Boys: Class VI 14, Class VII 18; Girls: Class VI 10, Class VII 8, Class VIII 16; the Boys part of the Class VIII bar is drawn 6 squares long, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"418\" height=\"238\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch26f2390c-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"208.92\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Club members</text>\n<rect class=\"swatch\" data-series=\"Boys\" x=\"146.44\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"166.44\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Boys\" fill=\"#1f2937\">Boys</text>\n<rect class=\"swatch\" data-series=\"Girls\" x=\"214.2\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch26f2390c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"234.2\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Girls\" fill=\"#1f2937\">Girls</text>\n<line class=\"grid\" x1=\"96.4\" y1=\"68\" x2=\"96.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"116.4\" y1=\"68\" x2=\"116.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"136.4\" y1=\"68\" x2=\"136.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"156.4\" y1=\"68\" x2=\"156.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"176.4\" y1=\"68\" x2=\"176.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"196.4\" y1=\"68\" x2=\"196.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"216.4\" y1=\"68\" x2=\"216.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"236.4\" y1=\"68\" x2=\"236.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"256.4\" y1=\"68\" x2=\"256.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"276.4\" y1=\"68\" x2=\"276.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"296.4\" y1=\"68\" x2=\"296.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"316.4\" y1=\"68\" x2=\"316.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"336.4\" y1=\"68\" x2=\"336.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"356.4\" y1=\"68\" x2=\"356.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"376.4\" y1=\"68\" x2=\"376.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"396.4\" y1=\"68\" x2=\"396.4\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"96.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"116.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"136.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"156.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"176.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"196.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"216.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"236.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"256.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"276.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"296.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"316.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"336.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"356.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"376.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"396.4\" y=\"204\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"88.4\" y=\"92\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Class VI\" fill=\"#1f2937\">Class VI</text>\n<text class=\"cat-label\" x=\"88.4\" y=\"132\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Class VII\" fill=\"#1f2937\">Class VII</text>\n<text class=\"cat-label\" x=\"88.4\" y=\"172\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Class VIII\" fill=\"#1f2937\">Class VIII</text>\n<rect class=\"bar\" data-cat=\"Class VI\" data-series=\"Boys\" x=\"96.4\" y=\"75\" width=\"140\" height=\"26\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VI\" data-series=\"Girls\" x=\"236.4\" y=\"75\" width=\"100\" height=\"26\" fill=\"url(#ch26f2390c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VII\" data-series=\"Boys\" x=\"96.4\" y=\"115\" width=\"180\" height=\"26\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VII\" data-series=\"Girls\" x=\"276.4\" y=\"115\" width=\"80\" height=\"26\" fill=\"url(#ch26f2390c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VIII\" data-series=\"Boys\" x=\"96.4\" y=\"155\" width=\"120\" height=\"26\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class VIII\" data-series=\"Girls\" x=\"216.4\" y=\"155\" width=\"160\" height=\"26\" fill=\"url(#ch26f2390c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"96.4\" y1=\"68\" x2=\"96.4\" y2=\"188\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"96.4\" y1=\"188\" x2=\"396.4\" y2=\"188\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"246.4\" y=\"222\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">pupils</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(28\\) boys",
        "correct": false,
        "feedback": "Chose \\(28\\) boys. Read the end of the whole bar, \\(28\\), as the Boys part; the bar shows boys and girls together, and the Boys part stops at \\(6\\) squares, \\(12\\) boys.",
        "misconceptionId": "G7-BARREAD:d16-A"
      },
      {
        "text": "\\(12\\) boys",
        "correct": true,
        "feedback": "Correct. The Boys part of the Class VIII bar is \\(6\\) squares and each square is \\(2\\) pupils, so \\(6 × 2 = 12\\) boys."
      },
      {
        "text": "\\(6\\) boys",
        "correct": false,
        "feedback": "Chose \\(6\\) boys. Gave the \\(6\\) squares of the Boys part as the number of boys; each square is \\(2\\) pupils, so \\(6 × 2 = 12\\) boys.",
        "misconceptionId": "G7-BARREAD:d16-C"
      },
      {
        "text": "\\(16\\) boys",
        "correct": false,
        "feedback": "Chose \\(16\\) boys. Read the Girls part of the Class VIII bar; the question asks for the boys, the first part, which is \\(6\\) squares, \\(12\\) boys.",
        "misconceptionId": "G7-WRONGQ:d16-D"
      }
    ],
    "backward": "No Stage 7 source covers a part of a compound bar chart; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d16-A",
        "description": "Chose \\(28\\) boys",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the end of the whole bar, \\(28\\), as the Boys part; the bar shows boys and girls together, and the Boys part stops at \\(6\\) squares, \\(12\\) boys.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d16-C",
        "description": "Chose \\(6\\) boys",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave the \\(6\\) squares of the Boys part as the number of boys; each square is \\(2\\) pupils, so \\(6 × 2 = 12\\) boys.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-WRONGQ:d16-D",
        "description": "Chose \\(16\\) boys",
        "rootCause": "Wrong Value Reported — Read the Girls part of the Class VIII bar; the question asks for the boys, the first part, which is \\(6\\) squares, \\(12\\) boys.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "tier": "H",
    "question": "In finding the mean, which step is first wrong? Data (runs): \\(10\\), \\(25\\), \\(12\\), \\(18\\), \\(15\\), \\(10\\) Step 1: \\(10 + 25 + 12 + 18 + 15 + 10 = 90\\) Step 2: The \\(10\\) appears twice, so there are \\(6\\) values Step 3: \\(90 ÷ 5 = 18\\)",
    "options": [
      {
        "text": "Step 3: \\(90 ÷ 5 = 18\\)",
        "correct": true,
        "feedback": "Correct. The total is \\(90\\) and there are \\(6\\) values, as Step 2 says, but Step 3 divides by \\(5\\). The mean is \\(90 ÷ 6 = 15\\) runs."
      },
      {
        "text": "Step 2: The \\(10\\) appears twice, so there are \\(6\\) values",
        "correct": false,
        "feedback": "Chose Step 2. Thought a repeated value counts once, giving \\(5\\) values; each place in the list is a value, so there are \\(6\\) and Step 2 is right. The slip is in Step 3.",
        "misconceptionId": "G7-STEP:d17-B"
      },
      {
        "text": "Step 1: \\(10 + 25 + 12 + 18 + 15 + 10 = 90\\)",
        "correct": false,
        "feedback": "Chose Step 1. Thought the repeated \\(10\\) should be added only once; each place in the list is a value, so the total is \\(10 + 25 + 12 + 18 + 15 + 10 = 90\\) and Step 1 is right.",
        "misconceptionId": "G7-STEP:d17-C"
      },
      {
        "text": "No step is wrong: \\(90 ÷ 5 = 18\\)",
        "correct": false,
        "feedback": "Chose No step is wrong. Saw that \\(90 ÷ 5 = 18\\) is a whole number and took that as a sign it is right; the mean divides by the \\(6\\) values counted in Step 2, so Step 3 is wrong and the mean is \\(15\\) runs.",
        "misconceptionId": "G7-STEP:d17-D"
      }
    ],
    "backward": "No Stage 7 source covers the first wrong step in a mean working; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:d17-B",
        "description": "Chose Step 2: The \\(10\\) appears twice, so there are \\(6\\) values",
        "rootCause": "Error Location Misidentified — Thought a repeated value counts once, giving \\(5\\) values; each place in the list is a value, so there are \\(6\\) and Step 2 is right.",
        "remediation": "The slip is in Step 3."
      },
      {
        "misconceptionId": "G7-STEP:d17-C",
        "description": "Chose Step 1: \\(10 + 25 + 12 + 18 + 15 + 10 = 90\\)",
        "rootCause": "Error Location Misidentified — Thought the repeated \\(10\\) should be added only once; each place in the list is a value, so the total is \\(10 + 25 + 12 + 18 + 15 + 10 = 90\\) and Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:d17-D",
        "description": "Chose No step is wrong: \\(90 ÷ 5 = 18\\)",
        "rootCause": "Error Location Misidentified — Saw that \\(90 ÷ 5 = 18\\) is a whole number and took that as a sign it is right; the mean divides by the \\(6\\) values counted in Step 2, so Step 3 is wrong and the mean is \\(15\\) runs.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "tier": "H",
    "question": "Find the difference in height between the greatest rise's start and the greatest fall's end.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 326 652\" width=\"326\" height=\"652\" role=\"img\" aria-label=\"A sapling height graph drawn on a coordinate grid with w from 0 to 7 and h from 0 to 40; one square across is 1 week and one square up is 2 cm; a graph is drawn in straight sections through (0, 14), (1, 10), (2, 30), (3, 38), (4, 40), (5, 28), (6, 32), (7, 34).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A sapling height graph drawn on a coordinate grid with w from 0 to 7 and h from 0 to 40; one square across is 1 week and one square up is 2 cm; a graph is drawn in straight sections through (0, 14), (1, 10), (2, 30), (3, 38), (4, 40), (5, 28), (6, 32), (7, 34).</title>\n<text class=\"caption\" x=\"163.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">sapling height graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"230\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"230\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"230\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"230\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"230\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"230\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"230\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"230\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"230\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"230\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"230\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"230\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"230\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"230\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"230\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"230\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"230\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"230\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"230\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"230\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"242\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,618 239,613 239,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">w (week)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h (cm)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,422 62,478 90,198 118,86 146,58 174,226 202,170 230,142\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"422\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"478\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"58\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(38\\) cm",
        "correct": false,
        "feedback": "Chose \\(38\\) cm. Added the two readings, \\(10 + 28 = 38\\), instead of finding the difference; the difference is \\(28 − 10 = 18\\) cm.",
        "misconceptionId": "G7-LINEREAD:d18-A"
      },
      {
        "text": "\\(2\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm. Used the end of the greatest rise, \\(30\\) cm, in place of its start; the start is \\(10\\) cm, so the difference is \\(28 − 10 = 18\\) cm.",
        "misconceptionId": "G7-LINEREAD:d18-B"
      },
      {
        "text": "\\(18\\) cm",
        "correct": true,
        "feedback": "Correct. The greatest rise is \\(20\\) cm, from \\(10\\) cm to \\(30\\) cm, so it starts at \\(10\\) cm; the greatest fall is \\(12\\) cm, from \\(40\\) cm to \\(28\\) cm, so it ends at \\(28\\) cm. The difference is \\(28 − 10 = 18\\) cm."
      },
      {
        "text": "\\(22\\) cm",
        "correct": false,
        "feedback": "Chose \\(22\\) cm. Took the reading in week \\(6\\), \\(32\\) cm, as the end of the greatest fall; the fall ends at \\(28\\) cm in week \\(5\\), so the difference is \\(28 − 10 = 18\\) cm.",
        "misconceptionId": "G7-LINEREAD:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the greatest rise and the greatest fall on one line graph; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEREAD:d18-A",
        "description": "Chose \\(38\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Added the two readings, \\(10 + 28 = 38\\), instead of finding the difference; the difference is \\(28 − 10 = 18\\) cm.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:d18-B",
        "description": "Chose \\(2\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Used the end of the greatest rise, \\(30\\) cm, in place of its start; the start is \\(10\\) cm, so the difference is \\(28 − 10 = 18\\) cm.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:d18-D",
        "description": "Chose \\(22\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Took the reading in week \\(6\\), \\(32\\) cm, as the end of the greatest fall; the fall ends at \\(28\\) cm in week \\(5\\), so the difference is \\(28 − 10 = 18\\) cm.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "tier": "H",
    "question": "The Music bar is twice the Art bar. How many pupils in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 331 296\" width=\"331\" height=\"296\" role=\"img\" aria-label=\"A vertical bar chart titled “Club members”, showing pupils for Chess, Art, Music, Drama and Dance; one square is 2 pupils and the axis is numbered every 2 from 0 to 20; values: Chess 12, Art 9, Drama 10, Dance 7; the bar for Music is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Club members”, showing pupils for Chess, Art, Music, Drama and Dance; one square is 2 pupils and the axis is numbered every 2 from 0 to 20; values: Chess 12, Art 9, Drama 10, Dance 7; the bar for Music is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"331\" height=\"296\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"165.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Club members</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"316.88\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"316.88\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"316.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"316.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"316.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"316.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"316.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"316.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"316.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"316.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"316.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">pupils</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Chess\" fill=\"#1f2937\">Chess</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Art\" fill=\"#1f2937\">Art</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Music\" fill=\"#1f2937\">Music</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Drama\" fill=\"#1f2937\">Drama</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Dance\" fill=\"#1f2937\">Dance</text>\n<rect class=\"bar\" data-cat=\"Chess\" x=\"48.88\" y=\"144\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Art\" x=\"104.88\" y=\"174\" width=\"32\" height=\"90\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Music\" x=\"160.88\" y=\"84\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Drama\" x=\"216.88\" y=\"164\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Dance\" x=\"272.88\" y=\"194\" width=\"32\" height=\"70\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"264\" x2=\"316.88\" y2=\"264\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"264\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(47\\) pupils",
        "correct": false,
        "feedback": "Chose \\(47\\) pupils. Took the Music bar to be the same as the Art bar, \\(9\\). Music is twice Art, \\(2 × 9 = 18\\), so the total is \\(12 + 9 + 18 + 10 + 7 = 56\\) pupils.",
        "misconceptionId": "G7-BARREAD:d19-A"
      },
      {
        "text": "\\(38\\) pupils",
        "correct": false,
        "feedback": "Chose \\(38\\) pupils. Added the four bars you can read, \\(12 + 9 + 10 + 7 = 38\\), and left the Music bar out. Music is \\(2 × 9 = 18\\), so the total is \\(38 + 18 = 56\\) pupils.",
        "misconceptionId": "G7-BARREAD:d19-B"
      },
      {
        "text": "\\(18\\) pupils",
        "correct": false,
        "feedback": "Chose \\(18\\) pupils. Found the Music bar, \\(2 × 9 = 18\\), and gave it as the total. The question asks for all the clubs: \\(12 + 9 + 18 + 10 + 7 = 56\\) pupils.",
        "misconceptionId": "G7-BARREAD:d19-C"
      },
      {
        "text": "\\(56\\) pupils",
        "correct": true,
        "feedback": "Correct. Music is twice Art, \\(2 × 9 = 18\\). The other bars are \\(12\\), \\(9\\), \\(10\\) and \\(7\\), so the total is \\(12 + 9 + 18 + 10 + 7 = 56\\) pupils."
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d19-A",
        "description": "Chose \\(47\\) pupils",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the Music bar to be the same as the Art bar, \\(9\\).",
        "remediation": "Music is twice Art, \\(2 × 9 = 18\\), so the total is \\(12 + 9 + 18 + 10 + 7 = 56\\) pupils."
      },
      {
        "misconceptionId": "G7-BARREAD:d19-B",
        "description": "Chose \\(38\\) pupils",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the four bars you can read, \\(12 + 9 + 10 + 7 = 38\\), and left the Music bar out.",
        "remediation": "Music is \\(2 × 9 = 18\\), so the total is \\(38 + 18 = 56\\) pupils."
      },
      {
        "misconceptionId": "G7-BARREAD:d19-C",
        "description": "Chose \\(18\\) pupils",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Found the Music bar, \\(2 × 9 = 18\\), and gave it as the total.",
        "remediation": "The question asks for all the clubs: \\(12 + 9 + 18 + 10 + 7 = 56\\) pupils."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "tier": "H",
    "question": "What fraction of the pupils chose train?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 307 344\" width=\"307\" height=\"344\" role=\"img\" aria-label=\"A pie chart titled “How we reach school” of 36 pupils, with sectors for walk, bus, cycle, auto and train, drawn clockwise from the top in that order; angles: walk 90°, bus 70°, cycle 60°, auto 100°; the sector for train is labelled with its name only, for its angle to be read or worked out.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “How we reach school” of 36 pupils, with sectors for walk, bus, cycle, auto and train, drawn clockwise from the top in that order; angles: walk 90°, bus 70°, cycle 60°, auto 100°; the sector for train is labelled with its name only, for its angle to be read or worked out.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"307\" height=\"344\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch6db13314-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch6db13314-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern><pattern id=\"ch6db13314-lines\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#eeb480\"/><line x1=\"0\" y1=\"3\" x2=\"6\" y2=\"3\" stroke=\"#802626\" stroke-width=\"1.6\"/></pattern></defs>\n<text class=\"title\" x=\"153.36\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">How we reach school</text>\n<text class=\"of\" x=\"153.36\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">36 pupils in all</text>\n<path class=\"sector\" data-cat=\"walk\" d=\"M 168.24 191.81 L 168.24 81.81 A 110 110 0 0 1 278.24 191.81 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"bus\" d=\"M 168.24 191.81 L 278.24 191.81 A 110 110 0 0 1 205.86 295.18 Z\" fill=\"url(#ch6db13314-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"cycle\" d=\"M 168.24 191.81 L 205.86 295.18 A 110 110 0 0 1 97.53 276.08 Z\" fill=\"url(#ch6db13314-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"auto\" d=\"M 168.24 191.81 L 97.53 276.08 A 110 110 0 0 1 97.53 107.55 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"train\" d=\"M 168.24 191.81 L 97.53 107.55 A 110 110 0 0 1 168.24 81.81 Z\" fill=\"url(#ch6db13314-lines)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"253.09\" y=\"102.96\" font-size=\"13\" text-anchor=\"start\" data-cat=\"walk\" fill=\"#1f2937\">walk</text>\n<text class=\"angle\" x=\"216.46\" y=\"148.09\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"walk\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n<text class=\"cat-label\" x=\"266.54\" y=\"274.64\" font-size=\"13\" text-anchor=\"start\" data-cat=\"bus\" fill=\"#1f2937\">bus</text>\n<text class=\"angle\" x=\"224.11\" y=\"235.43\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"bus\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">70°</text>\n<text class=\"cat-label\" x=\"147.4\" y=\"323.99\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"cycle\" fill=\"#1f2937\">cycle</text>\n<text class=\"angle\" x=\"156.4\" y=\"263.48\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"cycle\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n<text class=\"cat-label\" x=\"48.24\" y=\"195.81\" font-size=\"13\" text-anchor=\"end\" data-cat=\"auto\" fill=\"#1f2937\">auto</text>\n<text class=\"angle\" x=\"100.04\" y=\"196.31\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"auto\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">100°</text>\n<text class=\"cat-label\" x=\"127.2\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"train\" fill=\"#1f2937\">train</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(\\frac{8}{9}\\) of the pupils",
        "correct": false,
        "feedback": "Chose \\(\\frac{8}{9}\\) of the pupils. Added the four sectors that show, \\(90 + 70 + 60 + 100 = 320\\)°, and wrote \\(320 ÷ 360 = \\frac{8}{9}\\), which is the other four; train is \\(360 − 320 = 40\\)°, and \\(40 ÷ 360 = \\frac{1}{9}\\).",
        "misconceptionId": "G7-PIEANGLE:d20-A"
      },
      {
        "text": "\\(\\frac{1}{9}\\) of the pupils",
        "correct": true,
        "feedback": "Correct. The angles that show add to \\(90 + 70 + 60 + 100 = 320\\), so train is \\(360 − 320 = 40\\)°, and \\(40 ÷ 360 = \\frac{1}{9}\\) of the pupils."
      },
      {
        "text": "\\(\\frac{5}{18}\\) of the pupils",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{18}\\) of the pupils. Used the auto sector, \\(100 ÷ 360 = \\frac{5}{18}\\), the largest sector drawn; train is \\(40\\)°, and \\(40 ÷ 360 = \\frac{1}{9}\\).",
        "misconceptionId": "G7-PIEANGLE:d20-C"
      },
      {
        "text": "\\(\\frac{7}{18}\\) of the pupils",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{18}\\) of the pupils. Left the auto sector out of the sum, \\(90 + 70 + 60 = 220\\), so train came to \\(360 − 220 = 140\\)° and \\(140 ÷ 360 = \\frac{7}{18}\\); the four sectors add to \\(320\\), train is \\(40\\)°, and \\(40 ÷ 360 = \\frac{1}{9}\\).",
        "misconceptionId": "G7-PIEANGLE:d20-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:d20-A",
        "description": "Chose \\(\\frac{8}{9}\\) of the pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Added the four sectors that show, \\(90 + 70 + 60 + 100 = 320\\)°, and wrote \\(320 ÷ 360 = \\frac{8}{9}\\), which is the other four; train is \\(360 − 320 = 40\\)°, and \\(40 ÷ 360 = \\frac{1}{9}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d20-C",
        "description": "Chose \\(\\frac{5}{18}\\) of the pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used the auto sector, \\(100 ÷ 360 = \\frac{5}{18}\\), the largest sector drawn; train is \\(40\\)°, and \\(40 ÷ 360 = \\frac{1}{9}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d20-D",
        "description": "Chose \\(\\frac{7}{18}\\) of the pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Left the auto sector out of the sum, \\(90 + 70 + 60 = 220\\), so train came to \\(360 − 220 = 140\\)° and \\(140 ÷ 360 = \\frac{7}{18}\\); the four sectors add to \\(320\\), train is \\(40\\)°, and \\(40 ÷ 360 = \\frac{1}{9}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Which step is first wrong in finding this mean? Data (kg): \\(9\\), \\(14\\), \\(20\\), \\(6\\), \\(11\\) Step 1: \\(9 + 14 + 20 + 6 + 11 = 60\\) Step 2: Count the values: there are \\(5\\) Step 3: \\(60 ÷ 4 = 15\\)",
    "options": [
      {
        "text": "Step 1: \\(9 + 14 + 20 + 6 + 11 = 60\\)",
        "correct": false,
        "feedback": "Chose Step 1. Thought the values must be put in order before they are added; adding does not depend on order, and the total is \\(60\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r1-A"
      },
      {
        "text": "Step 2: Count the values: there are \\(5\\)",
        "correct": false,
        "feedback": "Chose Step 2. Thought the count should be one less than the number of values; there are \\(5\\) values in the list, so Step 2 is right. The slip is in Step 3.",
        "misconceptionId": "G7-STEP:r1-B"
      },
      {
        "text": "Step 3: \\(60 ÷ 4 = 15\\)",
        "correct": true,
        "feedback": "Correct. The total is \\(60\\) and there are \\(5\\) values, as Step 2 says, but Step 3 divides by \\(4\\). The mean is \\(60 ÷ 5 = 12\\) kg."
      },
      {
        "text": "No step is wrong: \\(60 ÷ 4 = 15\\)",
        "correct": false,
        "feedback": "Chose No step is wrong. Read the Step 3 answer, \\(15\\), as one of the values near the middle and trusted it; the mean divides the total by the \\(5\\) values counted in Step 2, so \\(60 ÷ 5 = 12\\) kg and Step 3 is wrong.",
        "misconceptionId": "G7-STEP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first wrong step in a mean working.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r1-A",
        "description": "Chose Step 1: \\(9 + 14 + 20 + 6 + 11 = 60\\)",
        "rootCause": "Error Location Misidentified — Thought the values must be put in order before they are added; adding does not depend on order, and the total is \\(60\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r1-B",
        "description": "Chose Step 2: Count the values: there are \\(5\\)",
        "rootCause": "Error Location Misidentified — Thought the count should be one less than the number of values; there are \\(5\\) values in the list, so Step 2 is right.",
        "remediation": "The slip is in Step 3."
      },
      {
        "misconceptionId": "G7-STEP:r1-D",
        "description": "Chose No step is wrong: \\(60 ÷ 4 = 15\\)",
        "rootCause": "Error Location Misidentified — Read the Step 3 answer, \\(15\\), as one of the values near the middle and trusted it; the mean divides the total by the \\(5\\) values counted in Step 2, so \\(60 ÷ 5 = 12\\) kg and Step 3 is wrong.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the difference in mass between the greatest rise's start and the greatest fall's end.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 326 652\" width=\"326\" height=\"652\" role=\"img\" aria-label=\"A rice sales graph drawn on a coordinate grid with w from 0 to 7 and k from 0 to 40; one square across is 1 week and one square up is 2 kg; a graph is drawn in straight sections through (0, 20), (1, 12), (2, 6), (3, 24), (4, 34), (5, 14), (6, 22), (7, 18).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rice sales graph drawn on a coordinate grid with w from 0 to 7 and k from 0 to 40; one square across is 1 week and one square up is 2 kg; a graph is drawn in straight sections through (0, 20), (1, 12), (2, 6), (3, 24), (4, 34), (5, 14), (6, 22), (7, 18).</title>\n<text class=\"caption\" x=\"163.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">rice sales graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"230\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"230\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"230\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"230\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"230\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"230\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"230\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"230\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"230\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"230\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"230\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"230\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"230\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"230\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"230\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"230\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"230\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"230\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"230\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"230\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"242\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"248,618 239,613 239,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"246\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">w (week)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">k (kg)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,338 62,450 90,534 118,282 146,142 174,422 202,310 230,366\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"338\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"450\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"534\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"422\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"310\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"230\" cy=\"366\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\) kg",
        "correct": false,
        "feedback": "Chose \\(18\\) kg. Gave the greatest rise itself; the question asks for the difference between two readings, \\(14\\) kg and \\(6\\) kg, which is \\(8\\) kg.",
        "misconceptionId": "G7-WRONGQ:r2-A"
      },
      {
        "text": "\\(10\\) kg",
        "correct": false,
        "feedback": "Chose \\(10\\) kg. Took the end of the greatest rise, \\(24\\) kg, as its start; the start is \\(6\\) kg, so the difference is \\(14 − 6 = 8\\) kg.",
        "misconceptionId": "G7-LINEREAD:r2-B"
      },
      {
        "text": "\\(28\\) kg",
        "correct": false,
        "feedback": "Chose \\(28\\) kg. Used the top of the greatest fall, \\(34\\) kg, in place of its end; the fall ends at \\(14\\) kg, so the difference is \\(14 − 6 = 8\\) kg.",
        "misconceptionId": "G7-LINEREAD:r2-C"
      },
      {
        "text": "\\(8\\) kg",
        "correct": true,
        "feedback": "Correct. The greatest rise is \\(18\\) kg, from \\(6\\) kg to \\(24\\) kg, so it starts at \\(6\\) kg; the greatest fall is \\(20\\) kg, from \\(34\\) kg to \\(14\\) kg, so it ends at \\(14\\) kg. The difference is \\(14 − 6 = 8\\) kg."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the greatest rise and the greatest fall on one line graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r2-A",
        "description": "Chose \\(18\\) kg",
        "rootCause": "Wrong Value Reported — Gave the greatest rise itself; the question asks for the difference between two readings, \\(14\\) kg and \\(6\\) kg, which is \\(8\\) kg.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-LINEREAD:r2-B",
        "description": "Chose \\(10\\) kg",
        "rootCause": "Line Graph Point or Change Misread — Took the end of the greatest rise, \\(24\\) kg, as its start; the start is \\(6\\) kg, so the difference is \\(14 − 6 = 8\\) kg.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:r2-C",
        "description": "Chose \\(28\\) kg",
        "rootCause": "Line Graph Point or Change Misread — Used the top of the greatest fall, \\(34\\) kg, in place of its end; the fall ends at \\(14\\) kg, so the difference is \\(14 − 6 = 8\\) kg.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "The Thursday bar is three times the Tuesday bar. Find the total rainfall.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 375 296\" width=\"375\" height=\"296\" role=\"img\" aria-label=\"A vertical bar chart titled “Village rainfall”, showing mm for Monday, Tuesday, Wednesday and Thursday; one square is 2 mm and the axis is numbered every 2 from 0 to 20; values: Monday 14, Tuesday 6, Wednesday 13; the bar for Thursday is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Village rainfall”, showing mm for Monday, Tuesday, Wednesday and Thursday; one square is 2 mm and the axis is numbered every 2 from 0 to 20; values: Monday 14, Tuesday 6, Wednesday 13; the bar for Thursday is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"375\" height=\"296\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"187.36\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Village rainfall</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"360.72\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"360.72\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"360.72\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"360.72\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"360.72\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"360.72\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"360.72\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"360.72\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"360.72\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"360.72\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"360.72\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">mm</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"cat-label\" x=\"77.36\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<text class=\"cat-label\" x=\"158.32\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Tuesday\" fill=\"#1f2937\">Tuesday</text>\n<text class=\"cat-label\" x=\"239.28\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Wednesday\" fill=\"#1f2937\">Wednesday</text>\n<text class=\"cat-label\" x=\"320.24\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Thursday\" fill=\"#1f2937\">Thursday</text>\n<rect class=\"bar\" data-cat=\"Monday\" x=\"61.36\" y=\"124\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tuesday\" x=\"142.32\" y=\"204\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wednesday\" x=\"223.28\" y=\"134\" width=\"32\" height=\"130\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thursday\" x=\"304.24\" y=\"84\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"264\" x2=\"360.72\" y2=\"264\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"264\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(51\\) mm",
        "correct": true,
        "feedback": "Correct. Thursday is three times Tuesday, \\(3 × 6 = 18\\). With \\(14\\), \\(6\\) and \\(13\\) the total is \\(14 + 6 + 13 + 18 = 51\\) mm."
      },
      {
        "text": "\\(45\\) mm",
        "correct": false,
        "feedback": "Chose \\(45\\) mm. Took Thursday as twice Tuesday, \\(2 × 6 = 12\\), so \\(14 + 6 + 13 + 12 = 45\\). Three times Tuesday is \\(3 × 6 = 18\\), so the total is \\(51\\) mm.",
        "misconceptionId": "G7-DOUBLE:r3-B"
      },
      {
        "text": "\\(42\\) mm",
        "correct": false,
        "feedback": "Chose \\(42\\) mm. Added \\(3\\) to Tuesday instead of multiplying, \\(6 + 3 = 9\\), so \\(14 + 6 + 13 + 9 = 42\\). Three times Tuesday is \\(3 × 6 = 18\\), so the total is \\(51\\) mm.",
        "misconceptionId": "G7-OPSWAP:r3-C"
      },
      {
        "text": "\\(33\\) mm",
        "correct": false,
        "feedback": "Chose \\(33\\) mm. Added the three bars you can read, \\(14 + 6 + 13 = 33\\), and left Thursday out. Thursday is \\(3 × 6 = 18\\), so the total is \\(33 + 18 = 51\\) mm.",
        "misconceptionId": "G7-PROBTOTAL:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a hidden bar found from another bar, then the total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DOUBLE:r3-B",
        "description": "Chose \\(45\\) mm",
        "rootCause": "Number Counted Twice or Left Out — Took Thursday as twice Tuesday, \\(2 × 6 = 12\\), so \\(14 + 6 + 13 + 12 = 45\\).",
        "remediation": "Three times Tuesday is \\(3 × 6 = 18\\), so the total is \\(51\\) mm."
      },
      {
        "misconceptionId": "G7-OPSWAP:r3-C",
        "description": "Chose \\(42\\) mm",
        "rootCause": "Wrong Operation Substituted — Added \\(3\\) to Tuesday instead of multiplying, \\(6 + 3 = 9\\), so \\(14 + 6 + 13 + 9 = 42\\).",
        "remediation": "Three times Tuesday is \\(3 × 6 = 18\\), so the total is \\(51\\) mm."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r3-D",
        "description": "Chose \\(33\\) mm",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the three bars you can read, \\(14 + 6 + 13 = 33\\), and left Thursday out.",
        "remediation": "Thursday is \\(3 × 6 = 18\\), so the total is \\(33 + 18 = 51\\) mm."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Players chose cricket or chess. How many chose chess? Venn: only cricket \\(8\\), both ☐, only chess \\(14\\), neither \\(3\\), total \\(42\\)",
    "options": [
      {
        "text": "\\(34\\) players",
        "correct": false,
        "feedback": "Chose \\(34\\) players. Left the neither region out when finding the both region, \\(42 − 8 − 14 = 20\\), so chess was \\(14 + 20 = 34\\). The \\(3\\) who chose neither are part of the \\(42\\): both is \\(42 − 8 − 14 − 3 = 17\\), and chess is \\(14 + 17 = 31\\) players.",
        "misconceptionId": "G7-OVERLAP:r4-A"
      },
      {
        "text": "\\(31\\) players",
        "correct": true,
        "feedback": "Correct. The both region is \\(42 − 8 − 14 − 3 = 17\\), and chess is only chess and both, so \\(14 + 17 = 31\\) players."
      },
      {
        "text": "\\(39\\) players",
        "correct": false,
        "feedback": "Chose \\(39\\) players. Gave everyone who chose cricket or chess, \\(42 − 3 = 39\\). The question asks about chess, so the both region is \\(17\\) and chess is \\(14 + 17 = 31\\) players.",
        "misconceptionId": "G7-WRONGQ:r4-C"
      },
      {
        "text": "\\(48\\) players",
        "correct": false,
        "feedback": "Chose \\(48\\) players. Added the both region twice, \\(14 + 17 + 17 = 48\\). The both region is counted once in the chess set: \\(14 + 17 = 31\\) players.",
        "misconceptionId": "G7-OVERLAP:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to the both region, then finding one set of a Venn diagram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r4-A",
        "description": "Chose \\(34\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Left the neither region out when finding the both region, \\(42 − 8 − 14 = 20\\), so chess was \\(14 + 20 = 34\\).",
        "remediation": "The \\(3\\) who chose neither are part of the \\(42\\): both is \\(42 − 8 − 14 − 3 = 17\\), and chess is \\(14 + 17 = 31\\) players."
      },
      {
        "misconceptionId": "G7-WRONGQ:r4-C",
        "description": "Chose \\(39\\) players",
        "rootCause": "Wrong Value Reported — Gave everyone who chose cricket or chess, \\(42 − 3 = 39\\).",
        "remediation": "The question asks about chess, so the both region is \\(17\\) and chess is \\(14 + 17 = 31\\) players."
      },
      {
        "misconceptionId": "G7-OVERLAP:r4-D",
        "description": "Chose \\(48\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the both region twice, \\(14 + 17 + 17 = 48\\).",
        "remediation": "The both region is counted once in the chess set: \\(14 + 17 = 31\\) players."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "Bus and cycle are equal. How many pupils chose bus?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 287 300\" width=\"287\" height=\"300\" role=\"img\" aria-label=\"A pie chart titled “Our class vote” of 120 pupils, with sectors for walk, bus, cycle and auto, drawn clockwise from the top in that order; angles: walk 90°, auto 78°; the sectors for bus and cycle are labelled with their names only, for their angles to be read or worked out.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Our class vote” of 120 pupils, with sectors for walk, bus, cycle and auto, drawn clockwise from the top in that order; angles: walk 90°, auto 78°; the sectors for bus and cycle are labelled with their names only, for their angles to be read or worked out.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"287\" height=\"300\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch0dc4bff0-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch0dc4bff0-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"143.24\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Our class vote</text>\n<text class=\"of\" x=\"143.24\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">120 pupils in all</text>\n<path class=\"sector\" data-cat=\"walk\" d=\"M 153.38 174 L 153.38 64 A 110 110 0 0 1 263.38 174 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"bus\" d=\"M 153.38 174 L 263.38 174 A 110 110 0 0 1 141.88 283.4 Z\" fill=\"url(#ch0dc4bff0-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"cycle\" d=\"M 153.38 174 L 141.88 283.4 A 110 110 0 0 1 45.79 151.13 Z\" fill=\"url(#ch0dc4bff0-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"auto\" d=\"M 153.38 174 L 45.79 151.13 A 110 110 0 0 1 153.38 64 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"238.23\" y=\"85.15\" font-size=\"13\" text-anchor=\"start\" data-cat=\"walk\" fill=\"#1f2937\">walk</text>\n<text class=\"angle\" x=\"201.61\" y=\"130.28\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"walk\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n<text class=\"cat-label\" x=\"233.68\" y=\"277.18\" font-size=\"13\" text-anchor=\"start\" data-cat=\"bus\" fill=\"#1f2937\">bus</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"258.53\" font-size=\"13\" text-anchor=\"end\" data-cat=\"cycle\" fill=\"#1f2937\">cycle</text>\n<text class=\"cat-label\" x=\"77.86\" y=\"76.74\" font-size=\"13\" text-anchor=\"end\" data-cat=\"auto\" fill=\"#1f2937\">auto</text>\n<text class=\"angle\" x=\"110.46\" y=\"125.5\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"auto\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">78°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(64\\) pupils",
        "correct": false,
        "feedback": "Chose \\(64\\) pupils. Found the pupils for bus and cycle together, \\(192\\)° of the \\(360\\)°, and did not share them between the two sectors; bus is half of that, \\(32\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:r5-A"
      },
      {
        "text": "\\(45\\) pupils",
        "correct": false,
        "feedback": "Chose \\(45\\) pupils. Took only the walk angle from \\(360\\), \\(360 − 90 = 270\\), and forgot the auto sector; with both, \\(90 + 78 = 168\\), \\(360 − 168 = 192\\), half is \\(96\\)°, and \\(96 ÷ 360 × 120 = 32\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:r5-B"
      },
      {
        "text": "\\(28\\) pupils",
        "correct": false,
        "feedback": "Chose \\(28\\) pupils. Halved the angles that show, \\(168 ÷ 2 = 84\\)°, instead of halving what is left; \\(360 − 168 = 192\\), half is \\(96\\)°, and \\(96 ÷ 360 × 120 = 32\\) pupils.",
        "misconceptionId": "G7-OPSWAP:r5-C"
      },
      {
        "text": "\\(32\\) pupils",
        "correct": true,
        "feedback": "Correct. The angles that show add to \\(90 + 78 = 168\\), so bus and cycle share \\(360 − 168 = 192\\)°, which is \\(96\\)° each, and \\(96 ÷ 360 × 120 = 32\\) pupils."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the count of a sector when two sectors are equal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:r5-A",
        "description": "Chose \\(64\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the pupils for bus and cycle together, \\(192\\)° of the \\(360\\)°, and did not share them between the two sectors; bus is half of that, \\(32\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:r5-B",
        "description": "Chose \\(45\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Took only the walk angle from \\(360\\), \\(360 − 90 = 270\\), and forgot the auto sector; with both, \\(90 + 78 = 168\\), \\(360 − 168 = 192\\), half is \\(96\\)°, and \\(96 ÷ 360 × 120 = 32\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-OPSWAP:r5-C",
        "description": "Chose \\(28\\) pupils",
        "rootCause": "Wrong Operation Substituted — Halved the angles that show, \\(168 ÷ 2 = 84\\)°, instead of halving what is left; \\(360 − 168 = 192\\), half is \\(96\\)°, and \\(96 ÷ 360 × 120 = 32\\) pupils.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the median of the plant heights under \\(40\\) cm. Stem-and-leaf: \\(1\\) | \\(4\\) \\(9\\); \\(2\\) | \\(6\\); \\(3\\) | \\(3\\) \\(3\\) \\(7\\) \\(8\\); \\(4\\) | \\(1\\) \\(3\\) \\(7\\); \\(5\\) | \\(2\\) Key: \\(1\\) | \\(4\\) means \\(14\\) cm",
    "options": [
      {
        "text": "\\(37\\) cm",
        "correct": false,
        "feedback": "Chose \\(37\\) cm. Used the middle of all \\(11\\) heights, so the limit of \\(40\\) cm was never applied; the heights under \\(40\\) cm have a median of \\(33\\) cm.",
        "misconceptionId": "G7-AVGTYPE:r6-A"
      },
      {
        "text": "\\(33\\) cm",
        "correct": true,
        "feedback": "Correct. The heights under \\(40\\) cm are \\(14\\), \\(19\\), \\(26\\), \\(33\\), \\(33\\), \\(37\\) and \\(38\\), which is \\(7\\) values. The middle is at position \\((7 + 1) ÷ 2 = 4\\), so the median is the 4th value, \\(33\\) cm."
      },
      {
        "text": "\\(38\\) cm",
        "correct": false,
        "feedback": "Chose \\(38\\) cm. Took the last height under \\(40\\) cm instead of the middle one; the middle of the \\(7\\) heights is the 4th, which is \\(33\\) cm.",
        "misconceptionId": "G7-MEDIANORDER:r6-C"
      },
      {
        "text": "\\(45\\) cm",
        "correct": false,
        "feedback": "Chose \\(45\\) cm. Worked on the heights over \\(40\\) cm, the wrong side of the limit; the question asks for those under \\(40\\) cm, and their median is \\(33\\) cm.",
        "misconceptionId": "G7-WRONGQ:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the median of part of a stem-and-leaf diagram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:r6-A",
        "description": "Chose \\(37\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Used the middle of all \\(11\\) heights, so the limit of \\(40\\) cm was never applied; the heights under \\(40\\) cm have a median of \\(33\\) cm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:r6-C",
        "description": "Chose \\(38\\) cm",
        "rootCause": "Median Taken Without Ordering the Data — Took the last height under \\(40\\) cm instead of the middle one; the middle of the \\(7\\) heights is the 4th, which is \\(33\\) cm.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-WRONGQ:r6-D",
        "description": "Chose \\(45\\) cm",
        "rootCause": "Wrong Value Reported — Worked on the heights over \\(40\\) cm, the wrong side of the limit; the question asks for those under \\(40\\) cm, and their median is \\(33\\) cm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Of \\(40\\) players, \\(28\\) play hockey, \\(24\\) cricket, \\(4\\) neither. How many play both?",
    "options": [
      {
        "text": "\\(16\\) players",
        "correct": true,
        "feedback": "Correct. At least one sport: \\(40 − 4 = 36\\). Hockey and cricket add to \\(28 + 24 = 52\\), which counts the both group twice, so both is \\(52 − 36 = 16\\) players."
      },
      {
        "text": "\\(48\\) players",
        "correct": false,
        "feedback": "Chose \\(48\\) players. Took the \\(4\\) who play neither off the sum of the sets, \\(52 − 4 = 48\\). The neither group is outside both sets, so take away the \\(36\\) who play at least one: \\(52 − 36 = 16\\) players.",
        "misconceptionId": "G7-OVERLAP:r7-B"
      },
      {
        "text": "\\(4\\) players",
        "correct": false,
        "feedback": "Chose \\(4\\) players. Took the cricket set from the hockey set, \\(28 − 24 = 4\\), as a difference. Both is found from the overlap: \\(28 + 24 = 52\\) and \\(52 − 36 = 16\\) players.",
        "misconceptionId": "G7-OVERLAP:r7-C"
      },
      {
        "text": "\\(12\\) players",
        "correct": false,
        "feedback": "Chose \\(12\\) players. Took the cricket set from the players who play at least one, \\(36 − 24 = 12\\), which is only hockey. Both is the overlap of the two sets: \\(28 + 24 = 52\\) and \\(52 − 36 = 16\\) players.",
        "misconceptionId": "G7-OVERLAP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the number in both sets of a Venn diagram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:r7-B",
        "description": "Chose \\(48\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the \\(4\\) who play neither off the sum of the sets, \\(52 − 4 = 48\\).",
        "remediation": "The neither group is outside both sets, so take away the \\(36\\) who play at least one: \\(52 − 36 = 16\\) players."
      },
      {
        "misconceptionId": "G7-OVERLAP:r7-C",
        "description": "Chose \\(4\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the cricket set from the hockey set, \\(28 − 24 = 4\\), as a difference.",
        "remediation": "Both is found from the overlap: \\(28 + 24 = 52\\) and \\(52 − 36 = 16\\) players."
      },
      {
        "misconceptionId": "G7-OVERLAP:r7-D",
        "description": "Chose \\(12\\) players",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the cricket set from the players who play at least one, \\(36 − 24 = 12\\), which is only hockey.",
        "remediation": "Both is the overlap of the two sets: \\(28 + 24 = 52\\) and \\(52 − 36 = 16\\) players."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many more mm fell in Kaveri than in Nandi in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 411 318\" width=\"411\" height=\"318\" role=\"img\" aria-label=\"A horizontal dual bar chart titled “Rain in two villages”, showing mm for Monday, Tuesday, Wednesday and Thursday, with two bars for each: Nandi and Kaveri; one square is 2 mm and the axis is numbered every 2 from 0 to 30; Nandi: Monday 10, Tuesday 24, Wednesday 16, Thursday 6; Kaveri: Monday 28, Tuesday 26, Wednesday 22; the Kaveri bar for Thursday is drawn 8 and a half squares long, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal dual bar chart titled “Rain in two villages”, showing mm for Monday, Tuesday, Wednesday and Thursday, with two bars for each: Nandi and Kaveri; one square is 2 mm and the axis is numbered every 2 from 0 to 30; Nandi: Monday 10, Tuesday 24, Wednesday 16, Thursday 6; Kaveri: Monday 28, Tuesday 26, Wednesday 22; the Kaveri bar for Thursday is drawn 8 and a half squares long, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"411\" height=\"318\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chb995b8f4-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"205.2\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Rain in two villages</text>\n<rect class=\"swatch\" data-series=\"Nandi\" x=\"135.28\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"155.28\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Nandi\" fill=\"#1f2937\">Nandi</text>\n<rect class=\"swatch\" data-series=\"Kaveri\" x=\"210.48\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#chb995b8f4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"230.48\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Kaveri\" fill=\"#1f2937\">Kaveri</text>\n<line class=\"grid\" x1=\"88.96\" y1=\"68\" x2=\"88.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"108.96\" y1=\"68\" x2=\"108.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"128.96\" y1=\"68\" x2=\"128.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"148.96\" y1=\"68\" x2=\"148.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"168.96\" y1=\"68\" x2=\"168.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"188.96\" y1=\"68\" x2=\"188.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"208.96\" y1=\"68\" x2=\"208.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"228.96\" y1=\"68\" x2=\"228.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"248.96\" y1=\"68\" x2=\"248.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"268.96\" y1=\"68\" x2=\"268.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"288.96\" y1=\"68\" x2=\"288.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"308.96\" y1=\"68\" x2=\"308.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"328.96\" y1=\"68\" x2=\"328.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"348.96\" y1=\"68\" x2=\"348.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"368.96\" y1=\"68\" x2=\"368.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"388.96\" y1=\"68\" x2=\"388.96\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"88.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"108.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"128.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"148.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"168.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"188.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"208.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"228.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"248.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"268.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"288.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"308.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"328.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"348.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"368.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"388.96\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"97\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"147\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Tuesday\" fill=\"#1f2937\">Tuesday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"197\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Wednesday\" fill=\"#1f2937\">Wednesday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"247\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Thursday\" fill=\"#1f2937\">Thursday</text>\n<rect class=\"bar\" data-cat=\"Monday\" data-series=\"Nandi\" x=\"88.96\" y=\"75\" width=\"100\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Monday\" data-series=\"Kaveri\" x=\"88.96\" y=\"93\" width=\"280\" height=\"18\" fill=\"url(#chb995b8f4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tuesday\" data-series=\"Nandi\" x=\"88.96\" y=\"125\" width=\"240\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tuesday\" data-series=\"Kaveri\" x=\"88.96\" y=\"143\" width=\"260\" height=\"18\" fill=\"url(#chb995b8f4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wednesday\" data-series=\"Nandi\" x=\"88.96\" y=\"175\" width=\"160\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wednesday\" data-series=\"Kaveri\" x=\"88.96\" y=\"193\" width=\"220\" height=\"18\" fill=\"url(#chb995b8f4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thursday\" data-series=\"Nandi\" x=\"88.96\" y=\"225\" width=\"60\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thursday\" data-series=\"Kaveri\" x=\"88.96\" y=\"243\" width=\"170\" height=\"18\" fill=\"url(#chb995b8f4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"88.96\" y1=\"68\" x2=\"88.96\" y2=\"268\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"88.96\" y1=\"268\" x2=\"388.96\" y2=\"268\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"238.96\" y=\"302\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">mm</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\) mm",
        "correct": false,
        "feedback": "Chose \\(20\\) mm. Added the three bars of Kaveri that show their values, \\(28 + 26 + 22 = 76\\), and left the Thursday bar out; \\(76 − 56 = 20\\), but Thursday adds \\(17\\) mm, so \\(93 − 56 = 37\\) mm.",
        "misconceptionId": "G7-BARREAD:r8-A"
      },
      {
        "text": "\\(36\\) mm",
        "correct": false,
        "feedback": "Chose \\(36\\) mm. Read the Thursday bar of Kaveri as \\(8\\) squares, \\(16\\) mm, so the total was \\(92\\); the bar ends half way to the 9th square, \\(17\\) mm, and \\(93 − 56 = 37\\) mm.",
        "misconceptionId": "G7-BARREAD:r8-B"
      },
      {
        "text": "\\(37\\) mm",
        "correct": true,
        "feedback": "Correct. Nandi adds to \\(10 + 24 + 16 + 6 = 56\\); the Kaveri bar for Thursday stops half way between the 8th and 9th squares, \\(17\\) mm, so Kaveri adds to \\(28 + 26 + 22 + 17 = 93\\); and \\(93 − 56 = 37\\) mm."
      },
      {
        "text": "\\(93\\) mm",
        "correct": false,
        "feedback": "Chose \\(93\\) mm. Gave the total for Kaveri only and did not take away Nandi, \\(56\\) mm; \\(93 − 56 = 37\\) mm.",
        "misconceptionId": "G7-PROBTOTAL:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the difference between the totals of two series of a double bar chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:r8-A",
        "description": "Chose \\(20\\) mm",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the three bars of Kaveri that show their values, \\(28 + 26 + 22 = 76\\), and left the Thursday bar out; \\(76 − 56 = 20\\), but Thursday adds \\(17\\) mm, so \\(93 − 56 = 37\\) mm.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:r8-B",
        "description": "Chose \\(36\\) mm",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the Thursday bar of Kaveri as \\(8\\) squares, \\(16\\) mm, so the total was \\(92\\); the bar ends half way to the 9th square, \\(17\\) mm, and \\(93 − 56 = 37\\) mm.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r8-D",
        "description": "Chose \\(93\\) mm",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave the total for Kaveri only and did not take away Nandi, \\(56\\) mm; \\(93 − 56 = 37\\) mm.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "Stratified sample of \\(10\\) (\\(28\\) men, \\(42\\) women): women's count; first wrong step? Step 1: \\(28 + 42 = 70\\) Step 2: \\(28 × 10 = 280\\) Step 3: \\(280 ÷ 70 = 4\\)",
    "options": [
      {
        "text": "Step 1: \\(28 + 42 = 70\\)",
        "correct": false,
        "feedback": "Chose Step 1: \\(28 + 42 = 70\\). Thought the total should be the gap between the groups \\((42 − 28 = 14)\\), but the total is the number of people in the village, \\(28 + 42 = 70\\), so Step 1 is right.",
        "misconceptionId": "G7-STEP:r9-A"
      },
      {
        "text": "Step 2: \\(28 × 10 = 280\\)",
        "correct": true,
        "feedback": "Correct. The women's share needs the women's own number, \\(42 × 10 = 420\\), but Step 2 uses the \\(28\\) men, so Step 2 is the first wrong step."
      },
      {
        "text": "Step 3: \\(280 ÷ 70 = 4\\)",
        "correct": false,
        "feedback": "Chose Step 3: \\(280 ÷ 70 = 4\\). Thought the line should divide by the women's own number \\((280 ÷ 42)\\); the share of the sample divides by the total of the village, \\(70\\), so Step 3 is right and the fault is earlier.",
        "misconceptionId": "G7-STEP:r9-C"
      },
      {
        "text": "No step is wrong: \\(280 ÷ 70 = 4\\)",
        "correct": false,
        "feedback": "Chose No step is wrong: \\(280 ÷ 70 = 4\\). Every line adds, multiplies and divides correctly, but Step 2 takes the men's \\(28\\), so it finds the men's count; the women's count is \\(420 ÷ 70 = 6\\).",
        "misconceptionId": "G7-STEP:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a stratified count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-STEP:r9-A",
        "description": "Chose Step 1: \\(28 + 42 = 70\\)",
        "rootCause": "Error Location Misidentified — Thought the total should be the gap between the groups \\((42 − 28 = 14)\\), but the total is the number of people in the village, \\(28 + 42 = 70\\), so Step 1 is right.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r9-C",
        "description": "Chose Step 3: \\(280 ÷ 70 = 4\\)",
        "rootCause": "Error Location Misidentified — Thought the line should divide by the women's own number \\((280 ÷ 42)\\); the share of the sample divides by the total of the village, \\(70\\), so Step 3 is right and the fault is earlier.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G7-STEP:r9-D",
        "description": "Chose No step is wrong: \\(280 ÷ 70 = 4\\)",
        "rootCause": "Error Location Misidentified — Every line adds, multiplies and divides correctly, but Step 2 takes the men's \\(28\\), so it finds the men's count; the women's count is \\(420 ÷ 70 = 6\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which step, if any, is first to go wrong in comparing the means? Data Boys (marks): \\(24\\), \\(36\\), \\(30\\), \\(28\\), \\(33\\), \\(29\\) Data Girls (marks): \\(36\\), \\(28\\), \\(34\\), \\(38\\) Step 1: \\(24 + 36 + 30 + 28 + 33 + 29 = 180\\) Step 2: \\(180 ÷ 6 = 30\\) Step 3: \\((36 + 28 + 34 + 38) ÷ 4 = 34\\) Step 4: \\(34\\) is greater than \\(30\\), so Girls have the greater mean",
    "options": [
      {
        "text": "Step 4: \\(34\\) is greater than \\(30\\), so Girls have the greater mean",
        "correct": false,
        "feedback": "Chose Step 4. Thought Boys, with the greater total (\\(180\\) to \\(136\\)), must have the greater mean; the means are compared, \\(30\\) and \\(34\\), so Girls are greater.",
        "misconceptionId": "G7-AVGTYPE:r10-A"
      },
      {
        "text": "Step 2: \\(180 ÷ 6 = 30\\)",
        "correct": false,
        "feedback": "Chose Step 2. Thought the total of \\(180\\) should be divided by \\(2\\), the number of groups; the mean of Boys divides by their own \\(6\\) values, so \\(180 ÷ 6 = 30\\) is right.",
        "misconceptionId": "G7-AVGTYPE:r10-B"
      },
      {
        "text": "No step is wrong: Girls have the greater mean (\\(34\\) marks to \\(30\\) marks)",
        "correct": true,
        "feedback": "Correct. The total of Boys is \\(180\\) and \\(180 ÷ 6 = 30\\), the total of Girls is \\(136\\) and \\(136 ÷ 4 = 34\\), and \\(34\\) is greater than \\(30\\), so every step is right and Girls have the greater mean."
      },
      {
        "text": "Step 3: \\((36 + 28 + 34 + 38) ÷ 4 = 34\\)",
        "correct": false,
        "feedback": "Chose Step 3. Thought the middle of the four values, \\(35\\), was needed; the mean is the total divided by the count, \\(136 ÷ 4 = 34\\), which is right.",
        "misconceptionId": "G7-AVGTYPE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two distributions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:r10-A",
        "description": "Chose Step 4: \\(34\\) is greater than \\(30\\), so Girls have the greater mean",
        "rootCause": "Mean, Median, Mode and Range Confused — Thought Boys, with the greater total (\\(180\\) to \\(136\\)), must have the greater mean; the means are compared, \\(30\\) and \\(34\\), so Girls are greater.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r10-B",
        "description": "Chose Step 2: \\(180 ÷ 6 = 30\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Thought the total of \\(180\\) should be divided by \\(2\\), the number of groups; the mean of Boys divides by their own \\(6\\) values, so \\(180 ÷ 6 = 30\\) is right.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r10-D",
        "description": "Chose Step 3: \\((36 + 28 + 34 + 38) ÷ 4 = 34\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Thought the middle of the four values, \\(35\\), was needed; the mean is the total divided by the count, \\(136 ÷ 4 = 34\\), which is right.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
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
  title: "Statistics — Speed & Strategy",
  subtitle: "Grade 7 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every statistics cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on.</p><p>Each question carries a tier letter, which records how we built the question rather than telling you anything you need in order to answer it. In this chapter data are shown in several ways. A Data line lists the values of one group with the unit in brackets, such as Data (runs): 3, 7, 11; a blank ☐ stands for one missing value. A Table line gives each label with its number, such as Table: tea 12, coffee 8; a table with rows and columns writes each row as its name, a dash and its cells, with the rows separated by semicolons. A Tally line shows each stroke | as 1 and each struck bundle ||||/ as 5. A Stem-and-leaf line shows each stem, a bar and its leaves, such as 2 | 0 3 3 8, and the Key line says what one entry means, such as 2 | 3 means 23 kg. A Venn line and a Carroll line give the number in each part of the diagram. A Pie line gives each sector's angle, such as walk 90°; a degree sign is used in this chapter only for these angles. The mean is the total of the values divided by how many there are. The median is the middle value when the values are in order (the mean of the two middle values when there are two). The mode is the value or category that occurs most often. The range is the largest value minus the smallest. Some questions show a chart or a graph; a value that a question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
  timedSeconds: 1800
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
