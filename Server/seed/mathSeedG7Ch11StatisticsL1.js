// Statistics — Grade 7, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-statistics-level-1.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch11StatisticsL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-11-statistics";
const CHAPTER_NAME = "Statistics";
const LEVEL = 1;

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
    "question": "Which one is counted, not measured?",
    "options": [
      {
        "text": "the mass of a book",
        "correct": false,
        "feedback": "Chose the mass of a book. Mass is found by weighing, which is measuring; nothing is counted.",
        "misconceptionId": "G7-COUNT:w1-A"
      },
      {
        "text": "the length of a shelf",
        "correct": false,
        "feedback": "Chose the length of a shelf. Length is found with a ruler, which is measuring; nothing is counted.",
        "misconceptionId": "G7-COUNT:w1-B"
      },
      {
        "text": "the number of books on a shelf",
        "correct": true,
        "feedback": "Correct. Books on a shelf are counted one by one, so the number is a count."
      },
      {
        "text": "the time to read a book",
        "correct": false,
        "feedback": "Chose the time to read a book. Time is found with a clock, which is measuring; nothing is counted.",
        "misconceptionId": "G7-COUNT:w1-D"
      }
    ],
    "retryHint": "Ask whether you would count it one by one or measure it with a tool.",
    "backward": "No Stage 7 source covers counted and measured data; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:w1-A",
        "description": "Chose the mass of a book",
        "rootCause": "Counting Off-By-One — Mass is found by weighing, which is measuring; nothing is counted.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:w1-B",
        "description": "Chose the length of a shelf",
        "rootCause": "Counting Off-By-One — Length is found with a ruler, which is measuring; nothing is counted.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-COUNT:w1-D",
        "description": "Chose the time to read a book",
        "rootCause": "Counting Off-By-One — Time is found with a clock, which is measuring; nothing is counted.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median. Data (runs): \\(11\\), \\(4\\), \\(16\\), \\(9\\), \\(6\\)",
    "options": [
      {
        "text": "\\(16\\) runs",
        "correct": false,
        "feedback": "Chose \\(16\\) runs. Took the middle value of the list as it is printed; put the values in order first, \\(4\\), \\(6\\), \\(9\\), \\(11\\), \\(16\\), and the middle one is \\(9\\) runs.",
        "misconceptionId": "G7-MEDIANORDER:w2-A"
      },
      {
        "text": "\\(9\\) runs",
        "correct": true,
        "feedback": "Correct. In order the list is \\(4\\), \\(6\\), \\(9\\), \\(11\\), \\(16\\), and the middle value is \\(9\\) runs."
      },
      {
        "text": "\\(12\\) runs",
        "correct": false,
        "feedback": "Chose \\(12\\) runs. Took the smallest from the largest \\((16 − 4 = 12)\\), which gives the range; the median is the middle value in order, \\(9\\) runs.",
        "misconceptionId": "G7-AVGTYPE:w2-C"
      },
      {
        "text": "\\(11\\) runs",
        "correct": false,
        "feedback": "Chose \\(11\\) runs. Counted to the fourth value in order; the middle of five values is the third, \\(9\\) runs.",
        "misconceptionId": "G7-COUNT:w2-D"
      }
    ],
    "retryHint": "Once the list is in order, look for the value with two values on each side of it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEDIANORDER:w2-A",
        "description": "Chose \\(16\\) runs",
        "rootCause": "Median Taken Without Ordering the Data — Took the middle value of the list as it is printed; put the values in order first, \\(4\\), \\(6\\), \\(9\\), \\(11\\), \\(16\\), and the middle one is \\(9\\) runs.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w2-C",
        "description": "Chose \\(12\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the smallest from the largest \\((16 − 4 = 12)\\), which gives the range; the median is the middle value in order, \\(9\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-COUNT:w2-D",
        "description": "Chose \\(11\\) runs",
        "rootCause": "Counting Off-By-One — Counted to the fourth value in order; the middle of five values is the third, \\(9\\) runs.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "\\(3\\) bundles of \\(5\\) pencils and \\(1\\) more. How many pencils?",
    "options": [
      {
        "text": "\\(16\\) pencils",
        "correct": true,
        "feedback": "Correct. \\(3\\) bundles of \\(5\\) pencils are \\(15\\) pencils, and \\(1\\) more pencil makes \\(15 + 1 = 16\\) pencils."
      },
      {
        "text": "\\(15\\) pencils",
        "correct": false,
        "feedback": "Chose \\(15\\) pencils. Counted the \\(3\\) bundles of \\(5\\) pencils and left out the \\(1\\) more pencil. \\(15 + 1 = 16\\) pencils.",
        "misconceptionId": "G7-TALLY:w3-B"
      },
      {
        "text": "\\(9\\) pencils",
        "correct": false,
        "feedback": "Chose \\(9\\) pencils. Added the numbers in the sentence, \\(3 + 5 + 1 = 9\\), instead of counting the bundles in fives. Each bundle holds \\(5\\) pencils, so \\(3\\) bundles are \\(15\\) pencils and \\(1\\) more makes \\(16\\) pencils.",
        "misconceptionId": "G7-TALLY:w3-C"
      },
      {
        "text": "\\(4\\) pencils",
        "correct": false,
        "feedback": "Chose \\(4\\) pencils. Counted each bundle as \\(1\\) pencil, \\(3 + 1 = 4\\). A bundle holds \\(5\\) pencils, so \\(3\\) bundles are \\(15\\) pencils and \\(15 + 1 = 16\\) pencils.",
        "misconceptionId": "G7-TALLY:w3-D"
      }
    ],
    "retryHint": "Count the bundles in fives first, then add the pencils that are on their own.",
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TALLY:w3-B",
        "description": "Chose \\(15\\) pencils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted the \\(3\\) bundles of \\(5\\) pencils and left out the \\(1\\) more pencil.",
        "remediation": "\\(15 + 1 = 16\\) pencils."
      },
      {
        "misconceptionId": "G7-TALLY:w3-C",
        "description": "Chose \\(9\\) pencils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Added the numbers in the sentence, \\(3 + 5 + 1 = 9\\), instead of counting the bundles in fives.",
        "remediation": "Each bundle holds \\(5\\) pencils, so \\(3\\) bundles are \\(15\\) pencils and \\(1\\) more makes \\(16\\) pencils."
      },
      {
        "misconceptionId": "G7-TALLY:w3-D",
        "description": "Chose \\(4\\) pencils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted each bundle as \\(1\\) pencil, \\(3 + 1 = 4\\).",
        "remediation": "A bundle holds \\(5\\) pencils, so \\(3\\) bundles are \\(15\\) pencils and \\(15 + 1 = 16\\) pencils."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "How many pupils chose a drink in all? Table: tea \\(12\\), coffee \\(8\\), milk \\(7\\)",
    "options": [
      {
        "text": "\\(20\\) pupils",
        "correct": false,
        "feedback": "Chose \\(20\\) pupils. Added tea and coffee, \\(12 + 8 = 20\\), and left milk out; every drink counts: \\(12 + 8 + 7 = 27\\) pupils.",
        "misconceptionId": "G7-OTHER:w4-A"
      },
      {
        "text": "\\(12\\) pupils",
        "correct": false,
        "feedback": "Chose \\(12\\) pupils. Took the biggest count, tea, and did not add the others; the total is \\(12 + 8 + 7 = 27\\) pupils.",
        "misconceptionId": "G7-PROBTOTAL:w4-B"
      },
      {
        "text": "\\(15\\) pupils",
        "correct": false,
        "feedback": "Chose \\(15\\) pupils. Added coffee and milk, \\(8 + 7 = 15\\), and left tea out; every drink counts: \\(12 + 8 + 7 = 27\\) pupils.",
        "misconceptionId": "G7-OTHER:w4-C"
      },
      {
        "text": "\\(27\\) pupils",
        "correct": true,
        "feedback": "Correct. Every drink counts, so the total is \\(12 + 8 + 7 = 27\\) pupils."
      }
    ],
    "retryHint": "Add the counts of all three drinks.",
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w4-A",
        "description": "Chose \\(20\\) pupils",
        "rootCause": "Not Yet Grouped (Grade 7) — Added tea and coffee, \\(12 + 8 = 20\\), and left milk out; every drink counts: \\(12 + 8 + 7 = 27\\) pupils.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w4-B",
        "description": "Chose \\(12\\) pupils",
        "rootCause": "Probability Not Put Over All the Outcomes — Took the biggest count, tea, and did not add the others; the total is \\(12 + 8 + 7 = 27\\) pupils.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-OTHER:w4-C",
        "description": "Chose \\(15\\) pupils",
        "rootCause": "Not Yet Grouped (Grade 7) — Added coffee and milk, \\(8 + 7 = 15\\), and left tea out; every drink counts: \\(12 + 8 + 7 = 27\\) pupils.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mode. Data (goals): \\(2\\), \\(5\\), \\(3\\), \\(5\\), \\(1\\), \\(5\\), \\(4\\)",
    "options": [
      {
        "text": "\\(3\\) goals",
        "correct": false,
        "feedback": "Chose \\(3\\) goals. Gave how many times \\(5\\) appears (\\(3\\) times) and not the value; the mode is the value itself, \\(5\\) goals.",
        "misconceptionId": "G7-AVGTYPE:w5-A"
      },
      {
        "text": "\\(5\\) goals",
        "correct": true,
        "feedback": "Correct. The value \\(5\\) appears \\(3\\) times, more than any other value, so the mode is \\(5\\) goals."
      },
      {
        "text": "\\(25\\) goals",
        "correct": false,
        "feedback": "Chose \\(25\\) goals. Added all the values \\((2 + 5 + 3 + 5 + 1 + 5 + 4 = 25)\\); the mode is the value that appears most often, \\(5\\) goals.",
        "misconceptionId": "G7-AVGTYPE:w5-C"
      },
      {
        "text": "\\(4\\) goals",
        "correct": false,
        "feedback": "Chose \\(4\\) goals. Gave the middle value of the sorted list (\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(5\\), \\(5\\)); the mode is the value that appears most often, \\(5\\) goals.",
        "misconceptionId": "G7-AVGTYPE:w5-D"
      }
    ],
    "retryHint": "Tally how many times each value is written.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w5-A",
        "description": "Chose \\(3\\) goals",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave how many times \\(5\\) appears (\\(3\\) times) and not the value; the mode is the value itself, \\(5\\) goals.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w5-C",
        "description": "Chose \\(25\\) goals",
        "rootCause": "Mean, Median, Mode and Range Confused — Added all the values \\((2 + 5 + 3 + 5 + 1 + 5 + 4 = 25)\\); the mode is the value that appears most often, \\(5\\) goals.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w5-D",
        "description": "Chose \\(4\\) goals",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the middle value of the sorted list (\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(5\\), \\(5\\)); the mode is the value that appears most often, \\(5\\) goals.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "A mark has \\(3\\) tens and \\(8\\) ones. Find the mark.",
    "options": [
      {
        "text": "\\(83\\) marks",
        "correct": false,
        "feedback": "Chose \\(83\\) marks. Wrote the ones digit first; the tens digit comes first, so \\(3\\) tens and \\(8\\) ones is \\(38\\) marks.",
        "misconceptionId": "G7-NUMLINE:w6-A"
      },
      {
        "text": "\\(11\\) marks",
        "correct": false,
        "feedback": "Chose \\(11\\) marks. Added the two digits, \\(3 + 8 = 11\\), instead of writing them side by side; \\(3\\) tens and \\(8\\) ones is \\(38\\) marks.",
        "misconceptionId": "G7-WRONGOP:w6-B"
      },
      {
        "text": "\\(38\\) marks",
        "correct": true,
        "feedback": "Correct. The \\(3\\) tens are written first and the \\(8\\) ones second, so the mark is \\(38\\) marks."
      },
      {
        "text": "\\(308\\) marks",
        "correct": false,
        "feedback": "Chose \\(308\\) marks. Put a zero between the digits as if the \\(3\\) were hundreds; \\(3\\) tens is \\(30\\), and \\(30 + 8 = 38\\) marks.",
        "misconceptionId": "G7-NUMLINE:w6-D"
      }
    ],
    "retryHint": "Write the tens digit first and the ones digit after it.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-NUMLINE:w6-A",
        "description": "Chose \\(83\\) marks",
        "rootCause": "Number Line Reading Error — Wrote the ones digit first; the tens digit comes first, so \\(3\\) tens and \\(8\\) ones is \\(38\\) marks.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      },
      {
        "misconceptionId": "G7-WRONGOP:w6-B",
        "description": "Chose \\(11\\) marks",
        "rootCause": "Wrong Operation Substituted — Added the two digits, \\(3 + 8 = 11\\), instead of writing them side by side; \\(3\\) tens and \\(8\\) ones is \\(38\\) marks.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-NUMLINE:w6-D",
        "description": "Chose \\(308\\) marks",
        "rootCause": "Number Line Reading Error — Put a zero between the digits as if the \\(3\\) were hundreds; \\(3\\) tens is \\(30\\), and \\(30 + 8 = 38\\) marks.",
        "remediation": "Work out how much one gap between marks is worth, then count the gaps from a labelled number."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "Which way of collecting data asks people questions?",
    "options": [
      {
        "text": "a database, stored records",
        "correct": false,
        "feedback": "Chose a database, stored records. A database already holds records; nobody is asked anything new.",
        "misconceptionId": "G7-OTHER:w7-A"
      },
      {
        "text": "an observation, watching and counting",
        "correct": false,
        "feedback": "Chose an observation, watching and counting. An observer watches and counts; nobody is asked anything.",
        "misconceptionId": "G7-COUNT:w7-B"
      },
      {
        "text": "an experiment, changing one thing",
        "correct": false,
        "feedback": "Chose an experiment, changing one thing. An experiment changes one thing and records what happens; it does not ask questions.",
        "misconceptionId": "G7-EXPPROB:w7-C"
      },
      {
        "text": "a survey, asking people",
        "correct": true,
        "feedback": "Correct. A survey collects data by asking each person the same questions."
      }
    ],
    "retryHint": "Pick the way where the people give the answers.",
    "backward": "No Stage 7 source covers ways of collecting data; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w7-A",
        "description": "Chose a database, stored records",
        "rootCause": "Not Yet Grouped (Grade 7) — A database already holds records; nobody is asked anything new.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-COUNT:w7-B",
        "description": "Chose an observation, watching and counting",
        "rootCause": "Counting Off-By-One — An observer watches and counts; nobody is asked anything.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-EXPPROB:w7-C",
        "description": "Chose an experiment, changing one thing",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — An experiment changes one thing and records what happens; it does not ask questions.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the range. Data (kg): \\(18\\), \\(7\\), \\(41\\), \\(12\\), \\(21\\)",
    "options": [
      {
        "text": "\\(34\\) kg",
        "correct": true,
        "feedback": "Correct. The largest value is \\(41\\) kg and the smallest is \\(7\\) kg, so the range is \\(41 − 7 = 34\\) kg."
      },
      {
        "text": "\\(48\\) kg",
        "correct": false,
        "feedback": "Chose \\(48\\) kg. Added the largest and smallest values \\((41 + 7 = 48)\\); the range takes the smallest away, \\(41 − 7 = 34\\) kg.",
        "misconceptionId": "G7-AVGTYPE:w8-B"
      },
      {
        "text": "\\(41\\) kg",
        "correct": false,
        "feedback": "Chose \\(41\\) kg. Gave the largest value; the range also uses the smallest value, \\(41 − 7 = 34\\) kg.",
        "misconceptionId": "G7-AVGTYPE:w8-C"
      },
      {
        "text": "\\(20\\) kg",
        "correct": false,
        "feedback": "Chose \\(20\\) kg. Took the last value in the list away from the largest \\((41 − 21 = 20)\\); the smallest value is \\(7\\) kg, so \\(41 − 7 = 34\\) kg.",
        "misconceptionId": "G7-OTHER:w8-D"
      }
    ],
    "retryHint": "Find the two values in the list that are furthest apart.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w8-B",
        "description": "Chose \\(48\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the largest and smallest values \\((41 + 7 = 48)\\); the range takes the smallest away, \\(41 − 7 = 34\\) kg.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w8-C",
        "description": "Chose \\(41\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the largest value; the range also uses the smallest value, \\(41 − 7 = 34\\) kg.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-OTHER:w8-D",
        "description": "Chose \\(20\\) kg",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the last value in the list away from the largest \\((41 − 21 = 20)\\); the smallest value is \\(7\\) kg, so \\(41 − 7 = 34\\) kg.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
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
    "question": "Shoe sizes come in whole sizes. Which type of data?",
    "options": [
      {
        "text": "shoe size: categorical data",
        "correct": false,
        "feedback": "Chose shoe size: categorical data. Took sizes for labels like colours; a size is a number that is counted in whole steps, so it is discrete.",
        "misconceptionId": "G7-DATATYPE:d1-A"
      },
      {
        "text": "shoe size: discrete data",
        "correct": true,
        "feedback": "Correct. Shoe sizes come in whole steps that are counted, with no sizes between, so the data are discrete."
      },
      {
        "text": "shoe size: continuous data",
        "correct": false,
        "feedback": "Chose shoe size: continuous data. Treated sizes as measured on a smooth scale; sizes come in whole steps that are counted, so they are discrete.",
        "misconceptionId": "G7-DATATYPE:d1-C"
      },
      {
        "text": "shoe size: ranked data",
        "correct": false,
        "feedback": "Chose shoe size: ranked data. Used the order of the sizes as the type; the type here is decided by counting or measuring, and whole sizes are counted, so discrete.",
        "misconceptionId": "G7-DATATYPE:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers the type of data; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DATATYPE:d1-A",
        "description": "Chose shoe size: categorical data",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Took sizes for labels like colours; a size is a number that is counted in whole steps, so it is discrete.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G7-DATATYPE:d1-C",
        "description": "Chose shoe size: continuous data",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Treated sizes as measured on a smooth scale; sizes come in whole steps that are counted, so they are discrete.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G7-DATATYPE:d1-D",
        "description": "Chose shoe size: ranked data",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Used the order of the sizes as the type; the type here is decided by counting or measuring, and whole sizes are counted, so discrete.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which group has the greater median? Data A (runs): \\(14\\), \\(8\\), \\(20\\), \\(11\\), \\(6\\) Data B (runs): \\(9\\), \\(15\\), \\(7\\), \\(18\\), \\(12\\)",
    "options": [
      {
        "text": "A has the greater median (\\(20\\) runs to \\(7\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with medians \\(20\\) runs and \\(7\\) runs. Took the middle value of each list as it is printed; in order A is \\(6\\), \\(8\\), \\(11\\), \\(14\\), \\(20\\) and B is \\(7\\), \\(9\\), \\(12\\), \\(15\\), \\(18\\), so the medians are \\(11\\) runs and \\(12\\) runs.",
        "misconceptionId": "G7-AVGTYPE:d2-A"
      },
      {
        "text": "A has the greater median (\\(20\\) runs to \\(18\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with medians \\(20\\) runs and \\(18\\) runs. Compared the largest values; the median is the middle value in order, \\(11\\) runs for A and \\(12\\) runs for B.",
        "misconceptionId": "G7-AVGTYPE:d2-B"
      },
      {
        "text": "B has the greater median (\\(15\\) runs to \\(14\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with medians \\(15\\) runs and \\(14\\) runs. Took the second-largest value of each list; the middle of five values is the third in order, \\(12\\) runs for B and \\(11\\) runs for A.",
        "misconceptionId": "G7-AVGTYPE:d2-C"
      },
      {
        "text": "B has the greater median (\\(12\\) runs to \\(11\\) runs)",
        "correct": true,
        "feedback": "Correct. In order A is \\(6\\), \\(8\\), \\(11\\), \\(14\\), \\(20\\), so its median is \\(11\\) runs; B is \\(7\\), \\(9\\), \\(12\\), \\(15\\), \\(18\\), so its median is \\(12\\) runs; B is greater."
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d2-A",
        "description": "Chose A has the greater median (\\(20\\) runs to \\(7\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the middle value of each list as it is printed; in order A is \\(6\\), \\(8\\), \\(11\\), \\(14\\), \\(20\\) and B is \\(7\\), \\(9\\), \\(12\\), \\(15\\), \\(18\\), so the medians are \\(11\\) runs and \\(12\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d2-B",
        "description": "Chose A has the greater median (\\(20\\) runs to \\(18\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the largest values; the median is the middle value in order, \\(11\\) runs for A and \\(12\\) runs for B.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d2-C",
        "description": "Chose B has the greater median (\\(15\\) runs to \\(14\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the second-largest value of each list; the middle of five values is the third in order, \\(12\\) runs for B and \\(11\\) runs for A.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Pupils chose a drink. How many pupils in all? Table: tea \\(12\\), coffee \\(8\\), milk \\(26\\)",
    "options": [
      {
        "text": "\\(38\\) pupils",
        "correct": false,
        "feedback": "Chose \\(38\\) pupils. Added tea and milk, \\(12 + 26 = 38\\), and left out the coffee row. All three rows count: \\(12 + 8 + 26 = 46\\) pupils.",
        "misconceptionId": "G7-TWOWAY:d3-A"
      },
      {
        "text": "\\(34\\) pupils",
        "correct": false,
        "feedback": "Chose \\(34\\) pupils. Added coffee and milk, \\(8 + 26 = 34\\), and left out the tea row. All three rows count: \\(12 + 8 + 26 = 46\\) pupils.",
        "misconceptionId": "G7-TWOWAY:d3-B"
      },
      {
        "text": "\\(46\\) pupils",
        "correct": true,
        "feedback": "Correct. Every pupil is in one row, so add all three counts: \\(12 + 8 + 26 = 46\\) pupils."
      },
      {
        "text": "\\(26\\) pupils",
        "correct": false,
        "feedback": "Chose \\(26\\) pupils. Gave the largest count, the milk row, as if it were the total. The total adds every row: \\(12 + 8 + 26 = 46\\) pupils.",
        "misconceptionId": "G7-TWOWAY:d3-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d3-A",
        "description": "Chose \\(38\\) pupils",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added tea and milk, \\(12 + 26 = 38\\), and left out the coffee row.",
        "remediation": "All three rows count: \\(12 + 8 + 26 = 46\\) pupils."
      },
      {
        "misconceptionId": "G7-TWOWAY:d3-B",
        "description": "Chose \\(34\\) pupils",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added coffee and milk, \\(8 + 26 = 34\\), and left out the tea row.",
        "remediation": "All three rows count: \\(12 + 8 + 26 = 46\\) pupils."
      },
      {
        "misconceptionId": "G7-TWOWAY:d3-D",
        "description": "Chose \\(26\\) pupils",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Gave the largest count, the milk row, as if it were the total.",
        "remediation": "The total adds every row: \\(12 + 8 + 26 = 46\\) pupils."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many votes did lassi get?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 345 336\" width=\"345\" height=\"336\" role=\"img\" aria-label=\"A vertical bar chart titled “Favourite drinks”, showing votes for tea, coffee, milk, lassi and juice; one square is 2 votes and the axis is numbered every 2 from 0 to 24; values: tea 14, coffee 10, milk 8, juice 18; the bar for lassi is drawn 11 squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Favourite drinks”, showing votes for tea, coffee, milk, lassi and juice; one square is 2 votes and the axis is numbered every 2 from 0 to 24; values: tea 14, coffee 10, milk 8, juice 18; the bar for lassi is drawn 11 squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"345\" height=\"336\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"172.04\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Favourite drinks</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"304\" x2=\"330.08\" y2=\"304\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"284\" x2=\"330.08\" y2=\"284\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"330.08\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"330.08\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"330.08\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"330.08\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"330.08\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"330.08\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"330.08\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"330.08\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"330.08\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"330.08\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"330.08\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">votes</text>\n<text class=\"tick\" x=\"30.88\" y=\"308\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"288\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"cat-label\" x=\"66.2\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"tea\" fill=\"#1f2937\">tea</text>\n<text class=\"cat-label\" x=\"124.84\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"coffee\" fill=\"#1f2937\">coffee</text>\n<text class=\"cat-label\" x=\"183.48\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"milk\" fill=\"#1f2937\">milk</text>\n<text class=\"cat-label\" x=\"242.12\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"lassi\" fill=\"#1f2937\">lassi</text>\n<text class=\"cat-label\" x=\"300.76\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"juice\" fill=\"#1f2937\">juice</text>\n<rect class=\"bar\" data-cat=\"tea\" x=\"50.2\" y=\"164\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"coffee\" x=\"108.84\" y=\"204\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"milk\" x=\"167.48\" y=\"224\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"lassi\" x=\"226.12\" y=\"84\" width=\"32\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"juice\" x=\"284.76\" y=\"124\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"304\" x2=\"330.08\" y2=\"304\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"304\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(22\\) votes",
        "correct": true,
        "feedback": "Correct. The lassi bar is \\(11\\) squares high and each square is \\(2\\) votes, so \\(11 × 2 = 22\\) votes."
      },
      {
        "text": "\\(11\\) votes",
        "correct": false,
        "feedback": "Chose \\(11\\) votes. Counted the \\(11\\) squares and gave the number of squares; each square is \\(2\\) votes, so \\(11 × 2 = 22\\) votes.",
        "misconceptionId": "G7-BARREAD:d4-B"
      },
      {
        "text": "\\(24\\) votes",
        "correct": false,
        "feedback": "Chose \\(24\\) votes. Read the gridline one square above the end of the bar, \\(12\\) squares; the bar ends at \\(11\\) squares, so \\(22\\) votes.",
        "misconceptionId": "G7-BARREAD:d4-C"
      },
      {
        "text": "\\(18\\) votes",
        "correct": false,
        "feedback": "Chose \\(18\\) votes. Read the juice bar beside lassi; the question asks about the lassi bar, which is \\(22\\) votes.",
        "misconceptionId": "G7-WRONGQ:d4-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d4-B",
        "description": "Chose \\(11\\) votes",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Counted the \\(11\\) squares and gave the number of squares; each square is \\(2\\) votes, so \\(11 × 2 = 22\\) votes.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d4-C",
        "description": "Chose \\(24\\) votes",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the gridline one square above the end of the bar, \\(12\\) squares; the bar ends at \\(11\\) squares, so \\(22\\) votes.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-WRONGQ:d4-D",
        "description": "Chose \\(18\\) votes",
        "rootCause": "Wrong Value Reported — Read the juice bar beside lassi; the question asks about the lassi bar, which is \\(22\\) votes.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median. Data (runs): \\(4\\), \\(8\\), \\(10\\), \\(15\\), \\(28\\)",
    "options": [
      {
        "text": "\\(13\\) runs",
        "correct": false,
        "feedback": "Chose \\(13\\) runs. Found the mean (\\(4 + 8 + 10 + 15 + 28 = 65\\), then \\(65 ÷ 5 = 13\\)); the median is the middle value of the list, \\(10\\) runs.",
        "misconceptionId": "G7-AVGTYPE:d5-A"
      },
      {
        "text": "\\(8\\) runs",
        "correct": false,
        "feedback": "Chose \\(8\\) runs. Halved \\(5\\) and stopped at \\(2\\), taking the 2nd value; with \\(5\\) values the middle is the 3rd, \\(10\\) runs.",
        "misconceptionId": "G7-OTHER:d5-B"
      },
      {
        "text": "\\(3\\) runs",
        "correct": false,
        "feedback": "Chose \\(3\\) runs. Gave the place of the middle value (the 3rd) and not the value; the 3rd value is \\(10\\) runs.",
        "misconceptionId": "G7-OTHER:d5-C"
      },
      {
        "text": "\\(10\\) runs",
        "correct": true,
        "feedback": "Correct. The list is in order and has \\(5\\) values, so the middle one is the 3rd value, \\(10\\) runs."
      }
    ],
    "backward": "Mode, median, mean and range, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d5-A",
        "description": "Chose \\(13\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the mean (\\(4 + 8 + 10 + 15 + 28 = 65\\), then \\(65 ÷ 5 = 13\\)); the median is the middle value of the list, \\(10\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-OTHER:d5-B",
        "description": "Chose \\(8\\) runs",
        "rootCause": "Not Yet Grouped (Grade 7) — Halved \\(5\\) and stopped at \\(2\\), taking the 2nd value; with \\(5\\) values the middle is the 3rd, \\(10\\) runs.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d5-C",
        "description": "Chose \\(3\\) runs",
        "rootCause": "Not Yet Grouped (Grade 7) — Gave the place of the middle value (the 3rd) and not the value; the 3rd value is \\(10\\) runs.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the greatest mass of a parcel. Stem-and-leaf: \\(1\\) | \\(3\\) \\(6\\); \\(2\\) | \\(1\\) \\(4\\) \\(4\\) \\(8\\); \\(3\\) | \\(2\\) \\(5\\) \\(8\\) Key: \\(2\\) | \\(1\\) means \\(21\\) kg",
    "options": [
      {
        "text": "\\(8\\) kg",
        "correct": false,
        "feedback": "Chose \\(8\\) kg. Took the last leaf alone and ignored its stem; the last row has stem \\(3\\), so the leaf \\(8\\) stands for \\(38\\) kg.",
        "misconceptionId": "G7-TWOWAY:d6-A"
      },
      {
        "text": "\\(38\\) kg",
        "correct": true,
        "feedback": "Correct. The last row has the greatest stem, \\(3\\), and its greatest leaf is \\(8\\), so the greatest mass is \\(38\\) kg."
      },
      {
        "text": "\\(35\\) kg",
        "correct": false,
        "feedback": "Chose \\(35\\) kg. Took the middle value of the last row; the greatest value is the last leaf of that row, so the mass is \\(38\\) kg.",
        "misconceptionId": "G7-TWOWAY:d6-C"
      },
      {
        "text": "\\(32\\) kg",
        "correct": false,
        "feedback": "Chose \\(32\\) kg. Took the first value of the last row; the leaves rise along the row, so the greatest is the last one, \\(8\\), and the mass is \\(38\\) kg.",
        "misconceptionId": "G7-LINEREAD:d6-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a value from a stem-and-leaf diagram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d6-A",
        "description": "Chose \\(8\\) kg",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took the last leaf alone and ignored its stem; the last row has stem \\(3\\), so the leaf \\(8\\) stands for \\(38\\) kg.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-TWOWAY:d6-C",
        "description": "Chose \\(35\\) kg",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took the middle value of the last row; the greatest value is the last leaf of that row, so the mass is \\(38\\) kg.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-LINEREAD:d6-D",
        "description": "Chose \\(32\\) kg",
        "rootCause": "Line Graph Point or Change Misread — Took the first value of the last row; the leaves rise along the row, so the greatest is the last one, \\(8\\), and the mass is \\(38\\) kg.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "Which question pushes people to one answer?",
    "options": [
      {
        "text": "Everyone loves cricket, so do you play it?",
        "correct": true,
        "feedback": "Correct. Saying everyone loves cricket pushes the pupil to answer yes, so the question is leading."
      },
      {
        "text": "How many days a week do you play sport?",
        "correct": false,
        "feedback": "Chose the days-a-week question. This asks for a number and hints at nothing; the leading question tells the pupil what to say.",
        "misconceptionId": "G7-WRONGQ:d7-B"
      },
      {
        "text": "Which sport do you like best?",
        "correct": false,
        "feedback": "Chose the best-liked sport question. This lets the pupil name any sport, so it does not push; the leading question is the one that says everyone loves cricket.",
        "misconceptionId": "G7-OTHER:d7-C"
      },
      {
        "text": "Which games do you play at lunch?",
        "correct": false,
        "feedback": "Chose the lunch games question. This is open and plain; the question that pushes is the one that says everyone loves cricket.",
        "misconceptionId": "G7-OTHER:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers leading questions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d7-B",
        "description": "Chose How many days a week do you play sport?",
        "rootCause": "Wrong Value Reported — This asks for a number and hints at nothing; the leading question tells the pupil what to say.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-OTHER:d7-C",
        "description": "Chose Which sport do you like best?",
        "rootCause": "Not Yet Grouped (Grade 7) — This lets the pupil name any sport, so it does not push; the leading question is the one that says everyone loves cricket.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:d7-D",
        "description": "Chose Which games do you play at lunch?",
        "rootCause": "Not Yet Grouped (Grade 7) — This is open and plain; the question that pushes is the one that says everyone loves cricket.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which group has the greater range? Data A (marks): \\(30\\), \\(18\\), \\(25\\), \\(12\\), \\(20\\) Data B (marks): \\(31\\), \\(27\\), \\(24\\), \\(29\\), \\(26\\)",
    "options": [
      {
        "text": "B has the greater range (\\(31\\) marks to \\(30\\) marks)",
        "correct": false,
        "feedback": "Chose the answer with values \\(31\\) marks and \\(30\\) marks. Compared the largest value of each group; the range is the largest minus the smallest, \\(30 − 12 = 18\\) marks for A and \\(31 − 24 = 7\\) marks for B.",
        "misconceptionId": "G7-AVGTYPE:d8-A"
      },
      {
        "text": "B has the greater range (\\(27\\) marks to \\(20\\) marks)",
        "correct": false,
        "feedback": "Chose the answer with values \\(27\\) marks and \\(20\\) marks. Compared the medians, which are the middle values; the ranges are \\(18\\) marks and \\(7\\) marks.",
        "misconceptionId": "G7-AVGTYPE:d8-B"
      },
      {
        "text": "A has the greater range (\\(18\\) marks to \\(7\\) marks)",
        "correct": true,
        "feedback": "Correct. The range of A is \\(30 − 12 = 18\\) marks and the range of B is \\(31 − 24 = 7\\) marks, so A has the greater range."
      },
      {
        "text": "B has the greater range (\\(137\\) marks to \\(105\\) marks)",
        "correct": false,
        "feedback": "Chose the answer with values \\(137\\) marks and \\(105\\) marks. Compared the totals of the two groups; the range is the largest minus the smallest, so A has \\(18\\) marks and B has \\(7\\) marks.",
        "misconceptionId": "G7-AVGTYPE:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d8-A",
        "description": "Chose B has the greater range (\\(31\\) marks to \\(30\\) marks)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the largest value of each group; the range is the largest minus the smallest, \\(30 − 12 = 18\\) marks for A and \\(31 − 24 = 7\\) marks for B.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d8-B",
        "description": "Chose B has the greater range (\\(27\\) marks to \\(20\\) marks)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the medians, which are the middle values; the ranges are \\(18\\) marks and \\(7\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d8-D",
        "description": "Chose B has the greater range (\\(137\\) marks to \\(105\\) marks)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the totals of the two groups; the range is the largest minus the smallest, so A has \\(18\\) marks and B has \\(7\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Pupils chose a colour. How many chose blue? Tally: red ||||/ |||, blue ||||/ ||||/ |, green ||||/ ||",
    "options": [
      {
        "text": "\\(9\\) pupils",
        "correct": false,
        "feedback": "Chose \\(9\\) pupils. Counted each struck bundle as \\(4\\), so \\(4 + 4 + 1 = 9\\). A struck bundle is \\(5\\) strokes, so blue is \\(5 + 5 + 1 = 11\\) pupils.",
        "misconceptionId": "G7-TALLY:d9-A"
      },
      {
        "text": "\\(10\\) pupils",
        "correct": false,
        "feedback": "Chose \\(10\\) pupils. Counted the two bundles, \\(5 + 5 = 10\\), and left out the single stroke after them. Blue is \\(5 + 5 + 1 = 11\\) pupils.",
        "misconceptionId": "G7-TALLY:d9-B"
      },
      {
        "text": "\\(11\\) pupils",
        "correct": true,
        "feedback": "Correct. Blue has two struck bundles of \\(5\\) and \\(1\\) more stroke: \\(5 + 5 + 1 = 11\\) pupils."
      },
      {
        "text": "\\(8\\) pupils",
        "correct": false,
        "feedback": "Chose \\(8\\) pupils. Read the red tally, \\(5 + 3 = 8\\), instead of the blue tally. Blue is \\(5 + 5 + 1 = 11\\) pupils.",
        "misconceptionId": "G7-TALLY:d9-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TALLY:d9-A",
        "description": "Chose \\(9\\) pupils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted each struck bundle as \\(4\\), so \\(4 + 4 + 1 = 9\\).",
        "remediation": "A struck bundle is \\(5\\) strokes, so blue is \\(5 + 5 + 1 = 11\\) pupils."
      },
      {
        "misconceptionId": "G7-TALLY:d9-B",
        "description": "Chose \\(10\\) pupils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted the two bundles, \\(5 + 5 = 10\\), and left out the single stroke after them.",
        "remediation": "Blue is \\(5 + 5 + 1 = 11\\) pupils."
      },
      {
        "misconceptionId": "G7-TALLY:d9-D",
        "description": "Chose \\(8\\) pupils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Read the red tally, \\(5 + 3 = 8\\), instead of the blue tally.",
        "remediation": "Blue is \\(5 + 5 + 1 = 11\\) pupils."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "What fraction of the pupils chose tea? Pie (\\(24\\) pupils): tea \\(120\\)°, milk \\(60\\)°, juice \\(180\\)°",
    "options": [
      {
        "text": "\\(\\frac{1}{6}\\) of the pupils",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\) of the pupils. Used the milk sector, \\(60\\)° out of \\(360\\)°; tea is \\(120\\)°, and \\(120 ÷ 360 = \\frac{1}{3}\\).",
        "misconceptionId": "G7-PIEANGLE:d10-A"
      },
      {
        "text": "\\(\\frac{1}{2}\\) of the pupils",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\) of the pupils. Used the juice sector, \\(180\\)° out of \\(360\\)°; tea is \\(120\\)°, and \\(120 ÷ 360 = \\frac{1}{3}\\).",
        "misconceptionId": "G7-PIEANGLE:d10-B"
      },
      {
        "text": "\\(\\frac{2}{3}\\) of the pupils",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\) of the pupils. Added the milk and juice sectors, \\(60 + 180 = 240\\)°, and wrote \\(240 ÷ 360 = \\frac{2}{3}\\), which is the other two drinks; tea is \\(120\\)°, and \\(120 ÷ 360 = \\frac{1}{3}\\).",
        "misconceptionId": "G7-PIEANGLE:d10-C"
      },
      {
        "text": "\\(\\frac{1}{3}\\) of the pupils",
        "correct": true,
        "feedback": "Correct. The whole pie is \\(360\\)° and tea is \\(120\\)° of it, so tea is \\(120 ÷ 360 = \\frac{1}{3}\\) of the pupils."
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:d10-A",
        "description": "Chose \\(\\frac{1}{6}\\) of the pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used the milk sector, \\(60\\)° out of \\(360\\)°; tea is \\(120\\)°, and \\(120 ÷ 360 = \\frac{1}{3}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d10-B",
        "description": "Chose \\(\\frac{1}{2}\\) of the pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used the juice sector, \\(180\\)° out of \\(360\\)°; tea is \\(120\\)°, and \\(120 ÷ 360 = \\frac{1}{3}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d10-C",
        "description": "Chose \\(\\frac{2}{3}\\) of the pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Added the milk and juice sectors, \\(60 + 180 = 240\\)°, and wrote \\(240 ÷ 360 = \\frac{2}{3}\\), which is the other two drinks; tea is \\(120\\)°, and \\(120 ÷ 360 = \\frac{1}{3}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mean. Data (marks): \\(11\\), \\(14\\), \\(17\\), \\(18\\)",
    "options": [
      {
        "text": "\\(60\\) marks",
        "correct": false,
        "feedback": "Chose \\(60\\) marks. Stopped at the total \\((11 + 14 + 17 + 18 = 60)\\); the mean shares the total between the \\(4\\) values, \\(60 ÷ 4 = 15\\).",
        "misconceptionId": "G7-AVGTYPE:d11-A"
      },
      {
        "text": "\\(15\\) marks",
        "correct": true,
        "feedback": "Correct. The total is \\(11 + 14 + 17 + 18 = 60\\) and there are \\(4\\) values, so \\(60 ÷ 4 = 15\\) marks."
      },
      {
        "text": "\\(20\\) marks",
        "correct": false,
        "feedback": "Chose \\(20\\) marks. Divided the total by \\(3\\) \\((60 ÷ 3 = 20)\\), one fewer than the number of values; there are \\(4\\) values, so \\(60 ÷ 4 = 15\\).",
        "misconceptionId": "G7-MEANCOUNT:d11-C"
      },
      {
        "text": "\\(7\\) marks",
        "correct": false,
        "feedback": "Chose \\(7\\) marks. Found the range \\((18 − 11 = 7)\\); the mean is the total shared between the values, \\(60 ÷ 4 = 15\\).",
        "misconceptionId": "G7-AVGTYPE:d11-D"
      }
    ],
    "backward": "Mode, median, mean and range, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d11-A",
        "description": "Chose \\(60\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Stopped at the total \\((11 + 14 + 17 + 18 = 60)\\); the mean shares the total between the \\(4\\) values, \\(60 ÷ 4 = 15\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-MEANCOUNT:d11-C",
        "description": "Chose \\(20\\) marks",
        "rootCause": "Mean Shared by the Wrong Count — Divided the total by \\(3\\) \\((60 ÷ 3 = 20)\\), one fewer than the number of values; there are \\(4\\) values, so \\(60 ÷ 4 = 15\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d11-D",
        "description": "Chose \\(7\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the range \\((18 − 11 = 7)\\); the mean is the total shared between the values, \\(60 ÷ 4 = 15\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Which display best shows a river's depth over a month?",
    "options": [
      {
        "text": "a line graph of the river's depth each day",
        "correct": true,
        "feedback": "Correct. A line graph joins the readings in time order, so it shows how the depth rises and falls from day to day."
      },
      {
        "text": "a stem-and-leaf diagram of the river's depth each day",
        "correct": false,
        "feedback": "Chose a stem-and-leaf diagram of the river's depth each day. A stem-and-leaf diagram lists the values in order of size and loses which day each came on; a line graph keeps the days in order.",
        "misconceptionId": "G7-LINEREAD:d12-B"
      },
      {
        "text": "an infographic with the deepest day only",
        "correct": false,
        "feedback": "Chose an infographic with the deepest day only. An infographic with one fact hides every other day; to follow the depth day by day, draw a line graph.",
        "misconceptionId": "G7-LINEREAD:d12-C"
      },
      {
        "text": "a pie chart of the river's depth each day",
        "correct": false,
        "feedback": "Chose a pie chart of the river's depth each day. A pie chart splits one whole into parts; it cannot follow a depth from one day to the next, so a line graph is the display for change over time.",
        "misconceptionId": "G7-PIEANGLE:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers choosing a display for change over time; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEREAD:d12-B",
        "description": "Chose a stem-and-leaf diagram of the river's depth each day",
        "rootCause": "Line Graph Point or Change Misread — A stem-and-leaf diagram lists the values in order of size and loses which day each came on; a line graph keeps the days in order.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:d12-C",
        "description": "Chose an infographic with the deepest day only",
        "rootCause": "Line Graph Point or Change Misread — An infographic with one fact hides every other day; to follow the depth day by day, draw a line graph.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d12-D",
        "description": "Chose a pie chart of the river's depth each day",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — A pie chart splits one whole into parts; it cannot follow a depth from one day to the next, so a line graph is the display for change over time.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "Every 10th name on a class list is chosen. Which sampling method?",
    "options": [
      {
        "text": "every 10th name on a class list: random sample",
        "correct": false,
        "feedback": "Chose every 10th name on a class list: random sample. A random sample gives every name an equal chance by chance; taking every 10th name follows a fixed pattern, so it is systematic.",
        "misconceptionId": "G7-SAMPLE:d13-A"
      },
      {
        "text": "every 10th name on a class list: stratified sample",
        "correct": false,
        "feedback": "Chose every 10th name on a class list: stratified sample. A stratified sample takes some from each group; the list is not split into groups, so it is systematic.",
        "misconceptionId": "G7-SAMPLE:d13-B"
      },
      {
        "text": "every 10th name on a class list: convenience sample",
        "correct": false,
        "feedback": "Chose every 10th name on a class list: convenience sample. A convenience sample takes whoever is easy to reach; here a fixed rule picks the names, so it is systematic.",
        "misconceptionId": "G7-SAMPLE:d13-C"
      },
      {
        "text": "every 10th name on a class list: systematic sample",
        "correct": true,
        "feedback": "Correct. Choosing names at a fixed gap from a list is a systematic sample."
      }
    ],
    "backward": "No Stage 7 source covers sampling methods; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d13-A",
        "description": "Chose every 10th name on a class list: random sample",
        "rootCause": "Biased or Too-Small Sample Trusted — A random sample gives every name an equal chance by chance; taking every 10th name follows a fixed pattern, so it is systematic.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d13-B",
        "description": "Chose every 10th name on a class list: stratified sample",
        "rootCause": "Biased or Too-Small Sample Trusted — A stratified sample takes some from each group; the list is not split into groups, so it is systematic.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d13-C",
        "description": "Chose every 10th name on a class list: convenience sample",
        "rootCause": "Biased or Too-Small Sample Trusted — A convenience sample takes whoever is easy to reach; here a fixed rule picks the names, so it is systematic.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which group has the greater range? Data A (cm): \\(21\\), \\(43\\), \\(30\\), \\(27\\), \\(39\\) Data B (cm): \\(32\\), \\(35\\), \\(29\\), \\(37\\), \\(33\\), \\(31\\), \\(34\\)",
    "options": [
      {
        "text": "B has the greater range (\\(231\\) cm to \\(160\\) cm)",
        "correct": false,
        "feedback": "Chose the answer with values \\(231\\) cm and \\(160\\) cm. Compared the totals, and B has more values to add up; the range is the largest minus the smallest, \\(43 − 21 = 22\\) cm for A and \\(37 − 29 = 8\\) cm for B.",
        "misconceptionId": "G7-AVGTYPE:d14-A"
      },
      {
        "text": "A has the greater range (\\(22\\) cm to \\(8\\) cm)",
        "correct": true,
        "feedback": "Correct. The range of A is \\(43 − 21 = 22\\) cm and the range of B is \\(37 − 29 = 8\\) cm, so A has the greater range even though B has more values."
      },
      {
        "text": "A has the greater range (\\(43\\) cm to \\(37\\) cm)",
        "correct": false,
        "feedback": "Chose the answer with values \\(43\\) cm and \\(37\\) cm. Compared only the largest values; the smallest values matter too: the ranges are \\(22\\) cm and \\(8\\) cm.",
        "misconceptionId": "G7-COMPARE:d14-C"
      },
      {
        "text": "B has the greater range (\\(33\\) cm to \\(30\\) cm)",
        "correct": false,
        "feedback": "Chose the answer with values \\(33\\) cm and \\(30\\) cm. Compared the medians, the middle values in order; the ranges are \\(22\\) cm and \\(8\\) cm.",
        "misconceptionId": "G7-AVGTYPE:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d14-A",
        "description": "Chose B has the greater range (\\(231\\) cm to \\(160\\) cm)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the totals, and B has more values to add up; the range is the largest minus the smallest, \\(43 − 21 = 22\\) cm for A and \\(37 − 29 = 8\\) cm for B.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-COMPARE:d14-C",
        "description": "Chose A has the greater range (\\(43\\) cm to \\(37\\) cm)",
        "rootCause": "Values Not Actually Compared — Compared only the largest values; the smallest values matter too: the ranges are \\(22\\) cm and \\(8\\) cm.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d14-D",
        "description": "Chose B has the greater range (\\(33\\) cm to \\(30\\) cm)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the medians, the middle values in order; the ranges are \\(22\\) cm and \\(8\\) cm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Pupils chose tea or coffee. How many chose coffee? Table: tea \\(13\\), coffee ☐, total \\(29\\)",
    "options": [
      {
        "text": "\\(16\\) pupils",
        "correct": true,
        "feedback": "Correct. The total is tea and coffee together, so coffee is the total take away tea: \\(29 − 13 = 16\\) pupils."
      },
      {
        "text": "\\(29\\) pupils",
        "correct": false,
        "feedback": "Chose \\(29\\) pupils. Gave the total as the number for coffee. The total is tea and coffee together, so coffee is \\(29 − 13 = 16\\) pupils.",
        "misconceptionId": "G7-PROBTOTAL:d15-B"
      },
      {
        "text": "\\(42\\) pupils",
        "correct": false,
        "feedback": "Chose \\(42\\) pupils. Added the tea count and the total, \\(13 + 29 = 42\\). The total already includes tea, so coffee is the rest: \\(29 − 13 = 16\\) pupils.",
        "misconceptionId": "G7-PROBTOTAL:d15-C"
      },
      {
        "text": "\\(13\\) pupils",
        "correct": false,
        "feedback": "Chose \\(13\\) pupils. Read the tea count instead of the missing coffee count. Coffee is the rest of the total: \\(29 − 13 = 16\\) pupils.",
        "misconceptionId": "G7-WRONGOP:d15-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:d15-B",
        "description": "Chose \\(29\\) pupils",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave the total as the number for coffee.",
        "remediation": "The total is tea and coffee together, so coffee is \\(29 − 13 = 16\\) pupils."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d15-C",
        "description": "Chose \\(42\\) pupils",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the tea count and the total, \\(13 + 29 = 42\\).",
        "remediation": "The total already includes tea, so coffee is the rest: \\(29 − 13 = 16\\) pupils."
      },
      {
        "misconceptionId": "G7-WRONGOP:d15-D",
        "description": "Chose \\(13\\) pupils",
        "rootCause": "Wrong Operation Substituted — Read the tea count instead of the missing coffee count.",
        "remediation": "Coffee is the rest of the total: \\(29 − 13 = 16\\) pupils."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many pupils chose tea? Pie (\\(24\\) pupils): tea \\(180\\)°, milk \\(90\\)°, juice \\(90\\)°",
    "options": [
      {
        "text": "\\(8\\) pupils",
        "correct": false,
        "feedback": "Chose \\(8\\) pupils. Shared the \\(24\\) pupils equally among the three sectors, \\(24 ÷ 3 = 8\\); the sectors are not equal, and tea is \\(180\\)° of \\(360\\)°, half the pie: \\(24 ÷ 2 = 12\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:d16-A"
      },
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Used a \\(90\\)° sector, a quarter of the pie, \\(24 ÷ 4 = 6\\); tea is \\(180\\)°, half the pie: \\(24 ÷ 2 = 12\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:d16-B"
      },
      {
        "text": "\\(12\\) pupils",
        "correct": true,
        "feedback": "Correct. Tea is \\(180\\)° of \\(360\\)°, half the pie, so \\(24 ÷ 2 = 12\\) pupils."
      },
      {
        "text": "\\(24\\) pupils",
        "correct": false,
        "feedback": "Chose \\(24\\) pupils. Gave the number of pupils in the whole pie; tea is only half of it: \\(24 ÷ 2 = 12\\) pupils.",
        "misconceptionId": "G7-INCOMPLETE:d16-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:d16-A",
        "description": "Chose \\(8\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Shared the \\(24\\) pupils equally among the three sectors, \\(24 ÷ 3 = 8\\); the sectors are not equal, and tea is \\(180\\)° of \\(360\\)°, half the pie: \\(24 ÷ 2 = 12\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d16-B",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used a \\(90\\)° sector, a quarter of the pie, \\(24 ÷ 4 = 6\\); tea is \\(180\\)°, half the pie: \\(24 ÷ 2 = 12\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d16-D",
        "description": "Chose \\(24\\) pupils",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the number of pupils in the whole pie; tea is only half of it: \\(24 ÷ 2 = 12\\) pupils.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mode. Data (kg): \\(15\\), \\(6\\), \\(8\\), \\(15\\), \\(4\\), \\(8\\), \\(15\\), \\(2\\)",
    "options": [
      {
        "text": "\\(3\\) kg",
        "correct": false,
        "feedback": "Chose \\(3\\) kg. Gave how many times \\(15\\) appears (\\(3\\) times) and not the value; the mode is the value itself, \\(15\\) kg.",
        "misconceptionId": "G7-AVGTYPE:d17-A"
      },
      {
        "text": "\\(8\\) kg",
        "correct": false,
        "feedback": "Chose \\(8\\) kg. Picked a value that repeats, but \\(8\\) appears \\(2\\) times and \\(15\\) appears \\(3\\) times; the mode is \\(15\\) kg.",
        "misconceptionId": "G7-AVGTYPE:d17-B"
      },
      {
        "text": "\\(13\\) kg",
        "correct": false,
        "feedback": "Chose \\(13\\) kg. Found the range \\((15 − 2 = 13)\\); the mode is the value that appears most often, \\(15\\) kg.",
        "misconceptionId": "G7-AVGTYPE:d17-C"
      },
      {
        "text": "\\(15\\) kg",
        "correct": true,
        "feedback": "Correct. The value \\(15\\) appears \\(3\\) times and \\(8\\) appears \\(2\\) times; no other value repeats, so the mode is \\(15\\) kg."
      }
    ],
    "backward": "Mode, median, mean and range, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d17-A",
        "description": "Chose \\(3\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave how many times \\(15\\) appears (\\(3\\) times) and not the value; the mode is the value itself, \\(15\\) kg.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d17-B",
        "description": "Chose \\(8\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Picked a value that repeats, but \\(8\\) appears \\(2\\) times and \\(15\\) appears \\(3\\) times; the mode is \\(15\\) kg.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d17-C",
        "description": "Chose \\(13\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the range \\((15 − 2 = 13)\\); the mode is the value that appears most often, \\(15\\) kg.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "The scatter graph shows study hours and marks. Which statement fits?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 372\" width=\"348\" height=\"372\" role=\"img\" aria-label=\"A study hours and marks drawn on a coordinate grid with h from 0 to 10 and m from 0 to 50; one square across is 1 and one square up is 5; 10 points are plotted at (1, 12), (2, 15), (3, 22), (4, 20), (5, 28), (6, 33), (7, 31), (8, 40), (9, 44), (10, 48).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A study hours and marks drawn on a coordinate grid with h from 0 to 10 and m from 0 to 50; one square across is 1 and one square up is 5; 10 points are plotted at (1, 12), (2, 15), (3, 22), (4, 20), (5, 28), (6, 33), (7, 31), (8, 40), (9, 44), (10, 48).</title>\n<text class=\"caption\" x=\"174.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">study hours and marks</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"338\" x2=\"326\" y2=\"338\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,338 323,333 323,343\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"348\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"358\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">m</text>\n<text class=\"xt\" x=\"62\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"origin\" x=\"29\" y=\"353\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"dot\" cx=\"62\" cy=\"270.8\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"90\" cy=\"254\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"118\" cy=\"214.8\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"146\" cy=\"226\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"174\" cy=\"181.2\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"202\" cy=\"153.2\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"230\" cy=\"164.4\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"258\" cy=\"114\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"286\" cy=\"91.6\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n<circle class=\"dot\" cx=\"314\" cy=\"69.2\" r=\"4\" fill=\"#1d4ed8\" stroke=\"white\" stroke-width=\"1.5\"/>\n</svg></div>",
    "options": [
      {
        "text": "negative relationship: more study hours, fewer marks",
        "correct": false,
        "feedback": "Chose negative relationship: more study hours, fewer marks. Read the dots as falling; they climb from the lower left to the upper right, so marks rise with study hours.",
        "misconceptionId": "G7-LINEREAD:d18-A"
      },
      {
        "text": "no relationship: study hours do not change the marks",
        "correct": false,
        "feedback": "Chose no relationship: study hours do not change the marks. The dots are not spread about with no pattern; they run steadily up to the right, so the marks do depend on the study hours.",
        "misconceptionId": "G7-PROBTOTAL:d18-B"
      },
      {
        "text": "positive relationship: more study hours, more marks",
        "correct": true,
        "feedback": "Correct. The dots climb from the lower left to the upper right, so more study hours go with more marks."
      },
      {
        "text": "negative relationship: fewer study hours, more marks",
        "correct": false,
        "feedback": "Chose negative relationship: fewer study hours, more marks. Turned the pattern round; the pupils with the fewest study hours have the lowest marks, so the relationship is positive.",
        "misconceptionId": "G7-ROUND:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the relationship shown by a scatter graph; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEREAD:d18-A",
        "description": "Chose negative relationship: more study hours, fewer marks",
        "rootCause": "Line Graph Point or Change Misread — Read the dots as falling; they climb from the lower left to the upper right, so marks rise with study hours.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d18-B",
        "description": "Chose no relationship: study hours do not change the marks",
        "rootCause": "Probability Not Put Over All the Outcomes — The dots are not spread about with no pattern; they run steadily up to the right, so the marks do depend on the study hours.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-ROUND:d18-D",
        "description": "Chose negative relationship: fewer study hours, more marks",
        "rootCause": "Rounding or Significant Figures Error — Turned the pattern round; the pupils with the fewest study hours have the lowest marks, so the relationship is positive.",
        "remediation": "Circle the last digit to keep, look only at the next digit, and round every number before estimating."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "Which collects data on the favourite lunch of a class?",
    "options": [
      {
        "text": "an observation: count the pupils wearing a cap",
        "correct": false,
        "feedback": "Chose an observation: count the pupils wearing a cap. This collects data on caps; lunch is not part of it, so asking each pupil is needed.",
        "misconceptionId": "G7-COUNT:d19-A"
      },
      {
        "text": "a survey: ask each pupil to name a favourite lunch",
        "correct": true,
        "feedback": "Correct. Favourite lunch is an opinion, so the pupils must be asked, which is a survey."
      },
      {
        "text": "a database: look up the school's cricket results",
        "correct": false,
        "feedback": "Chose a database: look up the school's cricket results. Cricket results hold no data on lunch, so they cannot answer the question.",
        "misconceptionId": "G7-PROBEVENT:d19-C"
      },
      {
        "text": "an experiment: weigh each pupil's lunch box",
        "correct": false,
        "feedback": "Chose an experiment: weigh each pupil's lunch box. Weighing gives masses, not what a pupil likes best, so it does not answer the question.",
        "misconceptionId": "G7-PROBEVENT:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers choosing a way to collect data; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:d19-A",
        "description": "Chose an observation: count the pupils wearing a cap",
        "rootCause": "Counting Off-By-One — This collects data on caps; lunch is not part of it, so asking each pupil is needed.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d19-C",
        "description": "Chose a database: look up the school's cricket results",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Cricket results hold no data on lunch, so they cannot answer the question.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-PROBEVENT:d19-D",
        "description": "Chose an experiment: weigh each pupil's lunch box",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Weighing gives masses, not what a pupil likes best, so it does not answer the question.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which group has the greater median? Data A (runs): \\(15\\), \\(6\\), \\(20\\), \\(9\\), \\(4\\), \\(17\\) Data B (runs): \\(17\\), \\(9\\), \\(15\\), \\(6\\), \\(13\\)",
    "options": [
      {
        "text": "B has the greater median (\\(13\\) runs to \\(12\\) runs)",
        "correct": true,
        "feedback": "Correct. In order A is \\(4\\), \\(6\\), \\(9\\), \\(15\\), \\(17\\), \\(20\\) with median \\((9 + 15) ÷ 2 = 12\\) runs, and B is \\(6\\), \\(9\\), \\(13\\), \\(15\\), \\(17\\) with median \\(13\\) runs, so B is greater."
      },
      {
        "text": "A has the greater median (\\(15\\) runs to \\(13\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with medians \\(15\\) runs and \\(13\\) runs. Took the larger of the two middle values of A; with six values the median is the mean of the two middle ones, \\((9 + 15) ÷ 2 = 12\\) runs.",
        "misconceptionId": "G7-MEDIANORDER:d20-B"
      },
      {
        "text": "A has the greater median (\\(20\\) runs to \\(17\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with values \\(20\\) runs and \\(17\\) runs. Compared the largest values; the medians are \\(12\\) runs and \\(13\\) runs.",
        "misconceptionId": "G7-AVGTYPE:d20-C"
      },
      {
        "text": "A has the greater median (\\(71\\) runs to \\(60\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with values \\(71\\) runs and \\(60\\) runs. Compared the totals of the groups; the median is the middle value in order, \\(12\\) runs for A and \\(13\\) runs for B.",
        "misconceptionId": "G7-AVGTYPE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEDIANORDER:d20-B",
        "description": "Chose A has the greater median (\\(15\\) runs to \\(13\\) runs)",
        "rootCause": "Median Taken Without Ordering the Data — Took the larger of the two middle values of A; with six values the median is the mean of the two middle ones, \\((9 + 15) ÷ 2 = 12\\) runs.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d20-C",
        "description": "Chose A has the greater median (\\(20\\) runs to \\(17\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the largest values; the medians are \\(12\\) runs and \\(13\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d20-D",
        "description": "Chose A has the greater median (\\(71\\) runs to \\(60\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the totals of the groups; the median is the middle value in order, \\(12\\) runs for A and \\(13\\) runs for B.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Pupils chose a sport. How many boys are there? Table: Boys — cricket \\(12\\), kabaddi \\(9\\), total \\(21\\); Girls — cricket \\(8\\), kabaddi \\(10\\), total \\(18\\); total — cricket \\(20\\), kabaddi \\(19\\), total \\(39\\)",
    "options": [
      {
        "text": "\\(20\\) boys",
        "correct": false,
        "feedback": "Chose \\(20\\) boys. Read the cricket column total, which counts the girls who chose cricket as well. The boys are one row, and the row total for boys is \\(21\\) boys.",
        "misconceptionId": "G7-TWOWAY:d21-A"
      },
      {
        "text": "\\(18\\) boys",
        "correct": false,
        "feedback": "Chose \\(18\\) boys. Read the row total for the girls instead of the boys. The row total for the boys is \\(21\\) boys.",
        "misconceptionId": "G7-TWOWAY:d21-B"
      },
      {
        "text": "\\(21\\) boys",
        "correct": true,
        "feedback": "Correct. The boys are one row, so their row total is the number to read: \\(21\\) boys."
      },
      {
        "text": "\\(12\\) boys",
        "correct": false,
        "feedback": "Chose \\(12\\) boys. Read only the first cell of the boys row, the boys who chose cricket. The row total counts both cells: \\(12 + 9 = 21\\) boys.",
        "misconceptionId": "G7-TWOWAY:d21-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a row total of a two-way table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d21-A",
        "description": "Chose \\(20\\) boys",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Read the cricket column total, which counts the girls who chose cricket as well.",
        "remediation": "The boys are one row, and the row total for boys is \\(21\\) boys."
      },
      {
        "misconceptionId": "G7-TWOWAY:d21-B",
        "description": "Chose \\(18\\) boys",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Read the row total for the girls instead of the boys.",
        "remediation": "The row total for the boys is \\(21\\) boys."
      },
      {
        "misconceptionId": "G7-TWOWAY:d21-D",
        "description": "Chose \\(12\\) boys",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Read only the first cell of the boys row, the boys who chose cricket.",
        "remediation": "The row total counts both cells: \\(12 + 9 = 21\\) boys."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many books are there in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 276 246\" width=\"276\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Library books”, showing books for Telugu, Hindi, English and Urdu; one square is 2 books and the axis is numbered every 2 from 0 to 18; values: Telugu 10, Hindi 16, Urdu 10; the bar for English is drawn 3 squares long, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Library books”, showing books for Telugu, Hindi, English and Urdu; one square is 2 books and the axis is numbered every 2 from 0 to 18; values: Telugu 10, Hindi 16, Urdu 10; the bar for English is drawn 3 squares long, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"276\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"137.76\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Library books</text>\n<line class=\"grid\" x1=\"74.08\" y1=\"44\" x2=\"74.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"94.08\" y1=\"44\" x2=\"94.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"114.08\" y1=\"44\" x2=\"114.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"134.08\" y1=\"44\" x2=\"134.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"154.08\" y1=\"44\" x2=\"154.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"174.08\" y1=\"44\" x2=\"174.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"194.08\" y1=\"44\" x2=\"194.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"214.08\" y1=\"44\" x2=\"214.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"234.08\" y1=\"44\" x2=\"234.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"254.08\" y1=\"44\" x2=\"254.08\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"74.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"94.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"114.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"134.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"154.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"174.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"194.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"214.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"234.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"254.08\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">18</text>\n<text class=\"cat-label\" x=\"66.08\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Telugu\" fill=\"#1f2937\">Telugu</text>\n<text class=\"cat-label\" x=\"66.08\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Hindi\" fill=\"#1f2937\">Hindi</text>\n<text class=\"cat-label\" x=\"66.08\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"English\" fill=\"#1f2937\">English</text>\n<text class=\"cat-label\" x=\"66.08\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Urdu\" fill=\"#1f2937\">Urdu</text>\n<rect class=\"bar\" data-cat=\"Telugu\" x=\"74.08\" y=\"51\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Hindi\" x=\"74.08\" y=\"89\" width=\"160\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"English\" x=\"74.08\" y=\"127\" width=\"60\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Urdu\" x=\"74.08\" y=\"165\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"74.08\" y1=\"44\" x2=\"74.08\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"74.08\" y1=\"196\" x2=\"254.08\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"164.08\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">books</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(36\\) books",
        "correct": false,
        "feedback": "Chose \\(36\\) books. Added the three bars that show their values, \\(10 + 16 + 10 = 36\\), and left the English bar out; it is \\(3\\) squares of \\(2\\) books, so the total is \\(42\\) books.",
        "misconceptionId": "G7-BARREAD:d22-A"
      },
      {
        "text": "\\(16\\) books",
        "correct": false,
        "feedback": "Chose \\(16\\) books. Gave the tallest bar, Hindi, and did not add the others; the total is \\(10 + 16 + 6 + 10 = 42\\) books.",
        "misconceptionId": "G7-BARREAD:d22-B"
      },
      {
        "text": "\\(39\\) books",
        "correct": false,
        "feedback": "Chose \\(39\\) books. Added \\(3\\), the number of squares of the English bar, instead of its books; \\(3 × 2 = 6\\) books, so the total is \\(42\\) books.",
        "misconceptionId": "G7-BARREAD:d22-C"
      },
      {
        "text": "\\(42\\) books",
        "correct": true,
        "feedback": "Correct. The English bar is \\(3\\) squares and each square is \\(2\\) books, so it is \\(6\\) books; the total is \\(10 + 16 + 6 + 10 = 42\\) books."
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d22-A",
        "description": "Chose \\(36\\) books",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the three bars that show their values, \\(10 + 16 + 10 = 36\\), and left the English bar out; it is \\(3\\) squares of \\(2\\) books, so the total is \\(42\\) books.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d22-B",
        "description": "Chose \\(16\\) books",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave the tallest bar, Hindi, and did not add the others; the total is \\(10 + 16 + 6 + 10 = 42\\) books.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d22-C",
        "description": "Chose \\(39\\) books",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added \\(3\\), the number of squares of the English bar, instead of its books; \\(3 × 2 = 6\\) books, so the total is \\(42\\) books.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the range. Data (cm): \\(24\\), \\(9\\), \\(39\\), \\(18\\), \\(31\\), \\(14\\)",
    "options": [
      {
        "text": "\\(30\\) cm",
        "correct": true,
        "feedback": "Correct. The largest value is \\(39\\) cm and the smallest is \\(9\\) cm, so the range is \\(39 − 9 = 30\\) cm."
      },
      {
        "text": "\\(39\\) cm",
        "correct": false,
        "feedback": "Chose \\(39\\) cm. Gave the largest value; the range is the largest minus the smallest, \\(39 − 9 = 30\\) cm.",
        "misconceptionId": "G7-AVGTYPE:d23-B"
      },
      {
        "text": "\\(48\\) cm",
        "correct": false,
        "feedback": "Chose \\(48\\) cm. Added the largest and smallest values \\((39 + 9 = 48)\\); the range is their difference, \\(39 − 9 = 30\\) cm.",
        "misconceptionId": "G7-AVGTYPE:d23-C"
      },
      {
        "text": "\\(25\\) cm",
        "correct": false,
        "feedback": "Chose \\(25\\) cm. Took the last value as the smallest \\((39 − 14 = 25)\\); the smallest value in the list is \\(9\\) cm, so the range is \\(39 − 9 = 30\\) cm.",
        "misconceptionId": "G7-AVGTYPE:d23-D"
      }
    ],
    "backward": "Mode, median, mean and range, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d23-B",
        "description": "Chose \\(39\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the largest value; the range is the largest minus the smallest, \\(39 − 9 = 30\\) cm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d23-C",
        "description": "Chose \\(48\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the largest and smallest values \\((39 + 9 = 48)\\); the range is their difference, \\(39 − 9 = 30\\) cm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d23-D",
        "description": "Chose \\(25\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the last value as the smallest \\((39 − 14 = 25)\\); the smallest value in the list is \\(9\\) cm, so the range is \\(39 − 9 = 30\\) cm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "The graph shows a plant's height. Find the height at week \\(5\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 652\" width=\"298\" height=\"652\" role=\"img\" aria-label=\"A plant height graph drawn on a coordinate grid with w from 0 to 6 and h from 0 to 40; one square across is 1 week and one square up is 2 cm; a graph is drawn in straight sections through (0, 2), (1, 6), (2, 10), (3, 14), (4, 18), the point at w = 5, (6, 34); the h value at w = 5 is to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A plant height graph drawn on a coordinate grid with w from 0 to 6 and h from 0 to 40; one square across is 1 week and one square up is 2 cm; a graph is drawn in straight sections through (0, 2), (1, 6), (2, 10), (3, 14), (4, 18), the point at w = 5, (6, 34); the h value at w = 5 is to be read from the graph.</title>\n<text class=\"caption\" x=\"149.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">plant height graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"202\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"202\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"202\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"202\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"202\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"214\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,618 211,613 211,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">w (week)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">h (cm)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,590 62,534 90,478 118,422 146,366 174,226 202,142\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"590\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"534\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"478\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"422\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"366\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(14\\) cm",
        "correct": false,
        "feedback": "Chose \\(14\\) cm. Counted the squares up to the corner, \\(14\\), but each square is \\(2\\) cm; \\(14 × 2 = 28\\) cm.",
        "misconceptionId": "G7-BARREAD:d24-A"
      },
      {
        "text": "\\(28\\) cm",
        "correct": true,
        "feedback": "Correct. The corner at week \\(5\\) is \\(14\\) squares up and each square is \\(2\\) cm, so the height is \\(14 × 2 = 28\\) cm."
      },
      {
        "text": "\\(18\\) cm",
        "correct": false,
        "feedback": "Chose \\(18\\) cm. Read the corner at week \\(4\\), the one before; the corner at week \\(5\\) is higher, at \\(28\\) cm.",
        "misconceptionId": "G7-LINEREAD:d24-C"
      },
      {
        "text": "\\(34\\) cm",
        "correct": false,
        "feedback": "Chose \\(34\\) cm. Read the corner at week \\(6\\), the one after; the corner at week \\(5\\) is lower, at \\(28\\) cm.",
        "misconceptionId": "G7-LINEREAD:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers reading a value from a line graph; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d24-A",
        "description": "Chose \\(14\\) cm",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Counted the squares up to the corner, \\(14\\), but each square is \\(2\\) cm; \\(14 × 2 = 28\\) cm.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-LINEREAD:d24-C",
        "description": "Chose \\(18\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Read the corner at week \\(4\\), the one before; the corner at week \\(5\\) is higher, at \\(28\\) cm.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:d24-D",
        "description": "Chose \\(34\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Read the corner at week \\(6\\), the one after; the corner at week \\(5\\) is lower, at \\(28\\) cm.",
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
    "question": "Which collects data on the cars passing the gate this hour?",
    "options": [
      {
        "text": "a survey: ask each pupil how they travel",
        "correct": false,
        "feedback": "Chose a survey: ask each pupil how they travel. Pupils report their own travel, not the cars that pass the gate, so counting at the gate is needed.",
        "misconceptionId": "G7-COUNT:r1-A"
      },
      {
        "text": "a database: look up last year's gate records",
        "correct": false,
        "feedback": "Chose a database: look up last year's gate records. These records are old and show other days, not the cars passing this hour, so counting at the gate is needed.",
        "misconceptionId": "G7-LINEREAD:r1-B"
      },
      {
        "text": "an experiment: change the gate timing for a week",
        "correct": false,
        "feedback": "Chose an experiment: change the gate timing for a week. Changing the timing alters what happens and does not count the cars in an hour.",
        "misconceptionId": "G7-LINEREAD:r1-C"
      },
      {
        "text": "an observation: count the cars at the gate for an hour",
        "correct": true,
        "feedback": "Correct. The cars can be seen and counted as they pass, so watching the gate is an observation."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing a way to collect data.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r1-A",
        "description": "Chose a survey: ask each pupil how they travel",
        "rootCause": "Counting Off-By-One — Pupils report their own travel, not the cars that pass the gate, so counting at the gate is needed.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G7-LINEREAD:r1-B",
        "description": "Chose a database: look up last year's gate records",
        "rootCause": "Line Graph Point or Change Misread — These records are old and show other days, not the cars passing this hour, so counting at the gate is needed.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:r1-C",
        "description": "Chose an experiment: change the gate timing for a week",
        "rootCause": "Line Graph Point or Change Misread — Changing the timing alters what happens and does not count the cars in an hour.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which group has the greater median? Data Boys (marks): \\(36\\), \\(10\\), \\(31\\), \\(40\\), \\(18\\), \\(25\\) Data Girls (marks): \\(33\\), \\(15\\), \\(38\\), \\(29\\), \\(24\\)",
    "options": [
      {
        "text": "Girls have the greater median (\\(38\\) marks to \\(28\\) marks)",
        "correct": false,
        "feedback": "Chose the answer with medians \\(38\\) marks and \\(28\\) marks. Took the middle value of the Girls list as it is printed \\((38)\\); in order it is \\(15\\), \\(24\\), \\(29\\), \\(33\\), \\(38\\) and the median is \\(29\\) marks.",
        "misconceptionId": "G7-AVGTYPE:r2-A"
      },
      {
        "text": "Girls have the greater median (\\(29\\) marks to \\(28\\) marks)",
        "correct": true,
        "feedback": "Correct. In order Boys is \\(10\\), \\(18\\), \\(25\\), \\(31\\), \\(36\\), \\(40\\) with median \\((25 + 31) ÷ 2 = 28\\) marks, and Girls is \\(15\\), \\(24\\), \\(29\\), \\(33\\), \\(38\\) with median \\(29\\) marks, so Girls are greater."
      },
      {
        "text": "Boys have the greater median (\\(31\\) marks to \\(29\\) marks)",
        "correct": false,
        "feedback": "Chose the answer with medians \\(31\\) marks and \\(29\\) marks. Took the larger of the two middle values of Boys; with six values the median is the mean of the two middle ones, \\((25 + 31) ÷ 2 = 28\\) marks.",
        "misconceptionId": "G7-MEDIANORDER:r2-C"
      },
      {
        "text": "Boys have the greater median (\\(30\\) marks to \\(23\\) marks)",
        "correct": false,
        "feedback": "Chose the answer with values \\(30\\) marks and \\(23\\) marks. Gave the range of each group (\\(40 − 10 = 30\\) and \\(38 − 15 = 23\\)), which measures spread, not the middle value.",
        "misconceptionId": "G7-AVGTYPE:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two distributions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:r2-A",
        "description": "Chose Girls have the greater median (\\(38\\) marks to \\(28\\) marks)",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the middle value of the Girls list as it is printed \\((38)\\); in order it is \\(15\\), \\(24\\), \\(29\\), \\(33\\), \\(38\\) and the median is \\(29\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:r2-C",
        "description": "Chose Boys have the greater median (\\(31\\) marks to \\(29\\) marks)",
        "rootCause": "Median Taken Without Ordering the Data — Took the larger of the two middle values of Boys; with six values the median is the mean of the two middle ones, \\((25 + 31) ÷ 2 = 28\\) marks.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r2-D",
        "description": "Chose Boys have the greater median (\\(30\\) marks to \\(23\\) marks)",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the range of each group (\\(40 − 10 = 30\\) and \\(38 − 15 = 23\\)), which measures spread, not the middle value.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Fruits were sold. How many were sold in the morning? Table: Morning — apples \\(9\\), mangoes \\(7\\), total \\(16\\); Evening — apples \\(8\\), mangoes \\(4\\), total \\(12\\); total — apples \\(17\\), mangoes \\(11\\), total \\(28\\)",
    "options": [
      {
        "text": "\\(16\\) fruits",
        "correct": true,
        "feedback": "Correct. The morning is one row, so its row total is the number to read: \\(16\\) fruits."
      },
      {
        "text": "\\(28\\) fruits",
        "correct": false,
        "feedback": "Chose \\(28\\) fruits. Read the grand total, which counts the evening fruits as well. The morning is one row, and its row total is \\(16\\) fruits.",
        "misconceptionId": "G7-COUNT:r3-B"
      },
      {
        "text": "\\(33\\) fruits",
        "correct": false,
        "feedback": "Chose \\(33\\) fruits. Added the morning row total \\(16\\) to the apples column total \\(17\\), \\(16 + 17 = 33\\). Only the morning row is asked for: \\(16\\) fruits.",
        "misconceptionId": "G7-TWOWAY:r3-C"
      },
      {
        "text": "\\(12\\) fruits",
        "correct": false,
        "feedback": "Chose \\(12\\) fruits. Read the row total for the evening instead of the morning. The row total for the morning is \\(16\\) fruits.",
        "misconceptionId": "G7-TWOWAY:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a row total of a two-way table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COUNT:r3-B",
        "description": "Chose \\(28\\) fruits",
        "rootCause": "Counting Off-By-One — Read the grand total, which counts the evening fruits as well.",
        "remediation": "The morning is one row, and its row total is \\(16\\) fruits."
      },
      {
        "misconceptionId": "G7-TWOWAY:r3-C",
        "description": "Chose \\(33\\) fruits",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added the morning row total \\(16\\) to the apples column total \\(17\\), \\(16 + 17 = 33\\).",
        "remediation": "Only the morning row is asked for: \\(16\\) fruits."
      },
      {
        "misconceptionId": "G7-TWOWAY:r3-D",
        "description": "Chose \\(12\\) fruits",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Read the row total for the evening instead of the morning.",
        "remediation": "The row total for the morning is \\(16\\) fruits."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many runs were scored in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275 296\" width=\"275\" height=\"296\" role=\"img\" aria-label=\"A vertical bar chart titled “Runs scored”, showing runs for Ravi, Anil, Sana and Meena; one square is 2 runs and the axis is numbered every 2 from 0 to 20; values: Ravi 18, Anil 12, Meena 8; the bar for Sana is drawn 7 squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Runs scored”, showing runs for Ravi, Anil, Sana and Meena; one square is 2 runs and the axis is numbered every 2 from 0 to 20; values: Ravi 18, Anil 12, Meena 8; the bar for Sana is drawn 7 squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"275\" height=\"296\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"137.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs scored</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"260.88\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"260.88\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"260.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"260.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"260.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"260.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"260.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"260.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"260.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"260.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"260.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Ravi\" fill=\"#1f2937\">Ravi</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Anil\" fill=\"#1f2937\">Anil</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Sana\" fill=\"#1f2937\">Sana</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Meena\" fill=\"#1f2937\">Meena</text>\n<rect class=\"bar\" data-cat=\"Ravi\" x=\"48.88\" y=\"84\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Anil\" x=\"104.88\" y=\"144\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sana\" x=\"160.88\" y=\"124\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Meena\" x=\"216.88\" y=\"184\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"264\" x2=\"260.88\" y2=\"264\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"264\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(54\\) runs",
        "correct": false,
        "feedback": "Chose \\(54\\) runs. Read the Sana bar one square too high, \\(8\\) squares or \\(16\\) runs; it ends at \\(7\\) squares, \\(14\\) runs, so the total is \\(52\\) runs.",
        "misconceptionId": "G7-BARREAD:r4-A"
      },
      {
        "text": "\\(38\\) runs",
        "correct": false,
        "feedback": "Chose \\(38\\) runs. Added the three bars that show their values, \\(18 + 12 + 8 = 38\\), and left the Sana bar out; the bar is \\(7\\) squares, \\(14\\) runs, so the total is \\(52\\) runs.",
        "misconceptionId": "G7-BARREAD:r4-B"
      },
      {
        "text": "\\(52\\) runs",
        "correct": true,
        "feedback": "Correct. The Sana bar is \\(7\\) squares of \\(2\\) runs, so \\(14\\) runs; the total is \\(18 + 12 + 14 + 8 = 52\\) runs."
      },
      {
        "text": "\\(50\\) runs",
        "correct": false,
        "feedback": "Chose \\(50\\) runs. Copied the Anil bar, \\(12\\) runs, for the Sana bar; the Sana bar is \\(7\\) squares, \\(14\\) runs, so the total is \\(52\\) runs.",
        "misconceptionId": "G7-BARREAD:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the total of a bar chart with one bar read against the scale.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:r4-A",
        "description": "Chose \\(54\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the Sana bar one square too high, \\(8\\) squares or \\(16\\) runs; it ends at \\(7\\) squares, \\(14\\) runs, so the total is \\(52\\) runs.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:r4-B",
        "description": "Chose \\(38\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Added the three bars that show their values, \\(18 + 12 + 8 = 38\\), and left the Sana bar out; the bar is \\(7\\) squares, \\(14\\) runs, so the total is \\(52\\) runs.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:r4-D",
        "description": "Chose \\(50\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Copied the Anil bar, \\(12\\) runs, for the Sana bar; the Sana bar is \\(7\\) squares, \\(14\\) runs, so the total is \\(52\\) runs.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the range. Data (marks): \\(27\\), \\(6\\), \\(41\\), \\(14\\), \\(20\\), \\(11\\)",
    "options": [
      {
        "text": "\\(41\\) marks",
        "correct": false,
        "feedback": "Chose \\(41\\) marks. Gave the largest mark; the range is the largest minus the smallest, \\(41 − 6 = 35\\) marks.",
        "misconceptionId": "G7-AVGTYPE:r5-A"
      },
      {
        "text": "\\(35\\) marks",
        "correct": true,
        "feedback": "Correct. The largest mark is \\(41\\) and the smallest is \\(6\\), so the range is \\(41 − 6 = 35\\) marks."
      },
      {
        "text": "\\(14\\) marks",
        "correct": false,
        "feedback": "Chose \\(14\\) marks. Took the gap between the two largest marks \\((41 − 27 = 14)\\); the range uses the largest and the smallest marks, \\(41 − 6 = 35\\).",
        "misconceptionId": "G7-AVGTYPE:r5-C"
      },
      {
        "text": "\\(17\\) marks",
        "correct": false,
        "feedback": "Chose \\(17\\) marks. Found the median of the sorted list \\(((14 + 20) ÷ 2 = 17)\\); the range is the largest minus the smallest, \\(41 − 6 = 35\\) marks.",
        "misconceptionId": "G7-AVGTYPE:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the range of a list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:r5-A",
        "description": "Chose \\(41\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the largest mark; the range is the largest minus the smallest, \\(41 − 6 = 35\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r5-C",
        "description": "Chose \\(14\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the gap between the two largest marks \\((41 − 27 = 14)\\); the range uses the largest and the smallest marks, \\(41 − 6 = 35\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r5-D",
        "description": "Chose \\(17\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the median of the sorted list \\(((14 + 20) ÷ 2 = 17)\\); the range is the largest minus the smallest, \\(41 − 6 = 35\\) marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "A village's rainfall is graphed. Find the rainfall on day \\(4\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289 512\" width=\"289\" height=\"512\" role=\"img\" aria-label=\"A rainfall graph drawn on a coordinate grid with d from 0 to 6 and r from 0 to 30; one square across is 1 day and one square up is 2 mm; a graph is drawn in straight sections through (0, 4), (1, 8), (2, 6), (3, 12), the point at d = 4, (5, 14), (6, 10); the r value at d = 4 is to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rainfall graph drawn on a coordinate grid with d from 0 to 6 and r from 0 to 30; one square across is 1 day and one square up is 2 mm; a graph is drawn in straight sections through (0, 4), (1, 8), (2, 6), (3, 12), the point at d = 4, (5, 14), (6, 10); the r value at d = 4 is to be read from the graph.</title>\n<text class=\"caption\" x=\"144.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">rainfall graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"202\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"478\" x2=\"214\" y2=\"478\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,478 211,473 211,483\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"488\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"498\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">r (mm)</text>\n<text class=\"xt\" x=\"62\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"origin\" x=\"29\" y=\"493\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,422 62,366 90,394 118,310 146,226 174,282 202,338\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"422\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"366\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"394\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"310\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"338\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(14\\) mm",
        "correct": false,
        "feedback": "Chose \\(14\\) mm. Read the corner on day \\(5\\) instead of day \\(4\\); the corner on day \\(4\\) is \\(9\\) squares up, which is \\(18\\) mm.",
        "misconceptionId": "G7-BARREAD:r6-A"
      },
      {
        "text": "\\(30\\) mm",
        "correct": false,
        "feedback": "Chose \\(30\\) mm. Read the top line of the grid; the corner on day \\(4\\) is lower, at \\(18\\) mm.",
        "misconceptionId": "G7-LINEREAD:r6-B"
      },
      {
        "text": "\\(9\\) mm",
        "correct": false,
        "feedback": "Chose \\(9\\) mm. Counted the squares up to the corner, \\(9\\), but each square is \\(2\\) mm; \\(9 × 2 = 18\\) mm.",
        "misconceptionId": "G7-BARREAD:r6-C"
      },
      {
        "text": "\\(18\\) mm",
        "correct": true,
        "feedback": "Correct. The corner on day \\(4\\) is \\(9\\) squares up and each square is \\(2\\) mm, so the rainfall is \\(9 × 2 = 18\\) mm."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a value from a line graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:r6-A",
        "description": "Chose \\(14\\) mm",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the corner on day \\(5\\) instead of day \\(4\\); the corner on day \\(4\\) is \\(9\\) squares up, which is \\(18\\) mm.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-LINEREAD:r6-B",
        "description": "Chose \\(30\\) mm",
        "rootCause": "Line Graph Point or Change Misread — Read the top line of the grid; the corner on day \\(4\\) is lower, at \\(18\\) mm.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-BARREAD:r6-C",
        "description": "Chose \\(9\\) mm",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Counted the squares up to the corner, \\(9\\), but each square is \\(2\\) mm; \\(9 × 2 = 18\\) mm.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "Time to run \\(100\\) m is measured. Which type of data is it?",
    "options": [
      {
        "text": "time to run \\(100\\) m: discrete data",
        "correct": false,
        "feedback": "Chose time to run \\(100\\) m: discrete data. Read the times on a clock to a whole second and called them counted; a time is measured and can be any value between, so it is continuous.",
        "misconceptionId": "G7-DATATYPE:r7-A"
      },
      {
        "text": "time to run \\(100\\) m: categorical data",
        "correct": false,
        "feedback": "Chose time to run \\(100\\) m: categorical data. Took the times for labels; each time is a number found by measuring, so it is continuous.",
        "misconceptionId": "G7-DATATYPE:r7-B"
      },
      {
        "text": "time to run \\(100\\) m: continuous data",
        "correct": true,
        "feedback": "Correct. Time is measured on a smooth scale and can take any value between two readings, so the data are continuous."
      },
      {
        "text": "time to run \\(100\\) m: time data",
        "correct": false,
        "feedback": "Chose time to run \\(100\\) m: time data. Named the data after the thing measured; that is not a type, and a time is measured on a smooth scale, so the data are continuous.",
        "misconceptionId": "G7-DATATYPE:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the type of data.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-DATATYPE:r7-A",
        "description": "Chose time to run \\(100\\) m: discrete data",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Read the times on a clock to a whole second and called them counted; a time is measured and can be any value between, so it is continuous.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G7-DATATYPE:r7-B",
        "description": "Chose time to run \\(100\\) m: categorical data",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Took the times for labels; each time is a number found by measuring, so it is continuous.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G7-DATATYPE:r7-D",
        "description": "Chose time to run \\(100\\) m: time data",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Named the data after the thing measured; that is not a type, and a time is measured on a smooth scale, so the data are continuous.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which player has the greater median? Data Anil (runs): \\(30\\), \\(9\\), \\(21\\), \\(16\\), \\(14\\) Data Sana (runs): \\(19\\), \\(12\\), \\(25\\), \\(8\\), \\(21\\)",
    "options": [
      {
        "text": "Sana has the greater median (\\(19\\) runs to \\(16\\) runs)",
        "correct": true,
        "feedback": "Correct. In order Anil is \\(9\\), \\(14\\), \\(16\\), \\(21\\), \\(30\\) with median \\(16\\) runs, and Sana is \\(8\\), \\(12\\), \\(19\\), \\(21\\), \\(25\\) with median \\(19\\) runs, so Sana is greater."
      },
      {
        "text": "Sana has the greater median (\\(25\\) runs to \\(21\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with medians \\(25\\) runs and \\(21\\) runs. Took the middle value of each list as it is printed; in order Anil is \\(9\\), \\(14\\), \\(16\\), \\(21\\), \\(30\\) and Sana is \\(8\\), \\(12\\), \\(19\\), \\(21\\), \\(25\\), so the medians are \\(16\\) runs and \\(19\\) runs.",
        "misconceptionId": "G7-AVGTYPE:r8-B"
      },
      {
        "text": "Anil has the greater median (\\(21\\) runs to \\(17\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with values \\(21\\) runs and \\(17\\) runs. Gave the range of each list (\\(30 − 9 = 21\\) and \\(25 − 8 = 17\\)), which measures spread, not the middle value.",
        "misconceptionId": "G7-AVGTYPE:r8-C"
      },
      {
        "text": "Anil has the greater median (\\(18\\) runs to \\(17\\) runs)",
        "correct": false,
        "feedback": "Chose the answer with values \\(18\\) runs and \\(17\\) runs. Found the means (\\(90 ÷ 5 = 18\\) and \\(85 ÷ 5 = 17\\)); the question asks for the medians, \\(16\\) runs for Anil and \\(19\\) runs for Sana.",
        "misconceptionId": "G7-WRONGQ:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two distributions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:r8-B",
        "description": "Chose Sana has the greater median (\\(25\\) runs to \\(21\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the middle value of each list as it is printed; in order Anil is \\(9\\), \\(14\\), \\(16\\), \\(21\\), \\(30\\) and Sana is \\(8\\), \\(12\\), \\(19\\), \\(21\\), \\(25\\), so the medians are \\(16\\) runs and \\(19\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r8-C",
        "description": "Chose Anil has the greater median (\\(21\\) runs to \\(17\\) runs)",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the range of each list (\\(30 − 9 = 21\\) and \\(25 − 8 = 17\\)), which measures spread, not the middle value.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-WRONGQ:r8-D",
        "description": "Chose Anil has the greater median (\\(18\\) runs to \\(17\\) runs)",
        "rootCause": "Wrong Value Reported — Found the means (\\(90 ÷ 5 = 18\\) and \\(85 ÷ 5 = 17\\)); the question asks for the medians, \\(16\\) runs for Anil and \\(19\\) runs for Sana.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Pupils came to school. How many pupils in all? Table: bus \\(15\\), walk \\(10\\), cycle \\(6\\)",
    "options": [
      {
        "text": "\\(25\\) pupils",
        "correct": false,
        "feedback": "Chose \\(25\\) pupils. Added bus and walk, \\(15 + 10 = 25\\), and left out the cycle row. All three rows count: \\(15 + 10 + 6 = 31\\) pupils.",
        "misconceptionId": "G7-TWOWAY:r9-A"
      },
      {
        "text": "\\(45\\) pupils",
        "correct": false,
        "feedback": "Chose \\(45\\) pupils. Multiplied the largest count by the \\(3\\) rows, \\(3 × 15 = 45\\). The total adds each row once: \\(15 + 10 + 6 = 31\\) pupils.",
        "misconceptionId": "G7-MULTIPLES:r9-B"
      },
      {
        "text": "\\(31\\) pupils",
        "correct": true,
        "feedback": "Correct. Every pupil is in one row, so add all three counts: \\(15 + 10 + 6 = 31\\) pupils."
      },
      {
        "text": "\\(9\\) pupils",
        "correct": false,
        "feedback": "Chose \\(9\\) pupils. Took the smallest count from the largest, \\(15 − 6 = 9\\). The total adds every row: \\(15 + 10 + 6 = 31\\) pupils.",
        "misconceptionId": "G7-MULTIPLES:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the total of a frequency table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:r9-A",
        "description": "Chose \\(25\\) pupils",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added bus and walk, \\(15 + 10 = 25\\), and left out the cycle row.",
        "remediation": "All three rows count: \\(15 + 10 + 6 = 31\\) pupils."
      },
      {
        "misconceptionId": "G7-MULTIPLES:r9-B",
        "description": "Chose \\(45\\) pupils",
        "rootCause": "Multiple Missed When Counting in a Table — Multiplied the largest count by the \\(3\\) rows, \\(3 × 15 = 45\\).",
        "remediation": "The total adds each row once: \\(15 + 10 + 6 = 31\\) pupils."
      },
      {
        "misconceptionId": "G7-MULTIPLES:r9-D",
        "description": "Chose \\(9\\) pupils",
        "rootCause": "Multiple Missed When Counting in a Table — Took the smallest count from the largest, \\(15 − 6 = 9\\).",
        "remediation": "The total adds every row: \\(15 + 10 + 6 = 31\\) pupils."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many kg of guava were sold?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 309 246\" width=\"309\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Fruit sold”, showing kg for mango, banana, guava and papaya; one square is 2 kg and the axis is numbered every 2 from 0 to 22; values: mango 16, banana 8, papaya 20; the bar for guava is drawn 6 squares long, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Fruit sold”, showing kg for mango, banana, guava and papaya; one square is 2 kg and the axis is numbered every 2 from 0 to 22; values: mango 16, banana 8, papaya 20; the bar for guava is drawn 6 squares long, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"309\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"154.04\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Fruit sold</text>\n<line class=\"grid\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"86.64\" y1=\"44\" x2=\"86.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"106.64\" y1=\"44\" x2=\"106.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"126.64\" y1=\"44\" x2=\"126.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"146.64\" y1=\"44\" x2=\"146.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"166.64\" y1=\"44\" x2=\"166.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"186.64\" y1=\"44\" x2=\"186.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"206.64\" y1=\"44\" x2=\"206.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"226.64\" y1=\"44\" x2=\"226.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"246.64\" y1=\"44\" x2=\"246.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"266.64\" y1=\"44\" x2=\"266.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"286.64\" y1=\"44\" x2=\"286.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"66.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"86.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"106.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"126.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"146.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"166.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"186.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"206.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"226.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"246.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"266.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"286.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">22</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"mango\" fill=\"#1f2937\">mango</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"banana\" fill=\"#1f2937\">banana</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"guava\" fill=\"#1f2937\">guava</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"papaya\" fill=\"#1f2937\">papaya</text>\n<rect class=\"bar\" data-cat=\"mango\" x=\"66.64\" y=\"51\" width=\"160\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"banana\" x=\"66.64\" y=\"89\" width=\"80\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"guava\" x=\"66.64\" y=\"127\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"papaya\" x=\"66.64\" y=\"165\" width=\"200\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"66.64\" y1=\"196\" x2=\"286.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"176.64\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">kg</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) kg",
        "correct": false,
        "feedback": "Chose \\(6\\) kg. Treated every square as \\(1\\) kg, so the \\(6\\) squares gave \\(6\\) kg; the scale says \\(2\\) kg a square, and \\(12\\) kg is the answer.",
        "misconceptionId": "G7-BARREAD:r10-A"
      },
      {
        "text": "\\(12\\) kg",
        "correct": true,
        "feedback": "Correct. The guava bar is \\(6\\) squares long and each square is \\(2\\) kg, so \\(6 × 2 = 12\\) kg."
      },
      {
        "text": "\\(3\\) kg",
        "correct": false,
        "feedback": "Chose \\(3\\) kg. Divided the squares by the scale, \\(6 ÷ 2 = 3\\), instead of multiplying; \\(6 × 2 = 12\\) kg.",
        "misconceptionId": "G7-OPSWAP:r10-C"
      },
      {
        "text": "\\(10\\) kg",
        "correct": false,
        "feedback": "Chose \\(10\\) kg. Read the bar one square short, \\(5\\) squares, \\(5 × 2 = 10\\); the guava bar is \\(6\\) squares, and \\(6 × 2 = 12\\) kg.",
        "misconceptionId": "G7-BARREAD:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a hidden bar against the scale.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:r10-A",
        "description": "Chose \\(6\\) kg",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Treated every square as \\(1\\) kg, so the \\(6\\) squares gave \\(6\\) kg; the scale says \\(2\\) kg a square, and \\(12\\) kg is the answer.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-OPSWAP:r10-C",
        "description": "Chose \\(3\\) kg",
        "rootCause": "Wrong Operation Substituted — Divided the squares by the scale, \\(6 ÷ 2 = 3\\), instead of multiplying; \\(6 × 2 = 12\\) kg.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BARREAD:r10-D",
        "description": "Chose \\(10\\) kg",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the bar one square short, \\(5\\) squares, \\(5 × 2 = 10\\); the guava bar is \\(6\\) squares, and \\(6 × 2 = 12\\) kg.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median. Data (marks): \\(8\\), \\(12\\), \\(20\\), \\(26\\), \\(44\\)",
    "options": [
      {
        "text": "\\(22\\) marks",
        "correct": false,
        "feedback": "Chose \\(22\\) marks. Found the mean (\\(8 + 12 + 20 + 26 + 44 = 110\\), then \\(110 ÷ 5 = 22\\)); the median is the middle mark, \\(20\\) marks.",
        "misconceptionId": "G7-MEDIANORDER:r11-A"
      },
      {
        "text": "\\(26\\) marks",
        "correct": false,
        "feedback": "Chose \\(26\\) marks. Went halfway between the smallest and largest marks \\(((8 + 44) ÷ 2 = 26)\\); the median is the middle mark of the list, \\(20\\) marks.",
        "misconceptionId": "G7-MEDIANORDER:r11-B"
      },
      {
        "text": "\\(36\\) marks",
        "correct": false,
        "feedback": "Chose \\(36\\) marks. Found the range \\((44 − 8 = 36)\\); the median is the middle mark of the list, \\(20\\) marks.",
        "misconceptionId": "G7-MEDIANORDER:r11-C"
      },
      {
        "text": "\\(20\\) marks",
        "correct": true,
        "feedback": "Correct. The marks are in order and there are \\(5\\) of them, so the middle one is the 3rd mark, \\(20\\) marks."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the median of a list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEDIANORDER:r11-A",
        "description": "Chose \\(22\\) marks",
        "rootCause": "Median Taken Without Ordering the Data — Found the mean (\\(8 + 12 + 20 + 26 + 44 = 110\\), then \\(110 ÷ 5 = 22\\)); the median is the middle mark, \\(20\\) marks.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:r11-B",
        "description": "Chose \\(26\\) marks",
        "rootCause": "Median Taken Without Ordering the Data — Went halfway between the smallest and largest marks \\(((8 + 44) ÷ 2 = 26)\\); the median is the middle mark of the list, \\(20\\) marks.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:r11-C",
        "description": "Chose \\(36\\) marks",
        "rootCause": "Median Taken Without Ordering the Data — Found the range \\((44 − 8 = 36)\\); the median is the middle mark of the list, \\(20\\) marks.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the longest jump. Stem-and-leaf: \\(2\\) | \\(1\\) \\(7\\) \\(9\\); \\(3\\) | \\(0\\) \\(4\\) \\(4\\); \\(4\\) | \\(3\\) Key: \\(2\\) | \\(1\\) means \\(21\\) cm",
    "options": [
      {
        "text": "\\(43\\) cm",
        "correct": true,
        "feedback": "Correct. The last row has the greatest stem, \\(4\\), and its leaf is \\(3\\), so the longest jump is \\(43\\) cm."
      },
      {
        "text": "\\(34\\) cm",
        "correct": false,
        "feedback": "Chose \\(34\\) cm. Wrote the digits the wrong way round; the stem \\(4\\) is the tens digit and the leaf \\(3\\) the ones digit, so the jump is \\(43\\) cm.",
        "misconceptionId": "G7-SWAP:r12-B"
      },
      {
        "text": "\\(29\\) cm",
        "correct": false,
        "feedback": "Chose \\(29\\) cm. Took the greatest value of the first row; the greatest value is in the last row, the one with the greatest stem, so the jump is \\(43\\) cm.",
        "misconceptionId": "G7-TWOWAY:r12-C"
      },
      {
        "text": "\\(40\\) cm",
        "correct": false,
        "feedback": "Chose \\(40\\) cm. Wrote the greatest stem as a number of tens and dropped its leaf; the leaf \\(3\\) is the ones digit, so the jump is \\(43\\) cm.",
        "misconceptionId": "G7-LINEREAD:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a value from a stem-and-leaf diagram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SWAP:r12-B",
        "description": "Chose \\(34\\) cm",
        "rootCause": "Values Swapped (Order Confused) — Wrote the digits the wrong way round; the stem \\(4\\) is the tens digit and the leaf \\(3\\) the ones digit, so the jump is \\(43\\) cm.",
        "remediation": "Label each value before using it, and check it goes in the right place in the formula or answer."
      },
      {
        "misconceptionId": "G7-TWOWAY:r12-C",
        "description": "Chose \\(29\\) cm",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took the greatest value of the first row; the greatest value is in the last row, the one with the greatest stem, so the jump is \\(43\\) cm.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G7-LINEREAD:r12-D",
        "description": "Chose \\(40\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Wrote the greatest stem as a number of tens and dropped its leaf; the leaf \\(3\\) is the ones digit, so the jump is \\(43\\) cm.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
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
  title: "Statistics — Core Fluency",
  subtitle: "Grade 7 · Level 1 · Core Fluency",
  description: "Collecting data and sampling, organising data in tables and Venn diagrams, averages and range, comparing two distributions, bar and pie charts, and line graphs, scatter graphs and stem-and-leaf diagrams — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: collecting data and sampling, organising data, averages and range, comparing two distributions, bar and pie charts, and line graphs, scatter graphs and stem-and-leaf diagrams. Write your working on paper before you choose. In this chapter data are shown in several ways. A Data line lists the values of one group with the unit in brackets, such as Data (runs): 3, 7, 11; a blank ☐ stands for one missing value. A Table line gives each label with its number, such as Table: tea 12, coffee 8; a table with rows and columns writes each row as its name, a dash and its cells, with the rows separated by semicolons. A Tally line shows each stroke | as 1 and each struck bundle ||||/ as 5. A Stem-and-leaf line shows each stem, a bar and its leaves, such as 2 | 0 3 3 8, and the Key line says what one entry means, such as 2 | 3 means 23 kg. A Venn line and a Carroll line give the number in each part of the diagram. A Pie line gives each sector's angle, such as walk 90°; a degree sign is used in this chapter only for these angles. The mean is the total of the values divided by how many there are. The median is the middle value when the values are in order (the mean of the two middle values when there are two). The mode is the value or category that occurs most often. The range is the largest value minus the smallest. Some questions show a chart or a graph; a value that a question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
