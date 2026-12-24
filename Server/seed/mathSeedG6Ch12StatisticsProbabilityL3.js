// Statistics and Probability — Grade 6, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-statistics-probability-level-3.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch12StatisticsProbabilityL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-12-statistics-probability";
const CHAPTER_NAME = "Statistics and Probability";
const LEVEL = 3;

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
    "question": "Meena wants to know if most mangoes are ripe. Which mangoes should she check?",
    "options": [
      {
        "text": "the \\(24\\) mangoes on top of one basket",
        "correct": false,
        "feedback": "Chose the \\(24\\) mangoes on top of one basket. Took every mango from the top of a single basket, where the ripest may have been placed, and one basket cannot speak for the whole stall. \\(2\\) from each of the \\(12\\) baskets gives \\(2 × 12 = 24\\) from everywhere.",
        "misconceptionId": "G6-SAMPLE:w1-A"
      },
      {
        "text": "\\(1\\) mango from each of \\(3\\) baskets",
        "correct": false,
        "feedback": "Chose \\(1\\) mango from each of \\(3\\) baskets. Trusted only \\(1 × 3 = 3\\) mangoes, far too few, since one unripe mango swings the result. \\(2\\) from each of the \\(12\\) baskets gives \\(2 × 12 = 24\\) mangoes and leaves no basket out.",
        "misconceptionId": "G6-ALWAYSTRUE:w1-B"
      },
      {
        "text": "\\(2\\) mangoes from each of the \\(12\\) baskets",
        "correct": true,
        "feedback": "Correct. \\(2 × 12 = 24\\) mangoes, as many as the largest other samples, and they come from every basket, so no part of the stall is left out."
      },
      {
        "text": "the \\(24\\) biggest mangoes at the stall",
        "correct": false,
        "feedback": "Chose the \\(24\\) biggest mangoes at the stall. Picked out the biggest mangoes, which are likely to be the ripest, so the sample leans towards the prediction. \\(2\\) from each of the \\(12\\) baskets, \\(2 × 12 = 24\\), is just as large and fair.",
        "misconceptionId": "G6-SAMPLE:w1-D"
      }
    ],
    "retryHint": "For each sample, ask how many mangoes it checks and whether it could favour ripe or unripe ones.",
    "backward": "New in this chapter; no Stage 6 source covers samples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SAMPLE:w1-A",
        "description": "Chose the \\(24\\) mangoes on top of one basket",
        "rootCause": "Biased or Too-Small Sample Trusted — Took every mango from the top of a single basket, where the ripest may have been placed, and one basket cannot speak for the whole stall.",
        "remediation": "\\(2\\) from each of the \\(12\\) baskets gives \\(2 × 12 = 24\\) from everywhere."
      },
      {
        "misconceptionId": "G6-ALWAYSTRUE:w1-B",
        "description": "Chose \\(1\\) mango from each of \\(3\\) baskets",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted only \\(1 × 3 = 3\\) mangoes, far too few, since one unripe mango swings the result.",
        "remediation": "\\(2\\) from each of the \\(12\\) baskets gives \\(2 × 12 = 24\\) mangoes and leaves no basket out."
      },
      {
        "misconceptionId": "G6-SAMPLE:w1-D",
        "description": "Chose the \\(24\\) biggest mangoes at the stall",
        "rootCause": "Biased or Too-Small Sample Trusted — Picked out the biggest mangoes, which are likely to be the ripest, so the sample leans towards the prediction.",
        "remediation": "\\(2\\) from each of the \\(12\\) baskets, \\(2 × 12 = 24\\), is just as large and fair."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "Find the calf's greatest rise in mass from one week to the next. Line graph (kg): week \\(0\\) \\(30\\), week \\(1\\) \\(32\\), week \\(2\\) \\(38\\), week \\(3\\) \\(41\\), week \\(4\\) \\(42\\)",
    "options": [
      {
        "text": "\\(42\\) kg",
        "correct": false,
        "feedback": "Chose \\(42\\) kg. Gave the greatest mass, at week \\(4\\), instead of the greatest rise from one week to the next.",
        "misconceptionId": "G6-LINEREAD:w2-A"
      },
      {
        "text": "\\(9\\) kg",
        "correct": false,
        "feedback": "Chose \\(9\\) kg. Measured from week \\(1\\) to week \\(3\\), \\(41 − 32 = 9\\), which spans two weeks, not one.",
        "misconceptionId": "G6-DATATYPE:w2-B"
      },
      {
        "text": "\\(12\\) kg",
        "correct": false,
        "feedback": "Chose \\(12\\) kg. Found the rise over the whole four weeks, \\(42 − 30 = 12\\), instead of the rise in one week.",
        "misconceptionId": "G6-LINEREAD:w2-C"
      },
      {
        "text": "\\(6\\) kg",
        "correct": true,
        "feedback": "Correct. The weekly rises are \\(32 − 30 = 2\\), \\(38 − 32 = 6\\), \\(41 − 38 = 3\\) and \\(42 − 41 = 1\\). The greatest is \\(6\\), so \\(6\\) kg."
      }
    ],
    "retryHint": "Work out how much the mass went up in each week, one week at a time, and compare.",
    "backward": "6Dh1, representing, extracting and interpreting data in tables, graphs, charts and diagrams, including line graphs, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:w2-A",
        "description": "Chose \\(42\\) kg",
        "rootCause": "Line Graph Point or Change Misread — Gave the greatest mass, at week \\(4\\), instead of the greatest rise from one week to the next.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-DATATYPE:w2-B",
        "description": "Chose \\(9\\) kg",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Measured from week \\(1\\) to week \\(3\\), \\(41 − 32 = 9\\), which spans two weeks, not one.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G6-LINEREAD:w2-C",
        "description": "Chose \\(12\\) kg",
        "rootCause": "Line Graph Point or Change Misread — Found the rise over the whole four weeks, \\(42 − 30 = 12\\), instead of the rise in one week.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "Three classes collected these bottles. Which is the largest key giving whole symbols? Data: \\(30\\), \\(40\\), \\(60\\)",
    "options": [
      {
        "text": "\\(10\\) bottles",
        "correct": true,
        "feedback": "Correct. \\(10\\) is the HCF of \\(30\\), \\(40\\) and \\(60\\), since \\(30 ÷ 10 = 3\\), \\(40 ÷ 10 = 4\\) and \\(60 ÷ 10 = 6\\) whole symbols."
      },
      {
        "text": "\\(5\\) bottles",
        "correct": false,
        "feedback": "Chose \\(5\\) bottles. Picked \\(5\\), which divides all three counts, but \\(10\\) divides them too and is larger.",
        "misconceptionId": "G6-COMPARE:w3-B"
      },
      {
        "text": "\\(60\\) bottles",
        "correct": false,
        "feedback": "Chose \\(60\\) bottles. Used the biggest count, \\(60\\), as the key, so \\(30\\) and \\(40\\) bottles would each be less than one whole symbol.",
        "misconceptionId": "G6-PICTKEY:w3-C"
      },
      {
        "text": "\\(20\\) bottles",
        "correct": false,
        "feedback": "Chose \\(20\\) bottles. Checked only \\(40\\) and \\(60\\), which \\(20\\) divides, and missed that \\(30 ÷ 20\\) is not a whole number of symbols.",
        "misconceptionId": "G6-PICTKEY:w3-D"
      }
    ],
    "retryHint": "List the numbers that go exactly into all three counts, then pick the biggest one on that list.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:w3-B",
        "description": "Chose \\(5\\) bottles",
        "rootCause": "Values Not Actually Compared — Picked \\(5\\), which divides all three counts, but \\(10\\) divides them too and is larger.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-PICTKEY:w3-C",
        "description": "Chose \\(60\\) bottles",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Used the biggest count, \\(60\\), as the key, so \\(30\\) and \\(40\\) bottles would each be less than one whole symbol.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:w3-D",
        "description": "Chose \\(20\\) bottles",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Checked only \\(40\\) and \\(60\\), which \\(20\\) divides, and missed that \\(30 ÷ 20\\) is not a whole number of symbols.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A bead is taken from this bag. Find the probability it is not green. Table: green \\(2\\), red \\(3\\), white \\(2\\)",
    "options": [
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{7}\\). Counted only the green beads, \\(2\\) of the \\(7\\), which is the probability of green. The beads that are not green number \\(3 + 2 = 5\\), so \\(\\frac{5}{7}\\).",
        "misconceptionId": "G6-PROBEVENT:w4-A"
      },
      {
        "text": "\\(\\frac{5}{7}\\)",
        "correct": true,
        "feedback": "Correct. There are \\(2 + 3 + 2 = 7\\) beads, and the red and white ones, \\(3 + 2 = 5\\), are not green, so the probability is \\(\\frac{5}{7}\\)."
      },
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{7}\\). Counted only the red beads as not green and forgot the white ones, which are not green either. \\(3 + 2 = 5\\) beads are not green, so \\(\\frac{5}{7}\\).",
        "misconceptionId": "G6-PROBTOTAL:w4-C"
      },
      {
        "text": "\\(\\frac{5}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{2}\\). Put the \\(5\\) beads that are not green over the \\(2\\) green ones, which gives more than \\(1\\). A probability puts them over all \\(7\\) beads, so \\(\\frac{5}{7}\\).",
        "misconceptionId": "G6-PROBTOTAL:w4-D"
      }
    ],
    "retryHint": "Point to each colour in the table and say whether it is green or not, then count the beads in each group.",
    "backward": "New in this chapter; no Stage 6 source covers theoretical probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBEVENT:w4-A",
        "description": "Chose \\(\\frac{2}{7}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted only the green beads, \\(2\\) of the \\(7\\), which is the probability of green.",
        "remediation": "The beads that are not green number \\(3 + 2 = 5\\), so \\(\\frac{5}{7}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:w4-C",
        "description": "Chose \\(\\frac{3}{7}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted only the red beads as not green and forgot the white ones, which are not green either.",
        "remediation": "\\(3 + 2 = 5\\) beads are not green, so \\(\\frac{5}{7}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:w4-D",
        "description": "Chose \\(\\frac{5}{2}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(5\\) beads that are not green over the \\(2\\) green ones, which gives more than \\(1\\).",
        "remediation": "A probability puts them over all \\(7\\) beads, so \\(\\frac{5}{7}\\)."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median noon temperature, in °C, over these four days. Table: Mon \\(27\\), Tue \\(31\\), Wed \\(24\\), Thu \\(35\\)",
    "options": [
      {
        "text": "\\(27\\) °C",
        "correct": false,
        "feedback": "Chose \\(27\\) °C. Gave the lower of the two middle temperatures after ordering, as if four values had one middle value. Half-way between \\(27\\) and \\(31\\) is the median: \\(27 + 31 = 58\\) and \\(58 ÷ 2 = 29\\), so \\(29\\) °C.",
        "misconceptionId": "G6-NEGATIVE:w5-A"
      },
      {
        "text": "\\(27.5\\) °C",
        "correct": false,
        "feedback": "Chose \\(27.5\\) °C. Paired the two days in the middle of the table, Tue and Wed, without ordering: \\(31 + 24 = 55\\) and \\(55 ÷ 2 = 27.5\\). In order, \\(24\\), \\(27\\), \\(31\\), \\(35\\), the middle pair is \\(27\\) and \\(31\\), giving \\(29\\) °C.",
        "misconceptionId": "G6-MEDIANORDER:w5-B"
      },
      {
        "text": "\\(29\\) °C",
        "correct": true,
        "feedback": "Correct. In order: \\(24\\), \\(27\\), \\(31\\), \\(35\\). The middle pair is \\(27\\) and \\(31\\), so \\(27 + 31 = 58\\) and \\(58 ÷ 2 = 29\\), giving \\(29\\) °C."
      },
      {
        "text": "\\(58\\) °C",
        "correct": false,
        "feedback": "Chose \\(58\\) °C. Summed the middle pair, \\(27 + 31 = 58\\), and forgot to halve that sum. \\(58 ÷ 2 = 29\\), so \\(29\\) °C.",
        "misconceptionId": "G6-MEDIANORDER:w5-D"
      }
    ],
    "retryHint": "Put the four temperatures in order, smallest first, before you decide.",
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years, extended here to the median of an even count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-NEGATIVE:w5-A",
        "description": "Chose \\(27\\) °C",
        "rootCause": "Negative Number Error (Temperature) — Gave the lower of the two middle temperatures after ordering, as if four values had one middle value.",
        "remediation": "Half-way between \\(27\\) and \\(31\\) is the median: \\(27 + 31 = 58\\) and \\(58 ÷ 2 = 29\\), so \\(29\\) °C."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:w5-B",
        "description": "Chose \\(27.5\\) °C",
        "rootCause": "Median Taken Without Ordering the Data — Paired the two days in the middle of the table, Tue and Wed, without ordering: \\(31 + 24 = 55\\) and \\(55 ÷ 2 = 27.5\\).",
        "remediation": "In order, \\(24\\), \\(27\\), \\(31\\), \\(35\\), the middle pair is \\(27\\) and \\(31\\), giving \\(29\\) °C."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:w5-D",
        "description": "Chose \\(58\\) °C",
        "rootCause": "Median Taken Without Ordering the Data — Summed the middle pair, \\(27 + 31 = 58\\), and forgot to halve that sum.",
        "remediation": "\\(58 ÷ 2 = 29\\), so \\(29\\) °C."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Sohan says the mean is \\(3\\) mangoes. Is he right? Pictogram (one symbol = \\(4\\) mangoes): Ramu \\(2\\), Lata \\(5\\), Kiran \\(2\\)",
    "options": [
      {
        "text": "Yes: \\(2 + 5 + 2 = 9\\) and \\(9 ÷ 3 = 3\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(2 + 5 + 2 = 9\\) and \\(9 ÷ 3 = 3\\). Averaged the symbols and left out the key; each symbol is \\(4\\) mangoes, so the rows are \\(8\\), \\(20\\) and \\(8\\) and the mean is \\(36 ÷ 3 = 12\\).",
        "misconceptionId": "G6-PICTKEY:w6-A"
      },
      {
        "text": "Yes: there are \\(3\\) children, so the mean is \\(3\\) mangoes",
        "correct": false,
        "feedback": "Chose Yes: there are \\(3\\) children, so the mean is \\(3\\) mangoes. Used the number of children as the mean; the count is what the total is divided by: \\(36 ÷ 3 = 12\\).",
        "misconceptionId": "G6-AVGTYPE:w6-B"
      },
      {
        "text": "No: the mean is \\(36\\) mangoes, the total of the three rows",
        "correct": false,
        "feedback": "Chose No: the mean is \\(36\\) mangoes, the total of the three rows. Added the rows, \\(8 + 20 + 8 = 36\\), and stopped before sharing; \\(36 ÷ 3 = 12\\), so the mean is \\(12\\) mangoes.",
        "misconceptionId": "G6-AVGTYPE:w6-C"
      },
      {
        "text": "No: \\(8 + 20 + 8 = 36\\) and \\(36 ÷ 3 = 12\\), so the mean is \\(12\\) mangoes",
        "correct": true,
        "feedback": "Correct. With the key the rows are \\(2 × 4 = 8\\), \\(5 × 4 = 20\\) and \\(2 × 4 = 8\\) mangoes; \\(8 + 20 + 8 = 36\\) and \\(36 ÷ 3 = 12\\), so Sohan is wrong and the mean is \\(12\\) mangoes."
      }
    ],
    "retryHint": "Turn each row of symbols into mangoes with the key before you test what Sohan says.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:w6-A",
        "description": "Chose Yes: \\(2 + 5 + 2 = 9\\) and \\(9 ÷ 3 = 3\\)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Averaged the symbols and left out the key; each symbol is \\(4\\) mangoes, so the rows are \\(8\\), \\(20\\) and \\(8\\) and the mean is \\(36 ÷ 3 = 12\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-AVGTYPE:w6-B",
        "description": "Chose Yes: there are \\(3\\) children, so the mean is \\(3\\) mangoes",
        "rootCause": "Mean, Median, Mode and Range Confused — Used the number of children as the mean; the count is what the total is divided by: \\(36 ÷ 3 = 12\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-AVGTYPE:w6-C",
        "description": "Chose No: the mean is \\(36\\) mangoes, the total of the three rows",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the rows, \\(8 + 20 + 8 = 36\\), and stopped before sharing; \\(36 ÷ 3 = 12\\), so the mean is \\(12\\) mangoes.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mean number of goals scored by these five players. Table: Rohit \\(14\\), Sunil \\(3\\), Imran \\(21\\), Dev \\(9\\), Amir \\(18\\)",
    "options": [
      {
        "text": "\\(13\\)",
        "correct": true,
        "feedback": "Correct. \\(14 + 3 + 21 + 9 + 18 = 65\\), and there are \\(5\\) players: \\(65 ÷ 5 = 13\\)."
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Went half-way between the fewest and the most goals, \\(3 + 21 = 24\\) and \\(24 ÷ 2 = 12\\), using only two of the five players. The mean uses all five: \\(14 + 3 + 21 + 9 + 18 = 65\\) and \\(65 ÷ 5 = 13\\).",
        "misconceptionId": "G6-MEDIANORDER:w7-B"
      },
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Ordered the goals, \\(3\\), \\(9\\), \\(14\\), \\(18\\), \\(21\\), and gave the middle number, which is the median, not the mean. \\(65 ÷ 5 = 13\\).",
        "misconceptionId": "G6-MEDIANORDER:w7-C"
      },
      {
        "text": "\\(65\\)",
        "correct": false,
        "feedback": "Chose \\(65\\). Added everyone's goals, \\(14 + 3 + 21 + 9 + 18 = 65\\), which is the team's total, and did not share it among the players. \\(65 ÷ 5 = 13\\).",
        "misconceptionId": "G6-OTHER:w7-D"
      }
    ],
    "retryHint": "Write all five goal counts in one sum first, then share that sum fairly among the players.",
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEDIANORDER:w7-B",
        "description": "Chose \\(12\\)",
        "rootCause": "Median Taken Without Ordering the Data — Went half-way between the fewest and the most goals, \\(3 + 21 = 24\\) and \\(24 ÷ 2 = 12\\), using only two of the five players.",
        "remediation": "The mean uses all five: \\(14 + 3 + 21 + 9 + 18 = 65\\) and \\(65 ÷ 5 = 13\\)."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:w7-C",
        "description": "Chose \\(14\\)",
        "rootCause": "Median Taken Without Ordering the Data — Ordered the goals, \\(3\\), \\(9\\), \\(14\\), \\(18\\), \\(21\\), and gave the middle number, which is the median, not the mean.",
        "remediation": "\\(65 ÷ 5 = 13\\)."
      },
      {
        "misconceptionId": "G6-OTHER:w7-D",
        "description": "Chose \\(65\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Added everyone's goals, \\(14 + 3 + 21 + 9 + 18 = 65\\), which is the team's total, and did not share it among the players.",
        "remediation": "\\(65 ÷ 5 = 13\\)."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A seedling was measured each week. Find the mean of its heights. Line graph (cm): week \\(1\\) \\(2\\), week \\(2\\) \\(4\\), week \\(3\\) \\(7\\), week \\(4\\) \\(11\\), week \\(5\\) \\(16\\)",
    "options": [
      {
        "text": "a mean of \\(10\\) cm",
        "correct": false,
        "feedback": "Chose a mean of \\(10\\) cm. Divided by the \\(4\\) gaps between the weeks, \\(40 ÷ 4 = 10\\), instead of by the \\(5\\) readings: \\(40 ÷ 5 = 8\\).",
        "misconceptionId": "G6-MEANCOUNT:w8-A"
      },
      {
        "text": "a mean of \\(8\\) cm",
        "correct": true,
        "feedback": "Correct. \\(2 + 4 + 7 + 11 + 16 = 40\\) and there are \\(5\\) readings, so \\(40 ÷ 5 = 8\\) and the mean is \\(8\\) cm."
      },
      {
        "text": "a mean of \\(9\\) cm",
        "correct": false,
        "feedback": "Chose a mean of \\(9\\) cm. Took the point halfway between the first and last heights, \\(2 + 16 = 18\\) and \\(18 ÷ 2 = 9\\); the mean uses all five, \\(40 ÷ 5 = 8\\).",
        "misconceptionId": "G6-MEDIANORDER:w8-C"
      },
      {
        "text": "a mean of \\(40\\) cm",
        "correct": false,
        "feedback": "Chose a mean of \\(40\\) cm. Added the five heights, \\(2 + 4 + 7 + 11 + 16 = 40\\), and did not divide; \\(40 ÷ 5 = 8\\), so \\(8\\) cm.",
        "misconceptionId": "G6-AVGTYPE:w8-D"
      }
    ],
    "retryHint": "Write down every week's height first, then think about how many heights there are.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEANCOUNT:w8-A",
        "description": "Chose a mean of \\(10\\) cm",
        "rootCause": "Mean Shared by the Wrong Count — Divided by the \\(4\\) gaps between the weeks, \\(40 ÷ 4 = 10\\), instead of by the \\(5\\) readings: \\(40 ÷ 5 = 8\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:w8-C",
        "description": "Chose a mean of \\(9\\) cm",
        "rootCause": "Median Taken Without Ordering the Data — Took the point halfway between the first and last heights, \\(2 + 16 = 18\\) and \\(18 ÷ 2 = 9\\); the mean uses all five, \\(40 ÷ 5 = 8\\).",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G6-AVGTYPE:w8-D",
        "description": "Chose a mean of \\(40\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the five heights, \\(2 + 4 + 7 + 11 + 16 = 40\\), and did not divide; \\(40 ÷ 5 = 8\\), so \\(8\\) cm.",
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
    "clusterName": "Collecting and organising data",
    "question": "In a class of \\(40\\), how many pupils are in both clubs? Table: chess club \\(20\\), music club \\(18\\), neither \\(8\\)",
    "options": [
      {
        "text": "\\(12\\) pupils",
        "correct": false,
        "feedback": "Chose \\(12\\) pupils. Found the pupils in music only, \\(40 − 8 − 20 = 12\\), and gave them as both; the \\(20\\) in chess already include the pupils in both. \\(40 − 8 = 32\\) are in a club, \\(20 + 18 = 38\\), and \\(38 − 32 = 6\\), so \\(6\\) pupils.",
        "misconceptionId": "G6-OVERLAP:d1-A"
      },
      {
        "text": "\\(6\\) pupils",
        "correct": true,
        "feedback": "Correct. \\(40 − 8 = 32\\) pupils are in a club. The clubs list \\(20 + 18 = 38\\) names, \\(6\\) more than \\(32\\) because each pupil in both is listed twice: \\(38 − 32 = 6\\), so \\(6\\) pupils."
      },
      {
        "text": "\\(32\\) pupils",
        "correct": false,
        "feedback": "Chose \\(32\\) pupils. Stopped at \\(40 − 8 = 32\\), the pupils in at least one club, and gave that as the answer. The two clubs list \\(20 + 18 = 38\\) names, so \\(38 − 32 = 6\\) pupils are in both.",
        "misconceptionId": "G6-OVERLAP:d1-C"
      },
      {
        "text": "\\(2\\) pupils",
        "correct": false,
        "feedback": "Chose \\(2\\) pupils. Took the difference of the two clubs, \\(20 − 18 = 2\\), which compares the clubs but says nothing about pupils in both. \\(20 + 18 = 38\\) is \\(38 − 32 = 6\\) more than the \\(32\\) pupils in a club, so \\(6\\) pupils.",
        "misconceptionId": "G6-OVERLAP:d1-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers Venn counts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:d1-A",
        "description": "Chose \\(12\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the pupils in music only, \\(40 − 8 − 20 = 12\\), and gave them as both; the \\(20\\) in chess already include the pupils in both.",
        "remediation": "\\(40 − 8 = 32\\) are in a club, \\(20 + 18 = 38\\), and \\(38 − 32 = 6\\), so \\(6\\) pupils."
      },
      {
        "misconceptionId": "G6-OVERLAP:d1-C",
        "description": "Chose \\(32\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Stopped at \\(40 − 8 = 32\\), the pupils in at least one club, and gave that as the answer.",
        "remediation": "The two clubs list \\(20 + 18 = 38\\) names, so \\(38 − 32 = 6\\) pupils are in both."
      },
      {
        "misconceptionId": "G6-OVERLAP:d1-D",
        "description": "Chose \\(2\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took the difference of the two clubs, \\(20 − 18 = 2\\), which compares the clubs but says nothing about pupils in both.",
        "remediation": "\\(20 + 18 = 38\\) is \\(38 − 32 = 6\\) more than the \\(32\\) pupils in a club, so \\(6\\) pupils."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "Both classes' pupils go in one pie chart. Find the angle for walkers. Table: Class A — walk \\(8\\), bus \\(7\\); Class B — walk \\(10\\), bus \\(5\\)",
    "options": [
      {
        "text": "\\(216\\)°",
        "correct": true,
        "feedback": "Correct. The walkers are \\(8 + 10 = 18\\), and all the pupils are \\(8 + 7 + 10 + 5 = 30\\). One pupil is \\(360 ÷ 30 = 12\\) degrees, and \\(18 × 12 = 216\\), so \\(216\\)°."
      },
      {
        "text": "\\(192\\)°",
        "correct": false,
        "feedback": "Chose \\(192\\)°. Worked out a pie chart for Class A alone: \\(8 + 7 = 15\\) pupils, so \\(360 ÷ 15 = 24\\) and \\(8 × 24 = 192\\); the chart holds both classes.",
        "misconceptionId": "G6-PIEANGLE:d2-B"
      },
      {
        "text": "\\(120\\)°",
        "correct": false,
        "feedback": "Chose \\(120\\)°. Counted only Class B's \\(10\\) walkers against all \\(30\\) pupils, \\(10 × 12 = 120\\), and left out Class A's \\(8\\) walkers.",
        "misconceptionId": "G6-CLASSES:d2-C"
      },
      {
        "text": "\\(18\\)°",
        "correct": false,
        "feedback": "Chose \\(18\\)°. Used the \\(18\\) walkers as the angle, one degree for each pupil; the whole pie chart is \\(360\\)°, so one pupil is \\(12\\) degrees.",
        "misconceptionId": "G6-PIEANGLE:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pie charts or two-way tables; \\(360\\)° about a point from Chapter 9 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:d2-B",
        "description": "Chose \\(192\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Worked out a pie chart for Class A alone: \\(8 + 7 = 15\\) pupils, so \\(360 ÷ 15 = 24\\) and \\(8 × 24 = 192\\); the chart holds both classes.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-CLASSES:d2-C",
        "description": "Chose \\(120\\)°",
        "rootCause": "Grouped Class Boundary Misread — Counted only Class B's \\(10\\) walkers against all \\(30\\) pupils, \\(10 × 12 = 120\\), and left out Class A's \\(8\\) walkers.",
        "remediation": "The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d2-D",
        "description": "Chose \\(18\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used the \\(18\\) walkers as the angle, one degree for each pupil; the whole pie chart is \\(360\\)°, so one pupil is \\(12\\) degrees.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "The bar chart omits top scorer Arjun. The range is \\(40\\) runs. Find his runs.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275 276\" width=\"275\" height=\"276\" role=\"img\" aria-label=\"A vertical bar chart titled “Runs in one match”, showing runs for each player: Hari, Anil, Sana and Meena; one square is 5 runs and the axis is numbered every 5 from 0 to 40; values: Hari 25, Anil 35, Meena 30; the bar for Sana is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Runs in one match”, showing runs for each player: Hari, Anil, Sana and Meena; one square is 5 runs and the axis is numbered every 5 from 0 to 40; values: Hari 25, Anil 35, Meena 30; the bar for Sana is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"275\" height=\"276\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"137.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs in one match</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"260.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"260.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"260.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"260.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"260.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"260.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"260.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"260.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"260.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Hari\" fill=\"#1f2937\">Hari</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Anil\" fill=\"#1f2937\">Anil</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Sana\" fill=\"#1f2937\">Sana</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Meena\" fill=\"#1f2937\">Meena</text>\n<rect class=\"bar\" data-cat=\"Hari\" x=\"48.88\" y=\"124\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Anil\" x=\"104.88\" y=\"84\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sana\" x=\"160.88\" y=\"184\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Meena\" x=\"216.88\" y=\"104\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"224\" x2=\"260.88\" y2=\"224\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"224\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"148.88\" y=\"260\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">player</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(55\\) runs",
        "correct": false,
        "feedback": "Chose \\(55\\) runs. Read Sana's short bar one grid line too high, as \\(15\\) runs, and then \\(15 + 40 = 55\\); her bar stops at the line numbered \\(10\\).",
        "misconceptionId": "G6-BARREAD:d3-A"
      },
      {
        "text": "\\(75\\) runs",
        "correct": false,
        "feedback": "Chose \\(75\\) runs. Added the range to the tallest bar shown, \\(35 + 40 = 75\\), but a range runs from the lowest score up to the top one.",
        "misconceptionId": "G6-BARREAD:d3-B"
      },
      {
        "text": "\\(65\\) runs",
        "correct": false,
        "feedback": "Chose \\(65\\) runs. Took Hari's bar of \\(25\\) runs as the lowest score, \\(25 + 40 = 65\\), but Sana's bar is shorter: \\(10 + 40 = 50\\).",
        "misconceptionId": "G6-BARREAD:d3-C"
      },
      {
        "text": "\\(50\\) runs",
        "correct": true,
        "feedback": "Correct. Sana's bar is the shortest, \\(2\\) squares, \\(2 × 5 = 10\\) runs; the range is the top score take away the lowest, so Arjun has \\(10 + 40 = 50\\) runs."
      }
    ],
    "backward": "6Dh1, reading a bar chart against its scale, from earlier years, extended here to working back from the range.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d3-A",
        "description": "Chose \\(55\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read Sana's short bar one grid line too high, as \\(15\\) runs, and then \\(15 + 40 = 55\\); her bar stops at the line numbered \\(10\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d3-B",
        "description": "Chose \\(75\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the range to the tallest bar shown, \\(35 + 40 = 75\\), but a range runs from the lowest score up to the top one.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d3-C",
        "description": "Chose \\(65\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took Hari's bar of \\(25\\) runs as the lowest score, \\(25 + 40 = 65\\), but Sana's bar is shorter: \\(10 + 40 = 50\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A pupil is picked at random. Give the probability they chose mango as a percentage. Table: Boys — mango \\(3\\), guava \\(2\\); Girls — mango \\(4\\), guava \\(11\\)",
    "options": [
      {
        "text": "\\(7\\%\\)",
        "correct": false,
        "feedback": "Chose \\(7\\%\\). Wrote the \\(7\\) mango pupils straight as a percentage, but \\(7\\) out of \\(20\\) pupils is not \\(7\\) out of \\(100\\). \\(\\frac{7}{20} = \\frac{35}{100} = 35\\%\\).",
        "misconceptionId": "G6-OTHER:d4-A"
      },
      {
        "text": "\\(60\\%\\)",
        "correct": false,
        "feedback": "Chose \\(60\\%\\). Used only the boys' row, \\(3\\) of the \\(3 + 2 = 5\\) boys, \\(\\frac{3}{5} = \\frac{60}{100} = 60\\%\\), but the pupil is picked from the whole class of \\(20\\). \\(\\frac{7}{20} = 35\\%\\).",
        "misconceptionId": "G6-TWOWAY:d4-B"
      },
      {
        "text": "\\(35\\%\\)",
        "correct": true,
        "feedback": "Correct. Mango was chosen by \\(3 + 4 = 7\\) pupils out of \\(3 + 2 + 4 + 11 = 20\\), so the probability is \\(\\frac{7}{20} = \\frac{35}{100} = 35\\%\\)."
      },
      {
        "text": "\\(15\\%\\)",
        "correct": false,
        "feedback": "Chose \\(15\\%\\). Took only the boys' \\(3\\) mango votes over all \\(20\\) pupils, \\(\\frac{3}{20} = \\frac{15}{100} = 15\\%\\), and left out the \\(4\\) girls who chose mango. \\(3 + 4 = 7\\), so \\(\\frac{7}{20} = 35\\%\\).",
        "misconceptionId": "G6-PROBTOTAL:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers probability as a number; Chapter 6 of this grade for a fraction as a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:d4-A",
        "description": "Chose \\(7\\%\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Wrote the \\(7\\) mango pupils straight as a percentage, but \\(7\\) out of \\(20\\) pupils is not \\(7\\) out of \\(100\\).",
        "remediation": "\\(\\frac{7}{20} = \\frac{35}{100} = 35\\%\\)."
      },
      {
        "misconceptionId": "G6-TWOWAY:d4-B",
        "description": "Chose \\(60\\%\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Used only the boys' row, \\(3\\) of the \\(3 + 2 = 5\\) boys, \\(\\frac{3}{5} = \\frac{60}{100} = 60\\%\\), but the pupil is picked from the whole class of \\(20\\).",
        "remediation": "\\(\\frac{7}{20} = 35\\%\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d4-D",
        "description": "Chose \\(15\\%\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took only the boys' \\(3\\) mango votes over all \\(20\\) pupils, \\(\\frac{3}{20} = \\frac{15}{100} = 15\\%\\), and left out the \\(4\\) girls who chose mango.",
        "remediation": "\\(3 + 4 = 7\\), so \\(\\frac{7}{20} = 35\\%\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "The pictogram gives books borrowed each day. Find the median number of books. Pictogram (one symbol = \\(5\\) books): Mon \\(3\\), Tue \\(5\\), Wed \\(2\\), Thu \\(7\\), Fri \\(6\\)",
    "options": [
      {
        "text": "\\(5\\)",
        "correct": false,
        "feedback": "Chose \\(5\\). Found the median of the symbol counts, \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(7\\), and forgot that each symbol stands for \\(5\\) books. \\(5 × 5 = 25\\), so the median is \\(25\\) books.",
        "misconceptionId": "G6-PICTKEY:d5-A"
      },
      {
        "text": "\\(10\\)",
        "correct": false,
        "feedback": "Chose \\(10\\). Took the middle day as listed, Wednesday with \\(2\\) symbols, \\(2 × 5 = 10\\), without ordering the days. In order, \\(10\\), \\(15\\), \\(25\\), \\(30\\), \\(35\\), the median is \\(25\\).",
        "misconceptionId": "G6-PICTKEY:d5-B"
      },
      {
        "text": "\\(25\\)",
        "correct": true,
        "feedback": "Correct. Each symbol is \\(5\\) books: \\(3 × 5 = 15\\), \\(5 × 5 = 25\\), \\(2 × 5 = 10\\), \\(7 × 5 = 35\\) and \\(6 × 5 = 30\\). In order, \\(10\\), \\(15\\), \\(25\\), \\(30\\), \\(35\\), the middle value is \\(25\\)."
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Found the mean of the five days, \\(15 + 25 + 10 + 35 + 30 = 115\\) and \\(115 ÷ 5 = 23\\), instead of the median. The middle of \\(10\\), \\(15\\), \\(25\\), \\(30\\), \\(35\\) is \\(25\\).",
        "misconceptionId": "G6-AVGTYPE:d5-D"
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d5-A",
        "description": "Chose \\(5\\)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Found the median of the symbol counts, \\(2\\), \\(3\\), \\(5\\), \\(6\\), \\(7\\), and forgot that each symbol stands for \\(5\\) books.",
        "remediation": "\\(5 × 5 = 25\\), so the median is \\(25\\) books."
      },
      {
        "misconceptionId": "G6-PICTKEY:d5-B",
        "description": "Chose \\(10\\)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Took the middle day as listed, Wednesday with \\(2\\) symbols, \\(2 × 5 = 10\\), without ordering the days.",
        "remediation": "In order, \\(10\\), \\(15\\), \\(25\\), \\(30\\), \\(35\\), the median is \\(25\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d5-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the mean of the five days, \\(15 + 25 + 10 + 35 + 30 = 115\\) and \\(115 ÷ 5 = 23\\), instead of the median.",
        "remediation": "The middle of \\(10\\), \\(15\\), \\(25\\), \\(30\\), \\(35\\) is \\(25\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "By how much does Class A's chess count (pie chart) exceed Class B's (bar chart)? Pie chart of \\(40\\) pupils: cricket \\(72\\)°, chess \\(243\\)°, kabaddi \\(45\\)° Bar chart (one square = \\(2\\) pupils): cricket \\(7\\) squares, chess \\(4\\) squares, kabaddi \\(5\\) squares",
    "options": [
      {
        "text": "\\(19\\) pupils",
        "correct": true,
        "feedback": "Correct. In Class A each pupil is \\(360 ÷ 40 = 9\\) degrees, so chess is \\(243 ÷ 9 = 27\\) pupils; in Class B chess is \\(4 × 2 = 8\\) pupils; \\(27 − 8 = 19\\), so \\(19\\) pupils."
      },
      {
        "text": "\\(23\\) pupils",
        "correct": false,
        "feedback": "Chose \\(23\\) pupils. Read Class B's chess bar as \\(4\\) pupils without the scale, \\(27 − 4 = 23\\); one square is \\(2\\) pupils, so Class B has \\(4 × 2 = 8\\) and \\(27 − 8 = 19\\).",
        "misconceptionId": "G6-BARREAD:d6-B"
      },
      {
        "text": "\\(35\\) pupils",
        "correct": false,
        "feedback": "Chose \\(35\\) pupils. Added the two classes' chess votes, \\(27 + 8 = 35\\), instead of finding the difference: \\(27 − 8 = 19\\).",
        "misconceptionId": "G6-CLASSES:d6-C"
      },
      {
        "text": "\\(25\\) pupils",
        "correct": false,
        "feedback": "Chose \\(25\\) pupils. Used the scale the wrong way round, dividing Class B's \\(4\\) squares by \\(2\\) to get \\(2\\) pupils, and \\(27 − 2 = 25\\); one square is \\(2\\) pupils, so \\(4\\) squares are \\(4 × 2 = 8\\), and \\(27 − 8 = 19\\).",
        "misconceptionId": "G6-BARREAD:d6-D"
      }
    ],
    "backward": "Earlier in this chapter: a pie chart angle as a count, and a bar read with its scale.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d6-B",
        "description": "Chose \\(23\\) pupils",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read Class B's chess bar as \\(4\\) pupils without the scale, \\(27 − 4 = 23\\); one square is \\(2\\) pupils, so Class B has \\(4 × 2 = 8\\) and \\(27 − 8 = 19\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-CLASSES:d6-C",
        "description": "Chose \\(35\\) pupils",
        "rootCause": "Grouped Class Boundary Misread — Added the two classes' chess votes, \\(27 + 8 = 35\\), instead of finding the difference: \\(27 − 8 = 19\\).",
        "remediation": "The class 10-19 holds 10 and 19 and everything between; 20 starts the next class. Count the scores inside one class only."
      },
      {
        "misconceptionId": "G6-BARREAD:d6-D",
        "description": "Chose \\(25\\) pupils",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Used the scale the wrong way round, dividing Class B's \\(4\\) squares by \\(2\\) to get \\(2\\) pupils, and \\(27 − 2 = 25\\); one square is \\(2\\) pupils, so \\(4\\) squares are \\(4 × 2 = 8\\), and \\(27 − 8 = 19\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "The classes are \\(0\\)-\\(9\\), \\(10\\)-\\(19\\), \\(20\\)-\\(29\\) and \\(30\\)-\\(39\\). Which class holds the middle sorted time? Data (minutes): \\(26\\), \\(15\\), \\(38\\), \\(4\\), \\(7\\), \\(35\\), \\(20\\), \\(18\\), \\(32\\)",
    "options": [
      {
        "text": "\\(0\\)-\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(0\\)-\\(9\\). Took the fifth time as it is printed, \\(7\\), which is in the class \\(0\\)-\\(9\\), without putting the list in order. In order, \\(4\\), \\(7\\), \\(15\\), \\(18\\), \\(20\\), \\(26\\), \\(32\\), \\(35\\), \\(38\\), the fifth time is \\(20\\), which is in the class \\(20\\)-\\(29\\).",
        "misconceptionId": "G6-MEDIANORDER:d7-A"
      },
      {
        "text": "\\(20\\)-\\(29\\)",
        "correct": true,
        "feedback": "Correct. In order: \\(4\\), \\(7\\), \\(15\\), \\(18\\), \\(20\\), \\(26\\), \\(32\\), \\(35\\), \\(38\\). With \\(9\\) times, \\(9 + 1 = 10\\) and \\(10 ÷ 2 = 5\\), so the middle one, the median, is the fifth, \\(20\\), and \\(20\\) is in the class \\(20\\)-\\(29\\)."
      },
      {
        "text": "\\(10\\)-\\(19\\)",
        "correct": false,
        "feedback": "Chose \\(10\\)-\\(19\\). Put the middle time, \\(20\\), in the class \\(10\\)-\\(19\\), as if \\(20\\) closed that class. The class \\(10\\)-\\(19\\) stops at \\(19\\) and \\(20\\) opens the class \\(20\\)-\\(29\\).",
        "misconceptionId": "G6-CLASSES:d7-C"
      },
      {
        "text": "\\(30\\)-\\(39\\)",
        "correct": false,
        "feedback": "Chose \\(30\\)-\\(39\\). Went for the class \\(30\\)-\\(39\\) because it has the most times, \\(32\\), \\(35\\) and \\(38\\), but that is the modal class, not the class of the middle time. The fifth time in order is \\(20\\), in the class \\(20\\)-\\(29\\).",
        "misconceptionId": "G6-CLASSES:d7-D"
      }
    ],
    "backward": "6Dh1, grouped discrete data in classes, from earlier years, extended here to the class that holds the median.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEDIANORDER:d7-A",
        "description": "Chose \\(0\\)-\\(9\\)",
        "rootCause": "Median Taken Without Ordering the Data — Took the fifth time as it is printed, \\(7\\), which is in the class \\(0\\)-\\(9\\), without putting the list in order.",
        "remediation": "In order, \\(4\\), \\(7\\), \\(15\\), \\(18\\), \\(20\\), \\(26\\), \\(32\\), \\(35\\), \\(38\\), the fifth time is \\(20\\), which is in the class \\(20\\)-\\(29\\)."
      },
      {
        "misconceptionId": "G6-CLASSES:d7-C",
        "description": "Chose \\(10\\)-\\(19\\)",
        "rootCause": "Grouped Class Boundary Misread — Put the middle time, \\(20\\), in the class \\(10\\)-\\(19\\), as if \\(20\\) closed that class.",
        "remediation": "The class \\(10\\)-\\(19\\) stops at \\(19\\) and \\(20\\) opens the class \\(20\\)-\\(29\\)."
      },
      {
        "misconceptionId": "G6-CLASSES:d7-D",
        "description": "Chose \\(30\\)-\\(39\\)",
        "rootCause": "Grouped Class Boundary Misread — Went for the class \\(30\\)-\\(39\\) because it has the most times, \\(32\\), \\(35\\) and \\(38\\), but that is the modal class, not the class of the middle time.",
        "remediation": "The fifth time in order is \\(20\\), in the class \\(20\\)-\\(29\\)."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "Find the range of the temperatures in the line graph.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 261 568\" width=\"261\" height=\"568\" role=\"img\" aria-label=\"A noon temperature graph drawn on a coordinate grid with d from 0 to 5 and T from 0 to 34; one square across is 1 day and one square up is 2 °C; a graph is drawn in straight sections through (0, 18), (1, 24), the point at d = 2, (3, 22), the point at d = 4, (5, 20); the T values at d = 2 and 4 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A noon temperature graph drawn on a coordinate grid with d from 0 to 5 and T from 0 to 34; one square across is 1 day and one square up is 2 °C; a graph is drawn in straight sections through (0, 18), (1, 24), the point at d = 2, (3, 22), the point at d = 4, (5, 20); the T values at d = 2 and 4 are to be read from the graph.</title>\n<text class=\"caption\" x=\"130.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">noon temperature graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"174\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"174\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"174\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"534\" x2=\"186\" y2=\"534\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,534 183,529 183,539\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"544\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"554\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (°C)</text>\n<text class=\"xt\" x=\"62\" y=\"549\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"549\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"549\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"549\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"549\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"origin\" x=\"29\" y=\"549\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,282 62,198 90,114 118,226 146,338 174,254\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"338\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"254\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(30\\) °C",
        "correct": false,
        "feedback": "Chose \\(30\\) °C. Gave the highest temperature, on day \\(2\\), as the range; the range is the highest reading minus the lowest.",
        "misconceptionId": "G6-AVGTYPE:d8-A"
      },
      {
        "text": "\\(6\\) °C",
        "correct": false,
        "feedback": "Chose \\(6\\) °C. Found the greatest rise from one day to the next, \\(24 − 18 = 6\\), instead of the gap between the highest and lowest readings.",
        "misconceptionId": "G6-LINEREAD:d8-B"
      },
      {
        "text": "\\(12\\) °C",
        "correct": false,
        "feedback": "Chose \\(12\\) °C. Took the first reading, \\(18\\) °C on day \\(0\\), as the lowest, so \\(30 − 18 = 12\\); the lowest reading is \\(14\\) °C, on day \\(4\\).",
        "misconceptionId": "G6-PIEANGLE:d8-C"
      },
      {
        "text": "\\(16\\) °C",
        "correct": true,
        "feedback": "Correct. The readings for days \\(0\\) to \\(5\\) are \\(18\\), \\(24\\), \\(30\\), \\(22\\), \\(14\\) and \\(20\\) °C. The highest is \\(30\\) and the lowest is \\(14\\), so the range is \\(30 − 14 = 16\\), so \\(16\\) °C."
      }
    ],
    "backward": "6Dh1, representing, extracting and interpreting data in tables, graphs, charts and diagrams, including line graphs, from earlier years, extended here to the range of the readings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:d8-A",
        "description": "Chose \\(30\\) °C",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the highest temperature, on day \\(2\\), as the range; the range is the highest reading minus the lowest.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-LINEREAD:d8-B",
        "description": "Chose \\(6\\) °C",
        "rootCause": "Line Graph Point or Change Misread — Found the greatest rise from one day to the next, \\(24 − 18 = 6\\), instead of the gap between the highest and lowest readings.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d8-C",
        "description": "Chose \\(12\\) °C",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Took the first reading, \\(18\\) °C on day \\(0\\), as the lowest, so \\(30 − 18 = 12\\); the lowest reading is \\(14\\) °C, on day \\(4\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "A pictogram uses the largest key giving each tree's total whole symbols. Find guava's symbols. Table: Boys — neem \\(15\\), guava \\(25\\), teak \\(10\\); Girls — neem \\(25\\), guava \\(35\\), teak \\(10\\)",
    "options": [
      {
        "text": "\\(6\\) symbols",
        "correct": false,
        "feedback": "Chose \\(6\\) symbols. Used a key of \\(10\\), which divides \\(40\\), \\(60\\) and \\(20\\), so \\(60 ÷ 10 = 6\\); but \\(20\\) divides them too and is larger, so guava needs \\(60 ÷ 20 = 3\\).",
        "misconceptionId": "G6-PICTKEY:d9-A"
      },
      {
        "text": "\\(12\\) symbols",
        "correct": false,
        "feedback": "Chose \\(12\\) symbols. Found the HCF of all six cells, which is \\(5\\), and gave guava's total \\(60 ÷ 5 = 12\\); the key must fit the three totals, and their HCF is \\(20\\).",
        "misconceptionId": "G6-PICTKEY:d9-B"
      },
      {
        "text": "\\(5\\) symbols",
        "correct": false,
        "feedback": "Chose \\(5\\) symbols. Used the Boys row only, whose HCF of \\(15\\), \\(25\\) and \\(10\\) is \\(5\\), and gave \\(25 ÷ 5 = 5\\); the pictogram shows each tree's total of both rows.",
        "misconceptionId": "G6-TWOWAY:d9-C"
      },
      {
        "text": "\\(3\\) symbols",
        "correct": true,
        "feedback": "Correct. The totals are neem \\(15 + 25 = 40\\), guava \\(25 + 35 = 60\\) and teak \\(10 + 10 = 20\\); their HCF is \\(20\\), so the key is \\(20\\) trees and guava needs \\(60 ÷ 20 = 3\\) symbols."
      }
    ],
    "backward": "Chapter 3 of this grade, the HCF of a set of numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d9-A",
        "description": "Chose \\(6\\) symbols",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Used a key of \\(10\\), which divides \\(40\\), \\(60\\) and \\(20\\), so \\(60 ÷ 10 = 6\\); but \\(20\\) divides them too and is larger, so guava needs \\(60 ÷ 20 = 3\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:d9-B",
        "description": "Chose \\(12\\) symbols",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Found the HCF of all six cells, which is \\(5\\), and gave guava's total \\(60 ÷ 5 = 12\\); the key must fit the three totals, and their HCF is \\(20\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-TWOWAY:d9-C",
        "description": "Chose \\(5\\) symbols",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Used the Boys row only, whose HCF of \\(15\\), \\(25\\) and \\(10\\) is \\(5\\), and gave \\(25 ÷ 5 = 5\\); the pictogram shows each tree's total of both rows.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "Leela finds the probability a random pupil walks. Which line contains the first mistake? Tally: walk 卌 |||, bus 卌 卌, cycle || Line \\(1\\): Walk: 卌 ||| is \\(5 + 3 = 8\\). Line \\(2\\): Bus: 卌 卌 is \\(4 + 4 = 8\\). Line \\(3\\): All pupils: \\(8 + 8 + 2 = 18\\). Line \\(4\\): The probability of walking is \\(\\frac{8}{18} = \\frac{4}{9}\\).",
    "options": [
      {
        "text": "Line \\(1\\) (Walk: 卌 ||| is \\(5 + 3 = 8\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Walk: 卌 ||| is \\(5 + 3 = 8\\)). Read each 卌 as four marks and expected \\(4 + 3 = 7\\), but 卌 is a bundle of five. \\(5 + 3 = 8\\) is right, so Line \\(1\\) is correct.",
        "misconceptionId": "G6-TALLY:d10-A"
      },
      {
        "text": "Line \\(3\\) (All pupils: \\(8 + 8 + 2 = 18\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (All pupils: \\(8 + 8 + 2 = 18\\)). Thought the walkers should be left out of the total, giving \\(8 + 2 = 10\\), but a probability goes over every pupil. Line \\(3\\) adds the counts it was given correctly; the mistake is earlier, in Line \\(2\\).",
        "misconceptionId": "G6-PROBTOTAL:d10-B"
      },
      {
        "text": "Line \\(2\\) (Bus: 卌 卌 is \\(4 + 4 = 8\\))",
        "correct": true,
        "feedback": "Correct. Each 卌 is a bundle of five, so bus is \\(5 + 5 = 10\\), and Line \\(2\\) is the first wrong line. There are \\(8 + 10 + 2 = 20\\) pupils, so the probability of walking is \\(\\frac{8}{20} = \\frac{2}{5}\\)."
      },
      {
        "text": "Line \\(4\\) (The probability of walking is \\(\\frac{8}{18} = \\frac{4}{9}\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The probability of walking is \\(\\frac{8}{18} = \\frac{4}{9}\\)). Halved only the top of \\(\\frac{8}{18}\\) and expected \\(\\frac{4}{18}\\), but both parts are halved: \\(8 ÷ 2 = 4\\) and \\(18 ÷ 2 = 9\\). Line \\(4\\) follows Line \\(3\\); the mistake is earlier, in Line \\(2\\).",
        "misconceptionId": "G6-OVERLAP:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers probability as a number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TALLY:d10-A",
        "description": "Chose Line \\(1\\) (Walk: 卌 ||| is \\(5 + 3 = 8\\))",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Read each 卌 as four marks and expected \\(4 + 3 = 7\\), but 卌 is a bundle of five.",
        "remediation": "\\(5 + 3 = 8\\) is right, so Line \\(1\\) is correct."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d10-B",
        "description": "Chose Line \\(3\\) (All pupils: \\(8 + 8 + 2 = 18\\))",
        "rootCause": "Probability Not Put Over All the Outcomes — Thought the walkers should be left out of the total, giving \\(8 + 2 = 10\\), but a probability goes over every pupil.",
        "remediation": "Line \\(3\\) adds the counts it was given correctly; the mistake is earlier, in Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:d10-D",
        "description": "Chose Line \\(4\\) (The probability of walking is \\(\\frac{8}{18} = \\frac{4}{9}\\))",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Halved only the top of \\(\\frac{8}{18}\\) and expected \\(\\frac{4}{18}\\), but both parts are halved: \\(8 ÷ 2 = 4\\) and \\(18 ÷ 2 = 9\\).",
        "remediation": "Line \\(4\\) follows Line \\(3\\); the mistake is earlier, in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Priya finds the mean of her five quiz scores. Which line contains the first mistake? Data: \\(8\\), \\(0\\), \\(12\\), \\(7\\), \\(13\\) Line \\(1\\): \\(8 + 0 + 12 + 7 + 13 = 40\\) Line \\(2\\): The \\(0\\) does not count, so there are \\(4\\) scores Line \\(3\\): \\(40 ÷ 4 = 10\\) Line \\(4\\): The mean score is \\(10\\)",
    "options": [
      {
        "text": "Line \\(2\\) (The \\(0\\) does not count, so there are \\(4\\) scores)",
        "correct": true,
        "feedback": "Correct. A score of \\(0\\) is still one of the five scores, so the count is \\(5\\), not \\(4\\). The mean is \\(40 ÷ 5 = 8\\), and Line \\(2\\) is the first wrong line."
      },
      {
        "text": "Line \\(1\\) \\((8 + 0 + 12 + 7 + 13 = 40)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((8 + 0 + 12 + 7 + 13 = 40)\\). Objected to writing the \\(0\\) in the sum, but adding \\(0\\) changes nothing and \\(8 + 0 + 12 + 7 + 13 = 40\\) is right. The first wrong step comes later, in Line \\(2\\).",
        "misconceptionId": "G6-STEP:d11-B"
      },
      {
        "text": "Line \\(3\\) \\((40 ÷ 4 = 10)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((40 ÷ 4 = 10)\\). Blamed the division because the answer looked wrong, but \\(40 ÷ 4 = 10\\) is true; the trouble is the \\(4\\) that Line \\(2\\) supplied. Line \\(2\\) is the first mistake.",
        "misconceptionId": "G6-LINEJUDGE:d11-C"
      },
      {
        "text": "Line \\(4\\) (The mean score is \\(10\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The mean score is \\(10\\)). Rejected \\(10\\) because it is not one of the scores, but a mean need not be a value in the list. Line \\(4\\) only copies Line \\(3\\); the first mistake is the count of \\(4\\) in Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:d11-D"
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:d11-B",
        "description": "Chose Line \\(1\\) \\((8 + 0 + 12 + 7 + 13 = 40)\\)",
        "rootCause": "Error Location Misidentified — Objected to writing the \\(0\\) in the sum, but adding \\(0\\) changes nothing and \\(8 + 0 + 12 + 7 + 13 = 40\\) is right.",
        "remediation": "The first wrong step comes later, in Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d11-C",
        "description": "Chose Line \\(3\\) \\((40 ÷ 4 = 10)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Blamed the division because the answer looked wrong, but \\(40 ÷ 4 = 10\\) is true; the trouble is the \\(4\\) that Line \\(2\\) supplied.",
        "remediation": "Line \\(2\\) is the first mistake."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d11-D",
        "description": "Chose Line \\(4\\) (The mean score is \\(10\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Rejected \\(10\\) because it is not one of the scores, but a mean need not be a value in the list.",
        "remediation": "Line \\(4\\) only copies Line \\(3\\); the first mistake is the count of \\(4\\) in Line \\(2\\)."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Dev says the line graph's mean is its middle reading. Which fact shows otherwise?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214 932\" width=\"214\" height=\"932\" role=\"img\" aria-label=\"A temperature graph drawn on a coordinate grid with t from 0 to 4 and T from 0 to 30; a graph is drawn in straight sections through the point at t = 0, the point at t = 1, (2, 22), the point at t = 3, the point at t = 4; the T values at t = 0, 1, 3 and 4 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A temperature graph drawn on a coordinate grid with t from 0 to 4 and T from 0 to 30; a graph is drawn in straight sections through the point at t = 0, the point at t = 1, (2, 22), the point at t = 3, the point at t = 4; the T values at t = 0, 1, 3 and 4 are to be read from the graph.</title>\n<text class=\"caption\" x=\"107.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">temperature graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"898\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"898\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"898\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"898\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"898\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"898\" x2=\"146\" y2=\"898\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"870\" x2=\"146\" y2=\"870\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"842\" x2=\"146\" y2=\"842\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"814\" x2=\"146\" y2=\"814\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"786\" x2=\"146\" y2=\"786\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"758\" x2=\"146\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"730\" x2=\"146\" y2=\"730\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"702\" x2=\"146\" y2=\"702\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"674\" x2=\"146\" y2=\"674\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"646\" x2=\"146\" y2=\"646\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"146\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"146\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"146\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"146\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"146\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"146\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"146\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"146\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"146\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"146\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"146\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"146\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"146\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"146\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"146\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"146\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"146\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"146\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"146\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"146\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"898\" x2=\"158\" y2=\"898\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,898 155,893 155,903\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"908\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"918\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (h)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (°C)</text>\n<text class=\"xt\" x=\"62\" y=\"913\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"913\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"913\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"913\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"874\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"846\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"818\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"790\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"762\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"734\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"706\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"678\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"650\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"622\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">17</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">19</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">21</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">23</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">27</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">29</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"origin\" x=\"29\" y=\"913\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,394 62,338 90,282 118,170 146,86\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"394\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"338\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "a mean of \\(22\\) °C with a middle reading of \\(22\\) °C",
        "correct": false,
        "feedback": "Chose a mean of \\(22\\) °C with a middle reading of \\(22\\) °C. Took the middle reading as the mean without working it out, so accepted the claim; the readings \\(18\\), \\(20\\), \\(22\\), \\(26\\) and \\(29\\) °C add to \\(115\\), and \\(115 ÷ 5 = 23\\).",
        "misconceptionId": "G6-ALWAYSTRUE:d12-A"
      },
      {
        "text": "a mean of \\(23\\) °C with a middle reading of \\(22\\) °C",
        "correct": true,
        "feedback": "Correct. The readings are \\(18\\), \\(20\\), \\(22\\), \\(26\\) and \\(29\\) °C; \\(18 + 20 + 22 + 26 + 29 = 115\\) and \\(115 ÷ 5 = 23\\), but the middle reading is \\(22\\) °C, so this graph is a counterexample."
      },
      {
        "text": "a total of \\(115\\) °C with a middle reading of \\(22\\) °C",
        "correct": false,
        "feedback": "Chose a total of \\(115\\) °C with a middle reading of \\(22\\) °C. Added the readings, \\(18 + 20 + 22 + 26 + 29 = 115\\), and stopped before dividing; the total is true but says nothing about the claim until \\(115 ÷ 5 = 23\\) is set beside \\(22\\).",
        "misconceptionId": "G6-LINEREAD:d12-C"
      },
      {
        "text": "a range of \\(11\\) °C with a middle reading of \\(22\\) °C",
        "correct": false,
        "feedback": "Chose a range of \\(11\\) °C with a middle reading of \\(22\\) °C. Tested the range, \\(29 − 18 = 11\\), which is true but is not the mean; the claim is about the mean, \\(115 ÷ 5 = 23\\), set beside the middle reading of \\(22\\) °C.",
        "misconceptionId": "G6-PIEANGLE:d12-D"
      }
    ],
    "backward": "Earlier in this chapter: reading a line graph, and the mean against the median.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d12-A",
        "description": "Chose a mean of \\(22\\) °C with a middle reading of \\(22\\) °C",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Took the middle reading as the mean without working it out, so accepted the claim; the readings \\(18\\), \\(20\\), \\(22\\), \\(26\\) and \\(29\\) °C add to \\(115\\), and \\(115 ÷ 5 = 23\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-LINEREAD:d12-C",
        "description": "Chose a total of \\(115\\) °C with a middle reading of \\(22\\) °C",
        "rootCause": "Line Graph Point or Change Misread — Added the readings, \\(18 + 20 + 22 + 26 + 29 = 115\\), and stopped before dividing; the total is true but says nothing about the claim until \\(115 ÷ 5 = 23\\) is set beside \\(22\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d12-D",
        "description": "Chose a range of \\(11\\) °C with a middle reading of \\(22\\) °C",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Tested the range, \\(29 − 18 = 11\\), which is true but is not the mean; the claim is about the mean, \\(115 ÷ 5 = 23\\), set beside the middle reading of \\(22\\) °C.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "A pictogram of this tally uses as few whole symbols as possible. Find its key. Tally: mango 卌 |||, guava 卌 卌 ||, banana 卌 卌 卌 卌",
    "options": [
      {
        "text": "\\(2\\) pupils",
        "correct": false,
        "feedback": "Chose \\(2\\) pupils. Found a key that divides \\(8\\), \\(12\\) and \\(20\\) but not the largest one that does, so the rows need \\(4\\), \\(6\\) and \\(10\\) symbols, \\(20\\) in all. A key of \\(4\\) needs only \\(2 + 3 + 5 = 10\\) symbols.",
        "misconceptionId": "G6-PICTKEY:d13-A"
      },
      {
        "text": "\\(5\\) pupils",
        "correct": false,
        "feedback": "Chose \\(5\\) pupils. Used \\(5\\) because tally marks come in bundles of five, but \\(8\\) and \\(12\\) are not whole numbers of 5s, so mango and guava would need part symbols. The HCF of \\(8\\), \\(12\\) and \\(20\\) is \\(4\\).",
        "misconceptionId": "G6-TALLY:d13-B"
      },
      {
        "text": "\\(4\\) pupils",
        "correct": true,
        "feedback": "Correct. Mango \\(5 + 3 = 8\\), guava \\(5 + 5 + 2 = 12\\), banana \\(5 + 5 + 5 + 5 = 20\\). \\(4\\) divides \\(8\\), \\(12\\) and \\(20\\), and no larger number divides all three, so one symbol stands for \\(4\\) pupils: \\(2\\), \\(3\\) and \\(5\\) symbols."
      },
      {
        "text": "\\(8\\) pupils",
        "correct": false,
        "feedback": "Chose \\(8\\) pupils. Made the smallest count, mango's \\(5 + 3 = 8\\), the key, but \\(12\\) is not a whole number of 8s, so guava would need part of a symbol. The HCF of \\(8\\), \\(12\\) and \\(20\\) is \\(4\\).",
        "misconceptionId": "G6-PICTKEY:d13-D"
      }
    ],
    "backward": "6Dh1, tallies and pictograms, from earlier years; the HCF is from Chapter 3 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d13-A",
        "description": "Chose \\(2\\) pupils",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Found a key that divides \\(8\\), \\(12\\) and \\(20\\) but not the largest one that does, so the rows need \\(4\\), \\(6\\) and \\(10\\) symbols, \\(20\\) in all.",
        "remediation": "A key of \\(4\\) needs only \\(2 + 3 + 5 = 10\\) symbols."
      },
      {
        "misconceptionId": "G6-TALLY:d13-B",
        "description": "Chose \\(5\\) pupils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Used \\(5\\) because tally marks come in bundles of five, but \\(8\\) and \\(12\\) are not whole numbers of 5s, so mango and guava would need part symbols.",
        "remediation": "The HCF of \\(8\\), \\(12\\) and \\(20\\) is \\(4\\)."
      },
      {
        "misconceptionId": "G6-PICTKEY:d13-D",
        "description": "Chose \\(8\\) pupils",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Made the smallest count, mango's \\(5 + 3 = 8\\), the key, but \\(12\\) is not a whole number of 8s, so guava would need part of a symbol.",
        "remediation": "The HCF of \\(8\\), \\(12\\) and \\(20\\) is \\(4\\)."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "A pupil is picked at random. Find the probability they did not choose mango. Pie chart of \\(72\\) pupils: mango \\(135\\)°, guava \\(105\\)°, banana \\(120\\)°",
    "options": [
      {
        "text": "\\(\\frac{3}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{8}\\). Found the probability of mango itself, \\(135\\)° out of \\(360\\)°, which is \\(\\frac{3}{8}\\); the question asks for a pupil who did not choose mango.",
        "misconceptionId": "G6-WRONGQ:d14-A"
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": true,
        "feedback": "Correct. The pupils who did not choose mango are in the guava and banana sectors: \\(105 + 120 = 225\\), so \\(225\\)° of the \\(360\\)°. \\(225 ÷ 45 = 5\\) and \\(360 ÷ 45 = 8\\), so the probability is \\(\\frac{5}{8}\\)."
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Counted sectors instead of pupils: \\(2\\) of the \\(3\\) sectors are not mango, but the sectors are different sizes, so they are not equally likely.",
        "misconceptionId": "G6-PIEANGLE:d14-C"
      },
      {
        "text": "\\(\\frac{9}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{20}\\). Found the pupils who did not choose mango, \\(21 + 24 = 45\\), then wrote \\(45\\) over \\(100\\) as if the pie chart showed \\(100\\) pupils; it shows \\(72\\), and \\(\\frac{45}{72} = \\frac{5}{8}\\).",
        "misconceptionId": "G6-PIEANGLE:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pie charts or a probability as a number; fractions in lowest terms from Chapter 4 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:d14-A",
        "description": "Chose \\(\\frac{3}{8}\\)",
        "rootCause": "Wrong Value Reported — Found the probability of mango itself, \\(135\\)° out of \\(360\\)°, which is \\(\\frac{3}{8}\\); the question asks for a pupil who did not choose mango.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d14-C",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Counted sectors instead of pupils: \\(2\\) of the \\(3\\) sectors are not mango, but the sectors are different sizes, so they are not equally likely.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d14-D",
        "description": "Chose \\(\\frac{9}{20}\\)",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the pupils who did not choose mango, \\(21 + 24 = 45\\), then wrote \\(45\\) over \\(100\\) as if the pie chart showed \\(100\\) pupils; it shows \\(72\\), and \\(\\frac{45}{72} = \\frac{5}{8}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "The table counts every pupil in each class. The compound bar chart shows drama club members. How many Class B girls are not members? Table: Boys — Class A \\(32\\), Class B \\(26\\), Class C \\(34\\); Girls — Class A \\(33\\), Class B \\(35\\), Class C \\(36\\)<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 225 354\" width=\"225\" height=\"354\" role=\"img\" aria-label=\"A vertical compound bar chart titled “Drama club members”, showing pupils for each class: Class A, Class B and Class C, each bar split into Boys (bottom) and Girls (top); one square is 2 pupils and the axis is numbered every 2 from 0 to 20; Boys: Class A 6, Class C 4; Girls: Class A 4, Class C 6; the Boys part of the Class B bar and the Girls part of the Class B bar are drawn to their sizes, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical compound bar chart titled “Drama club members”, showing pupils for each class: Class A, Class B and Class C, each bar split into Boys (bottom) and Girls (top); one square is 2 pupils and the axis is numbered every 2 from 0 to 20; Boys: Class A 6, Class C 4; Girls: Class A 4, Class C 6; the Boys part of the Class B bar and the Girls part of the Class B bar are drawn to their sizes, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"225\" height=\"354\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chedb9fad4-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"112.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Drama club members</text>\n<rect class=\"swatch\" data-series=\"Boys\" x=\"49.96\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"69.96\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Boys\" fill=\"#1f2937\">Boys</text>\n<rect class=\"swatch\" data-series=\"Girls\" x=\"117.72\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#chedb9fad4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"137.72\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Girls\" fill=\"#1f2937\">Girls</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"210.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"210.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"210.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"210.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"210.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"210.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"210.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"210.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"210.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"210.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"210.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">pupils</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"cat-label\" x=\"65.88\" y=\"304\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class A\" fill=\"#1f2937\">Class</text>\n<text class=\"cat-label\" x=\"65.88\" y=\"318\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class A\" fill=\"#1f2937\">A</text>\n<text class=\"cat-label\" x=\"123.88\" y=\"304\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class B\" fill=\"#1f2937\">Class</text>\n<text class=\"cat-label\" x=\"123.88\" y=\"318\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class B\" fill=\"#1f2937\">B</text>\n<text class=\"cat-label\" x=\"181.88\" y=\"304\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class C\" fill=\"#1f2937\">Class</text>\n<text class=\"cat-label\" x=\"181.88\" y=\"318\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Class C\" fill=\"#1f2937\">C</text>\n<rect class=\"bar\" data-cat=\"Class A\" data-series=\"Boys\" x=\"48.88\" y=\"228\" width=\"34\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class A\" data-series=\"Girls\" x=\"48.88\" y=\"188\" width=\"34\" height=\"40\" fill=\"url(#chedb9fad4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class B\" data-series=\"Boys\" x=\"106.88\" y=\"208\" width=\"34\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class B\" data-series=\"Girls\" x=\"106.88\" y=\"108\" width=\"34\" height=\"100\" fill=\"url(#chedb9fad4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class C\" data-series=\"Boys\" x=\"164.88\" y=\"248\" width=\"34\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Class C\" data-series=\"Girls\" x=\"164.88\" y=\"188\" width=\"34\" height=\"60\" fill=\"url(#chedb9fad4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"288\" x2=\"210.88\" y2=\"288\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"288\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"123.88\" y=\"338\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">class</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(25\\) girls",
        "correct": true,
        "feedback": "Correct. The Class B bar reaches \\(9\\) squares, \\(9 × 2 = 18\\), and its Boys part is \\(4\\) squares, \\(4 × 2 = 8\\), so \\(18 − 8 = 10\\) girls are members; the table has \\(35\\) girls in Class B, so \\(35 − 10 = 25\\) are not."
      },
      {
        "text": "\\(16\\) girls",
        "correct": false,
        "feedback": "Chose \\(16\\) girls. Took \\(26\\) from the Boys row of the table instead of the Girls row, \\(26 − 10 = 16\\), mixing up the table's rows.",
        "misconceptionId": "G6-TWOWAY:d15-B"
      },
      {
        "text": "\\(17\\) girls",
        "correct": false,
        "feedback": "Chose \\(17\\) girls. Took the whole Class B bar, \\(18\\) pupils, as the girls in the club, so \\(35 − 18 = 17\\); the bar holds the boys as well.",
        "misconceptionId": "G6-BARREAD:d15-C"
      },
      {
        "text": "\\(27\\) girls",
        "correct": false,
        "feedback": "Chose \\(27\\) girls. Used the bottom part of the Class B bar, the \\(8\\) boys, as the girls in the club, so \\(35 − 8 = 27\\); the Girls part is the top part.",
        "misconceptionId": "G6-BARREAD:d15-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers dual or compound bar charts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TWOWAY:d15-B",
        "description": "Chose \\(16\\) girls",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took \\(26\\) from the Boys row of the table instead of the Girls row, \\(26 − 10 = 16\\), mixing up the table's rows.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G6-BARREAD:d15-C",
        "description": "Chose \\(17\\) girls",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the whole Class B bar, \\(18\\) pupils, as the girls in the club, so \\(35 − 18 = 17\\); the bar holds the boys as well.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d15-D",
        "description": "Chose \\(27\\) girls",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Used the bottom part of the Class B bar, the \\(8\\) boys, as the girls in the club, so \\(35 − 8 = 27\\); the Girls part is the top part.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "By how much does the experimental probability of red exceed \\(\\frac{1}{5}\\), its theoretical value? Table: Meena's spins — red \\(7\\), not red \\(13\\); Kiran's spins — red \\(5\\), not red \\(15\\)",
    "options": [
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Found the experimental probability, \\(\\frac{12}{40} = \\frac{3}{10}\\), and stopped before comparing it with \\(\\frac{1}{5}\\). \\(\\frac{3}{10} − \\frac{1}{5} = \\frac{3}{10} − \\frac{2}{10} = \\frac{1}{10}\\).",
        "misconceptionId": "G6-EXPPROB:d16-A"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Subtracted the tops and the bottoms separately, \\(3 − 1 = 2\\) and \\(10 − 5 = 5\\), but fractions are subtracted over a common bottom. \\(\\frac{3}{10} − \\frac{2}{10} = \\frac{1}{10}\\).",
        "misconceptionId": "G6-OTHER:d16-B"
      },
      {
        "text": "\\(\\frac{3}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{20}\\). Used only Meena's row, \\(\\frac{7}{20}\\), and took \\(\\frac{1}{5} = \\frac{4}{20}\\) from it to leave \\(\\frac{3}{20}\\), but Kiran's spins count too. All \\(40\\) spins give \\(\\frac{3}{10}\\), and \\(\\frac{3}{10} − \\frac{2}{10} = \\frac{1}{10}\\).",
        "misconceptionId": "G6-TWOWAY:d16-C"
      },
      {
        "text": "\\(\\frac{1}{10}\\)",
        "correct": true,
        "feedback": "Correct. Meena spun \\(7 + 13 = 20\\) times and Kiran \\(5 + 15 = 20\\) times, \\(20 + 20 = 40\\) spins, and red came up \\(7 + 5 = 12\\) times, so the experimental probability is \\(\\frac{12}{40} = \\frac{3}{10}\\). As tenths \\(\\frac{1}{5} = \\frac{2}{10}\\), and \\(\\frac{3}{10} − \\frac{2}{10} = \\frac{1}{10}\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers experimental probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EXPPROB:d16-A",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Found the experimental probability, \\(\\frac{12}{40} = \\frac{3}{10}\\), and stopped before comparing it with \\(\\frac{1}{5}\\).",
        "remediation": "\\(\\frac{3}{10} − \\frac{1}{5} = \\frac{3}{10} − \\frac{2}{10} = \\frac{1}{10}\\)."
      },
      {
        "misconceptionId": "G6-OTHER:d16-B",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Subtracted the tops and the bottoms separately, \\(3 − 1 = 2\\) and \\(10 − 5 = 5\\), but fractions are subtracted over a common bottom.",
        "remediation": "\\(\\frac{3}{10} − \\frac{2}{10} = \\frac{1}{10}\\)."
      },
      {
        "misconceptionId": "G6-TWOWAY:d16-C",
        "description": "Chose \\(\\frac{3}{20}\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Used only Meena's row, \\(\\frac{7}{20}\\), and took \\(\\frac{1}{5} = \\frac{4}{20}\\) from it to leave \\(\\frac{3}{20}\\), but Kiran's spins count too.",
        "remediation": "All \\(40\\) spins give \\(\\frac{3}{10}\\), and \\(\\frac{3}{10} − \\frac{2}{10} = \\frac{1}{10}\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "For six marks, the mean is \\(17\\). The two unlisted marks are equal; find one. Data: \\(13\\), \\(22\\), \\(18\\), \\(11\\)",
    "options": [
      {
        "text": "\\(19\\)",
        "correct": true,
        "feedback": "Correct. The six marks total \\(6 × 17 = 102\\). The four listed make \\(13 + 22 + 18 + 11 = 64\\), so the two equal marks make \\(102 − 64 = 38\\), and each is \\(38 ÷ 2 = 19\\)."
      },
      {
        "text": "\\(38\\)",
        "correct": false,
        "feedback": "Chose \\(38\\). Found what the two missing marks make together, \\(102 − 64 = 38\\), and stopped before sharing it between them. Each is \\(38 ÷ 2 = 19\\).",
        "misconceptionId": "G6-WORKBACK:d17-B"
      },
      {
        "text": "\\(17\\)",
        "correct": false,
        "feedback": "Chose \\(17\\). Gave the mean as each missing mark, as if the two unknown marks had to equal the mean. Six marks total \\(6 × 17 = 102\\), the four listed make \\(13 + 22 + 18 + 11 = 64\\), then \\(102 − 64 = 38\\) and \\(38 ÷ 2 = 19\\).",
        "misconceptionId": "G6-AVGTYPE:d17-C"
      },
      {
        "text": "\\(21\\)",
        "correct": false,
        "feedback": "Chose \\(21\\). Multiplied the mean by \\(5\\), \\(5 × 17 = 85\\), counting only one of the missing marks, then \\(85 − 64 = 21\\). There are six marks: \\(6 × 17 = 102\\), \\(102 − 64 = 38\\) and \\(38 ÷ 2 = 19\\).",
        "misconceptionId": "G6-AVGTYPE:d17-D"
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years, extended here to working back from the mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WORKBACK:d17-B",
        "description": "Chose \\(38\\)",
        "rootCause": "Inverse Operation Not Used When Working Back — Found what the two missing marks make together, \\(102 − 64 = 38\\), and stopped before sharing it between them.",
        "remediation": "Each is \\(38 ÷ 2 = 19\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d17-C",
        "description": "Chose \\(17\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the mean as each missing mark, as if the two unknown marks had to equal the mean.",
        "remediation": "Six marks total \\(6 × 17 = 102\\), the four listed make \\(13 + 22 + 18 + 11 = 64\\), then \\(102 − 64 = 38\\) and \\(38 ÷ 2 = 19\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d17-D",
        "description": "Chose \\(21\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Multiplied the mean by \\(5\\), \\(5 × 17 = 85\\), counting only one of the missing marks, then \\(85 − 64 = 21\\).",
        "remediation": "There are six marks: \\(6 × 17 = 102\\), \\(102 − 64 = 38\\) and \\(38 ÷ 2 = 19\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Asha got \\(7\\) sixes in \\(20\\) rolls; Bala's \\(200\\) rolls are in the bar chart. Which of their two estimates for a six is better? Bar chart (one square = \\(5\\) rolls): one \\(7\\) squares, two \\(6\\) squares, three \\(7\\) squares, four \\(7\\) squares, five \\(7\\) squares, six \\(6\\) squares",
    "options": [
      {
        "text": "\\(\\frac{7}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{20}\\). Trusted the smaller sample: Asha's \\(20\\) rolls can swing far from the truth, so of the two estimates Bala's is more reliable; his six bar is \\(6 × 5 = 30\\) rolls, and \\(\\frac{30}{200} = \\frac{3}{20}\\).",
        "misconceptionId": "G6-ALWAYSTRUE:d18-A"
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\). Gave the theoretical probability of a fair dice, which is neither child's estimate from the rolls; Bala's \\(200\\) rolls show \\(6 × 5 = 30\\) sixes, so \\(\\frac{3}{20}\\).",
        "misconceptionId": "G6-EXPPROB:d18-B"
      },
      {
        "text": "\\(\\frac{3}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{17}\\). Put Bala's sixes over his other rolls, \\(30\\) over \\(200 − 30 = 170\\), and \\(\\frac{30}{170} = \\frac{3}{17}\\); the bottom of the fraction is all \\(200\\) rolls, so \\(\\frac{3}{20}\\).",
        "misconceptionId": "G6-EXPPROB:d18-C"
      },
      {
        "text": "\\(\\frac{3}{20}\\)",
        "correct": true,
        "feedback": "Correct. Of the two, the estimate from more rolls is the more reliable: Bala's six bar is \\(6 × 5 = 30\\) rolls out of \\(200\\), and \\(\\frac{30}{200} = \\frac{3}{20}\\)."
      }
    ],
    "backward": "Earlier in this chapter: a bar read with its scale, and trusting the larger number of trials.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d18-A",
        "description": "Chose \\(\\frac{7}{20}\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted the smaller sample: Asha's \\(20\\) rolls can swing far from the truth, so of the two estimates Bala's is more reliable; his six bar is \\(6 × 5 = 30\\) rolls, and \\(\\frac{30}{200} = \\frac{3}{20}\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-EXPPROB:d18-B",
        "description": "Chose \\(\\frac{1}{6}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Gave the theoretical probability of a fair dice, which is neither child's estimate from the rolls; Bala's \\(200\\) rolls show \\(6 × 5 = 30\\) sixes, so \\(\\frac{3}{20}\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G6-EXPPROB:d18-C",
        "description": "Chose \\(\\frac{3}{17}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Put Bala's sixes over his other rolls, \\(30\\) over \\(200 − 30 = 170\\), and \\(\\frac{30}{170} = \\frac{3}{17}\\); the bottom of the fraction is all \\(200\\) rolls, so \\(\\frac{3}{20}\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "The pie chart and the table describe the same \\(60\\) pupils. Find the missing number. Pie chart of \\(60\\) pupils: boys \\(144\\)°, girls \\(216\\)° Table: Boys — walk \\(10\\), bus ☐; Girls — walk \\(16\\), bus \\(20\\)",
    "options": [
      {
        "text": "\\(8\\) boys",
        "correct": false,
        "feedback": "Chose \\(8\\) boys. Took away the girls who walk, \\(24 − 16 = 8\\), a cell from the wrong row of the table. The Boys row needs its own \\(10\\) walkers: \\(24 − 10 = 14\\), so \\(14\\) boys.",
        "misconceptionId": "G6-TWOWAY:d19-A"
      },
      {
        "text": "\\(14\\) boys",
        "correct": true,
        "feedback": "Correct. \\(360 ÷ 60 = 6\\), so \\(6\\)° stands for one pupil. \\(144 ÷ 6 = 24\\), so there are \\(24\\) boys, and \\(24 − 10 = 14\\), so \\(14\\) boys come by bus."
      },
      {
        "text": "\\(34\\) boys",
        "correct": false,
        "feedback": "Chose \\(34\\) boys. Added the walkers to the number of boys, \\(24 + 10 = 34\\), instead of taking them away; the \\(24\\) boys already include the \\(10\\) who walk. \\(24 − 10 = 14\\), so \\(14\\) boys.",
        "misconceptionId": "G6-WRONGOP:d19-C"
      },
      {
        "text": "\\(26\\) boys",
        "correct": false,
        "feedback": "Chose \\(26\\) boys. Worked from the girls' sector, \\(216 ÷ 6 = 36\\) and \\(36 − 10 = 26\\), so the Boys row was matched with the girls' total. The boys' sector gives \\(144 ÷ 6 = 24\\), and \\(24 − 10 = 14\\).",
        "misconceptionId": "G6-PIEANGLE:d19-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers two-way tables or pie charts; \\(360\\)° about a point is from Chapter 9 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TWOWAY:d19-A",
        "description": "Chose \\(8\\) boys",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took away the girls who walk, \\(24 − 16 = 8\\), a cell from the wrong row of the table.",
        "remediation": "The Boys row needs its own \\(10\\) walkers: \\(24 − 10 = 14\\), so \\(14\\) boys."
      },
      {
        "misconceptionId": "G6-WRONGOP:d19-C",
        "description": "Chose \\(34\\) boys",
        "rootCause": "Wrong Operation Substituted — Added the walkers to the number of boys, \\(24 + 10 = 34\\), instead of taking them away; the \\(24\\) boys already include the \\(10\\) who walk.",
        "remediation": "\\(24 − 10 = 14\\), so \\(14\\) boys."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d19-D",
        "description": "Chose \\(26\\) boys",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Worked from the girls' sector, \\(216 ÷ 6 = 36\\) and \\(36 − 10 = 26\\), so the Boys row was matched with the girls' total.",
        "remediation": "The boys' sector gives \\(144 ÷ 6 = 24\\), and \\(24 − 10 = 14\\)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "Find the range of the numbers of trees in the pie chart.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 278 341\" width=\"278\" height=\"341\" role=\"img\" aria-label=\"A pie chart titled “Trees in the school garden” of 36 trees, with sectors for neem, mango and teak, drawn clockwise from the top in that order; angles: neem 40°, teak 70°; the sector for mango is labelled with its name only, for its angle to be read or worked out.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Trees in the school garden” of 36 trees, with sectors for neem, mango and teak, drawn clockwise from the top in that order; angles: neem 40°, teak 70°; the sector for mango is labelled with its name only, for its angle to be read or worked out.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"278\" height=\"341\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chd0da0616-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chd0da0616-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"138.9\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Trees in the school garden</text>\n<text class=\"of\" x=\"138.9\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">36 trees in all</text>\n<path class=\"sector\" data-cat=\"neem\" d=\"M 138.9 191.81 L 138.9 81.81 A 110 110 0 0 1 209.61 107.55 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"mango\" d=\"M 138.9 191.81 L 209.61 107.55 A 110 110 0 1 1 35.53 154.19 Z\" fill=\"url(#chd0da0616-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"teak\" d=\"M 138.9 191.81 L 35.53 154.19 A 110 110 0 0 1 138.9 81.81 Z\" fill=\"url(#chd0da0616-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"179.94\" y=\"75.05\" font-size=\"13\" text-anchor=\"start\" data-cat=\"neem\" fill=\"#1f2937\">neem</text>\n<text class=\"angle\" x=\"165.99\" y=\"121.89\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"neem\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">40°</text>\n<text class=\"cat-label\" x=\"169.96\" y=\"321.72\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"mango\" fill=\"#1f2937\">mango</text>\n<text class=\"cat-label\" x=\"70.07\" y=\"89.51\" font-size=\"13\" text-anchor=\"end\" data-cat=\"teak\" fill=\"#1f2937\">teak</text>\n<text class=\"angle\" x=\"99.78\" y=\"140.45\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"teak\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">70°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(25\\) trees",
        "correct": false,
        "feedback": "Chose \\(25\\) trees. Gave the largest count, the \\(25\\) mango trees, as the range; the range is the largest count minus the smallest.",
        "misconceptionId": "G6-AVGTYPE:d20-A"
      },
      {
        "text": "\\(12\\) trees",
        "correct": false,
        "feedback": "Chose \\(12\\) trees. Found the mean number of trees in a sector, \\(36 ÷ 3 = 12\\), instead of the range, the largest count minus the smallest.",
        "misconceptionId": "G6-PIEANGLE:d20-B"
      },
      {
        "text": "\\(21\\) trees",
        "correct": true,
        "feedback": "Correct. One tree is \\(360 ÷ 36 = 10\\) degrees. The mango sector is \\(360 − 40 − 70 = 250\\) degrees, so there are \\(250 ÷ 10 = 25\\) mango trees, and neem has \\(40 ÷ 10 = 4\\). The range is \\(25 − 4 = 21\\), so \\(21\\) trees."
      },
      {
        "text": "\\(3\\) trees",
        "correct": false,
        "feedback": "Chose \\(3\\) trees. Used only the two sectors whose angles are written in: teak \\(70 ÷ 10 = 7\\) and neem \\(40 ÷ 10 = 4\\), so \\(7 − 4 = 3\\), and left out mango, the largest.",
        "misconceptionId": "G6-PIEANGLE:d20-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pie charts; \\(360\\)° about a point from Chapter 9 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:d20-A",
        "description": "Chose \\(25\\) trees",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the largest count, the \\(25\\) mango trees, as the range; the range is the largest count minus the smallest.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d20-B",
        "description": "Chose \\(12\\) trees",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the mean number of trees in a sector, \\(36 ÷ 3 = 12\\), instead of the range, the largest count minus the smallest.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d20-D",
        "description": "Chose \\(3\\) trees",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used only the two sectors whose angles are written in: teak \\(70 ÷ 10 = 7\\) and neem \\(40 ÷ 10 = 4\\), so \\(7 − 4 = 3\\), and left out mango, the largest.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "One square is \\(5\\) runs. How many squares tall is a bar for Rohit's mean? Table: Rohit — match one \\(35\\), match two \\(50\\), match three \\(20\\); Anil — match one \\(40\\), match two \\(45\\), match three \\(50\\)",
    "options": [
      {
        "text": "\\(21\\) squares",
        "correct": false,
        "feedback": "Chose \\(21\\) squares. Divided Rohit's total by the scale, \\(105 ÷ 5 = 21\\), without first sharing it over his \\(3\\) matches to get the mean.",
        "misconceptionId": "G6-BARREAD:d21-A"
      },
      {
        "text": "\\(7\\) squares",
        "correct": true,
        "feedback": "Correct. Rohit's runs add to \\(35 + 50 + 20 = 105\\), and \\(105 ÷ 3 = 35\\), so his mean is \\(35\\) runs; then \\(35 ÷ 5 = 7\\) squares."
      },
      {
        "text": "\\(9\\) squares",
        "correct": false,
        "feedback": "Chose \\(9\\) squares. Worked from Anil's row instead of Rohit's, \\(40 + 45 + 50 = 135\\) and \\(135 ÷ 3 = 45\\), then \\(45 ÷ 5 = 9\\).",
        "misconceptionId": "G6-TWOWAY:d21-C"
      },
      {
        "text": "\\(8\\) squares",
        "correct": false,
        "feedback": "Chose \\(8\\) squares. Counted the grid lines \\(0\\), \\(5\\), \\(10\\), \\(15\\), \\(20\\), \\(25\\), \\(30\\) and \\(35\\), which are \\(8\\) lines, instead of the \\(7\\) squares between them.",
        "misconceptionId": "G6-BARREAD:d21-D"
      }
    ],
    "backward": "6Dh1, the scale of a bar chart, from earlier years, extended here to a bar's height for a mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d21-A",
        "description": "Chose \\(21\\) squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Divided Rohit's total by the scale, \\(105 ÷ 5 = 21\\), without first sharing it over his \\(3\\) matches to get the mean.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-TWOWAY:d21-C",
        "description": "Chose \\(9\\) squares",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Worked from Anil's row instead of Rohit's, \\(40 + 45 + 50 = 135\\) and \\(135 ÷ 3 = 45\\), then \\(45 ÷ 5 = 9\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G6-BARREAD:d21-D",
        "description": "Chose \\(8\\) squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Counted the grid lines \\(0\\), \\(5\\), \\(10\\), \\(15\\), \\(20\\), \\(25\\), \\(30\\) and \\(35\\), which are \\(8\\) lines, instead of the \\(7\\) squares between them.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A pupil is picked at random. Find the probability their favourite is not Hindi. Pictogram (one symbol = \\(2\\) pupils): Telugu \\(2\\) and a half, Hindi \\(3\\), English \\(3\\) and a half",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": true,
        "feedback": "Correct. One symbol is \\(2\\) pupils, so Telugu is \\(2 × 2 + 1 = 5\\), Hindi \\(3 × 2 = 6\\) and English \\(3 × 2 + 1 = 7\\), and \\(5 + 6 + 7 = 18\\) pupils. Not Hindi is \\(5 + 7 = 12\\) pupils, so the probability is \\(\\frac{12}{18} = \\frac{2}{3}\\)."
      },
      {
        "text": "\\(\\frac{5}{8}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{5}{8}\\). Dropped the half symbols, making Telugu \\(2 × 2 = 4\\) and English \\(3 × 2 = 6\\), so \\(4 + 6 = 10\\) of \\(16\\) pupils, \\(\\frac{10}{16} = \\frac{5}{8}\\). Each half symbol is \\(1\\) more pupil: \\(5 + 7 = 12\\) of \\(18\\), so \\(\\frac{2}{3}\\).",
        "misconceptionId": "G6-PICTKEY:d22-B"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Found the probability that the favourite is Hindi, \\(\\frac{6}{18} = \\frac{1}{3}\\), instead of not Hindi. The other pupils number \\(5 + 7 = 12\\), so \\(\\frac{12}{18} = \\frac{2}{3}\\).",
        "misconceptionId": "G6-PROBEVENT:d22-C"
      },
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\). Counted each half symbol as a whole one, making Telugu \\(3 × 2 = 6\\) and English \\(4 × 2 = 8\\), so \\(6 + 8 = 14\\) of \\(20\\) pupils, \\(\\frac{14}{20} = \\frac{7}{10}\\). A half symbol is \\(1\\) pupil, so the counts are \\(5\\), \\(6\\) and \\(7\\), and the answer is \\(\\frac{12}{18} = \\frac{2}{3}\\).",
        "misconceptionId": "G6-PICTKEY:d22-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers theoretical probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d22-B",
        "description": "Chose \\(\\frac{5}{8}\\)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Dropped the half symbols, making Telugu \\(2 × 2 = 4\\) and English \\(3 × 2 = 6\\), so \\(4 + 6 = 10\\) of \\(16\\) pupils, \\(\\frac{10}{16} = \\frac{5}{8}\\).",
        "remediation": "Each half symbol is \\(1\\) more pupil: \\(5 + 7 = 12\\) of \\(18\\), so \\(\\frac{2}{3}\\)."
      },
      {
        "misconceptionId": "G6-PROBEVENT:d22-C",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Found the probability that the favourite is Hindi, \\(\\frac{6}{18} = \\frac{1}{3}\\), instead of not Hindi.",
        "remediation": "The other pupils number \\(5 + 7 = 12\\), so \\(\\frac{12}{18} = \\frac{2}{3}\\)."
      },
      {
        "misconceptionId": "G6-PICTKEY:d22-D",
        "description": "Chose \\(\\frac{7}{10}\\)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Counted each half symbol as a whole one, making Telugu \\(3 × 2 = 6\\) and English \\(4 × 2 = 8\\), so \\(6 + 8 = 14\\) of \\(20\\) pupils, \\(\\frac{14}{20} = \\frac{7}{10}\\).",
        "remediation": "A half symbol is \\(1\\) pupil, so the counts are \\(5\\), \\(6\\) and \\(7\\), and the answer is \\(\\frac{12}{18} = \\frac{2}{3}\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Five pupils give their bus route numbers. Which average makes sense for these? Data: \\(7\\), \\(10\\), \\(18\\), \\(7\\), \\(23\\)",
    "options": [
      {
        "text": "the mean, \\(13\\)",
        "correct": false,
        "feedback": "Chose the mean, \\(13\\). Treated the route numbers as amounts, \\(7 + 10 + 18 + 7 + 23 = 65\\) and \\(65 ÷ 5 = 13\\), but a route number is a label, so adding them means nothing. Only the mode suits labels: \\(7\\) appears twice.",
        "misconceptionId": "G6-DATATYPE:d23-A"
      },
      {
        "text": "the median, \\(10\\)",
        "correct": false,
        "feedback": "Chose the median, \\(10\\). Ordered the route numbers, \\(7\\), \\(7\\), \\(10\\), \\(18\\), \\(23\\), as if a bigger number meant more of something. Numbers used as names have no order that matters; the mode, \\(7\\), is the one average that suits.",
        "misconceptionId": "G6-MEDIANORDER:d23-B"
      },
      {
        "text": "the mode, \\(7\\)",
        "correct": true,
        "feedback": "Correct. Bus route numbers are categorical data: they name routes and measure nothing, so only the mode makes sense. Route \\(7\\) is taken by two pupils and every other route by one, so the mode is \\(7\\)."
      },
      {
        "text": "the mode, \\(2\\)",
        "correct": false,
        "feedback": "Chose the mode, \\(2\\). Picked the right average but gave how many pupils take route \\(7\\), \\(2\\), instead of the route number itself. The mode is route \\(7\\).",
        "misconceptionId": "G6-WRONGOP:d23-D"
      }
    ],
    "backward": "6Dh2, finding the mode and the range of a set of data, from earlier years; categorical data is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DATATYPE:d23-A",
        "description": "Chose the mean, \\(13\\)",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Treated the route numbers as amounts, \\(7 + 10 + 18 + 7 + 23 = 65\\) and \\(65 ÷ 5 = 13\\), but a route number is a label, so adding them means nothing.",
        "remediation": "Only the mode suits labels: \\(7\\) appears twice."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:d23-B",
        "description": "Chose the median, \\(10\\)",
        "rootCause": "Median Taken Without Ordering the Data — Ordered the route numbers, \\(7\\), \\(7\\), \\(10\\), \\(18\\), \\(23\\), as if a bigger number meant more of something.",
        "remediation": "Numbers used as names have no order that matters; the mode, \\(7\\), is the one average that suits."
      },
      {
        "misconceptionId": "G6-WRONGOP:d23-D",
        "description": "Chose the mode, \\(2\\)",
        "rootCause": "Wrong Operation Substituted — Picked the right average but gave how many pupils take route \\(7\\), \\(2\\), instead of the route number itself.",
        "remediation": "The mode is route \\(7\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Farhan finds the mean of the mangoes picked. Which line contains the first mistake? Bar chart (one square = \\(5\\) kg): Mon \\(4\\) squares, Tue \\(3\\) squares, Wed \\(5\\) squares Line \\(1\\): Mon and Wed give \\(4 × 5 = 20\\) and \\(5 × 5 = 25\\). Line \\(2\\): Tue's bar of \\(3\\) squares gives \\(3\\). Line \\(3\\): \\(20 + 3 + 25 = 48\\). Line \\(4\\): \\(48 ÷ 3 = 16\\), so the mean is \\(16\\) kg.",
    "options": [
      {
        "text": "Line \\(1\\) (Mon and Wed give \\(4 × 5 = 20\\) and \\(5 × 5 = 25\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Mon and Wed give \\(4 × 5 = 20\\) and \\(5 × 5 = 25\\)). Expected the lines to take the days in order, Mon, Tue, Wed; the order does not matter, and \\(4 × 5 = 20\\) and \\(5 × 5 = 25\\) read both bars with the scale, so Line \\(1\\) is right.",
        "misconceptionId": "G6-BARREAD:d24-A"
      },
      {
        "text": "Line \\(4\\) (\\(48 ÷ 3 = 16\\), so the mean is \\(16\\) kg)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(48 ÷ 3 = 16\\), so the mean is \\(16\\) kg). Spotted that \\(16\\) kg is not the true mean, but \\(48 ÷ 3 = 16\\) is right for Line \\(3\\)'s total; the error is Tue's \\(3\\) squares read as \\(3\\) kg in Line \\(2\\).",
        "misconceptionId": "G6-BARREAD:d24-B"
      },
      {
        "text": "Line \\(3\\) \\((20 + 3 + 25 = 48)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((20 + 3 + 25 = 48)\\). Checked the sum against Tue's true \\(15\\) kg, but for the numbers Line \\(2\\) gives, \\(20 + 3 + 25 = 48\\) is right; the wrong number entered one line earlier.",
        "misconceptionId": "G6-LINEJUDGE:d24-C"
      },
      {
        "text": "Line \\(2\\) (Tue's bar of \\(3\\) squares gives \\(3\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) reads Tue's bar without the scale: \\(3 × 5 = 15\\), so Tue is \\(15\\) kg. Then \\(20 + 15 + 25 = 60\\) and \\(60 ÷ 3 = 20\\), so the mean is \\(20\\) kg."
      }
    ],
    "backward": "Earlier in this chapter: a bar read with its scale, and the mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d24-A",
        "description": "Chose Line \\(1\\) (Mon and Wed give \\(4 × 5 = 20\\) and \\(5 × 5 = 25\\))",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Expected the lines to take the days in order, Mon, Tue, Wed; the order does not matter, and \\(4 × 5 = 20\\) and \\(5 × 5 = 25\\) read both bars with the scale, so Line \\(1\\) is right.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d24-B",
        "description": "Chose Line \\(4\\) (\\(48 ÷ 3 = 16\\), so the mean is \\(16\\) kg)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Spotted that \\(16\\) kg is not the true mean, but \\(48 ÷ 3 = 16\\) is right for Line \\(3\\)'s total; the error is Tue's \\(3\\) squares read as \\(3\\) kg in Line \\(2\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d24-C",
        "description": "Chose Line \\(3\\) \\((20 + 3 + 25 = 48)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Checked the sum against Tue's true \\(15\\) kg, but for the numbers Line \\(2\\) gives, \\(20 + 3 + 25 = 48\\) is right; the wrong number entered one line earlier.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "The pie chart covers all \\(40\\) pupils. Find the missing Class B tea count. Table: Class A — tea \\(10\\), milk \\(12\\); Class B — tea ☐, milk \\(10\\) Pie chart of \\(40\\) pupils: tea drinkers \\(162\\)°, milk drinkers \\(198\\)°",
    "options": [
      {
        "text": "\\(9\\) pupils",
        "correct": false,
        "feedback": "Chose \\(9\\) pupils. Stopped at the degrees for one pupil, \\(360 ÷ 40 = 9\\), which is an angle, not a number of pupils. \\(162 ÷ 9 = 18\\) tea drinkers, and \\(18 − 10 = 8\\).",
        "misconceptionId": "G6-PIEANGLE:r1-A"
      },
      {
        "text": "\\(18\\) pupils",
        "correct": false,
        "feedback": "Chose \\(18\\) pupils. Found all the tea drinkers, \\(162 ÷ 9 = 18\\), and gave that, though \\(10\\) of them are in Class A. \\(18 − 10 = 8\\), so \\(8\\) pupils.",
        "misconceptionId": "G6-CLASSES:r1-B"
      },
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Took away Class A's milk cell, \\(18 − 12 = 6\\), a cell from the wrong column, though the \\(18\\) are all tea drinkers. Class A has \\(10\\) tea drinkers: \\(18 − 10 = 8\\), so \\(8\\) pupils.",
        "misconceptionId": "G6-TWOWAY:r1-C"
      },
      {
        "text": "\\(8\\) pupils",
        "correct": true,
        "feedback": "Correct. \\(360 ÷ 40 = 9\\), so each pupil is \\(9\\)°. \\(162 ÷ 9 = 18\\) pupils chose tea, and \\(18 − 10 = 8\\) of them are in Class B, so \\(8\\) pupils."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing cell found from a pie chart total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:r1-A",
        "description": "Chose \\(9\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Stopped at the degrees for one pupil, \\(360 ÷ 40 = 9\\), which is an angle, not a number of pupils.",
        "remediation": "\\(162 ÷ 9 = 18\\) tea drinkers, and \\(18 − 10 = 8\\)."
      },
      {
        "misconceptionId": "G6-CLASSES:r1-B",
        "description": "Chose \\(18\\) pupils",
        "rootCause": "Grouped Class Boundary Misread — Found all the tea drinkers, \\(162 ÷ 9 = 18\\), and gave that, though \\(10\\) of them are in Class A.",
        "remediation": "\\(18 − 10 = 8\\), so \\(8\\) pupils."
      },
      {
        "misconceptionId": "G6-TWOWAY:r1-C",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took away Class A's milk cell, \\(18 − 12 = 6\\), a cell from the wrong column, though the \\(18\\) are all tea drinkers.",
        "remediation": "Class A has \\(10\\) tea drinkers: \\(18 − 10 = 8\\), so \\(8\\) pupils."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "Hindi's angle is missing. Find the range of the numbers of pupils per language. Pie chart of \\(72\\) pupils: Telugu \\(110\\)°, Hindi ☐, English \\(100\\)°, Urdu \\(85\\)°",
    "options": [
      {
        "text": "\\(45\\) pupils",
        "correct": false,
        "feedback": "Chose \\(45\\) pupils. Found the range of the angles, \\(110 − 65 = 45\\), and gave it as pupils; each angle must first be turned into a number of pupils.",
        "misconceptionId": "G6-PIEANGLE:r2-A"
      },
      {
        "text": "\\(9\\) pupils",
        "correct": true,
        "feedback": "Correct. One pupil is \\(360 ÷ 72 = 5\\) degrees. The Hindi angle is \\(360 − 110 − 100 − 85 = 65\\), so Hindi has \\(65 ÷ 5 = 13\\) pupils and Telugu has \\(110 ÷ 5 = 22\\). The range is \\(22 − 13 = 9\\), so \\(9\\) pupils."
      },
      {
        "text": "\\(13\\) pupils",
        "correct": false,
        "feedback": "Chose \\(13\\) pupils. Stopped after finding the missing Hindi count, \\(65 ÷ 5 = 13\\), which is the smallest count, not the range.",
        "misconceptionId": "G6-AVGTYPE:r2-C"
      },
      {
        "text": "\\(5\\) pupils",
        "correct": false,
        "feedback": "Chose \\(5\\) pupils. Used only the sectors whose angles are given, Telugu \\(110 ÷ 5 = 22\\) and Urdu \\(85 ÷ 5 = 17\\), so \\(22 − 17 = 5\\), and left out Hindi, the smallest.",
        "misconceptionId": "G6-PIEANGLE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the range of the trees in a pie chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:r2-A",
        "description": "Chose \\(45\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the range of the angles, \\(110 − 65 = 45\\), and gave it as pupils; each angle must first be turned into a number of pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-AVGTYPE:r2-C",
        "description": "Chose \\(13\\) pupils",
        "rootCause": "Mean, Median, Mode and Range Confused — Stopped after finding the missing Hindi count, \\(65 ÷ 5 = 13\\), which is the smallest count, not the range.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-PIEANGLE:r2-D",
        "description": "Chose \\(5\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used only the sectors whose angles are given, Telugu \\(110 ÷ 5 = 22\\) and Urdu \\(85 ÷ 5 = 17\\), so \\(22 − 17 = 5\\), and left out Hindi, the smallest.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "One square is \\(10\\) visitors. How tall is the bar for the daily mean? Table: morning — Friday \\(20\\), Saturday \\(30\\), Sunday \\(40\\); evening — Friday \\(40\\), Saturday \\(50\\), Sunday \\(60\\)",
    "options": [
      {
        "text": "\\(4\\) squares",
        "correct": false,
        "feedback": "Chose \\(4\\) squares. Shared the \\(240\\) visitors over the \\(6\\) sessions, \\(240 ÷ 6 = 40\\) and \\(40 ÷ 10 = 4\\), but the mean is per day, and there are \\(3\\) days.",
        "misconceptionId": "G6-AVGTYPE:r3-A"
      },
      {
        "text": "\\(5\\) squares",
        "correct": false,
        "feedback": "Chose \\(5\\) squares. Used the evening row alone, \\(40 + 50 + 60 = 150\\) and \\(150 ÷ 3 = 50\\), then \\(50 ÷ 10 = 5\\), leaving out the morning visitors.",
        "misconceptionId": "G6-TWOWAY:r3-B"
      },
      {
        "text": "\\(8\\) squares",
        "correct": true,
        "feedback": "Correct. The days have \\(20 + 40 = 60\\), \\(30 + 50 = 80\\) and \\(40 + 60 = 100\\) visitors; \\(60 + 80 + 100 = 240\\) and \\(240 ÷ 3 = 80\\) a day; then \\(80 ÷ 10 = 8\\) squares."
      },
      {
        "text": "\\(80\\) squares",
        "correct": false,
        "feedback": "Chose \\(80\\) squares. Gave the mean of \\(80\\) visitors as the height, as if one square were \\(1\\) visitor instead of \\(10\\) visitors.",
        "misconceptionId": "G6-BARREAD:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the bar height of a batter's mean runs.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:r3-A",
        "description": "Chose \\(4\\) squares",
        "rootCause": "Mean, Median, Mode and Range Confused — Shared the \\(240\\) visitors over the \\(6\\) sessions, \\(240 ÷ 6 = 40\\) and \\(40 ÷ 10 = 4\\), but the mean is per day, and there are \\(3\\) days.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-TWOWAY:r3-B",
        "description": "Chose \\(5\\) squares",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Used the evening row alone, \\(40 + 50 + 60 = 150\\) and \\(150 ÷ 3 = 50\\), then \\(50 ÷ 10 = 5\\), leaving out the morning visitors.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G6-BARREAD:r3-D",
        "description": "Chose \\(80\\) squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave the mean of \\(80\\) visitors as the height, as if one square were \\(1\\) visitor instead of \\(10\\) visitors.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "Asha takes one card numbered \\(1\\) to \\(12\\). Which line contains the first mistake? Line \\(1\\): The multiples of \\(4\\) are \\(4\\), \\(8\\) and \\(12\\). Line \\(2\\): So \\(3\\) cards are multiples of \\(4\\). Line \\(3\\): The other \\(12 − 3 = 9\\) cards are not. Line \\(4\\): The probability of a multiple of \\(4\\) is \\(\\frac{3}{9} = \\frac{1}{3}\\).",
    "options": [
      {
        "text": "Line \\(4\\) (The probability of a multiple of \\(4\\) is \\(\\frac{3}{9} = \\frac{1}{3}\\))",
        "correct": true,
        "feedback": "Correct. Line \\(4\\) puts the \\(3\\) multiples over the \\(9\\) cards that are not multiples, but a probability goes over all \\(12\\) cards, so Line \\(4\\) is the first wrong line. The probability is \\(\\frac{3}{12} = \\frac{1}{4}\\)."
      },
      {
        "text": "Line \\(2\\) (So \\(3\\) cards are multiples of \\(4\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (So \\(3\\) cards are multiples of \\(4\\)). Doubted that \\(4\\) counts as a multiple of itself, which would leave \\(2\\) cards, but \\(1 × 4 = 4\\), so the card \\(4\\) counts. Line \\(2\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:r4-B"
      },
      {
        "text": "Line \\(3\\) (The other \\(12 − 3 = 9\\) cards are not)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (The other \\(12 − 3 = 9\\) cards are not). Took away the number \\(4\\) instead of the \\(3\\) multiples and expected \\(12 − 4 = 8\\) cards, but Line \\(2\\) found \\(3\\) multiples. \\(12 − 3 = 9\\) is right.",
        "misconceptionId": "G6-WRONGOP:r4-C"
      },
      {
        "text": "Line \\(1\\) (The multiples of \\(4\\) are \\(4\\), \\(8\\) and \\(12\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (The multiples of \\(4\\) are \\(4\\), \\(8\\) and \\(12\\)). Mixed up multiples with factors and expected \\(1\\), \\(2\\) and \\(4\\), but those are the factors of \\(4\\). Counting in 4s up to \\(12\\) gives \\(4\\), \\(8\\) and \\(12\\), so Line \\(1\\) is right.",
        "misconceptionId": "G6-FACTORS:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:r4-B",
        "description": "Chose Line \\(2\\) (So \\(3\\) cards are multiples of \\(4\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Doubted that \\(4\\) counts as a multiple of itself, which would leave \\(2\\) cards, but \\(1 × 4 = 4\\), so the card \\(4\\) counts.",
        "remediation": "Line \\(2\\) is right."
      },
      {
        "misconceptionId": "G6-WRONGOP:r4-C",
        "description": "Chose Line \\(3\\) (The other \\(12 − 3 = 9\\) cards are not)",
        "rootCause": "Wrong Operation Substituted — Took away the number \\(4\\) instead of the \\(3\\) multiples and expected \\(12 − 4 = 8\\) cards, but Line \\(2\\) found \\(3\\) multiples.",
        "remediation": "\\(12 − 3 = 9\\) is right."
      },
      {
        "misconceptionId": "G6-FACTORS:r4-D",
        "description": "Chose Line \\(1\\) (The multiples of \\(4\\) are \\(4\\), \\(8\\) and \\(12\\))",
        "rootCause": "Factor Left Off the List (or a Non-factor Added) — Mixed up multiples with factors and expected \\(1\\), \\(2\\) and \\(4\\), but those are the factors of \\(4\\).",
        "remediation": "Counting in 4s up to \\(12\\) gives \\(4\\), \\(8\\) and \\(12\\), so Line \\(1\\) is right."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Arjun finds the mean daily rainfall in mm. Which line contains the first mistake? Table: Mon \\(6\\), Tue \\(12\\), Wed \\(9\\), Thu \\(3\\), Fri \\(12\\), Sat \\(6\\) Line \\(1\\): \\(6 + 12 + 9 + 3 + 12 + 6 = 48\\) Line \\(2\\): There are only \\(4\\) different amounts, \\(3\\), \\(6\\), \\(9\\) and \\(12\\) Line \\(3\\): So the mean is \\(48 ÷ 4 = 12\\) Line \\(4\\): The mean rainfall is \\(12\\) mm",
    "options": [
      {
        "text": "Line \\(3\\) (So the mean is \\(48 ÷ 4 = 12\\))",
        "correct": true,
        "feedback": "Correct. A mean shares the total among all \\(6\\) days, repeats included, so Line \\(3\\) should divide by \\(6\\), not by the \\(4\\) different amounts. \\(48 ÷ 6 = 8\\), so the mean is \\(8\\) mm, and Line \\(3\\) is the first wrong line."
      },
      {
        "text": "Line \\(2\\) (There are only \\(4\\) different amounts, \\(3\\), \\(6\\), \\(9\\) and \\(12\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (There are only \\(4\\) different amounts, \\(3\\), \\(6\\), \\(9\\) and \\(12\\)). Read Line \\(2\\) as a count of the days and objected that there are \\(6\\), but it lists only the different amounts, and there are \\(4\\) of those. Line \\(2\\) is true; the trouble starts when Line \\(3\\) divides by it.",
        "misconceptionId": "G6-MEANCOUNT:r5-B"
      },
      {
        "text": "Line \\(1\\) \\((6 + 12 + 9 + 3 + 12 + 6 = 48)\\)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) \\((6 + 12 + 9 + 3 + 12 + 6 = 48)\\). Wanted each repeated amount added only once, but Tuesday's \\(12\\) and Friday's \\(12\\) fell on different days, so both belong in the sum. The total \\(48\\) is right; the first mistake comes in Line \\(3\\).",
        "misconceptionId": "G6-OVERLAP:r5-C"
      },
      {
        "text": "Line \\(4\\) (The mean rainfall is \\(12\\) mm)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (The mean rainfall is \\(12\\) mm). Noticed that \\(12\\) mm equals the wettest days, which the mean of unequal amounts cannot reach, and blamed the line giving the answer. Line \\(4\\) only reports what Line \\(3\\) found; the first mistake is the division by \\(4\\) in Line \\(3\\).",
        "misconceptionId": "G6-LINEJUDGE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEANCOUNT:r5-B",
        "description": "Chose Line \\(2\\) (There are only \\(4\\) different amounts, \\(3\\), \\(6\\), \\(9\\) and \\(12\\))",
        "rootCause": "Mean Shared by the Wrong Count — Read Line \\(2\\) as a count of the days and objected that there are \\(6\\), but it lists only the different amounts, and there are \\(4\\) of those.",
        "remediation": "Line \\(2\\) is true; the trouble starts when Line \\(3\\) divides by it."
      },
      {
        "misconceptionId": "G6-OVERLAP:r5-C",
        "description": "Chose Line \\(1\\) \\((6 + 12 + 9 + 3 + 12 + 6 = 48)\\)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Wanted each repeated amount added only once, but Tuesday's \\(12\\) and Friday's \\(12\\) fell on different days, so both belong in the sum.",
        "remediation": "The total \\(48\\) is right; the first mistake comes in Line \\(3\\)."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r5-D",
        "description": "Chose Line \\(4\\) (The mean rainfall is \\(12\\) mm)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Noticed that \\(12\\) mm equals the wettest days, which the mean of unequal amounts cannot reach, and blamed the line giving the answer.",
        "remediation": "Line \\(4\\) only reports what Line \\(3\\) found; the first mistake is the division by \\(4\\) in Line \\(3\\)."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Meena finds the mean of the books read. Which line contains the first mistake? Pictogram (one symbol = \\(4\\) books): Sita \\(6\\), Arjun \\(2\\) and a half, Neha \\(3\\) and a half Line \\(1\\): Sita's \\(6\\) symbols give \\(6 × 4 = 24\\) books. Line \\(2\\): Arjun's \\(2\\) and a half symbols give \\(8 + 2 = 10\\) books. Line \\(3\\): Neha's \\(3\\) and a half symbols give \\(12 + 2 = 14\\), and \\(24 + 10 + 14 = 48\\). Line \\(4\\): \\(48 ÷ 4 = 12\\), so the mean is \\(12\\) books.",
    "options": [
      {
        "text": "Line \\(1\\) (Sita's \\(6\\) symbols give \\(6 × 4 = 24\\) books)",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (Sita's \\(6\\) symbols give \\(6 × 4 = 24\\) books). Expected each symbol to be one book; the key says one symbol is \\(4\\) books, so \\(6\\) symbols are \\(6 × 4 = 24\\) books and Line \\(1\\) is right.",
        "misconceptionId": "G6-PICTKEY:r6-A"
      },
      {
        "text": "Line \\(4\\) (\\(48 ÷ 4 = 12\\), so the mean is \\(12\\) books)",
        "correct": true,
        "feedback": "Correct. Line \\(4\\) divides by \\(4\\), the key, instead of by the \\(3\\) pupils: \\(48 ÷ 3 = 16\\), so the mean is \\(16\\) books. Lines \\(1\\) to \\(3\\) are right."
      },
      {
        "text": "Line \\(3\\) (Neha's \\(3\\) and a half symbols give \\(12 + 2 = 14\\), and \\(24 + 10 + 14 = 48\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (Neha's \\(3\\) and a half symbols give \\(12 + 2 = 14\\), and \\(24 + 10 + 14 = 48\\)). Counted Neha's half symbol as a whole one, expecting \\(4 × 4 = 16\\); half a symbol is \\(2\\) books, so \\(12 + 2 = 14\\) and the total \\(48\\) are right.",
        "misconceptionId": "G6-PICTKEY:r6-C"
      },
      {
        "text": "Line \\(2\\) (Arjun's \\(2\\) and a half symbols give \\(8 + 2 = 10\\) books)",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Arjun's \\(2\\) and a half symbols give \\(8 + 2 = 10\\) books). Took a half symbol as \\(1\\) book, expecting \\(8 + 1 = 9\\); half of a \\(4\\)-book symbol is \\(2\\) books, so \\(8 + 2 = 10\\) is right.",
        "misconceptionId": "G6-PICTKEY:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a chart reading followed by a mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:r6-A",
        "description": "Chose Line \\(1\\) (Sita's \\(6\\) symbols give \\(6 × 4 = 24\\) books)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Expected each symbol to be one book; the key says one symbol is \\(4\\) books, so \\(6\\) symbols are \\(6 × 4 = 24\\) books and Line \\(1\\) is right.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:r6-C",
        "description": "Chose Line \\(3\\) (Neha's \\(3\\) and a half symbols give \\(12 + 2 = 14\\), and \\(24 + 10 + 14 = 48\\))",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Counted Neha's half symbol as a whole one, expecting \\(4 × 4 = 16\\); half a symbol is \\(2\\) books, so \\(12 + 2 = 14\\) and the total \\(48\\) are right.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:r6-D",
        "description": "Chose Line \\(2\\) (Arjun's \\(2\\) and a half symbols give \\(8 + 2 = 10\\) books)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Took a half symbol as \\(1\\) book, expecting \\(8 + 1 = 9\\); half of a \\(4\\)-book symbol is \\(2\\) books, so \\(8 + 2 = 10\\) is right.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Each of \\(46\\) pupils was asked about Telugu and Hindi. How many speak neither? Table: speak Telugu \\(21\\), speak Hindi \\(15\\), speak both \\(6\\)",
    "options": [
      {
        "text": "\\(10\\) pupils",
        "correct": false,
        "feedback": "Chose \\(10\\) pupils. Took both language totals from \\(46\\), \\(46 − 21 − 15 = 10\\), so the \\(6\\) pupils who speak both were taken away twice. \\(21 + 15 − 6 = 30\\) speak a language, and \\(46 − 30 = 16\\).",
        "misconceptionId": "G6-OVERLAP:r7-A"
      },
      {
        "text": "\\(22\\) pupils",
        "correct": false,
        "feedback": "Chose \\(22\\) pupils. Worked out only Telugu, \\(21 − 6 = 15\\), and only Hindi, \\(15 − 6 = 9\\), then left the both region out: \\(46 − 15 − 9 = 22\\). The \\(6\\) who speak both are inside the circles too: \\(46 − 15 − 9 − 6 = 16\\).",
        "misconceptionId": "G6-OVERLAP:r7-B"
      },
      {
        "text": "\\(16\\) pupils",
        "correct": true,
        "feedback": "Correct. \\(21 + 15 = 36\\) counts the \\(6\\) who speak both twice, so \\(36 − 6 = 30\\) pupils speak at least one language, and \\(46 − 30 = 16\\) speak neither, so \\(16\\) pupils."
      },
      {
        "text": "\\(30\\) pupils",
        "correct": false,
        "feedback": "Chose \\(30\\) pupils. Gave \\(21 + 15 − 6 = 30\\), the pupils inside at least one circle, as the answer. Those \\(30\\) speak a language; the rest speak neither: \\(46 − 30 = 16\\).",
        "misconceptionId": "G6-OVERLAP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to a Venn region from a class total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:r7-A",
        "description": "Chose \\(10\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took both language totals from \\(46\\), \\(46 − 21 − 15 = 10\\), so the \\(6\\) pupils who speak both were taken away twice.",
        "remediation": "\\(21 + 15 − 6 = 30\\) speak a language, and \\(46 − 30 = 16\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:r7-B",
        "description": "Chose \\(22\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Worked out only Telugu, \\(21 − 6 = 15\\), and only Hindi, \\(15 − 6 = 9\\), then left the both region out: \\(46 − 15 − 9 = 22\\).",
        "remediation": "The \\(6\\) who speak both are inside the circles too: \\(46 − 15 − 9 − 6 = 16\\)."
      },
      {
        "misconceptionId": "G6-OVERLAP:r7-D",
        "description": "Chose \\(30\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Gave \\(21 + 15 − 6 = 30\\), the pupils inside at least one circle, as the answer.",
        "remediation": "Those \\(30\\) speak a language; the rest speak neither: \\(46 − 30 = 16\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "The line graph shows a river's level each day. Find the range of the levels.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 261 428\" width=\"261\" height=\"428\" role=\"img\" aria-label=\"A river level graph drawn on a coordinate grid with d from 0 to 5 and L from 0 to 60; one square across is 1 day and one square up is 5 cm; a graph is drawn in straight sections through (0, 20), the point at d = 1, (2, 45), the point at d = 3, (4, 50), (5, 25); the L values at d = 1 and 3 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A river level graph drawn on a coordinate grid with d from 0 to 5 and L from 0 to 60; one square across is 1 day and one square up is 5 cm; a graph is drawn in straight sections through (0, 20), the point at d = 1, (2, 45), the point at d = 3, (4, 50), (5, 25); the L values at d = 1 and 3 are to be read from the graph.</title>\n<text class=\"caption\" x=\"130.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">river level graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"394\" x2=\"186\" y2=\"394\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,394 183,389 183,399\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"404\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"414\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">L (cm)</text>\n<text class=\"xt\" x=\"62\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">55</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"origin\" x=\"29\" y=\"409\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,282 62,310 90,142 118,86 146,114 174,254\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"310\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"254\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(35\\) cm",
        "correct": false,
        "feedback": "Chose \\(35\\) cm. Found the mean level, \\(20 + 15 + 45 + 55 + 50 + 25 = 210\\) and \\(210 ÷ 6 = 35\\), instead of the range of the levels.",
        "misconceptionId": "G6-AVGTYPE:r8-A"
      },
      {
        "text": "\\(30\\) cm",
        "correct": false,
        "feedback": "Chose \\(30\\) cm. Found the greatest change from one day to the next, the rise \\(45 − 15 = 30\\) from day \\(1\\) to day \\(2\\), instead of the gap between the highest and lowest levels.",
        "misconceptionId": "G6-LINEREAD:r8-B"
      },
      {
        "text": "\\(70\\) cm",
        "correct": false,
        "feedback": "Chose \\(70\\) cm. Added the highest and lowest levels, \\(55 + 15 = 70\\), instead of taking the lowest from the highest.",
        "misconceptionId": "G6-WRONGOP:r8-C"
      },
      {
        "text": "\\(40\\) cm",
        "correct": true,
        "feedback": "Correct. The highest point is at day \\(3\\), \\(11\\) squares up, and \\(11 × 5 = 55\\), so \\(55\\) cm. The lowest is at day \\(1\\), \\(3\\) squares up, and \\(3 × 5 = 15\\), so \\(15\\) cm. The range is \\(55 − 15 = 40\\), so \\(40\\) cm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the range of noon temperatures in a line graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:r8-A",
        "description": "Chose \\(35\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the mean level, \\(20 + 15 + 45 + 55 + 50 + 25 = 210\\) and \\(210 ÷ 6 = 35\\), instead of the range of the levels.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-LINEREAD:r8-B",
        "description": "Chose \\(30\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Found the greatest change from one day to the next, the rise \\(45 − 15 = 30\\) from day \\(1\\) to day \\(2\\), instead of the gap between the highest and lowest levels.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-WRONGOP:r8-C",
        "description": "Chose \\(70\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the highest and lowest levels, \\(55 + 15 = 70\\), instead of taking the lowest from the highest.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "The table counts all pupils. How many Blue boys are not in the choir? Bar chart (one square = \\(5\\) singers): Red — girls \\(3\\) squares, whole bar \\(5\\) squares; Blue — girls \\(2\\) squares, whole bar \\(7\\) squares Table: Girls — Red \\(28\\), Blue \\(30\\); Boys — Red \\(32\\), Blue \\(45\\)",
    "options": [
      {
        "text": "\\(20\\) boys",
        "correct": true,
        "feedback": "Correct. Blue's boys are \\(7 − 2 = 5\\) squares of the bar, \\(5 × 5 = 25\\) singers; the table has \\(45\\) Blue boys, so \\(45 − 25 = 20\\) are not in the choir."
      },
      {
        "text": "\\(25\\) boys",
        "correct": false,
        "feedback": "Chose \\(25\\) boys. Found the Blue boys who sing, \\(7 − 2 = 5\\) squares and \\(5 × 5 = 25\\), and stopped there, but the question asks for those not in the choir: \\(45 − 25 = 20\\).",
        "misconceptionId": "G6-WRONGQ:r9-B"
      },
      {
        "text": "\\(40\\) boys",
        "correct": false,
        "feedback": "Chose \\(40\\) boys. Took the boys' part as \\(5\\) singers, one for each of the \\(5\\) squares, so \\(45 − 5 = 40\\), though each square is \\(5\\) singers.",
        "misconceptionId": "G6-BARREAD:r9-C"
      },
      {
        "text": "\\(22\\) boys",
        "correct": false,
        "feedback": "Chose \\(22\\) boys. Worked from Red's bar and row instead of Blue's: \\(5 − 3 = 2\\) squares, \\(2 × 5 = 10\\) singers and \\(32 − 10 = 22\\).",
        "misconceptionId": "G6-BARREAD:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the girls' part of a compound bar.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:r9-B",
        "description": "Chose \\(25\\) boys",
        "rootCause": "Wrong Value Reported — Found the Blue boys who sing, \\(7 − 2 = 5\\) squares and \\(5 × 5 = 25\\), and stopped there, but the question asks for those not in the choir: \\(45 − 25 = 20\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-BARREAD:r9-C",
        "description": "Chose \\(40\\) boys",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the boys' part as \\(5\\) singers, one for each of the \\(5\\) squares, so \\(45 − 5 = 40\\), though each square is \\(5\\) singers.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:r9-D",
        "description": "Chose \\(22\\) boys",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Worked from Red's bar and row instead of Blue's: \\(5 − 3 = 2\\) squares, \\(2 × 5 = 10\\) singers and \\(32 − 10 = 22\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "One voter is chosen at random. What is the probability they did not vote blue? Bar chart (one square = \\(2\\) votes): red \\(2\\) squares, blue \\(3\\) squares, green \\(2\\) squares",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Counted colours instead of votes: red and green are \\(2\\) of the \\(3\\) colours, but the colours have different numbers of votes. Not blue is \\(4 + 4 = 8\\) of \\(14\\) votes, so \\(\\frac{8}{14} = \\frac{4}{7}\\).",
        "misconceptionId": "G6-COUNT:r10-A"
      },
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{7}\\). Gave the probability of blue, \\(\\frac{6}{14} = \\frac{3}{7}\\), instead of not blue. The red and green votes number \\(4 + 4 = 8\\), so \\(\\frac{8}{14} = \\frac{4}{7}\\).",
        "misconceptionId": "G6-PROBEVENT:r10-B"
      },
      {
        "text": "\\(\\frac{4}{7}\\)",
        "correct": true,
        "feedback": "Correct. One square is \\(2\\) votes, so red is \\(2 × 2 = 4\\), blue \\(3 × 2 = 6\\) and green \\(2 × 2 = 4\\), and \\(4 + 6 + 4 = 14\\) votes. Not blue is \\(4 + 4 = 8\\) votes, so the probability is \\(\\frac{8}{14} = \\frac{4}{7}\\)."
      },
      {
        "text": "\\(\\frac{2}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{7}\\). Mixed squares and votes: put the \\(2 + 2 = 4\\) not-blue squares over the \\(14\\) votes, \\(\\frac{4}{14} = \\frac{2}{7}\\). In votes, not blue is \\(2 × 4 = 8\\), so \\(\\frac{8}{14} = \\frac{4}{7}\\).",
        "misconceptionId": "G6-PROBTOTAL:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a \"not\" probability read from a pictogram with a key.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:r10-A",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Counting Off-By-One — Counted colours instead of votes: red and green are \\(2\\) of the \\(3\\) colours, but the colours have different numbers of votes.",
        "remediation": "Not blue is \\(4 + 4 = 8\\) of \\(14\\) votes, so \\(\\frac{8}{14} = \\frac{4}{7}\\)."
      },
      {
        "misconceptionId": "G6-PROBEVENT:r10-B",
        "description": "Chose \\(\\frac{3}{7}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Gave the probability of blue, \\(\\frac{6}{14} = \\frac{3}{7}\\), instead of not blue.",
        "remediation": "The red and green votes number \\(4 + 4 = 8\\), so \\(\\frac{8}{14} = \\frac{4}{7}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:r10-D",
        "description": "Chose \\(\\frac{2}{7}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Mixed squares and votes: put the \\(2 + 2 = 4\\) not-blue squares over the \\(14\\) votes, \\(\\frac{4}{14} = \\frac{2}{7}\\).",
        "remediation": "In votes, not blue is \\(2 × 4 = 8\\), so \\(\\frac{8}{14} = \\frac{4}{7}\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Pupils voted for a shirt number. Which average describes their choices, and what is it? Tally: shirt \\(5\\) 卌 |, shirt \\(12\\) 卌 卌 |||, shirt \\(30\\) 卌 |||",
    "options": [
      {
        "text": "the mean, \\(9\\) votes",
        "correct": false,
        "feedback": "Chose the mean, \\(9\\) votes. Averaged the vote counts, \\(6 + 13 + 8 = 27\\) and \\(27 ÷ 3 = 9\\), which tells how many votes a shirt got on average, not which number the pupils chose. A shirt number is a label, so only the mode suits: shirt \\(12\\) got the most votes.",
        "misconceptionId": "G6-MULTIPLES:r11-A"
      },
      {
        "text": "the mode, shirt \\(12\\)",
        "correct": true,
        "feedback": "Correct. A shirt number names a shirt and measures nothing, so the choices are categorical and only the mode suits. The tally gives \\(6\\) votes for shirt \\(5\\), \\(13\\) for shirt \\(12\\) and \\(8\\) for shirt \\(30\\), so the mode is shirt \\(12\\)."
      },
      {
        "text": "the median, \\(8\\) votes",
        "correct": false,
        "feedback": "Chose the median, \\(8\\) votes. Put the vote counts in order, \\(6\\), \\(8\\), \\(13\\), and took the middle count, so the answer is a number of votes, not a shirt the pupils chose. The choices are labels with no order that matters; the mode, shirt \\(12\\), is the average that suits.",
        "misconceptionId": "G6-PROBEVENT:r11-C"
      },
      {
        "text": "the mode, \\(13\\) votes",
        "correct": false,
        "feedback": "Chose the mode, \\(13\\) votes. Counted the tally marks of the most popular shirt and wrote that count where the shirt belongs. The mode is the choice itself, shirt \\(12\\), which \\(13\\) pupils chose.",
        "misconceptionId": "G6-TALLY:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the average that suits numbers used as labels.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:r11-A",
        "description": "Chose the mean, \\(9\\) votes",
        "rootCause": "Multiple Missed When Counting in a Table — Averaged the vote counts, \\(6 + 13 + 8 = 27\\) and \\(27 ÷ 3 = 9\\), which tells how many votes a shirt got on average, not which number the pupils chose.",
        "remediation": "A shirt number is a label, so only the mode suits: shirt \\(12\\) got the most votes."
      },
      {
        "misconceptionId": "G6-PROBEVENT:r11-C",
        "description": "Chose the median, \\(8\\) votes",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Put the vote counts in order, \\(6\\), \\(8\\), \\(13\\), and took the middle count, so the answer is a number of votes, not a shirt the pupils chose.",
        "remediation": "The choices are labels with no order that matters; the mode, shirt \\(12\\), is the average that suits."
      },
      {
        "misconceptionId": "G6-TALLY:r11-D",
        "description": "Chose the mode, \\(13\\) votes",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted the tally marks of the most popular shirt and wrote that count where the shirt belongs.",
        "remediation": "The mode is the choice itself, shirt \\(12\\), which \\(13\\) pupils chose."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The class's \\(100\\) spins include Tara's \\(20\\). Which estimate of green's probability is better? Table: Tara's spins \\(20\\), Tara's greens \\(13\\) Pictogram (one symbol = \\(10\\) spins): class green \\(3\\) and a half, class red \\(3\\), class blue \\(3\\) and a half",
    "options": [
      {
        "text": "\\(\\frac{13}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{13}{20}\\). Trusted Tara's \\(20\\) spins over the class's \\(100\\); a small sample can swing far, and the class's \\(100\\) spins, which already hold Tara's, give \\(\\frac{35}{100} = \\frac{7}{20}\\).",
        "misconceptionId": "G6-ALWAYSTRUE:r12-A"
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Dropped the half symbol from the green row, \\(3 × 10 = 30\\) and \\(\\frac{30}{100} = \\frac{3}{10}\\); half a symbol is \\(5\\) spins, so green is \\(30 + 5 = 35\\) and \\(\\frac{35}{100} = \\frac{7}{20}\\).",
        "misconceptionId": "G6-PICTKEY:r12-B"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{5}\\). Counted Tara's spins twice, adding her \\(13\\) greens to the class's \\(35\\) and her \\(20\\) spins to the \\(100\\), which gives \\(\\frac{48}{120} = \\frac{2}{5}\\); her spins are already among the \\(100\\), so \\(\\frac{35}{100} = \\frac{7}{20}\\).",
        "misconceptionId": "G6-EXPPROB:r12-C"
      },
      {
        "text": "\\(\\frac{7}{20}\\)",
        "correct": true,
        "feedback": "Correct. Green is \\(3 × 10 = 30\\) and \\(30 + 5 = 35\\) of the class's \\(100\\) spins, which already include Tara's \\(20\\), so \\(\\frac{35}{100} = \\frac{7}{20}\\); \\(100\\) spins give a more reliable estimate than \\(20\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for trusting the larger number of trials over a small sample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:r12-A",
        "description": "Chose \\(\\frac{13}{20}\\)",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted Tara's \\(20\\) spins over the class's \\(100\\); a small sample can swing far, and the class's \\(100\\) spins, which already hold Tara's, give \\(\\frac{35}{100} = \\frac{7}{20}\\).",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-PICTKEY:r12-B",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Dropped the half symbol from the green row, \\(3 × 10 = 30\\) and \\(\\frac{30}{100} = \\frac{3}{10}\\); half a symbol is \\(5\\) spins, so green is \\(30 + 5 = 35\\) and \\(\\frac{35}{100} = \\frac{7}{20}\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-EXPPROB:r12-C",
        "description": "Chose \\(\\frac{2}{5}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Counted Tara's spins twice, adding her \\(13\\) greens to the class's \\(35\\) and her \\(20\\) spins to the \\(100\\), which gives \\(\\frac{48}{120} = \\frac{2}{5}\\); her spins are already among the \\(100\\), so \\(\\frac{35}{100} = \\frac{7}{20}\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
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
  title: "Statistics and Probability — Synthesis",
  subtitle: "Grade 6 · Level 3 · Synthesis",
  description: "Collecting and organising data, pictograms and bar charts, averages and range, pie charts, waffle diagrams, line graphs and choosing a representation, probability, and synthesis — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together, including working back from an average or a total to a missing value; finding the first mistake in a worked solution; and deciding whether a claim holds in every case. Many questions join two ideas, so write your working before you choose. It is untimed. You do not need a calculator, and you may not use one. Some questions show a chart or a graph: read it carefully; it is drawn exactly, to its scale.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
