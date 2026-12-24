// Statistics — Grade 7, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch11-statistics-level-2.json (v4 text bank) by seed/tools/convertG7Json.js.
// Run with: node seed/mathSeedG7Ch11StatisticsL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-7";
const GRADE_LABEL = "Grade 7";
const CHAPTER_SLUG = "ch-11-statistics";
const CHAPTER_NAME = "Statistics";
const LEVEL = 2;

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
    "question": "Which question steers pupils towards one answer?",
    "options": [
      {
        "text": "How do you get to school?",
        "correct": false,
        "feedback": "Chose the way-to-school question. This is open and plain, and it hints at no answer.",
        "misconceptionId": "G7-OTHER:w1-A"
      },
      {
        "text": "Which uniform colour do you prefer?",
        "correct": false,
        "feedback": "Chose the uniform colour question. This lets the pupil name any colour, so it pushes no answer.",
        "misconceptionId": "G7-OTHER:w1-B"
      },
      {
        "text": "Do you think the silly new uniform is awful?",
        "correct": true,
        "feedback": "Correct. Calling the uniform silly and awful pushes the pupil to agree, so the question is leading."
      },
      {
        "text": "How long is your lunch break?",
        "correct": false,
        "feedback": "Chose the lunch break question. This asks for a length of time and hints at nothing.",
        "misconceptionId": "G7-WRONGQ:w1-D"
      }
    ],
    "retryHint": "Look for loaded words that tell the pupil what to say.",
    "backward": "No Stage 7 source covers leading questions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:w1-A",
        "description": "Chose How do you get to school?",
        "rootCause": "Not Yet Grouped (Grade 7) — This is open and plain, and it hints at no answer.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-OTHER:w1-B",
        "description": "Chose Which uniform colour do you prefer?",
        "rootCause": "Not Yet Grouped (Grade 7) — This lets the pupil name any colour, so it pushes no answer.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G7-WRONGQ:w1-D",
        "description": "Chose How long is your lunch break?",
        "rootCause": "Wrong Value Reported — This asks for a length of time and hints at nothing.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which group has the greater range? Data Kabir (minutes): \\(25\\), \\(40\\), \\(31\\), \\(28\\), \\(36\\) Data Anu (minutes): \\(22\\), \\(45\\), \\(30\\), \\(19\\), \\(38\\)",
    "options": [
      {
        "text": "Anu has the greater range (\\(26\\) minutes to \\(15\\) minutes)",
        "correct": true,
        "feedback": "Correct. The range of Kabir is \\(40 − 25 = 15\\) minutes and the range of Anu is \\(45 − 19 = 26\\) minutes, so Anu has the greater range."
      },
      {
        "text": "Kabir has the greater range (\\(31\\) minutes to \\(30\\) minutes)",
        "correct": false,
        "feedback": "Chose the answer with values \\(31\\) minutes and \\(30\\) minutes. Compared the medians, the middle values; the range is the largest minus the smallest, \\(40 − 25 = 15\\) minutes for Kabir and \\(45 − 19 = 26\\) minutes for Anu.",
        "misconceptionId": "G7-AVGTYPE:w2-B"
      },
      {
        "text": "Kabir has the greater range (\\(160\\) minutes to \\(154\\) minutes)",
        "correct": false,
        "feedback": "Chose the answer with values \\(160\\) minutes and \\(154\\) minutes. Compared the totals of the groups; the ranges are \\(15\\) minutes and \\(26\\) minutes.",
        "misconceptionId": "G7-PROBTOTAL:w2-C"
      },
      {
        "text": "Anu has the greater range (\\(45\\) minutes to \\(40\\) minutes)",
        "correct": false,
        "feedback": "Chose the answer with values \\(45\\) minutes and \\(40\\) minutes. Compared the largest values only; the smallest values count too: \\(40 − 25 = 15\\) minutes and \\(45 − 19 = 26\\) minutes.",
        "misconceptionId": "G7-COMPARE:w2-D"
      }
    ],
    "retryHint": "Find the two values of each group that are furthest apart.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w2-B",
        "description": "Chose Kabir has the greater range (\\(31\\) minutes to \\(30\\) minutes)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the medians, the middle values; the range is the largest minus the smallest, \\(40 − 25 = 15\\) minutes for Kabir and \\(45 − 19 = 26\\) minutes for Anu.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w2-C",
        "description": "Chose Kabir has the greater range (\\(160\\) minutes to \\(154\\) minutes)",
        "rootCause": "Probability Not Put Over All the Outcomes — Compared the totals of the groups; the ranges are \\(15\\) minutes and \\(26\\) minutes.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-COMPARE:w2-D",
        "description": "Chose Anu has the greater range (\\(45\\) minutes to \\(40\\) minutes)",
        "rootCause": "Values Not Actually Compared — Compared the largest values only; the smallest values count too: \\(40 − 25 = 15\\) minutes and \\(45 − 19 = 26\\) minutes.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Votes for class monitor. How many votes did Anil get? Tally: Anil ||||/ ||||/ ||||/ |, Sana ||||/ ||||/ ||",
    "options": [
      {
        "text": "\\(13\\) votes",
        "correct": false,
        "feedback": "Chose \\(13\\) votes. Counted each struck bundle as \\(4\\), so \\(4 + 4 + 4 + 1 = 13\\). A struck bundle is \\(5\\) strokes, so Anil has \\(5 + 5 + 5 + 1 = 16\\) votes.",
        "misconceptionId": "G7-TALLY:w3-A"
      },
      {
        "text": "\\(12\\) votes",
        "correct": false,
        "feedback": "Chose \\(12\\) votes. Read the tally for Sana, \\(5 + 5 + 2 = 12\\), instead of the tally for Anil. Anil has \\(5 + 5 + 5 + 1 = 16\\) votes.",
        "misconceptionId": "G7-TALLY:w3-B"
      },
      {
        "text": "\\(15\\) votes",
        "correct": false,
        "feedback": "Chose \\(15\\) votes. Counted the three bundles, \\(5 + 5 + 5 = 15\\), and left out the single stroke. Anil has \\(5 + 5 + 5 + 1 = 16\\) votes.",
        "misconceptionId": "G7-TALLY:w3-C"
      },
      {
        "text": "\\(16\\) votes",
        "correct": true,
        "feedback": "Correct. Anil has three struck bundles of \\(5\\) and \\(1\\) more stroke: \\(5 + 5 + 5 + 1 = 16\\) votes."
      }
    ],
    "retryHint": "Count each struck bundle as \\(5\\) strokes, then add the single strokes after it.",
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TALLY:w3-A",
        "description": "Chose \\(13\\) votes",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted each struck bundle as \\(4\\), so \\(4 + 4 + 4 + 1 = 13\\).",
        "remediation": "A struck bundle is \\(5\\) strokes, so Anil has \\(5 + 5 + 5 + 1 = 16\\) votes."
      },
      {
        "misconceptionId": "G7-TALLY:w3-B",
        "description": "Chose \\(12\\) votes",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Read the tally for Sana, \\(5 + 5 + 2 = 12\\), instead of the tally for Anil.",
        "remediation": "Anil has \\(5 + 5 + 5 + 1 = 16\\) votes."
      },
      {
        "misconceptionId": "G7-TALLY:w3-C",
        "description": "Chose \\(15\\) votes",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted the three bundles, \\(5 + 5 + 5 = 15\\), and left out the single stroke.",
        "remediation": "Anil has \\(5 + 5 + 5 + 1 = 16\\) votes."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "A pie sector is \\(60\\)°. What fraction of the pupils is it?",
    "options": [
      {
        "text": "\\(\\frac{1}{60}\\) of the pupils",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{60}\\) of the pupils. Used the angle, \\(60\\), as the bottom of the fraction; the whole pie is \\(360\\)°, so \\(60 ÷ 360 = \\frac{1}{6}\\).",
        "misconceptionId": "G7-PIEANGLE:w4-A"
      },
      {
        "text": "\\(\\frac{1}{6}\\) of the pupils",
        "correct": true,
        "feedback": "Correct. The whole pie is \\(360\\)°, so a sector of \\(60\\)° is \\(60 ÷ 360 = \\frac{1}{6}\\) of the pupils."
      },
      {
        "text": "\\(\\frac{3}{5}\\) of the pupils",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\) of the pupils. Divided the angle by \\(100\\) instead of by \\(360\\); \\(60 ÷ 360 = \\frac{1}{6}\\).",
        "misconceptionId": "G7-PIEANGLE:w4-C"
      },
      {
        "text": "\\(\\frac{1}{3}\\) of the pupils",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\) of the pupils. Divided by \\(180\\), half a turn, instead of the whole turn \\(360\\); \\(60 ÷ 360 = \\frac{1}{6}\\).",
        "misconceptionId": "G7-PIEANGLE:w4-D"
      }
    ],
    "retryHint": "Write the angle over \\(360\\) and simplify.",
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:w4-A",
        "description": "Chose \\(\\frac{1}{60}\\) of the pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Used the angle, \\(60\\), as the bottom of the fraction; the whole pie is \\(360\\)°, so \\(60 ÷ 360 = \\frac{1}{6}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:w4-C",
        "description": "Chose \\(\\frac{3}{5}\\) of the pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Divided the angle by \\(100\\) instead of by \\(360\\); \\(60 ÷ 360 = \\frac{1}{6}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:w4-D",
        "description": "Chose \\(\\frac{1}{3}\\) of the pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Divided by \\(180\\), half a turn, instead of the whole turn \\(360\\); \\(60 ÷ 360 = \\frac{1}{6}\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mean of \\(8\\), \\(18\\), \\(24\\), \\(30\\) kg.",
    "options": [
      {
        "text": "\\(80\\) kg",
        "correct": false,
        "feedback": "Chose \\(80\\) kg. Stopped at the total \\((8 + 18 + 24 + 30 = 80)\\); the mean shares the total between the \\(4\\) values, \\(80 ÷ 4 = 20\\).",
        "misconceptionId": "G7-AVGTYPE:w5-A"
      },
      {
        "text": "\\(21\\) kg",
        "correct": false,
        "feedback": "Chose \\(21\\) kg. Found the median \\(((18 + 24) ÷ 2 = 21)\\); the mean is the total shared between the values, \\(80 ÷ 4 = 20\\).",
        "misconceptionId": "G7-AVGTYPE:w5-B"
      },
      {
        "text": "\\(22\\) kg",
        "correct": false,
        "feedback": "Chose \\(22\\) kg. Found the range \\((30 − 8 = 22)\\); the mean is the total shared between the values, \\(80 ÷ 4 = 20\\).",
        "misconceptionId": "G7-AVGTYPE:w5-C"
      },
      {
        "text": "\\(20\\) kg",
        "correct": true,
        "feedback": "Correct. The total is \\(8 + 18 + 24 + 30 = 80\\) and there are \\(4\\) values, so \\(80 ÷ 4 = 20\\) kg."
      }
    ],
    "retryHint": "Add all four values, then share the total between \\(4\\).",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:w5-A",
        "description": "Chose \\(80\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Stopped at the total \\((8 + 18 + 24 + 30 = 80)\\); the mean shares the total between the \\(4\\) values, \\(80 ÷ 4 = 20\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w5-B",
        "description": "Chose \\(21\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the median \\(((18 + 24) ÷ 2 = 21)\\); the mean is the total shared between the values, \\(80 ÷ 4 = 20\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:w5-C",
        "description": "Chose \\(22\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the range \\((30 − 8 = 22)\\); the mean is the total shared between the values, \\(80 ÷ 4 = 20\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Which display best shows whether ten pupils with more practice hours catch more?",
    "options": [
      {
        "text": "a pie chart of the ten pupils' catches",
        "correct": false,
        "feedback": "Chose a pie chart of the ten pupils' catches. A pie chart shows the parts of one whole and never pairs practice hours with catches; a scatter graph pairs the two.",
        "misconceptionId": "G7-REPCHOICE:w6-A"
      },
      {
        "text": "a line graph of one pupil's catches in a week",
        "correct": false,
        "feedback": "Chose a line graph of one pupil's catches in a week. That shows one pupil over time and has no practice hours to compare; ten pupils with two measures each need a scatter graph.",
        "misconceptionId": "G7-REPCHOICE:w6-B"
      },
      {
        "text": "a scatter graph of the ten pupils' practice hours and catches",
        "correct": true,
        "feedback": "Correct. A scatter graph puts each pupil's practice hours and catches together as one dot, so a pattern between them can be seen."
      },
      {
        "text": "an infographic with the best catch only",
        "correct": false,
        "feedback": "Chose an infographic with the best catch only. One fact hides the other nine pupils; comparing practice hours with catches needs every pupil's two values, which a scatter graph shows.",
        "misconceptionId": "G7-REPCHOICE:w6-D"
      }
    ],
    "retryHint": "Ask which display pairs two measures for each pupil.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-REPCHOICE:w6-A",
        "description": "Chose a pie chart of the ten pupils' catches",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — A pie chart shows the parts of one whole and never pairs practice hours with catches; a scatter graph pairs the two.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      },
      {
        "misconceptionId": "G7-REPCHOICE:w6-B",
        "description": "Chose a line graph of one pupil's catches in a week",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — That shows one pupil over time and has no practice hours to compare; ten pupils with two measures each need a scatter graph.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      },
      {
        "misconceptionId": "G7-REPCHOICE:w6-D",
        "description": "Chose an infographic with the best catch only",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — One fact hides the other nine pupils; comparing practice hours with catches needs every pupil's two values, which a scatter graph shows.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Library books were lent. How many were poems? Table: stories \\(17\\), poems ☐, total \\(23\\)",
    "options": [
      {
        "text": "\\(6\\) books",
        "correct": true,
        "feedback": "Correct. The total is stories and poems together, so poems are the total take away the stories: \\(23 − 17 = 6\\) books."
      },
      {
        "text": "\\(23\\) books",
        "correct": false,
        "feedback": "Chose \\(23\\) books. Gave the total as the number of poems. The total is stories and poems together, so poems are \\(23 − 17 = 6\\) books.",
        "misconceptionId": "G7-PROBTOTAL:w7-B"
      },
      {
        "text": "\\(17\\) books",
        "correct": false,
        "feedback": "Chose \\(17\\) books. Read the stories count instead of the missing poems count. Poems are the rest of the total: \\(23 − 17 = 6\\) books.",
        "misconceptionId": "G7-WRONGOP:w7-C"
      },
      {
        "text": "\\(40\\) books",
        "correct": false,
        "feedback": "Chose \\(40\\) books. Added the stories count and the total, \\(17 + 23 = 40\\). The total already includes the stories, so poems are the rest: \\(23 − 17 = 6\\) books.",
        "misconceptionId": "G7-PROBTOTAL:w7-D"
      }
    ],
    "retryHint": "The total holds every row, so take the known rows away from it.",
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBTOTAL:w7-B",
        "description": "Chose \\(23\\) books",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave the total as the number of poems.",
        "remediation": "The total is stories and poems together, so poems are \\(23 − 17 = 6\\) books."
      },
      {
        "misconceptionId": "G7-WRONGOP:w7-C",
        "description": "Chose \\(17\\) books",
        "rootCause": "Wrong Operation Substituted — Read the stories count instead of the missing poems count.",
        "remediation": "Poems are the rest of the total: \\(23 − 17 = 6\\) books."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:w7-D",
        "description": "Chose \\(40\\) books",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the stories count and the total, \\(17 + 23 = 40\\).",
        "remediation": "The total already includes the stories, so poems are the rest: \\(23 − 17 = 6\\) books."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "A pie of \\(12\\) pupils has a \\(60\\)° sector. How many pupils?",
    "options": [
      {
        "text": "\\(10\\) pupils",
        "correct": false,
        "feedback": "Chose \\(10\\) pupils. Gave the pupils in the rest of the pie, \\(12 − 2 = 10\\), instead of the pupils in the sector; \\(60\\)° is \\(\\frac{1}{6}\\) of \\(360\\)°, and \\(\\frac{1}{6}\\) of \\(12\\) pupils is \\(2\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:w8-A"
      },
      {
        "text": "\\(2\\) pupils",
        "correct": true,
        "feedback": "Correct. A sector of \\(60\\)° is \\(60 ÷ 360 = \\frac{1}{6}\\) of the pie, and \\(\\frac{1}{6}\\) of \\(12\\) pupils is \\(12 ÷ 6 = 2\\) pupils."
      },
      {
        "text": "\\(5\\) pupils",
        "correct": false,
        "feedback": "Chose \\(5\\) pupils. Divided the angle by the number of pupils, \\(60 ÷ 12 = 5\\); the sector is \\(60 ÷ 360 = \\frac{1}{6}\\) of the pie, and \\(12 ÷ 6 = 2\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:w8-C"
      },
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Took half of the pupils; \\(60\\)° is \\(\\frac{1}{6}\\) of the whole turn, not \\(\\frac{1}{2}\\), and \\(12 ÷ 6 = 2\\) pupils.",
        "misconceptionId": "G7-PIEANGLE:w8-D"
      }
    ],
    "retryHint": "Find the fraction of the pie first, then take that fraction of the pupils.",
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:w8-A",
        "description": "Chose \\(10\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Gave the pupils in the rest of the pie, \\(12 − 2 = 10\\), instead of the pupils in the sector; \\(60\\)° is \\(\\frac{1}{6}\\) of \\(360\\)°, and \\(\\frac{1}{6}\\) of \\(12\\) pupils is \\(2\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:w8-C",
        "description": "Chose \\(5\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Divided the angle by the number of pupils, \\(60 ÷ 12 = 5\\); the sector is \\(60 ÷ 360 = \\frac{1}{6}\\) of the pie, and \\(12 ÷ 6 = 2\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:w8-D",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Took half of the pupils; \\(60\\)° is \\(\\frac{1}{6}\\) of the whole turn, not \\(\\frac{1}{2}\\), and \\(12 ÷ 6 = 2\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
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
    "question": "A school takes \\(6\\) of its \\(30\\) girls and \\(4\\) of its \\(20\\) boys. Which sampling method?",
    "options": [
      {
        "text": "some chosen from each group: random sample",
        "correct": false,
        "feedback": "Chose some chosen from each group: random sample. A random sample draws from everyone with no groups; here girls and boys are sampled separately, \\(6\\) of \\(30\\) and \\(4\\) of \\(20\\), so it is stratified.",
        "misconceptionId": "G7-SAMPLE:d1-A"
      },
      {
        "text": "some chosen from each group: systematic sample",
        "correct": false,
        "feedback": "Chose some chosen from each group: systematic sample. A systematic sample takes names at a fixed gap from one list; here each group has its own share, so it is stratified.",
        "misconceptionId": "G7-DATATYPE:d1-B"
      },
      {
        "text": "some chosen from each group: stratified sample",
        "correct": true,
        "feedback": "Correct. The sample takes a share from each group, \\(6\\) of \\(30\\) girls and \\(4\\) of \\(20\\) boys, which is \\(1\\) in \\(5\\) of each, so it is stratified."
      },
      {
        "text": "some chosen from each group: convenience sample",
        "correct": false,
        "feedback": "Chose some chosen from each group: convenience sample. A convenience sample takes whoever is easy to reach; here the shares of each group follow a plan, \\(1\\) in \\(5\\) of each, so it is stratified.",
        "misconceptionId": "G7-SAMPLE:d1-D"
      }
    ],
    "backward": "No Stage 7 source covers sampling methods; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d1-A",
        "description": "Chose some chosen from each group: random sample",
        "rootCause": "Biased or Too-Small Sample Trusted — A random sample draws from everyone with no groups; here girls and boys are sampled separately, \\(6\\) of \\(30\\) and \\(4\\) of \\(20\\), so it is stratified.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-DATATYPE:d1-B",
        "description": "Chose some chosen from each group: systematic sample",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — A systematic sample takes names at a fixed gap from one list; here each group has its own share, so it is stratified.",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G7-SAMPLE:d1-D",
        "description": "Chose some chosen from each group: convenience sample",
        "rootCause": "Biased or Too-Small Sample Trusted — A convenience sample takes whoever is easy to reach; here the shares of each group follow a plan, \\(1\\) in \\(5\\) of each, so it is stratified.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "How much greater is the median of A than the median of B? Data A (runs): \\(16\\), \\(38\\), \\(20\\), \\(29\\), \\(47\\) Data B (runs): \\(36\\), \\(17\\), \\(25\\), \\(22\\), \\(35\\)",
    "options": [
      {
        "text": "\\(3\\) runs",
        "correct": false,
        "feedback": "Chose \\(3\\) runs. Took the difference of the means \\((30 − 27 = 3)\\); the question asks for the medians, \\(29\\) runs and \\(25\\) runs.",
        "misconceptionId": "G7-WRONGQ:d2-A"
      },
      {
        "text": "\\(4\\) runs",
        "correct": true,
        "feedback": "Correct. In order A is \\(16\\), \\(20\\), \\(29\\), \\(38\\), \\(47\\) with median \\(29\\) runs, and B is \\(17\\), \\(22\\), \\(25\\), \\(35\\), \\(36\\) with median \\(25\\) runs; \\(29 − 25 = 4\\) runs."
      },
      {
        "text": "\\(12\\) runs",
        "correct": false,
        "feedback": "Chose \\(12\\) runs. Took the difference of the ranges \\((31 − 19 = 12)\\); the question asks for the medians, \\(29\\) runs and \\(25\\) runs.",
        "misconceptionId": "G7-WRONGQ:d2-C"
      },
      {
        "text": "\\(5\\) runs",
        "correct": false,
        "feedback": "Chose \\(5\\) runs. Took the middle value of each list as it is printed (\\(20\\) and \\(25\\)); put the values in order first, so the medians are \\(29\\) runs and \\(25\\) runs and the difference is \\(4\\) runs.",
        "misconceptionId": "G7-AVGTYPE:d2-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d2-A",
        "description": "Chose \\(3\\) runs",
        "rootCause": "Wrong Value Reported — Took the difference of the means \\((30 − 27 = 3)\\); the question asks for the medians, \\(29\\) runs and \\(25\\) runs.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-WRONGQ:d2-C",
        "description": "Chose \\(12\\) runs",
        "rootCause": "Wrong Value Reported — Took the difference of the ranges \\((31 − 19 = 12)\\); the question asks for the medians, \\(29\\) runs and \\(25\\) runs.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d2-D",
        "description": "Chose \\(5\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the middle value of each list as it is printed (\\(20\\) and \\(25\\)); put the values in order first, so the medians are \\(29\\) runs and \\(25\\) runs and the difference is \\(4\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Pupils chose a colour. How many chose red or blue? Tally: red ||||/ ||||, blue ||||/ ||||/ ||, green ||||/ |",
    "options": [
      {
        "text": "\\(18\\) pupils",
        "correct": false,
        "feedback": "Chose \\(18\\) pupils. Counted each struck bundle as \\(4\\): red is \\(4 + 4 = 8\\) and blue is \\(4 + 4 + 2 = 10\\), so \\(8 + 10 = 18\\). A bundle is \\(5\\) strokes, so red is \\(9\\), blue is \\(12\\) and \\(9 + 12 = 21\\) pupils.",
        "misconceptionId": "G7-TALLY:d3-A"
      },
      {
        "text": "\\(27\\) pupils",
        "correct": false,
        "feedback": "Chose \\(27\\) pupils. Added all three tallies, \\(9 + 12 + 6 = 27\\), which includes green. Red and blue only: \\(9 + 12 = 21\\) pupils.",
        "misconceptionId": "G7-INCOMPLETE:d3-B"
      },
      {
        "text": "\\(3\\) pupils",
        "correct": false,
        "feedback": "Chose \\(3\\) pupils. Took red from blue, \\(12 − 9 = 3\\), as a difference. The question asks for both colours together: \\(9 + 12 = 21\\) pupils.",
        "misconceptionId": "G7-WRONGQ:d3-C"
      },
      {
        "text": "\\(21\\) pupils",
        "correct": true,
        "feedback": "Correct. Red is \\(5 + 4 = 9\\) and blue is \\(5 + 5 + 2 = 12\\), so red or blue is \\(9 + 12 = 21\\) pupils."
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TALLY:d3-A",
        "description": "Chose \\(18\\) pupils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted each struck bundle as \\(4\\): red is \\(4 + 4 = 8\\) and blue is \\(4 + 4 + 2 = 10\\), so \\(8 + 10 = 18\\).",
        "remediation": "A bundle is \\(5\\) strokes, so red is \\(9\\), blue is \\(12\\) and \\(9 + 12 = 21\\) pupils."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d3-B",
        "description": "Chose \\(27\\) pupils",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added all three tallies, \\(9 + 12 + 6 = 27\\), which includes green.",
        "remediation": "Red and blue only: \\(9 + 12 = 21\\) pupils."
      },
      {
        "misconceptionId": "G7-WRONGQ:d3-C",
        "description": "Chose \\(3\\) pupils",
        "rootCause": "Wrong Value Reported — Took red from blue, \\(12 − 9 = 3\\), as a difference.",
        "remediation": "The question asks for both colours together: \\(9 + 12 = 21\\) pupils."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "\\(18\\) of \\(45\\) pupils chose tea. Find the angle of the tea sector.",
    "options": [
      {
        "text": "\\(144\\)°",
        "correct": true,
        "feedback": "Correct. Tea is \\(18 ÷ 45 = \\frac{2}{5}\\) of the pupils, so its angle is \\(\\frac{2}{5}\\) of \\(360\\)°: \\(18 ÷ 45 × 360 = 144\\)°."
      },
      {
        "text": "\\(18\\)°",
        "correct": false,
        "feedback": "Chose \\(18\\)°. Gave the count of pupils as the angle; the angle is the share of the whole turn, \\(18 ÷ 45 × 360 = 144\\)°.",
        "misconceptionId": "G7-PIEANGLE:d4-B"
      },
      {
        "text": "\\(8\\)°",
        "correct": false,
        "feedback": "Chose \\(8\\)°. Found the angle for one pupil, \\(360 ÷ 45 = 8\\), and stopped; tea has \\(18\\) pupils, and \\(18 × 8 = 144\\)°.",
        "misconceptionId": "G7-PIEANGLE:d4-C"
      },
      {
        "text": "\\(216\\)°",
        "correct": false,
        "feedback": "Chose \\(216\\)°. Found the angle of the other pupils, \\(27 × 8 = 216\\)°; tea is \\(18\\) pupils, and \\(18 × 8 = 144\\)°.",
        "misconceptionId": "G7-PIEANGLE:d4-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:d4-B",
        "description": "Chose \\(18\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Gave the count of pupils as the angle; the angle is the share of the whole turn, \\(18 ÷ 45 × 360 = 144\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d4-C",
        "description": "Chose \\(8\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the angle for one pupil, \\(360 ÷ 45 = 8\\), and stopped; tea has \\(18\\) pupils, and \\(18 × 8 = 144\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d4-D",
        "description": "Chose \\(216\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the angle of the other pupils, \\(27 × 8 = 216\\)°; tea is \\(18\\) pupils, and \\(18 × 8 = 144\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mean. Data (runs): \\(14\\), \\(32\\), \\(19\\), \\(27\\), \\(41\\), \\(17\\)",
    "options": [
      {
        "text": "\\(30\\) runs",
        "correct": false,
        "feedback": "Chose \\(30\\) runs. Divided the total by \\(5\\) \\((150 ÷ 5 = 30)\\), one fewer than the number of values; there are \\(6\\) values, so \\(150 ÷ 6 = 25\\).",
        "misconceptionId": "G7-MEANCOUNT:d5-A"
      },
      {
        "text": "\\(150\\) runs",
        "correct": false,
        "feedback": "Chose \\(150\\) runs. Stopped at the total \\((14 + 32 + 19 + 27 + 41 + 17 = 150)\\); the mean shares it between the \\(6\\) values, \\(150 ÷ 6 = 25\\).",
        "misconceptionId": "G7-AVGTYPE:d5-B"
      },
      {
        "text": "\\(25\\) runs",
        "correct": true,
        "feedback": "Correct. The total is \\(14 + 32 + 19 + 27 + 41 + 17 = 150\\) and there are \\(6\\) values, so \\(150 ÷ 6 = 25\\) runs."
      },
      {
        "text": "\\(23\\) runs",
        "correct": false,
        "feedback": "Chose \\(23\\) runs. Used only the middle two values of the sorted list \\(((19 + 27) ÷ 2 = 23)\\); the mean uses every value, \\(150 ÷ 6 = 25\\) runs.",
        "misconceptionId": "G7-AVGTYPE:d5-D"
      }
    ],
    "backward": "Mode, median, mean and range, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEANCOUNT:d5-A",
        "description": "Chose \\(30\\) runs",
        "rootCause": "Mean Shared by the Wrong Count — Divided the total by \\(5\\) \\((150 ÷ 5 = 30)\\), one fewer than the number of values; there are \\(6\\) values, so \\(150 ÷ 6 = 25\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d5-B",
        "description": "Chose \\(150\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Stopped at the total \\((14 + 32 + 19 + 27 + 41 + 17 = 150)\\); the mean shares it between the \\(6\\) values, \\(150 ÷ 6 = 25\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d5-D",
        "description": "Chose \\(23\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Used only the middle two values of the sorted list \\(((19 + 27) ÷ 2 = 23)\\); the mean uses every value, \\(150 ÷ 6 = 25\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the median of the test marks. Stem-and-leaf: \\(1\\) | \\(1\\) \\(4\\) \\(9\\); \\(2\\) | \\(3\\) \\(6\\) \\(6\\); \\(3\\) | \\(5\\) Key: \\(2\\) | \\(3\\) means \\(23\\) marks",
    "options": [
      {
        "text": "\\(20\\) marks",
        "correct": false,
        "feedback": "Chose \\(20\\) marks. Took the middle stem, \\(2\\), and wrote it as \\(20\\); the median is a value of the data, found by counting to the middle value, and \\(20\\) is not one of them.",
        "misconceptionId": "G7-AVGTYPE:d6-A"
      },
      {
        "text": "\\(3\\) marks",
        "correct": false,
        "feedback": "Chose \\(3\\) marks. Took the middle leaf and ignored the stem; the middle value is \\(2\\) | \\(3\\), which is \\(23\\) marks.",
        "misconceptionId": "G7-INCOMPLETE:d6-B"
      },
      {
        "text": "\\(19\\) marks",
        "correct": false,
        "feedback": "Chose \\(19\\) marks. Counted only to the 3rd value; with \\(7\\) values the middle is the 4th, which is \\(23\\) marks.",
        "misconceptionId": "G7-COUNT:d6-C"
      },
      {
        "text": "\\(23\\) marks",
        "correct": true,
        "feedback": "Correct. There are \\(7\\) values, so the median is the 4th: \\(11\\), \\(14\\), \\(19\\), \\(23\\). The 4th value is stem \\(2\\) with leaf \\(3\\), which is \\(23\\) marks."
      }
    ],
    "backward": "No Stage 7 source covers the median of a stem-and-leaf diagram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d6-A",
        "description": "Chose \\(20\\) marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the middle stem, \\(2\\), and wrote it as \\(20\\); the median is a value of the data, found by counting to the middle value, and \\(20\\) is not one of them.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-INCOMPLETE:d6-B",
        "description": "Chose \\(3\\) marks",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the middle leaf and ignored the stem; the middle value is \\(2\\) | \\(3\\), which is \\(23\\) marks.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G7-COUNT:d6-C",
        "description": "Chose \\(19\\) marks",
        "rootCause": "Counting Off-By-One — Counted only to the 3rd value; with \\(7\\) values the middle is the 4th, which is \\(23\\) marks.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "A stratified sample of \\(20\\) pupils is taken. How many girls are in it? Table: girls \\(40\\), boys \\(60\\)",
    "options": [
      {
        "text": "\\(8\\) girls in the sample",
        "correct": true,
        "feedback": "Correct. The school has \\(40 + 60 = 100\\) pupils and girls are \\(40\\) of them, so the sample has \\(40 × 20 ÷ 100 = 8\\) girls."
      },
      {
        "text": "\\(5\\) girls in the sample",
        "correct": false,
        "feedback": "Chose \\(5\\) girls in the sample. Divided the school total by the sample \\((100 ÷ 20 = 5)\\) and gave that gap as the answer; the girls take \\(40\\) of the \\(100\\), so \\(40 × 20 ÷ 100 = 8\\).",
        "misconceptionId": "G7-SAMPLE:d7-B"
      },
      {
        "text": "\\(2\\) girls in the sample",
        "correct": false,
        "feedback": "Chose \\(2\\) girls in the sample. Divided the group by the sample size \\((40 ÷ 20 = 2)\\); the share of the sample is found by multiplying, \\(40 × 20 ÷ 100 = 8\\).",
        "misconceptionId": "G7-SAMPLE:d7-C"
      },
      {
        "text": "\\(12\\) girls in the sample",
        "correct": false,
        "feedback": "Chose \\(12\\) girls in the sample. Found the boys' share \\((60 × 20 ÷ 100 = 12)\\) and gave it for the girls; girls are \\(40\\) of the \\(100\\) pupils, so \\(40 × 20 ÷ 100 = 8\\).",
        "misconceptionId": "G7-SAMPLE:d7-D"
      }
    ],
    "backward": "No Stage 7 source covers the number from each group in a stratified sample; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d7-B",
        "description": "Chose \\(5\\) girls in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Divided the school total by the sample \\((100 ÷ 20 = 5)\\) and gave that gap as the answer; the girls take \\(40\\) of the \\(100\\), so \\(40 × 20 ÷ 100 = 8\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d7-C",
        "description": "Chose \\(2\\) girls in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Divided the group by the sample size \\((40 ÷ 20 = 2)\\); the share of the sample is found by multiplying, \\(40 × 20 ÷ 100 = 8\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d7-D",
        "description": "Chose \\(12\\) girls in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Found the boys' share \\((60 × 20 ÷ 100 = 12)\\) and gave it for the girls; girls are \\(40\\) of the \\(100\\) pupils, so \\(40 × 20 ÷ 100 = 8\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which seller has the greater range?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 411 380\" width=\"411\" height=\"380\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Mangoes sold”, showing kg for Mon, Tue, Wed, Thu and Fri, with two bars for each: Sana and Anil; one square is 5 kg and the axis is numbered every 5 from 0 to 65; Sana: Mon 15, Tue 55, Wed 30, Thu 20, Fri 35; Anil: Mon 35, Tue 60, Wed 45, Thu 50, Fri 55.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Mangoes sold”, showing kg for Mon, Tue, Wed, Thu and Fri, with two bars for each: Sana and Anil; one square is 5 kg and the axis is numbered every 5 from 0 to 65; Sana: Mon 15, Tue 55, Wed 30, Thu 20, Fri 35; Anil: Mon 35, Tue 60, Wed 45, Thu 50, Fri 55.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"411\" height=\"380\" fill=\"#ffffff\"/>\n<defs><pattern id=\"che3889397-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"205.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Mangoes sold</text>\n<rect class=\"swatch\" data-series=\"Sana\" x=\"146.68\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"166.68\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Sana\" fill=\"#1f2937\">Sana</text>\n<rect class=\"swatch\" data-series=\"Anil\" x=\"214.44\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#che3889397-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"234.44\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Anil\" fill=\"#1f2937\">Anil</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"396.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"396.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"396.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"396.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"396.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"396.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"396.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"396.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"396.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"396.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"396.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"396.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"396.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"396.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">kg</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">55</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">65</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Mon\" fill=\"#1f2937\">Mon</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Tue\" fill=\"#1f2937\">Tue</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Wed\" fill=\"#1f2937\">Wed</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Thu\" fill=\"#1f2937\">Thu</text>\n<text class=\"cat-label\" x=\"360.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Fri\" fill=\"#1f2937\">Fri</text>\n<rect class=\"bar\" data-cat=\"Mon\" data-series=\"Sana\" x=\"48.88\" y=\"288\" width=\"24\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Mon\" data-series=\"Anil\" x=\"72.88\" y=\"208\" width=\"24\" height=\"140\" fill=\"url(#che3889397-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tue\" data-series=\"Sana\" x=\"120.88\" y=\"128\" width=\"24\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tue\" data-series=\"Anil\" x=\"144.88\" y=\"108\" width=\"24\" height=\"240\" fill=\"url(#che3889397-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wed\" data-series=\"Sana\" x=\"192.88\" y=\"228\" width=\"24\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wed\" data-series=\"Anil\" x=\"216.88\" y=\"168\" width=\"24\" height=\"180\" fill=\"url(#che3889397-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thu\" data-series=\"Sana\" x=\"264.88\" y=\"268\" width=\"24\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thu\" data-series=\"Anil\" x=\"288.88\" y=\"148\" width=\"24\" height=\"200\" fill=\"url(#che3889397-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Fri\" data-series=\"Sana\" x=\"336.88\" y=\"208\" width=\"24\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Fri\" data-series=\"Anil\" x=\"360.88\" y=\"128\" width=\"24\" height=\"220\" fill=\"url(#che3889397-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"348\" x2=\"396.88\" y2=\"348\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"348\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Anil has the greater range (\\(60\\) kg to \\(55\\) kg)",
        "correct": false,
        "feedback": "Chose the answer with values \\(60\\) kg and \\(55\\) kg. Compared the tallest bars only; the range is the tallest bar minus the shortest bar of each seller, \\(55 − 15 = 40\\) kg and \\(60 − 35 = 25\\) kg.",
        "misconceptionId": "G7-BARREAD:d8-A"
      },
      {
        "text": "Sana has the greater range (\\(40\\) kg to \\(25\\) kg)",
        "correct": true,
        "feedback": "Correct. Sana's bars run from \\(15\\) kg to \\(55\\) kg, a range of \\(40\\) kg, and Anil's run from \\(35\\) kg to \\(60\\) kg, a range of \\(25\\) kg, so Sana has the greater range."
      },
      {
        "text": "Anil has the greater range (\\(50\\) kg to \\(30\\) kg)",
        "correct": false,
        "feedback": "Chose the answer with values \\(50\\) kg and \\(30\\) kg. Compared the medians; the ranges are \\(40\\) kg for Sana and \\(25\\) kg for Anil.",
        "misconceptionId": "G7-AVGTYPE:d8-C"
      },
      {
        "text": "Anil has the greater range (\\(245\\) kg to \\(155\\) kg)",
        "correct": false,
        "feedback": "Chose the answer with values \\(245\\) kg and \\(155\\) kg. Compared the totals of the five days; the ranges are \\(40\\) kg and \\(25\\) kg.",
        "misconceptionId": "G7-PROBTOTAL:d8-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d8-A",
        "description": "Chose Anil has the greater range (\\(60\\) kg to \\(55\\) kg)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Compared the tallest bars only; the range is the tallest bar minus the shortest bar of each seller, \\(55 − 15 = 40\\) kg and \\(60 − 35 = 25\\) kg.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d8-C",
        "description": "Chose Anil has the greater range (\\(50\\) kg to \\(30\\) kg)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the medians; the ranges are \\(40\\) kg for Sana and \\(25\\) kg for Anil.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d8-D",
        "description": "Chose Anil has the greater range (\\(245\\) kg to \\(155\\) kg)",
        "rootCause": "Probability Not Put Over All the Outcomes — Compared the totals of the five days; the ranges are \\(40\\) kg and \\(25\\) kg.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "The chart shows \\(66\\) books in all. How many are science books?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 316 376\" width=\"316\" height=\"376\" role=\"img\" aria-label=\"A vertical bar chart titled “Library books”, showing books for Story, Poem, Science and History; one square is 2 books and the axis is numbered every 2 from 0 to 28; values: Story 12, Poem 18, History 10; the bar for Science is drawn 13 squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Library books”, showing books for Story, Poem, Science and History; one square is 2 books and the axis is numbered every 2 from 0 to 28; values: Story 12, Poem 18, History 10; the bar for Science is drawn 13 squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"316\" height=\"376\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"157.6\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Library books</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"344\" x2=\"301.2\" y2=\"344\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"324\" x2=\"301.2\" y2=\"324\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"304\" x2=\"301.2\" y2=\"304\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"284\" x2=\"301.2\" y2=\"284\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"301.2\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"301.2\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"301.2\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"301.2\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"301.2\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"301.2\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"301.2\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"301.2\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"301.2\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"301.2\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"301.2\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">books</text>\n<text class=\"tick\" x=\"30.88\" y=\"348\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"328\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"308\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"288\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"cat-label\" x=\"69.92\" y=\"360\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Story\" fill=\"#1f2937\">Story</text>\n<text class=\"cat-label\" x=\"136\" y=\"360\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Poem\" fill=\"#1f2937\">Poem</text>\n<text class=\"cat-label\" x=\"202.08\" y=\"360\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Science\" fill=\"#1f2937\">Science</text>\n<text class=\"cat-label\" x=\"268.16\" y=\"360\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"History\" fill=\"#1f2937\">History</text>\n<rect class=\"bar\" data-cat=\"Story\" x=\"53.92\" y=\"224\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Poem\" x=\"120\" y=\"164\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Science\" x=\"186.08\" y=\"84\" width=\"32\" height=\"260\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"History\" x=\"252.16\" y=\"244\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"344\" x2=\"301.2\" y2=\"344\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"344\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(26\\) books",
        "correct": true,
        "feedback": "Correct. The other three bars read \\(12\\), \\(18\\) and \\(10\\) books, which is \\(40\\) books, so science is \\(66 − 40 = 26\\) books."
      },
      {
        "text": "\\(24\\) books",
        "correct": false,
        "feedback": "Chose \\(24\\) books. Took the story bar away twice and missed the history bar, \\(66 − 12 − 18 − 12 = 24\\). Take story, poem and history away once each: \\(66 − 12 − 18 − 10 = 26\\) books.",
        "misconceptionId": "G7-BARREAD:d9-B"
      },
      {
        "text": "\\(66\\) books",
        "correct": false,
        "feedback": "Chose \\(66\\) books. Gave the total for all the books as the science books. Science is the rest after the other bars: \\(66 − 12 − 18 − 10 = 26\\) books.",
        "misconceptionId": "G7-PROBTOTAL:d9-C"
      },
      {
        "text": "\\(40\\) books",
        "correct": false,
        "feedback": "Chose \\(40\\) books. Added the three bars you can read, \\(12 + 18 + 10 = 40\\), and gave that as the science books. Science is the rest of the \\(66\\): \\(66 − 40 = 26\\) books.",
        "misconceptionId": "G7-OTHER:d9-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d9-B",
        "description": "Chose \\(24\\) books",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the story bar away twice and missed the history bar, \\(66 − 12 − 18 − 12 = 24\\).",
        "remediation": "Take story, poem and history away once each: \\(66 − 12 − 18 − 10 = 26\\) books."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:d9-C",
        "description": "Chose \\(66\\) books",
        "rootCause": "Probability Not Put Over All the Outcomes — Gave the total for all the books as the science books.",
        "remediation": "Science is the rest after the other bars: \\(66 − 12 − 18 − 10 = 26\\) books."
      },
      {
        "misconceptionId": "G7-OTHER:d9-D",
        "description": "Chose \\(40\\) books",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the three bars you can read, \\(12 + 18 + 10 = 40\\), and gave that as the science books.",
        "remediation": "Science is the rest of the \\(66\\): \\(66 − 40 = 26\\) books."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many more Hindi books were read in July than in June?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 339 400\" width=\"339\" height=\"400\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Books read”, showing books for Telugu, Hindi, English and Urdu, with two bars for each: June and July; one square is 2 books and the axis is numbered every 2 from 0 to 28; June: Telugu 14, Hindi 8, English 16, Urdu 10; July: Telugu 10, English 6, Urdu 14; the July bar for Hindi is drawn 12 and a half squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Books read”, showing books for Telugu, Hindi, English and Urdu, with two bars for each: June and July; one square is 2 books and the axis is numbered every 2 from 0 to 28; June: Telugu 14, Hindi 8, English 16, Urdu 10; July: Telugu 10, English 6, Urdu 14; the July bar for Hindi is drawn 12 and a half squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"339\" height=\"400\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chf0fa593c-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"169.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Books read</text>\n<rect class=\"swatch\" data-series=\"June\" x=\"110.68\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"130.68\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"June\" fill=\"#1f2937\">June</text>\n<rect class=\"swatch\" data-series=\"July\" x=\"178.44\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#chf0fa593c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"198.44\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"July\" fill=\"#1f2937\">July</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"368\" x2=\"324.88\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"324.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"324.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"324.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"324.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"324.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"324.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"324.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"324.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"324.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"324.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"324.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"324.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"324.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"324.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">books</text>\n<text class=\"tick\" x=\"30.88\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Telugu\" fill=\"#1f2937\">Telugu</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Hindi\" fill=\"#1f2937\">Hindi</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"English\" fill=\"#1f2937\">English</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Urdu\" fill=\"#1f2937\">Urdu</text>\n<rect class=\"bar\" data-cat=\"Telugu\" data-series=\"June\" x=\"48.88\" y=\"228\" width=\"24\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Telugu\" data-series=\"July\" x=\"72.88\" y=\"268\" width=\"24\" height=\"100\" fill=\"url(#chf0fa593c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Hindi\" data-series=\"June\" x=\"120.88\" y=\"288\" width=\"24\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Hindi\" data-series=\"July\" x=\"144.88\" y=\"118\" width=\"24\" height=\"250\" fill=\"url(#chf0fa593c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"English\" data-series=\"June\" x=\"192.88\" y=\"208\" width=\"24\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"English\" data-series=\"July\" x=\"216.88\" y=\"308\" width=\"24\" height=\"60\" fill=\"url(#chf0fa593c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Urdu\" data-series=\"June\" x=\"264.88\" y=\"268\" width=\"24\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Urdu\" data-series=\"July\" x=\"288.88\" y=\"228\" width=\"24\" height=\"140\" fill=\"url(#chf0fa593c-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"368\" x2=\"324.88\" y2=\"368\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"368\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) books",
        "correct": false,
        "feedback": "Chose \\(4\\) books. Used the bars for Telugu, \\(14 − 10 = 4\\), instead of the bars for Hindi; the Hindi bars give \\(25 − 8 = 17\\) books.",
        "misconceptionId": "G7-WRONGOP:d10-A"
      },
      {
        "text": "\\(17\\) books",
        "correct": true,
        "feedback": "Correct. The July bar for Hindi stops half way between the 12th and 13th squares, \\(24\\) books and half a square more, which is \\(25\\) books; the June bar is \\(8\\) books, so \\(25 − 8 = 17\\) books."
      },
      {
        "text": "\\(33\\) books",
        "correct": false,
        "feedback": "Chose \\(33\\) books. Added the two bars, \\(25 + 8 = 33\\), instead of finding the difference; \\(25 − 8 = 17\\) books.",
        "misconceptionId": "G7-WRONGOP:d10-C"
      },
      {
        "text": "\\(16\\) books",
        "correct": false,
        "feedback": "Chose \\(16\\) books. Ignored the half square above the 12th gridline, so read \\(24\\) books for July; the bar reaches \\(25\\) books, and \\(25 − 8 = 17\\) books.",
        "misconceptionId": "G7-BARREAD:d10-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:d10-A",
        "description": "Chose \\(4\\) books",
        "rootCause": "Wrong Operation Substituted — Used the bars for Telugu, \\(14 − 10 = 4\\), instead of the bars for Hindi; the Hindi bars give \\(25 − 8 = 17\\) books.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-WRONGOP:d10-C",
        "description": "Chose \\(33\\) books",
        "rootCause": "Wrong Operation Substituted — Added the two bars, \\(25 + 8 = 33\\), instead of finding the difference; \\(25 − 8 = 17\\) books.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BARREAD:d10-D",
        "description": "Chose \\(16\\) books",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Ignored the half square above the 12th gridline, so read \\(24\\) books for July; the bar reaches \\(25\\) books, and \\(25 − 8 = 17\\) books.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median. Data (kg): \\(25\\), \\(6\\), \\(18\\), \\(30\\), \\(11\\), \\(8\\)",
    "options": [
      {
        "text": "\\(18\\) kg",
        "correct": false,
        "feedback": "Chose \\(18\\) kg. Took the larger of the two middle values of the sorted list; the median is halfway between \\(11\\) and \\(18\\), \\(14.5\\) kg.",
        "misconceptionId": "G7-MEDIANORDER:d11-A"
      },
      {
        "text": "\\(24\\) kg",
        "correct": false,
        "feedback": "Chose \\(24\\) kg. Took the 3rd and 4th values as the list is written (\\(18\\) and \\(30\\)) without sorting it first; sorted, the middle two are \\(11\\) and \\(18\\), so the median is \\(14.5\\) kg.",
        "misconceptionId": "G7-AVGTYPE:d11-B"
      },
      {
        "text": "\\(9.5\\) kg",
        "correct": false,
        "feedback": "Chose \\(9.5\\) kg. Took the 2nd and 3rd values of the sorted list (\\(8\\) and \\(11\\)) instead of the middle two; the median is halfway between \\(11\\) and \\(18\\), \\(14.5\\) kg.",
        "misconceptionId": "G7-MEDIANORDER:d11-C"
      },
      {
        "text": "\\(14.5\\) kg",
        "correct": true,
        "feedback": "Correct. Sorted, the list is \\(6\\), \\(8\\), \\(11\\), \\(18\\), \\(25\\), \\(30\\); the two middle values are \\(11\\) and \\(18\\), so the median is \\((11 + 18) ÷ 2 = 14.5\\) kg."
      }
    ],
    "backward": "Mode, median, mean and range, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEDIANORDER:d11-A",
        "description": "Chose \\(18\\) kg",
        "rootCause": "Median Taken Without Ordering the Data — Took the larger of the two middle values of the sorted list; the median is halfway between \\(11\\) and \\(18\\), \\(14.5\\) kg.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d11-B",
        "description": "Chose \\(24\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the 3rd and 4th values as the list is written (\\(18\\) and \\(30\\)) without sorting it first; sorted, the middle two are \\(11\\) and \\(18\\), so the median is \\(14.5\\) kg.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:d11-C",
        "description": "Chose \\(9.5\\) kg",
        "rootCause": "Median Taken Without Ordering the Data — Took the 2nd and 3rd values of the sorted list (\\(8\\) and \\(11\\)) instead of the middle two; the median is halfway between \\(11\\) and \\(18\\), \\(14.5\\) kg.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the bus's change in distance from hour \\(1\\) to hour \\(4\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 652\" width=\"298\" height=\"652\" role=\"img\" aria-label=\"A bus distance graph drawn on a coordinate grid with t from 0 to 6 and s from 0 to 40; one square across is 1 hour and one square up is 2 km; a graph is drawn in straight sections through (0, 6), (1, 12), (2, 20), (3, 26), (4, 30), (5, 36), (6, 40).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bus distance graph drawn on a coordinate grid with t from 0 to 6 and s from 0 to 40; one square across is 1 hour and one square up is 2 km; a graph is drawn in straight sections through (0, 6), (1, 12), (2, 20), (3, 26), (4, 30), (5, 36), (6, 40).</title>\n<text class=\"caption\" x=\"149.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">bus distance graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"202\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"202\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"202\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"202\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"202\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"214\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,618 211,613 211,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">s (km)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,534 62,450 90,338 118,254 146,198 174,114 202,58\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"534\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"450\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"338\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"254\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"58\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(24\\) km",
        "correct": false,
        "feedback": "Chose \\(24\\) km. Used the corner at hour \\(5\\), \\(36\\) km, in place of hour \\(4\\); at hour \\(4\\) the bus is at \\(30\\) km, and \\(30 − 12 = 18\\) km.",
        "misconceptionId": "G7-LINEREAD:d12-A"
      },
      {
        "text": "\\(14\\) km",
        "correct": false,
        "feedback": "Chose \\(14\\) km. Used the corner at hour \\(3\\), \\(26\\) km, in place of hour \\(4\\); at hour \\(4\\) the bus is at \\(30\\) km, and \\(30 − 12 = 18\\) km.",
        "misconceptionId": "G7-LINEREAD:d12-B"
      },
      {
        "text": "\\(18\\) km",
        "correct": true,
        "feedback": "Correct. At hour \\(1\\) the bus is at \\(12\\) km and at hour \\(4\\) it is at \\(30\\) km, so the change is \\(30 − 12 = 18\\) km."
      },
      {
        "text": "\\(42\\) km",
        "correct": false,
        "feedback": "Chose \\(42\\) km. Added the two readings, \\(12 + 30 = 42\\), instead of finding the difference; the change is \\(30 − 12 = 18\\) km.",
        "misconceptionId": "G7-LINEREAD:d12-D"
      }
    ],
    "backward": "No Stage 7 source covers the change between two times on a line graph; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-LINEREAD:d12-A",
        "description": "Chose \\(24\\) km",
        "rootCause": "Line Graph Point or Change Misread — Used the corner at hour \\(5\\), \\(36\\) km, in place of hour \\(4\\); at hour \\(4\\) the bus is at \\(30\\) km, and \\(30 − 12 = 18\\) km.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:d12-B",
        "description": "Chose \\(14\\) km",
        "rootCause": "Line Graph Point or Change Misread — Used the corner at hour \\(3\\), \\(26\\) km, in place of hour \\(4\\); at hour \\(4\\) the bus is at \\(30\\) km, and \\(30 − 12 = 18\\) km.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:d12-D",
        "description": "Chose \\(42\\) km",
        "rootCause": "Line Graph Point or Change Misread — Added the two readings, \\(12 + 30 = 42\\), instead of finding the difference; the change is \\(30 − 12 = 18\\) km.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "A survey asks \\(10\\) pupils, another asks \\(100\\) pupils. Which is more reliable?",
    "options": [
      {
        "text": "the sample of \\(10\\) pupils, as it is easier to ask",
        "correct": false,
        "feedback": "Chose the sample of \\(10\\) pupils, as it is easier to ask. Ease of asking does not make results reliable; a larger sample is less affected by chance, so the \\(100\\) pupils are more reliable.",
        "misconceptionId": "G7-SAMPLE:d13-A"
      },
      {
        "text": "the sample of \\(100\\) pupils, as it removes all bias",
        "correct": false,
        "feedback": "Chose the sample of \\(100\\) pupils, as it removes all bias. The larger sample is the better choice, but a bigger sample cannot remove bias, which comes from how pupils are chosen; it only reduces the effect of chance.",
        "misconceptionId": "G7-SAMPLE:d13-B"
      },
      {
        "text": "the sample of \\(10\\) pupils, as a small sample has no bias",
        "correct": false,
        "feedback": "Chose the sample of \\(10\\) pupils, as a small sample has no bias. Size does not decide bias, and a small sample is easily changed by chance, so the \\(100\\) pupils are more reliable.",
        "misconceptionId": "G7-SAMPLE:d13-C"
      },
      {
        "text": "the sample of \\(100\\) pupils, as chance matters less",
        "correct": true,
        "feedback": "Correct. A larger sample is less affected by chance, so the sample of \\(100\\) pupils gives the more reliable result."
      }
    ],
    "backward": "No Stage 7 source covers the effect of sample size; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d13-A",
        "description": "Chose the sample of \\(10\\) pupils, as it is easier to ask",
        "rootCause": "Biased or Too-Small Sample Trusted — Ease of asking does not make results reliable; a larger sample is less affected by chance, so the \\(100\\) pupils are more reliable.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d13-B",
        "description": "Chose the sample of \\(100\\) pupils, as it removes all bias",
        "rootCause": "Biased or Too-Small Sample Trusted — The larger sample is the better choice, but a bigger sample cannot remove bias, which comes from how pupils are chosen; it only reduces the effect of chance.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d13-C",
        "description": "Chose the sample of \\(10\\) pupils, as a small sample has no bias",
        "rootCause": "Biased or Too-Small Sample Trusted — Size does not decide bias, and a small sample is easily changed by chance, so the \\(100\\) pupils are more reliable.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which pupil has the greater mean?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 411 380\" width=\"411\" height=\"380\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Practice time”, showing minutes for Mon, Tue, Wed, Thu and Fri, with two bars for each: Ravi and Meena; one square is 5 minutes and the axis is numbered every 5 from 0 to 65; Ravi: Mon 30, Tue 45, Wed 35, Thu 40, Fri 15; Meena: Mon 15, Tue 25, Wed 30, Thu 60, Fri 50.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Practice time”, showing minutes for Mon, Tue, Wed, Thu and Fri, with two bars for each: Ravi and Meena; one square is 5 minutes and the axis is numbered every 5 from 0 to 65; Ravi: Mon 30, Tue 45, Wed 35, Thu 40, Fri 15; Meena: Mon 15, Tue 25, Wed 30, Thu 60, Fri 50.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"411\" height=\"380\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chc0b61d14-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"205.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Practice time</text>\n<rect class=\"swatch\" data-series=\"Ravi\" x=\"142.96\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"162.96\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Ravi\" fill=\"#1f2937\">Ravi</text>\n<rect class=\"swatch\" data-series=\"Meena\" x=\"210.72\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#chc0b61d14-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"230.72\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Meena\" fill=\"#1f2937\">Meena</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"396.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"396.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"396.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"396.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"396.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"396.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"396.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"396.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"396.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"396.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"396.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"396.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"396.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"396.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">minutes</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">55</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">65</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Mon\" fill=\"#1f2937\">Mon</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Tue\" fill=\"#1f2937\">Tue</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Wed\" fill=\"#1f2937\">Wed</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Thu\" fill=\"#1f2937\">Thu</text>\n<text class=\"cat-label\" x=\"360.88\" y=\"364\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Fri\" fill=\"#1f2937\">Fri</text>\n<rect class=\"bar\" data-cat=\"Mon\" data-series=\"Ravi\" x=\"48.88\" y=\"228\" width=\"24\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Mon\" data-series=\"Meena\" x=\"72.88\" y=\"288\" width=\"24\" height=\"60\" fill=\"url(#chc0b61d14-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tue\" data-series=\"Ravi\" x=\"120.88\" y=\"168\" width=\"24\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tue\" data-series=\"Meena\" x=\"144.88\" y=\"248\" width=\"24\" height=\"100\" fill=\"url(#chc0b61d14-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wed\" data-series=\"Ravi\" x=\"192.88\" y=\"208\" width=\"24\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wed\" data-series=\"Meena\" x=\"216.88\" y=\"228\" width=\"24\" height=\"120\" fill=\"url(#chc0b61d14-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thu\" data-series=\"Ravi\" x=\"264.88\" y=\"188\" width=\"24\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thu\" data-series=\"Meena\" x=\"288.88\" y=\"108\" width=\"24\" height=\"240\" fill=\"url(#chc0b61d14-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Fri\" data-series=\"Ravi\" x=\"336.88\" y=\"288\" width=\"24\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Fri\" data-series=\"Meena\" x=\"360.88\" y=\"148\" width=\"24\" height=\"200\" fill=\"url(#chc0b61d14-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"348\" x2=\"396.88\" y2=\"348\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"348\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Ravi has the greater mean (\\(36\\) minutes to \\(33\\) minutes)",
        "correct": false,
        "feedback": "Chose the answer with means \\(36\\) minutes and \\(33\\) minutes. Found both means but named the wrong pupil; Meena's total is \\(180\\) and \\(180 ÷ 5 = 36\\), which is more than Ravi's \\(165 ÷ 5 = 33\\).",
        "misconceptionId": "G7-OVERLAP:d14-A"
      },
      {
        "text": "Meena has the greater mean (\\(60\\) minutes to \\(45\\) minutes)",
        "correct": false,
        "feedback": "Chose the answer with values \\(60\\) minutes and \\(45\\) minutes. Compared the tallest bars; the mean uses every bar, \\(180 ÷ 5 = 36\\) minutes for Meena and \\(165 ÷ 5 = 33\\) minutes for Ravi.",
        "misconceptionId": "G7-BARREAD:d14-B"
      },
      {
        "text": "Meena has the greater mean (\\(36\\) minutes to \\(33\\) minutes)",
        "correct": true,
        "feedback": "Correct. Ravi's bars total \\(30 + 45 + 35 + 40 + 15 = 165\\) and \\(165 ÷ 5 = 33\\) minutes; Meena's total \\(15 + 25 + 30 + 60 + 50 = 180\\) and \\(180 ÷ 5 = 36\\) minutes, so Meena is greater."
      },
      {
        "text": "Ravi has the greater mean (\\(35\\) minutes to \\(30\\) minutes)",
        "correct": false,
        "feedback": "Chose the answer with values \\(35\\) minutes and \\(30\\) minutes. Compared the medians (Ravi \\(35\\), Meena \\(30\\)); the question asks for the means, \\(33\\) minutes and \\(36\\) minutes.",
        "misconceptionId": "G7-WRONGQ:d14-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OVERLAP:d14-A",
        "description": "Chose Ravi has the greater mean (\\(36\\) minutes to \\(33\\) minutes)",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found both means but named the wrong pupil; Meena's total is \\(180\\) and \\(180 ÷ 5 = 36\\), which is more than Ravi's \\(165 ÷ 5 = 33\\).",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G7-BARREAD:d14-B",
        "description": "Chose Meena has the greater mean (\\(60\\) minutes to \\(45\\) minutes)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Compared the tallest bars; the mean uses every bar, \\(180 ÷ 5 = 36\\) minutes for Meena and \\(165 ÷ 5 = 33\\) minutes for Ravi.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-WRONGQ:d14-D",
        "description": "Chose Ravi has the greater mean (\\(35\\) minutes to \\(30\\) minutes)",
        "rootCause": "Wrong Value Reported — Compared the medians (Ravi \\(35\\), Meena \\(30\\)); the question asks for the means, \\(33\\) minutes and \\(36\\) minutes.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "How many more pupils chose the most popular game than the least? Table: kabaddi \\(19\\), cricket \\(38\\), chess \\(2\\), hockey \\(23\\)",
    "options": [
      {
        "text": "\\(36\\) pupils",
        "correct": true,
        "feedback": "Correct. The most popular game is cricket with \\(38\\) and the least is chess with \\(2\\), so \\(38 − 2 = 36\\) pupils."
      },
      {
        "text": "\\(15\\) pupils",
        "correct": false,
        "feedback": "Chose \\(15\\) pupils. Took the second largest count, hockey \\(23\\), from the largest, \\(38 − 23 = 15\\). The least popular game is chess with \\(2\\), so \\(38 − 2 = 36\\) pupils.",
        "misconceptionId": "G7-COMPARE:d15-B"
      },
      {
        "text": "\\(40\\) pupils",
        "correct": false,
        "feedback": "Chose \\(40\\) pupils. Added the largest and smallest counts, \\(38 + 2 = 40\\). The question asks how many more, so subtract: \\(38 − 2 = 36\\) pupils.",
        "misconceptionId": "G7-WRONGQ:d15-C"
      },
      {
        "text": "\\(17\\) pupils",
        "correct": false,
        "feedback": "Chose \\(17\\) pupils. Took the last row from the first row of the table, \\(19 − 2 = 17\\). The first row is not the largest count: \\(38 − 2 = 36\\) pupils.",
        "misconceptionId": "G7-TWOWAY:d15-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-COMPARE:d15-B",
        "description": "Chose \\(15\\) pupils",
        "rootCause": "Values Not Actually Compared — Took the second largest count, hockey \\(23\\), from the largest, \\(38 − 23 = 15\\).",
        "remediation": "The least popular game is chess with \\(2\\), so \\(38 − 2 = 36\\) pupils."
      },
      {
        "misconceptionId": "G7-WRONGQ:d15-C",
        "description": "Chose \\(40\\) pupils",
        "rootCause": "Wrong Value Reported — Added the largest and smallest counts, \\(38 + 2 = 40\\).",
        "remediation": "The question asks how many more, so subtract: \\(38 − 2 = 36\\) pupils."
      },
      {
        "misconceptionId": "G7-TWOWAY:d15-D",
        "description": "Chose \\(17\\) pupils",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took the last row from the first row of the table, \\(19 − 2 = 17\\).",
        "remediation": "The first row is not the largest count: \\(38 − 2 = 36\\) pupils."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "How many more rice lunches than roti lunches were sold?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 374 246\" width=\"374\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Lunches sold”, showing lunches for rice, roti, idli and dosa; one square is 2 lunches and the axis is numbered every 2 from 0 to 30; values: roti 6, idli 20, dosa 14; the bar for rice is drawn 14 squares long, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Lunches sold”, showing lunches for rice, roti, idli and dosa; one square is 2 lunches and the axis is numbered every 2 from 0 to 30; values: roti 6, idli 20, dosa 14; the bar for rice is drawn 14 squares long, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"374\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"186.6\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Lunches sold</text>\n<line class=\"grid\" x1=\"51.76\" y1=\"44\" x2=\"51.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"71.76\" y1=\"44\" x2=\"71.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"91.76\" y1=\"44\" x2=\"91.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"111.76\" y1=\"44\" x2=\"111.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"131.76\" y1=\"44\" x2=\"131.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"151.76\" y1=\"44\" x2=\"151.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"171.76\" y1=\"44\" x2=\"171.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"191.76\" y1=\"44\" x2=\"191.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"211.76\" y1=\"44\" x2=\"211.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"231.76\" y1=\"44\" x2=\"231.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"251.76\" y1=\"44\" x2=\"251.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"271.76\" y1=\"44\" x2=\"271.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"291.76\" y1=\"44\" x2=\"291.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"311.76\" y1=\"44\" x2=\"311.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"331.76\" y1=\"44\" x2=\"331.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"351.76\" y1=\"44\" x2=\"351.76\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"51.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"71.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"91.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"111.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"131.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"151.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"171.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"191.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"211.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"231.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"251.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"271.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"291.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"311.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"331.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"351.76\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"43.76\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"rice\" fill=\"#1f2937\">rice</text>\n<text class=\"cat-label\" x=\"43.76\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"roti\" fill=\"#1f2937\">roti</text>\n<text class=\"cat-label\" x=\"43.76\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"idli\" fill=\"#1f2937\">idli</text>\n<text class=\"cat-label\" x=\"43.76\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"dosa\" fill=\"#1f2937\">dosa</text>\n<rect class=\"bar\" data-cat=\"rice\" x=\"51.76\" y=\"51\" width=\"280\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"roti\" x=\"51.76\" y=\"89\" width=\"60\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"idli\" x=\"51.76\" y=\"127\" width=\"200\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"dosa\" x=\"51.76\" y=\"165\" width=\"140\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"51.76\" y1=\"44\" x2=\"51.76\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"51.76\" y1=\"196\" x2=\"351.76\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"201.76\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">lunches</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(24\\) lunches",
        "correct": false,
        "feedback": "Chose \\(24\\) lunches. Read the rice bar one square too high, \\(15\\) squares or \\(30\\) lunches; it ends at \\(14\\) squares, \\(28\\) lunches, and \\(28 − 6 = 22\\) lunches.",
        "misconceptionId": "G7-BARREAD:d16-A"
      },
      {
        "text": "\\(22\\) lunches",
        "correct": true,
        "feedback": "Correct. The rice bar is \\(14\\) squares of \\(2\\) lunches, so \\(28\\) lunches, and the roti bar is \\(6\\) lunches; \\(28 − 6 = 22\\) lunches."
      },
      {
        "text": "\\(11\\) lunches",
        "correct": false,
        "feedback": "Chose \\(11\\) lunches. Took the squares away, \\(14 − 3 = 11\\), and did not use the scale of \\(2\\) lunches to a square; \\(28 − 6 = 22\\) lunches.",
        "misconceptionId": "G7-BARREAD:d16-C"
      },
      {
        "text": "\\(34\\) lunches",
        "correct": false,
        "feedback": "Chose \\(34\\) lunches. Added the two bars, \\(28 + 6 = 34\\), instead of finding the difference; \\(28 − 6 = 22\\) lunches.",
        "misconceptionId": "G7-WRONGOP:d16-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:d16-A",
        "description": "Chose \\(24\\) lunches",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the rice bar one square too high, \\(15\\) squares or \\(30\\) lunches; it ends at \\(14\\) squares, \\(28\\) lunches, and \\(28 − 6 = 22\\) lunches.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d16-C",
        "description": "Chose \\(11\\) lunches",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the squares away, \\(14 − 3 = 11\\), and did not use the scale of \\(2\\) lunches to a square; \\(28 − 6 = 22\\) lunches.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-WRONGOP:d16-D",
        "description": "Chose \\(34\\) lunches",
        "rootCause": "Wrong Operation Substituted — Added the two bars, \\(28 + 6 = 34\\), instead of finding the difference; \\(28 − 6 = 22\\) lunches.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mode of the runs scored.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 221 322\" width=\"221\" height=\"322\" role=\"img\" aria-label=\"A horizontal bar chart titled “Runs scored”, showing runs for Ravi, Anil, Sana, Meena, Arjun and Kavya; one square is 10 runs and the axis is numbered every 10 from 0 to 70; values: Anil 40, Sana 60, Arjun 10, Kavya 50; the bar for Ravi is drawn 3 and a half squares long and the bar for Meena is drawn 3 and a half squares long, for their values to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Runs scored”, showing runs for Ravi, Anil, Sana, Meena, Arjun and Kavya; one square is 10 runs and the axis is numbered every 10 from 0 to 70; values: Anil 40, Sana 60, Arjun 10, Kavya 50; the bar for Ravi is drawn 3 and a half squares long and the bar for Meena is drawn 3 and a half squares long, for their values to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"221\" height=\"322\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"110.32\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs scored</text>\n<line class=\"grid\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"79.2\" y1=\"44\" x2=\"79.2\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"99.2\" y1=\"44\" x2=\"99.2\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"119.2\" y1=\"44\" x2=\"119.2\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"139.2\" y1=\"44\" x2=\"139.2\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"159.2\" y1=\"44\" x2=\"159.2\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"179.2\" y1=\"44\" x2=\"179.2\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"199.2\" y1=\"44\" x2=\"199.2\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"59.2\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"79.2\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"99.2\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"119.2\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"139.2\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"159.2\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"179.2\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"199.2\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Ravi\" fill=\"#1f2937\">Ravi</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Anil\" fill=\"#1f2937\">Anil</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Sana\" fill=\"#1f2937\">Sana</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Meena\" fill=\"#1f2937\">Meena</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"219\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Arjun\" fill=\"#1f2937\">Arjun</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"257\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Kavya\" fill=\"#1f2937\">Kavya</text>\n<rect class=\"bar\" data-cat=\"Ravi\" x=\"59.2\" y=\"51\" width=\"70\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Anil\" x=\"59.2\" y=\"89\" width=\"80\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sana\" x=\"59.2\" y=\"127\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Meena\" x=\"59.2\" y=\"165\" width=\"70\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Arjun\" x=\"59.2\" y=\"203\" width=\"20\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kavya\" x=\"59.2\" y=\"241\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"272\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"59.2\" y1=\"272\" x2=\"199.2\" y2=\"272\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"129.2\" y=\"306\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) runs",
        "correct": false,
        "feedback": "Chose \\(2\\) runs. Gave how many bars show \\(35\\) runs (\\(2\\) bars) and not the value; the mode is the value itself, \\(35\\) runs.",
        "misconceptionId": "G7-AVGTYPE:d17-A"
      },
      {
        "text": "\\(40\\) runs",
        "correct": false,
        "feedback": "Chose \\(40\\) runs. Gave a bar that stands alone; the mode is the value that appears most often, and \\(40\\) appears once while \\(35\\) appears twice.",
        "misconceptionId": "G7-BARREAD:d17-B"
      },
      {
        "text": "\\(60\\) runs",
        "correct": false,
        "feedback": "Chose \\(60\\) runs. Gave the tallest bar; the mode is the value that appears most often, and \\(60\\) appears once while \\(35\\) appears twice.",
        "misconceptionId": "G7-BARREAD:d17-C"
      },
      {
        "text": "\\(35\\) runs",
        "correct": true,
        "feedback": "Correct. The two bars drawn \\(3.5\\) squares high show \\(35\\) runs each and no other bar value repeats, so the mode is \\(35\\) runs."
      }
    ],
    "backward": "Mode, median, mean and range, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d17-A",
        "description": "Chose \\(2\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave how many bars show \\(35\\) runs (\\(2\\) bars) and not the value; the mode is the value itself, \\(35\\) runs.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-BARREAD:d17-B",
        "description": "Chose \\(40\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave a bar that stands alone; the mode is the value that appears most often, and \\(40\\) appears once while \\(35\\) appears twice.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:d17-C",
        "description": "Chose \\(60\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave the tallest bar; the mode is the value that appears most often, and \\(60\\) appears once while \\(35\\) appears twice.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the range of the plant heights. Stem-and-leaf: \\(0\\) | \\(5\\) \\(7\\) \\(9\\); \\(1\\) | \\(2\\) \\(6\\) \\(6\\); \\(2\\) | \\(1\\) \\(4\\) \\(8\\) Key: \\(1\\) | \\(2\\) means \\(12\\) cm",
    "options": [
      {
        "text": "\\(33\\) cm",
        "correct": false,
        "feedback": "Chose \\(33\\) cm. Added the greatest and smallest values, \\(28 + 5 = 33\\), instead of subtracting; the range is \\(28 − 5 = 23\\) cm.",
        "misconceptionId": "G7-OPSWAP:d18-A"
      },
      {
        "text": "\\(23\\) cm",
        "correct": true,
        "feedback": "Correct. The smallest value is \\(0\\) | \\(5\\), which is \\(5\\) cm, and the greatest is \\(2\\) | \\(8\\), which is \\(28\\) cm, so the range is \\(28 − 5 = 23\\) cm."
      },
      {
        "text": "\\(2\\) cm",
        "correct": false,
        "feedback": "Chose \\(2\\) cm. Took the range of the stems alone, \\(2 − 0 = 2\\), and ignored the leaves; the values at the ends are \\(5\\) cm and \\(28\\) cm, so the range is \\(28 − 5 = 23\\) cm.",
        "misconceptionId": "G7-AVGTYPE:d18-C"
      },
      {
        "text": "\\(28\\) cm",
        "correct": false,
        "feedback": "Chose \\(28\\) cm. Gave the greatest value as the range; the range is the greatest value minus the smallest, \\(28 − 5 = 23\\) cm.",
        "misconceptionId": "G7-AVGTYPE:d18-D"
      }
    ],
    "backward": "No Stage 7 source covers the range of a stem-and-leaf diagram; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OPSWAP:d18-A",
        "description": "Chose \\(33\\) cm",
        "rootCause": "Wrong Operation Substituted — Added the greatest and smallest values, \\(28 + 5 = 33\\), instead of subtracting; the range is \\(28 − 5 = 23\\) cm.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d18-C",
        "description": "Chose \\(2\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the range of the stems alone, \\(2 − 0 = 2\\), and ignored the leaves; the values at the ends are \\(5\\) cm and \\(28\\) cm, so the range is \\(28 − 5 = 23\\) cm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d18-D",
        "description": "Chose \\(28\\) cm",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the greatest value as the range; the range is the greatest value minus the smallest, \\(28 − 5 = 23\\) cm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "Which sample of the whole school is biased, and why?",
    "options": [
      {
        "text": "pupils from the cricket team: the team is not like the whole school",
        "correct": true,
        "feedback": "Correct. The cricket team is only one kind of pupil, so the sample leaves out most of the school and is biased."
      },
      {
        "text": "pupils drawn by lottery: every pupil has an equal chance",
        "correct": false,
        "feedback": "Chose pupils drawn by lottery: every pupil has an equal chance. A lottery is a random sample, which gives each pupil the same chance, so it is fair; the cricket team leaves others out.",
        "misconceptionId": "G7-SAMPLE:d19-B"
      },
      {
        "text": "every 10th name on the register: the names follow a fixed gap",
        "correct": false,
        "feedback": "Chose every 10th name on the register: the names follow a fixed gap. A fixed gap on a register favours no kind of pupil, so it is a fair systematic sample; the cricket team is the biased one.",
        "misconceptionId": "G7-SAMPLE:d19-C"
      },
      {
        "text": "some pupils from each year group: every year is included",
        "correct": false,
        "feedback": "Chose some pupils from each year group: every year is included. Taking some from every group is a stratified sample, which is fair because no year is left out; the cricket team is the biased one.",
        "misconceptionId": "G7-SAMPLE:d19-D"
      }
    ],
    "backward": "No Stage 7 source covers a biased sample; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:d19-B",
        "description": "Chose pupils drawn by lottery: every pupil has an equal chance",
        "rootCause": "Biased or Too-Small Sample Trusted — A lottery is a random sample, which gives each pupil the same chance, so it is fair; the cricket team leaves others out.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d19-C",
        "description": "Chose every 10th name on the register: the names follow a fixed gap",
        "rootCause": "Biased or Too-Small Sample Trusted — A fixed gap on a register favours no kind of pupil, so it is a fair systematic sample; the cricket team is the biased one.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:d19-D",
        "description": "Chose some pupils from each year group: every year is included",
        "rootCause": "Biased or Too-Small Sample Trusted — Taking some from every group is a stratified sample, which is fair because no year is left out; the cricket team is the biased one.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "How much greater is the median of Nalgonda than that of Medak?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 483 414\" width=\"483\" height=\"414\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Rainfall”, showing mm of rain for Week one, Week two, Week three, Week four, Week five and Week six, with two bars for each: Nalgonda and Medak; one square is 2 mm of rain and the axis is numbered every 2 from 0 to 28; Nalgonda: Week one 26, Week two 16, Week three 22, Week four 18, Week five 10, Week six 24; Medak: Week one 7, Week two 15, Week three 2, Week four 12, Week five 3, Week six 5.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Rainfall”, showing mm of rain for Week one, Week two, Week three, Week four, Week five and Week six, with two bars for each: Nalgonda and Medak; one square is 2 mm of rain and the axis is numbered every 2 from 0 to 28; Nalgonda: Week one 26, Week two 16, Week three 22, Week four 18, Week five 10, Week six 24; Medak: Week one 7, Week two 15, Week three 2, Week four 12, Week five 3, Week six 5.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"483\" height=\"414\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chb94a574a-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"241.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Rainfall</text>\n<rect class=\"swatch\" data-series=\"Nalgonda\" x=\"164.08\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"184.08\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Nalgonda\" fill=\"#1f2937\">Nalgonda</text>\n<rect class=\"swatch\" data-series=\"Medak\" x=\"261.6\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#chb94a574a-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"281.6\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Medak\" fill=\"#1f2937\">Medak</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"368\" x2=\"468.88\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"468.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"468.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"468.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"468.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"468.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"468.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"468.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"468.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"468.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"468.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"468.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"468.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"468.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"468.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">mm of rain</text>\n<text class=\"tick\" x=\"30.88\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week one\" fill=\"#1f2937\">Week</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week one\" fill=\"#1f2937\">one</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week two\" fill=\"#1f2937\">Week</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week two\" fill=\"#1f2937\">two</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week three\" fill=\"#1f2937\">Week</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week three\" fill=\"#1f2937\">three</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week four\" fill=\"#1f2937\">Week</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week four\" fill=\"#1f2937\">four</text>\n<text class=\"cat-label\" x=\"360.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week five\" fill=\"#1f2937\">Week</text>\n<text class=\"cat-label\" x=\"360.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week five\" fill=\"#1f2937\">five</text>\n<text class=\"cat-label\" x=\"432.88\" y=\"384\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week six\" fill=\"#1f2937\">Week</text>\n<text class=\"cat-label\" x=\"432.88\" y=\"398\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week six\" fill=\"#1f2937\">six</text>\n<rect class=\"bar\" data-cat=\"Week one\" data-series=\"Nalgonda\" x=\"48.88\" y=\"108\" width=\"24\" height=\"260\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week one\" data-series=\"Medak\" x=\"72.88\" y=\"298\" width=\"24\" height=\"70\" fill=\"url(#chb94a574a-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week two\" data-series=\"Nalgonda\" x=\"120.88\" y=\"208\" width=\"24\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week two\" data-series=\"Medak\" x=\"144.88\" y=\"218\" width=\"24\" height=\"150\" fill=\"url(#chb94a574a-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week three\" data-series=\"Nalgonda\" x=\"192.88\" y=\"148\" width=\"24\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week three\" data-series=\"Medak\" x=\"216.88\" y=\"348\" width=\"24\" height=\"20\" fill=\"url(#chb94a574a-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week four\" data-series=\"Nalgonda\" x=\"264.88\" y=\"188\" width=\"24\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week four\" data-series=\"Medak\" x=\"288.88\" y=\"248\" width=\"24\" height=\"120\" fill=\"url(#chb94a574a-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week five\" data-series=\"Nalgonda\" x=\"336.88\" y=\"268\" width=\"24\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week five\" data-series=\"Medak\" x=\"360.88\" y=\"338\" width=\"24\" height=\"30\" fill=\"url(#chb94a574a-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week six\" data-series=\"Nalgonda\" x=\"408.88\" y=\"128\" width=\"24\" height=\"240\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week six\" data-series=\"Medak\" x=\"432.88\" y=\"318\" width=\"24\" height=\"50\" fill=\"url(#chb94a574a-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"368\" x2=\"468.88\" y2=\"368\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"368\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(15\\) mm",
        "correct": false,
        "feedback": "Chose \\(15\\) mm. Took the larger of the two middle values for each place \\((22 − 7 = 15)\\); with six values the median is the mean of the two middle ones.",
        "misconceptionId": "G7-MEDIANORDER:d20-A"
      },
      {
        "text": "\\(3\\) mm",
        "correct": false,
        "feedback": "Chose \\(3\\) mm. Took the difference of the ranges \\((16 − 13 = 3)\\); the question asks for the medians.",
        "misconceptionId": "G7-WRONGQ:d20-B"
      },
      {
        "text": "\\(14\\) mm",
        "correct": true,
        "feedback": "Correct. In order Nalgonda is \\(10\\), \\(16\\), \\(18\\), \\(22\\), \\(24\\), \\(26\\) with median \\((18 + 22) ÷ 2 = 20\\) mm, and Medak is \\(2\\), \\(3\\), \\(5\\), \\(7\\), \\(12\\), \\(15\\) with median \\((5 + 7) ÷ 2 = 6\\) mm; \\(20 − 6 = 14\\) mm."
      },
      {
        "text": "\\(26\\) mm",
        "correct": false,
        "feedback": "Chose \\(26\\) mm. Added the two medians \\((20 + 6 = 26)\\) instead of taking one from the other.",
        "misconceptionId": "G7-AVGTYPE:d20-D"
      }
    ],
    "backward": "No Stage 7 source covers comparing two distributions; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEDIANORDER:d20-A",
        "description": "Chose \\(15\\) mm",
        "rootCause": "Median Taken Without Ordering the Data — Took the larger of the two middle values for each place \\((22 − 7 = 15)\\); with six values the median is the mean of the two middle ones.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-WRONGQ:d20-B",
        "description": "Chose \\(3\\) mm",
        "rootCause": "Wrong Value Reported — Took the difference of the ranges \\((16 − 13 = 3)\\); the question asks for the medians.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-AVGTYPE:d20-D",
        "description": "Chose \\(26\\) mm",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the two medians \\((20 + 6 = 26)\\) instead of taking one from the other.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "Pupils chose a sport. How many girls chose cricket? Table: Boys — cricket \\(12\\), kabaddi \\(9\\), total \\(21\\); Girls — cricket ☐, kabaddi \\(14\\); total — cricket \\(28\\), kabaddi \\(23\\), total \\(51\\)",
    "options": [
      {
        "text": "\\(28\\) girls",
        "correct": false,
        "feedback": "Chose \\(28\\) girls. Gave the cricket column total, which counts the boys who chose cricket as well. Take the boys' \\(12\\) away: \\(28 − 12 = 16\\) girls.",
        "misconceptionId": "G7-TWOWAY:d21-A"
      },
      {
        "text": "\\(30\\) girls",
        "correct": false,
        "feedback": "Chose \\(30\\) girls. Took the boys' total from the grand total, \\(51 − 21 = 30\\), which is all the girls. Take away the girls who chose kabaddi: \\(30 − 14 = 16\\) girls.",
        "misconceptionId": "G7-OTHER:d21-B"
      },
      {
        "text": "\\(19\\) girls",
        "correct": false,
        "feedback": "Chose \\(19\\) girls. Took the boys' kabaddi cell from the cricket column total, \\(28 − 9 = 19\\), mixing the two columns. The boys who chose cricket are \\(12\\), so \\(28 − 12 = 16\\) girls.",
        "misconceptionId": "G7-TWOWAY:d21-C"
      },
      {
        "text": "\\(16\\) girls",
        "correct": true,
        "feedback": "Correct. The cricket column total is \\(28\\) and the boys' share of it is \\(12\\), so the girls are \\(28 − 12 = 16\\) girls."
      }
    ],
    "backward": "No Stage 7 source covers a missing cell of a two-way table; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:d21-A",
        "description": "Chose \\(28\\) girls",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Gave the cricket column total, which counts the boys who chose cricket as well.",
        "remediation": "Take the boys' \\(12\\) away: \\(28 − 12 = 16\\) girls."
      },
      {
        "misconceptionId": "G7-OTHER:d21-B",
        "description": "Chose \\(30\\) girls",
        "rootCause": "Not Yet Grouped (Grade 7) — Took the boys' total from the grand total, \\(51 − 21 = 30\\), which is all the girls.",
        "remediation": "Take away the girls who chose kabaddi: \\(30 − 14 = 16\\) girls."
      },
      {
        "misconceptionId": "G7-TWOWAY:d21-C",
        "description": "Chose \\(19\\) girls",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took the boys' kabaddi cell from the cricket column total, \\(28 − 9 = 19\\), mixing the two columns.",
        "remediation": "The boys who chose cricket are \\(12\\), so \\(28 − 12 = 16\\) girls."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "\\(20\\) pupils chose cycle. Find the angle of the cycle sector.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 305 321\" width=\"305\" height=\"321\" role=\"img\" aria-label=\"A pie chart titled “How we come to school” of 45 pupils, with sectors for walk, bus, cycle and auto, drawn clockwise from the top in that order; angles: walk 96°, bus 72°, auto 32°; the sector for cycle is labelled with its name only, for its angle to be read or worked out.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “How we come to school” of 45 pupils, with sectors for walk, bus, cycle and auto, drawn clockwise from the top in that order; angles: walk 96°, bus 72°, auto 32°; the sector for cycle is labelled with its name only, for its angle to be read or worked out.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"305\" height=\"321\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chab90bd8b-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chab90bd8b-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"152.49\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">How we come to school</text>\n<text class=\"of\" x=\"152.49\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">45 pupils in all</text>\n<path class=\"sector\" data-cat=\"walk\" d=\"M 167.56 194.4 L 167.56 84.4 A 110 110 0 0 1 276.96 205.9 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"bus\" d=\"M 167.56 194.4 L 276.96 205.9 A 110 110 0 0 1 190.43 302 Z\" fill=\"url(#chab90bd8b-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"cycle\" d=\"M 167.56 194.4 L 190.43 302 A 110 110 0 0 1 109.27 101.12 Z\" fill=\"url(#chab90bd8b-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"auto\" d=\"M 167.56 194.4 L 109.27 101.12 A 110 110 0 0 1 167.56 84.4 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"256.74\" y=\"110.11\" font-size=\"13\" text-anchor=\"start\" data-cat=\"walk\" fill=\"#1f2937\">walk</text>\n<text class=\"angle\" x=\"218.24\" y=\"153.27\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"walk\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">96°</text>\n<text class=\"cat-label\" x=\"256.74\" y=\"288.7\" font-size=\"13\" text-anchor=\"start\" data-cat=\"bus\" fill=\"#1f2937\">bus</text>\n<text class=\"angle\" x=\"218.24\" y=\"244.54\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"bus\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">72°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"253.35\" font-size=\"13\" text-anchor=\"end\" data-cat=\"cycle\" fill=\"#1f2937\">cycle</text>\n<text class=\"cat-label\" x=\"134.49\" y=\"75.05\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"auto\" fill=\"#1f2937\">auto</text>\n<text class=\"angle\" x=\"145.73\" y=\"122.77\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"auto\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">32°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(200\\)°",
        "correct": false,
        "feedback": "Chose \\(200\\)°. Found the angle of the other pupils, \\(360 − 160 = 200\\)°; the cycle sector is \\(20 ÷ 45 × 360 = 160\\)°.",
        "misconceptionId": "G7-PIEANGLE:d22-A"
      },
      {
        "text": "\\(20\\)°",
        "correct": false,
        "feedback": "Chose \\(20\\)°. Gave the count of pupils as the angle; the angle is \\(20 ÷ 45 × 360 = 160\\)°.",
        "misconceptionId": "G7-PIEANGLE:d22-B"
      },
      {
        "text": "\\(160\\)°",
        "correct": true,
        "feedback": "Correct. Cycle is \\(20\\) of the \\(45\\) pupils, so its angle is \\(20 ÷ 45 × 360 = 160\\)°."
      },
      {
        "text": "\\(8\\)°",
        "correct": false,
        "feedback": "Chose \\(8\\)°. Found the angle for one pupil, \\(360 ÷ 45 = 8\\), and stopped; cycle has \\(20\\) pupils, and \\(20 × 8 = 160\\)°.",
        "misconceptionId": "G7-PIEANGLE:d22-D"
      }
    ],
    "backward": "Tally and frequency tables, bar charts, double bar charts and pie charts, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:d22-A",
        "description": "Chose \\(200\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the angle of the other pupils, \\(360 − 160 = 200\\)°; the cycle sector is \\(20 ÷ 45 × 360 = 160\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d22-B",
        "description": "Chose \\(20\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Gave the count of pupils as the angle; the angle is \\(20 ÷ 45 × 360 = 160\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:d22-D",
        "description": "Chose \\(8\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Found the angle for one pupil, \\(360 ÷ 45 = 8\\), and stopped; cycle has \\(20\\) pupils, and \\(20 × 8 = 160\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median of the books read.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 403 236\" width=\"403\" height=\"236\" role=\"img\" aria-label=\"A vertical bar chart titled “Books read”, showing books for Asha, Bala, Chitra, Dev, Esha and Farid; one square is 10 books and the axis is numbered every 10 from 0 to 70; values: Asha 20, Bala 40, Chitra 30, Dev 60, Esha 50, Farid 20.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Books read”, showing books for Asha, Bala, Chitra, Dev, Esha and Farid; one square is 10 books and the axis is numbered every 10 from 0 to 70; values: Asha 20, Bala 40, Chitra 30, Dev 60, Esha 50, Farid 20.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"403\" height=\"236\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"201.36\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Books read</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"388.72\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"388.72\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"388.72\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"388.72\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"388.72\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"388.72\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"388.72\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"388.72\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">books</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"66.2\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Asha\" fill=\"#1f2937\">Asha</text>\n<text class=\"cat-label\" x=\"124.84\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Bala\" fill=\"#1f2937\">Bala</text>\n<text class=\"cat-label\" x=\"183.48\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Chitra\" fill=\"#1f2937\">Chitra</text>\n<text class=\"cat-label\" x=\"242.12\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Dev\" fill=\"#1f2937\">Dev</text>\n<text class=\"cat-label\" x=\"300.76\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Esha\" fill=\"#1f2937\">Esha</text>\n<text class=\"cat-label\" x=\"359.4\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Farid\" fill=\"#1f2937\">Farid</text>\n<rect class=\"bar\" data-cat=\"Asha\" x=\"50.2\" y=\"164\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Bala\" x=\"108.84\" y=\"124\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Chitra\" x=\"167.48\" y=\"144\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Dev\" x=\"226.12\" y=\"84\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Esha\" x=\"284.76\" y=\"104\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Farid\" x=\"343.4\" y=\"164\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"204\" x2=\"388.72\" y2=\"204\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"204\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(35\\) books",
        "correct": true,
        "feedback": "Correct. Sorted, the values are \\(20\\), \\(20\\), \\(30\\), \\(40\\), \\(50\\), \\(60\\); the middle two are \\(30\\) and \\(40\\), so the median is \\((30 + 40) ÷ 2 = 35\\) books."
      },
      {
        "text": "\\(45\\) books",
        "correct": false,
        "feedback": "Chose \\(45\\) books. Took the 3rd and 4th bars as drawn (\\(30\\) and \\(60\\)) without sorting; sorted, the middle two are \\(30\\) and \\(40\\), so the median is \\(35\\) books.",
        "misconceptionId": "G7-AVGTYPE:d23-B"
      },
      {
        "text": "\\(40\\) books",
        "correct": false,
        "feedback": "Chose \\(40\\) books. Took the larger of the two middle values of the sorted list; the median is halfway between \\(30\\) and \\(40\\), \\(35\\) books.",
        "misconceptionId": "G7-MEDIANORDER:d23-C"
      },
      {
        "text": "\\(30\\) books",
        "correct": false,
        "feedback": "Chose \\(30\\) books. Took the smaller of the two middle values of the sorted list; the median is halfway between \\(30\\) and \\(40\\), \\(35\\) books.",
        "misconceptionId": "G7-MEDIANORDER:d23-D"
      }
    ],
    "backward": "Mode, median, mean and range, from Stage 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:d23-B",
        "description": "Chose \\(45\\) books",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the 3rd and 4th bars as drawn (\\(30\\) and \\(60\\)) without sorting; sorted, the middle two are \\(30\\) and \\(40\\), so the median is \\(35\\) books.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:d23-C",
        "description": "Chose \\(40\\) books",
        "rootCause": "Median Taken Without Ordering the Data — Took the larger of the two middle values of the sorted list; the median is halfway between \\(30\\) and \\(40\\), \\(35\\) books.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:d23-D",
        "description": "Chose \\(30\\) books",
        "rootCause": "Median Taken Without Ordering the Data — Took the smaller of the two middle values of the sorted list; the median is halfway between \\(30\\) and \\(40\\), \\(35\\) books.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Between which two neighbouring days did the pond's depth rise most?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 289 316\" width=\"289\" height=\"316\" role=\"img\" aria-label=\"A pond depth graph drawn on a coordinate grid with d from 0 to 6 and c from 0 to 40; one square across is 1 day and one square up is 5 cm; a graph is drawn in straight sections through (0, 10), (1, 15), (2, 30), (3, 35), (4, 15), (5, 20), (6, 25).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pond depth graph drawn on a coordinate grid with d from 0 to 6 and c from 0 to 40; one square across is 1 day and one square up is 5 cm; a graph is drawn in straight sections through (0, 10), (1, 15), (2, 30), (3, 35), (4, 15), (5, 20), (6, 25).</title>\n<text class=\"caption\" x=\"144.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">pond depth graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"282\" x2=\"214\" y2=\"282\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,282 211,277 211,287\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"292\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"302\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">c (cm)</text>\n<text class=\"xt\" x=\"62\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"297\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,226 62,198 90,114 118,86 146,198 174,170 202,142\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "from day three to day four",
        "correct": false,
        "feedback": "Chose from day three to day four. Picked the section with the biggest change, but that change is a fall, from \\(35\\) cm to \\(15\\) cm; the question asks for the greatest rise.",
        "misconceptionId": "G7-WRONGQ:d24-A"
      },
      {
        "text": "from day one to day two",
        "correct": true,
        "feedback": "Correct. The rises are \\(5\\) cm, \\(15\\) cm and \\(5\\) cm, then a fall, then \\(5\\) cm and \\(5\\) cm; the greatest rise is \\(15\\) cm, from \\(15\\) cm to \\(30\\) cm, from day one to day two."
      },
      {
        "text": "from day zero to day one",
        "correct": false,
        "feedback": "Chose from day zero to day one. Took the first section; it rises only \\(5\\) cm, from \\(10\\) cm to \\(15\\) cm, while another section rises more.",
        "misconceptionId": "G7-LINEREAD:d24-C"
      },
      {
        "text": "from day two to day three",
        "correct": false,
        "feedback": "Chose from day two to day three. Took the section that ends at the highest corner, but that section rises only \\(5\\) cm, from \\(30\\) cm to \\(35\\) cm; the greatest rise is on an earlier section.",
        "misconceptionId": "G7-LINEREAD:d24-D"
      }
    ],
    "backward": "No Stage 7 source covers the greatest rise on a line graph; new at Stage 8.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:d24-A",
        "description": "Chose from day three to day four",
        "rootCause": "Wrong Value Reported — Picked the section with the biggest change, but that change is a fall, from \\(35\\) cm to \\(15\\) cm; the question asks for the greatest rise.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-LINEREAD:d24-C",
        "description": "Chose from day zero to day one",
        "rootCause": "Line Graph Point or Change Misread — Took the first section; it rises only \\(5\\) cm, from \\(10\\) cm to \\(15\\) cm, while another section rises more.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-LINEREAD:d24-D",
        "description": "Chose from day two to day three",
        "rootCause": "Line Graph Point or Change Misread — Took the section that ends at the highest corner, but that section rises only \\(5\\) cm, from \\(30\\) cm to \\(35\\) cm; the greatest rise is on an earlier section.",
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
    "question": "Which sample of a village is biased, and why?",
    "options": [
      {
        "text": "\\(20\\) villagers drawn by lottery from the village register of every villager: a small sample, but each villager has an equal chance",
        "correct": false,
        "feedback": "Chose \\(20\\) villagers drawn by lottery from the village register of every villager: a small sample, but each villager has an equal chance. A small sample is less steady, but a draw gives every villager the same chance, so it is not biased; the bus stop at noon leaves out people who stay home.",
        "misconceptionId": "G7-SAMPLE:r1-A"
      },
      {
        "text": "people met at the bus stop at noon: it leaves out those who stay home",
        "correct": true,
        "feedback": "Correct. People met at the bus stop at noon are only those who are out, so the sample leaves out the rest of the village and is biased."
      },
      {
        "text": "a few people from each ward: every ward is included",
        "correct": false,
        "feedback": "Chose a few people from each ward: every ward is included. A share from every ward covers the whole village, so it is fair; the bus stop at noon is the biased one.",
        "misconceptionId": "G7-SAMPLE:r1-C"
      },
      {
        "text": "every family in the village is asked in turn: nobody is left out",
        "correct": false,
        "feedback": "Chose every family in the village is asked in turn: nobody is left out. Asking every family leaves nobody out, so it cannot favour one kind of person and is not biased; the bus stop at noon is the biased one.",
        "misconceptionId": "G7-SAMPLE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for spotting a biased sample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:r1-A",
        "description": "Chose \\(20\\) villagers drawn by lottery from the village register of every villager: a small sample, but each villager has an equal chance",
        "rootCause": "Biased or Too-Small Sample Trusted — A small sample is less steady, but a draw gives every villager the same chance, so it is not biased; the bus stop at noon leaves out people who stay home.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:r1-C",
        "description": "Chose a few people from each ward: every ward is included",
        "rootCause": "Biased or Too-Small Sample Trusted — A share from every ward covers the whole village, so it is fair; the bus stop at noon is the biased one.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-SAMPLE:r1-D",
        "description": "Chose every family in the village is asked in turn: nobody is left out",
        "rootCause": "Biased or Too-Small Sample Trusted — Asking every family leaves nobody out, so it cannot favour one kind of person and is not biased; the bus stop at noon is the biased one.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Find the difference between the medians of Anil and Ravi.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 483 420\" width=\"483\" height=\"420\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Runs each day”, showing runs for Mon, Tue, Wed, Thu, Fri and Sat, with two bars for each: Anil and Ravi; one square is 2 runs and the axis is numbered every 2 from 0 to 30; Anil: Mon 26, Tue 20, Wed 28, Thu 22, Fri 18, Sat 24; Ravi: Mon 8, Tue 1, Wed 6, Thu 0, Fri 9, Sat 2.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Runs each day”, showing runs for Mon, Tue, Wed, Thu, Fri and Sat, with two bars for each: Anil and Ravi; one square is 2 runs and the axis is numbered every 2 from 0 to 30; Anil: Mon 26, Tue 20, Wed 28, Thu 22, Fri 18, Sat 24; Ravi: Mon 8, Tue 1, Wed 6, Thu 0, Fri 9, Sat 2.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"483\" height=\"420\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch37524761-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"241.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs each day</text>\n<rect class=\"swatch\" data-series=\"Anil\" x=\"182.68\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"202.68\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Anil\" fill=\"#1f2937\">Anil</text>\n<rect class=\"swatch\" data-series=\"Ravi\" x=\"250.44\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch37524761-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"270.44\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Ravi\" fill=\"#1f2937\">Ravi</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"388\" x2=\"468.88\" y2=\"388\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"368\" x2=\"468.88\" y2=\"368\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"348\" x2=\"468.88\" y2=\"348\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"328\" x2=\"468.88\" y2=\"328\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"308\" x2=\"468.88\" y2=\"308\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"468.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"468.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"468.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"468.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"468.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"468.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"468.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"468.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"468.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"468.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"468.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n<text class=\"tick\" x=\"30.88\" y=\"392\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"372\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"352\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"332\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"312\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">28</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Mon\" fill=\"#1f2937\">Mon</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Tue\" fill=\"#1f2937\">Tue</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Wed\" fill=\"#1f2937\">Wed</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Thu\" fill=\"#1f2937\">Thu</text>\n<text class=\"cat-label\" x=\"360.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Fri\" fill=\"#1f2937\">Fri</text>\n<text class=\"cat-label\" x=\"432.88\" y=\"404\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Sat\" fill=\"#1f2937\">Sat</text>\n<rect class=\"bar\" data-cat=\"Mon\" data-series=\"Anil\" x=\"48.88\" y=\"128\" width=\"24\" height=\"260\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Mon\" data-series=\"Ravi\" x=\"72.88\" y=\"308\" width=\"24\" height=\"80\" fill=\"url(#ch37524761-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tue\" data-series=\"Anil\" x=\"120.88\" y=\"188\" width=\"24\" height=\"200\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tue\" data-series=\"Ravi\" x=\"144.88\" y=\"378\" width=\"24\" height=\"10\" fill=\"url(#ch37524761-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wed\" data-series=\"Anil\" x=\"192.88\" y=\"108\" width=\"24\" height=\"280\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wed\" data-series=\"Ravi\" x=\"216.88\" y=\"328\" width=\"24\" height=\"60\" fill=\"url(#ch37524761-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thu\" data-series=\"Anil\" x=\"264.88\" y=\"168\" width=\"24\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thu\" data-series=\"Ravi\" x=\"288.88\" y=\"388\" width=\"24\" height=\"0\" fill=\"url(#ch37524761-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Fri\" data-series=\"Anil\" x=\"336.88\" y=\"208\" width=\"24\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Fri\" data-series=\"Ravi\" x=\"360.88\" y=\"298\" width=\"24\" height=\"90\" fill=\"url(#ch37524761-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sat\" data-series=\"Anil\" x=\"408.88\" y=\"148\" width=\"24\" height=\"240\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sat\" data-series=\"Ravi\" x=\"432.88\" y=\"368\" width=\"24\" height=\"20\" fill=\"url(#ch37524761-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"388\" x2=\"468.88\" y2=\"388\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"388\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(22\\) runs",
        "correct": false,
        "feedback": "Chose \\(22\\) runs. Took the two middle bars as they are printed, not in order (the median of \\(28\\), \\(22\\) is \\(25\\) and of \\(6\\), \\(0\\) is \\(3\\), so \\(25 − 3 = 22\\)); the bars must be put in order first.",
        "misconceptionId": "G7-AVGTYPE:r2-A"
      },
      {
        "text": "\\(18\\) runs",
        "correct": false,
        "feedback": "Chose \\(18\\) runs. Took the smallest bar of each as the median \\((18 − 0 = 18)\\); the median is the middle of the bars in order, not the smallest.",
        "misconceptionId": "G7-BARREAD:r2-B"
      },
      {
        "text": "\\(20\\) runs",
        "correct": false,
        "feedback": "Chose \\(20\\) runs. Used only the first three bars of each \\((26 − 6 = 20)\\); the median needs every bar, in order.",
        "misconceptionId": "G7-BARREAD:r2-C"
      },
      {
        "text": "\\(19\\) runs",
        "correct": true,
        "feedback": "Correct. In order Anil is \\(18\\), \\(20\\), \\(22\\), \\(24\\), \\(26\\), \\(28\\) with median \\((22 + 24) ÷ 2 = 23\\) runs, and Ravi is \\(0\\), \\(1\\), \\(2\\), \\(6\\), \\(8\\), \\(9\\) with median \\((2 + 6) ÷ 2 = 4\\) runs; \\(23 − 4 = 19\\) runs."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two distributions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-AVGTYPE:r2-A",
        "description": "Chose \\(22\\) runs",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the two middle bars as they are printed, not in order (the median of \\(28\\), \\(22\\) is \\(25\\) and of \\(6\\), \\(0\\) is \\(3\\), so \\(25 − 3 = 22\\)); the bars must be put in order first.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-BARREAD:r2-B",
        "description": "Chose \\(18\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the smallest bar of each as the median \\((18 − 0 = 18)\\); the median is the middle of the bars in order, not the smallest.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-BARREAD:r2-C",
        "description": "Chose \\(20\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Used only the first three bars of each \\((26 − 6 = 20)\\); the median needs every bar, in order.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "The library has these books. How many poetry books are hardback? Table: Fiction — hardback \\(14\\), paperback \\(11\\), total \\(25\\); Poetry — hardback ☐, paperback \\(7\\); total — hardback \\(30\\), paperback \\(18\\), total \\(48\\)",
    "options": [
      {
        "text": "\\(44\\) books",
        "correct": false,
        "feedback": "Chose \\(44\\) books. Added the hardback column total and the fiction hardback cell, \\(30 + 14 = 44\\). The fiction books are already inside \\(30\\), so subtract: \\(30 − 14 = 16\\) books.",
        "misconceptionId": "G7-TWOWAY:r3-A"
      },
      {
        "text": "\\(11\\) books",
        "correct": false,
        "feedback": "Chose \\(11\\) books. Found the fiction paperbacks, \\(18 − 7 = 11\\), which is the other row. The question asks for the poetry hardbacks: \\(30 − 14 = 16\\) books.",
        "misconceptionId": "G7-TWOWAY:r3-B"
      },
      {
        "text": "\\(16\\) books",
        "correct": true,
        "feedback": "Correct. The hardback column total is \\(30\\) and fiction holds \\(14\\) of it, so poetry hardback is \\(30 − 14 = 16\\) books."
      },
      {
        "text": "\\(15\\) books",
        "correct": false,
        "feedback": "Chose \\(15\\) books. Halved the hardback column total, \\(30 ÷ 2 = 15\\), as if each row held the same number. The fiction hardbacks are \\(14\\), so poetry hardback is \\(30 − 14 = 16\\) books.",
        "misconceptionId": "G7-TWOWAY:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing cell of a two-way table from its totals.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-TWOWAY:r3-A",
        "description": "Chose \\(44\\) books",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added the hardback column total and the fiction hardback cell, \\(30 + 14 = 44\\).",
        "remediation": "The fiction books are already inside \\(30\\), so subtract: \\(30 − 14 = 16\\) books."
      },
      {
        "misconceptionId": "G7-TWOWAY:r3-B",
        "description": "Chose \\(11\\) books",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Found the fiction paperbacks, \\(18 − 7 = 11\\), which is the other row.",
        "remediation": "The question asks for the poetry hardbacks: \\(30 − 14 = 16\\) books."
      },
      {
        "misconceptionId": "G7-TWOWAY:r3-D",
        "description": "Chose \\(15\\) books",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Halved the hardback column total, \\(30 ÷ 2 = 15\\), as if each row held the same number.",
        "remediation": "The fiction hardbacks are \\(14\\), so poetry hardback is \\(30 − 14 = 16\\) books."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "\\(8\\) pupils chose chess. Find the angle of the chess sector.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 362 341\" width=\"362\" height=\"341\" role=\"img\" aria-label=\"A pie chart titled “Sports we play” of 36 pupils, with sectors for cricket, kabaddi, chess and carrom, drawn clockwise from the top in that order; angles: cricket 140°, kabaddi 90°, carrom 50°; the sector for chess is labelled with its name only, for its angle to be read or worked out.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Sports we play” of 36 pupils, with sectors for cricket, kabaddi, chess and carrom, drawn clockwise from the top in that order; angles: cricket 140°, kabaddi 90°, carrom 50°; the sector for chess is labelled with its name only, for its angle to be read or worked out.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"362\" height=\"341\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch92a122cd-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch92a122cd-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"180.74\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Sports we play</text>\n<text class=\"of\" x=\"180.74\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">36 pupils in all</text>\n<path class=\"sector\" data-cat=\"cricket\" d=\"M 176.3 187.81 L 176.3 77.81 A 110 110 0 0 1 247.01 272.07 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"kabaddi\" d=\"M 176.3 187.81 L 247.01 272.07 A 110 110 0 0 1 92.04 258.51 Z\" fill=\"url(#ch92a122cd-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"chess\" d=\"M 176.3 187.81 L 92.04 258.51 A 110 110 0 0 1 92.04 117.1 Z\" fill=\"url(#ch92a122cd-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"carrom\" d=\"M 176.3 187.81 L 92.04 117.1 A 110 110 0 0 1 176.3 77.81 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"289.06\" y=\"142.76\" font-size=\"13\" text-anchor=\"start\" data-cat=\"cricket\" fill=\"#1f2937\">cricket</text>\n<text class=\"angle\" x=\"240.39\" y=\"168.98\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"cricket\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">140°</text>\n<text class=\"cat-label\" x=\"165.84\" y=\"321.35\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"kabaddi\" fill=\"#1f2937\">kabaddi</text>\n<text class=\"angle\" x=\"170.36\" y=\"260.25\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"kabaddi\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"191.81\" font-size=\"13\" text-anchor=\"end\" data-cat=\"chess\" fill=\"#1f2937\">chess</text>\n<text class=\"cat-label\" x=\"125.59\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"carrom\" fill=\"#1f2937\">carrom</text>\n<text class=\"angle\" x=\"147.48\" y=\"130.5\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"carrom\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">50°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(80\\)°",
        "correct": true,
        "feedback": "Correct. Chess is \\(8\\) of the \\(36\\) pupils, so its angle is \\(8 ÷ 36 × 360 = 80\\)°; the other three sectors add to \\(140 + 90 + 50 = 280\\), and \\(360 − 280 = 80\\)°."
      },
      {
        "text": "\\(8\\)°",
        "correct": false,
        "feedback": "Chose \\(8\\)°. Gave the count of pupils as the angle; the angle is \\(8 ÷ 36 × 360 = 80\\)°.",
        "misconceptionId": "G7-PIEANGLE:r4-B"
      },
      {
        "text": "\\(90\\)°",
        "correct": false,
        "feedback": "Chose \\(90\\)°. Read the kabaddi sector, which is drawn beside it; the chess angle is \\(8 ÷ 36 × 360 = 80\\)°.",
        "misconceptionId": "G7-PIEANGLE:r4-C"
      },
      {
        "text": "\\(130\\)°",
        "correct": false,
        "feedback": "Chose \\(130\\)°. Took only the cricket and kabaddi angles from \\(360\\), \\(360 − 140 − 90 = 130\\)°, and forgot the carrom sector, \\(50\\)°; the chess angle is \\(360 − 140 − 90 − 50 = 80\\)°.",
        "misconceptionId": "G7-PIEANGLE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the angle of a sector from its count and the pie total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PIEANGLE:r4-B",
        "description": "Chose \\(8\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Gave the count of pupils as the angle; the angle is \\(8 ÷ 36 × 360 = 80\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:r4-C",
        "description": "Chose \\(90\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Read the kabaddi sector, which is drawn beside it; the chess angle is \\(8 ÷ 36 × 360 = 80\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G7-PIEANGLE:r4-D",
        "description": "Chose \\(130\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Took only the cricket and kabaddi angles from \\(360\\), \\(360 − 140 − 90 = 130\\)°, and forgot the carrom sector, \\(50\\)°; the chess angle is \\(360 − 140 − 90 − 50 = 80\\)°.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median of the kilograms sold.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 206 322\" width=\"206\" height=\"322\" role=\"img\" aria-label=\"A horizontal bar chart titled “Rice sold”, showing kg for Mon, Tue, Wed, Thu, Fri and Sat; one square is 10 kg and the axis is numbered every 10 from 0 to 70; values: Mon 15, Tue 55, Wed 20, Thu 50, Fri 10, Sat 30.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Rice sold”, showing kg for Mon, Tue, Wed, Thu, Fri and Sat; one square is 10 kg and the axis is numbered every 10 from 0 to 70; values: Mon 15, Tue 55, Wed 20, Thu 50, Fri 10, Sat 30.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"206\" height=\"322\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"102.88\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Rice sold</text>\n<line class=\"grid\" x1=\"44.32\" y1=\"44\" x2=\"44.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"64.32\" y1=\"44\" x2=\"64.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"84.32\" y1=\"44\" x2=\"84.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"104.32\" y1=\"44\" x2=\"104.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"124.32\" y1=\"44\" x2=\"124.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"144.32\" y1=\"44\" x2=\"144.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"164.32\" y1=\"44\" x2=\"164.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"184.32\" y1=\"44\" x2=\"184.32\" y2=\"272\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"44.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"64.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"84.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"104.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"124.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"144.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"164.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"184.32\" y=\"288\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Mon\" fill=\"#1f2937\">Mon</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Tue\" fill=\"#1f2937\">Tue</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Wed\" fill=\"#1f2937\">Wed</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Thu\" fill=\"#1f2937\">Thu</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"219\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Fri\" fill=\"#1f2937\">Fri</text>\n<text class=\"cat-label\" x=\"36.32\" y=\"257\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Sat\" fill=\"#1f2937\">Sat</text>\n<rect class=\"bar\" data-cat=\"Mon\" x=\"44.32\" y=\"51\" width=\"30\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tue\" x=\"44.32\" y=\"89\" width=\"110\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wed\" x=\"44.32\" y=\"127\" width=\"40\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thu\" x=\"44.32\" y=\"165\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Fri\" x=\"44.32\" y=\"203\" width=\"20\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sat\" x=\"44.32\" y=\"241\" width=\"60\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"44.32\" y1=\"44\" x2=\"44.32\" y2=\"272\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"44.32\" y1=\"272\" x2=\"184.32\" y2=\"272\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"114.32\" y=\"306\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">kg</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(30\\) kg",
        "correct": false,
        "feedback": "Chose \\(30\\) kg. Found the mean (\\(10 + 15 + 20 + 30 + 50 + 55 = 180\\), then \\(180 ÷ 6 = 30\\)); the median is halfway between the middle two values, \\(20\\) and \\(30\\), \\(25\\) kg.",
        "misconceptionId": "G7-MEDIANORDER:r5-A"
      },
      {
        "text": "\\(25\\) kg",
        "correct": true,
        "feedback": "Correct. Sorted, the values are \\(10\\), \\(15\\), \\(20\\), \\(30\\), \\(50\\), \\(55\\); the middle two are \\(20\\) and \\(30\\), so the median is \\((20 + 30) ÷ 2 = 25\\) kg."
      },
      {
        "text": "\\(35\\) kg",
        "correct": false,
        "feedback": "Chose \\(35\\) kg. Took the 3rd and 4th bars as drawn (\\(20\\) and \\(50\\)) without sorting; sorted, the middle two are \\(20\\) and \\(30\\), so the median is \\(25\\) kg.",
        "misconceptionId": "G7-AVGTYPE:r5-C"
      },
      {
        "text": "\\(45\\) kg",
        "correct": false,
        "feedback": "Chose \\(45\\) kg. Found the range \\((55 − 10 = 45)\\); the median is halfway between the middle two sorted values, \\(20\\) and \\(30\\), \\(25\\) kg.",
        "misconceptionId": "G7-MEDIANORDER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the median of a bar chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEDIANORDER:r5-A",
        "description": "Chose \\(30\\) kg",
        "rootCause": "Median Taken Without Ordering the Data — Found the mean (\\(10 + 15 + 20 + 30 + 50 + 55 = 180\\), then \\(180 ÷ 6 = 30\\)); the median is halfway between the middle two values, \\(20\\) and \\(30\\), \\(25\\) kg.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r5-C",
        "description": "Chose \\(35\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Took the 3rd and 4th bars as drawn (\\(20\\) and \\(50\\)) without sorting; sorted, the middle two are \\(20\\) and \\(30\\), so the median is \\(25\\) kg.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:r5-D",
        "description": "Chose \\(45\\) kg",
        "rootCause": "Median Taken Without Ordering the Data — Found the range \\((55 − 10 = 45)\\); the median is halfway between the middle two sorted values, \\(20\\) and \\(30\\), \\(25\\) kg.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Between which two neighbouring hours did the cyclist's distance rise most?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 316\" width=\"298\" height=\"316\" role=\"img\" aria-label=\"A cyclist distance graph drawn on a coordinate grid with t from 0 to 6 and s from 0 to 80; one square across is 1 hour and one square up is 10 km; a graph is drawn in straight sections through (0, 10), (1, 20), (2, 60), (3, 70), (4, 20), (5, 30), (6, 60).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A cyclist distance graph drawn on a coordinate grid with t from 0 to 6 and s from 0 to 80; one square across is 1 hour and one square up is 10 km; a graph is drawn in straight sections through (0, 10), (1, 20), (2, 60), (3, 70), (4, 20), (5, 30), (6, 60).</title>\n<text class=\"caption\" x=\"149.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">cyclist distance graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"282\" x2=\"214\" y2=\"282\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,282 211,277 211,287\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"292\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"302\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">s (km)</text>\n<text class=\"xt\" x=\"62\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"origin\" x=\"29\" y=\"297\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,254 62,226 90,114 118,86 146,226 174,198 202,114\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"254\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "from hour one to hour two",
        "correct": true,
        "feedback": "Correct. The rises are \\(10\\) km, \\(40\\) km and \\(10\\) km, then a fall of \\(50\\) km, then \\(10\\) km and \\(30\\) km; the greatest rise is \\(40\\) km, from \\(20\\) km to \\(60\\) km, from hour one to hour two."
      },
      {
        "text": "from hour one to hour three",
        "correct": false,
        "feedback": "Chose from hour one to hour three. Joined two sections into one climb, from \\(20\\) km to \\(70\\) km; the question asks for neighbouring hours, so one section, and the biggest rise on one section is \\(40\\) km.",
        "misconceptionId": "G7-WRONGQ:r6-B"
      },
      {
        "text": "from hour five to hour six",
        "correct": false,
        "feedback": "Chose from hour five to hour six. Picked a big rise that is not the biggest; it climbs \\(30\\) km, from \\(30\\) km to \\(60\\) km, while another section climbs \\(40\\) km.",
        "misconceptionId": "G7-LINEREAD:r6-C"
      },
      {
        "text": "from hour three to hour four",
        "correct": false,
        "feedback": "Chose from hour three to hour four. Looked for the biggest change and picked a fall, from \\(70\\) km down to \\(20\\) km; the question asks for a rise.",
        "misconceptionId": "G7-WRONGQ:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the greatest rise on a line graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGQ:r6-B",
        "description": "Chose from hour one to hour three",
        "rootCause": "Wrong Value Reported — Joined two sections into one climb, from \\(20\\) km to \\(70\\) km; the question asks for neighbouring hours, so one section, and the biggest rise on one section is \\(40\\) km.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-LINEREAD:r6-C",
        "description": "Chose from hour five to hour six",
        "rootCause": "Line Graph Point or Change Misread — Picked a big rise that is not the biggest; it climbs \\(30\\) km, from \\(30\\) km to \\(60\\) km, while another section climbs \\(40\\) km.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G7-WRONGQ:r6-D",
        "description": "Chose from hour three to hour four",
        "rootCause": "Wrong Value Reported — Looked for the biggest change and picked a fall, from \\(70\\) km down to \\(20\\) km; the question asks for a rise.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting data and sampling",
    "question": "A stratified sample of \\(12\\) villagers is taken. How many are women? Table: men \\(15\\), women \\(45\\)",
    "options": [
      {
        "text": "\\(6\\) women in the sample",
        "correct": false,
        "feedback": "Chose \\(6\\) women in the sample. Split the sample of \\(12\\) equally between men and women \\((12 ÷ 2 = 6)\\); the shares follow the group sizes, and women are \\(45\\) of the \\(60\\), so \\(12 × 45 ÷ 60 = 9\\).",
        "misconceptionId": "G7-SAMPLE:r7-A"
      },
      {
        "text": "\\(4\\) women in the sample",
        "correct": false,
        "feedback": "Chose \\(4\\) women in the sample. Used the men's number over the women's \\((12 × 15 ÷ 45 = 4)\\); the women's share has the women's number on top, \\(12 × 45 ÷ 60 = 9\\).",
        "misconceptionId": "G7-PROBTOTAL:r7-B"
      },
      {
        "text": "\\(3\\) women in the sample",
        "correct": false,
        "feedback": "Chose \\(3\\) women in the sample. Found the men's share \\((12 × 15 ÷ 60 = 3)\\) and gave it for the women; women are \\(45\\) of the \\(60\\), so \\(12 × 45 ÷ 60 = 9\\).",
        "misconceptionId": "G7-SAMPLE:r7-C"
      },
      {
        "text": "\\(9\\) women in the sample",
        "correct": true,
        "feedback": "Correct. The village has \\(15 + 45 = 60\\) people and women are \\(45\\) of them, so the sample has \\(12 × 45 ÷ 60 = 9\\) women."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the number from each group in a stratified sample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-SAMPLE:r7-A",
        "description": "Chose \\(6\\) women in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Split the sample of \\(12\\) equally between men and women \\((12 ÷ 2 = 6)\\); the shares follow the group sizes, and women are \\(45\\) of the \\(60\\), so \\(12 × 45 ÷ 60 = 9\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G7-PROBTOTAL:r7-B",
        "description": "Chose \\(4\\) women in the sample",
        "rootCause": "Probability Not Put Over All the Outcomes — Used the men's number over the women's \\((12 × 15 ÷ 45 = 4)\\); the women's share has the women's number on top, \\(12 × 45 ÷ 60 = 9\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G7-SAMPLE:r7-C",
        "description": "Chose \\(3\\) women in the sample",
        "rootCause": "Biased or Too-Small Sample Trusted — Found the men's share \\((12 × 15 ÷ 60 = 3)\\) and gave it for the women; women are \\(45\\) of the \\(60\\), so \\(12 × 45 ÷ 60 = 9\\).",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Comparing two distributions",
    "question": "Which place has the greater range?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 338 368\" width=\"338\" height=\"368\" role=\"img\" aria-label=\"A horizontal dual bar chart titled “Rain by week”, showing mm of rain for Week one, Week two, Week three, Week four and Week five, with two bars for each: Warangal and Khammam; one square is 5 mm of rain and the axis is numbered every 5 from 0 to 55; Warangal: Week one 10, Week two 45, Week three 25, Week four 40, Week five 30; Khammam: Week one 30, Week two 50, Week three 40, Week four 45, Week five 50.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal dual bar chart titled “Rain by week”, showing mm of rain for Week one, Week two, Week three, Week four and Week five, with two bars for each: Warangal and Khammam; one square is 5 mm of rain and the axis is numbered every 5 from 0 to 55; Warangal: Week one 10, Week two 45, Week three 25, Week four 40, Week five 30; Khammam: Week one 30, Week two 50, Week three 40, Week four 45, Week five 50.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"338\" height=\"368\" fill=\"#ffffff\"/>\n<defs><pattern id=\"cha1d0d1e2-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"168.92\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Rain by week</text>\n<rect class=\"swatch\" data-series=\"Warangal\" x=\"84.12\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"104.12\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Warangal\" fill=\"#1f2937\">Warangal</text>\n<rect class=\"swatch\" data-series=\"Khammam\" x=\"181.64\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#cha1d0d1e2-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"201.64\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Khammam\" fill=\"#1f2937\">Khammam</text>\n<line class=\"grid\" x1=\"96.4\" y1=\"68\" x2=\"96.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"116.4\" y1=\"68\" x2=\"116.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"136.4\" y1=\"68\" x2=\"136.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"156.4\" y1=\"68\" x2=\"156.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"176.4\" y1=\"68\" x2=\"176.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"196.4\" y1=\"68\" x2=\"196.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"216.4\" y1=\"68\" x2=\"216.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"236.4\" y1=\"68\" x2=\"236.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"256.4\" y1=\"68\" x2=\"256.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"276.4\" y1=\"68\" x2=\"276.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"296.4\" y1=\"68\" x2=\"296.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"316.4\" y1=\"68\" x2=\"316.4\" y2=\"318\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"96.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"116.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"136.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"156.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"176.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"196.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"216.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"236.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"256.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"276.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"296.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"316.4\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">55</text>\n<text class=\"cat-label\" x=\"88.4\" y=\"97\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Week one\" fill=\"#1f2937\">Week one</text>\n<text class=\"cat-label\" x=\"88.4\" y=\"147\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Week two\" fill=\"#1f2937\">Week two</text>\n<text class=\"cat-label\" x=\"88.4\" y=\"197\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Week three\" fill=\"#1f2937\">Week three</text>\n<text class=\"cat-label\" x=\"88.4\" y=\"247\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Week four\" fill=\"#1f2937\">Week four</text>\n<text class=\"cat-label\" x=\"88.4\" y=\"297\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Week five\" fill=\"#1f2937\">Week five</text>\n<rect class=\"bar\" data-cat=\"Week one\" data-series=\"Warangal\" x=\"96.4\" y=\"75\" width=\"40\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week one\" data-series=\"Khammam\" x=\"96.4\" y=\"93\" width=\"120\" height=\"18\" fill=\"url(#cha1d0d1e2-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week two\" data-series=\"Warangal\" x=\"96.4\" y=\"125\" width=\"180\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week two\" data-series=\"Khammam\" x=\"96.4\" y=\"143\" width=\"200\" height=\"18\" fill=\"url(#cha1d0d1e2-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week three\" data-series=\"Warangal\" x=\"96.4\" y=\"175\" width=\"100\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week three\" data-series=\"Khammam\" x=\"96.4\" y=\"193\" width=\"160\" height=\"18\" fill=\"url(#cha1d0d1e2-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week four\" data-series=\"Warangal\" x=\"96.4\" y=\"225\" width=\"160\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week four\" data-series=\"Khammam\" x=\"96.4\" y=\"243\" width=\"180\" height=\"18\" fill=\"url(#cha1d0d1e2-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week five\" data-series=\"Warangal\" x=\"96.4\" y=\"275\" width=\"120\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week five\" data-series=\"Khammam\" x=\"96.4\" y=\"293\" width=\"200\" height=\"18\" fill=\"url(#cha1d0d1e2-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"96.4\" y1=\"68\" x2=\"96.4\" y2=\"318\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"96.4\" y1=\"318\" x2=\"316.4\" y2=\"318\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"206.4\" y=\"352\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">mm of rain</text>\n</svg></div>",
    "options": [
      {
        "text": "Khammam has the greater range (\\(30\\) mm to \\(10\\) mm)",
        "correct": false,
        "feedback": "Chose the answer with values \\(30\\) mm and \\(10\\) mm. Compared the shortest bars only; the range is the longest bar minus the shortest bar of each place, \\(45 − 10 = 35\\) mm and \\(50 − 30 = 20\\) mm.",
        "misconceptionId": "G7-BARREAD:r8-A"
      },
      {
        "text": "Khammam has the greater range (\\(43\\) mm to \\(30\\) mm)",
        "correct": false,
        "feedback": "Chose the answer with values \\(43\\) mm and \\(30\\) mm. Found the means (\\(215 ÷ 5 = 43\\) and \\(150 ÷ 5 = 30\\)); the question asks for the ranges, \\(35\\) mm and \\(20\\) mm.",
        "misconceptionId": "G7-WRONGQ:r8-B"
      },
      {
        "text": "Warangal has the greater range (\\(35\\) mm to \\(20\\) mm)",
        "correct": true,
        "feedback": "Correct. Warangal's bars run from \\(10\\) mm to \\(45\\) mm, a range of \\(35\\) mm, and Khammam's run from \\(30\\) mm to \\(50\\) mm, a range of \\(20\\) mm, so Warangal has the greater range."
      },
      {
        "text": "Khammam has the greater range (\\(40\\) mm to \\(25\\) mm)",
        "correct": false,
        "feedback": "Chose the answer with values \\(40\\) mm and \\(25\\) mm. Compared the middle week only; every week counts toward the range: \\(35\\) mm and \\(20\\) mm.",
        "misconceptionId": "G7-AVGTYPE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two distributions.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-BARREAD:r8-A",
        "description": "Chose Khammam has the greater range (\\(30\\) mm to \\(10\\) mm)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Compared the shortest bars only; the range is the longest bar minus the shortest bar of each place, \\(45 − 10 = 35\\) mm and \\(50 − 30 = 20\\) mm.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-WRONGQ:r8-B",
        "description": "Chose Khammam has the greater range (\\(43\\) mm to \\(30\\) mm)",
        "rootCause": "Wrong Value Reported — Found the means (\\(215 ÷ 5 = 43\\) and \\(150 ÷ 5 = 30\\)); the question asks for the ranges, \\(35\\) mm and \\(20\\) mm.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r8-D",
        "description": "Chose Khammam has the greater range (\\(40\\) mm to \\(25\\) mm)",
        "rootCause": "Mean, Median, Mode and Range Confused — Compared the middle week only; every week counts toward the range: \\(35\\) mm and \\(20\\) mm.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Organising data",
    "question": "The chart shows \\(62\\) runs in all. How many did Sana score?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275 316\" width=\"275\" height=\"316\" role=\"img\" aria-label=\"A vertical bar chart titled “Runs scored”, showing runs for Ravi, Anil, Sana and Meena; one square is 2 runs and the axis is numbered every 2 from 0 to 22; values: Ravi 20, Anil 12, Meena 14; the bar for Sana is drawn 8 squares high, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Runs scored”, showing runs for Ravi, Anil, Sana and Meena; one square is 2 runs and the axis is numbered every 2 from 0 to 22; values: Ravi 20, Anil 12, Meena 14; the bar for Sana is drawn 8 squares high, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"275\" height=\"316\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"137.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs scored</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"284\" x2=\"260.88\" y2=\"284\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"260.88\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"260.88\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"260.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"260.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"260.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"260.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"260.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"260.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"260.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"260.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"260.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n<text class=\"tick\" x=\"30.88\" y=\"288\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"300\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Ravi\" fill=\"#1f2937\">Ravi</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"300\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Anil\" fill=\"#1f2937\">Anil</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"300\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Sana\" fill=\"#1f2937\">Sana</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"300\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Meena\" fill=\"#1f2937\">Meena</text>\n<rect class=\"bar\" data-cat=\"Ravi\" x=\"48.88\" y=\"84\" width=\"32\" height=\"200\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Anil\" x=\"104.88\" y=\"164\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sana\" x=\"160.88\" y=\"124\" width=\"32\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Meena\" x=\"216.88\" y=\"144\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"284\" x2=\"260.88\" y2=\"284\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"284\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(46\\) runs",
        "correct": false,
        "feedback": "Chose \\(46\\) runs. Added the three bars you can read, \\(20 + 12 + 14 = 46\\), and gave that as Sana's runs. Sana's runs are the rest of the \\(62\\): \\(62 − 46 = 16\\) runs.",
        "misconceptionId": "G7-OTHER:r9-A"
      },
      {
        "text": "\\(20\\) runs",
        "correct": false,
        "feedback": "Chose \\(20\\) runs. Read the tallest bar, Ravi's, instead of finding Sana's bar from the total. Sana scored \\(62 − 20 − 12 − 14 = 16\\) runs.",
        "misconceptionId": "G7-BARREAD:r9-B"
      },
      {
        "text": "\\(8\\) runs",
        "correct": false,
        "feedback": "Chose \\(8\\) runs. Gave the number of squares in Sana's bar. One square stands for \\(2\\) runs, so the bar is worth \\(8 × 2 = 16\\) runs, which matches \\(62 − 46 = 16\\) runs.",
        "misconceptionId": "G7-BARREAD:r9-C"
      },
      {
        "text": "\\(16\\) runs",
        "correct": true,
        "feedback": "Correct. The other three bars read \\(20\\), \\(12\\) and \\(14\\) runs, which is \\(46\\) runs, so Sana scored \\(62 − 46 = 16\\) runs."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing bar found from the total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-OTHER:r9-A",
        "description": "Chose \\(46\\) runs",
        "rootCause": "Not Yet Grouped (Grade 7) — Added the three bars you can read, \\(20 + 12 + 14 = 46\\), and gave that as Sana's runs.",
        "remediation": "Sana's runs are the rest of the \\(62\\): \\(62 − 46 = 16\\) runs."
      },
      {
        "misconceptionId": "G7-BARREAD:r9-B",
        "description": "Chose \\(20\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the tallest bar, Ravi's, instead of finding Sana's bar from the total.",
        "remediation": "Sana scored \\(62 − 20 − 12 − 14 = 16\\) runs."
      },
      {
        "misconceptionId": "G7-BARREAD:r9-C",
        "description": "Chose \\(8\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave the number of squares in Sana's bar.",
        "remediation": "One square stands for \\(2\\) runs, so the bar is worth \\(8 × 2 = 16\\) runs, which matches \\(62 − 46 = 16\\) runs."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Bar and pie charts",
    "question": "By how many marks is Anil's test two above test one?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 301 318\" width=\"301\" height=\"318\" role=\"img\" aria-label=\"A horizontal dual bar chart titled “Marks in two tests”, showing marks for Ravi, Anil, Sana and Meena, with two bars for each: Test one and Test two; one square is 2 marks and the axis is numbered every 2 from 0 to 22; Test one: Ravi 14, Anil 10, Sana 18, Meena 12; Test two: Ravi 12, Sana 20, Meena 18; the Test two bar for Anil is drawn 8 and a half squares long, for its value to be worked out with the scale.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal dual bar chart titled “Marks in two tests”, showing marks for Ravi, Anil, Sana and Meena, with two bars for each: Test one and Test two; one square is 2 marks and the axis is numbered every 2 from 0 to 22; Test one: Ravi 14, Anil 10, Sana 18, Meena 12; Test two: Ravi 12, Sana 20, Meena 18; the Test two bar for Anil is drawn 8 and a half squares long, for its value to be worked out with the scale.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"301\" height=\"318\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chfd1ace03-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"150.32\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Marks in two tests</text>\n<rect class=\"swatch\" data-series=\"Test one\" x=\"61.8\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"81.8\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Test one\" fill=\"#1f2937\">Test one</text>\n<rect class=\"swatch\" data-series=\"Test two\" x=\"159.32\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#chfd1ace03-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"179.32\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Test two\" fill=\"#1f2937\">Test two</text>\n<line class=\"grid\" x1=\"59.2\" y1=\"68\" x2=\"59.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"79.2\" y1=\"68\" x2=\"79.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"99.2\" y1=\"68\" x2=\"99.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"119.2\" y1=\"68\" x2=\"119.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"139.2\" y1=\"68\" x2=\"139.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"159.2\" y1=\"68\" x2=\"159.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"179.2\" y1=\"68\" x2=\"179.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"199.2\" y1=\"68\" x2=\"199.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"219.2\" y1=\"68\" x2=\"219.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"239.2\" y1=\"68\" x2=\"239.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"259.2\" y1=\"68\" x2=\"259.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"279.2\" y1=\"68\" x2=\"279.2\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"59.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"79.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"99.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"119.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"139.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"159.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"179.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"199.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"219.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"239.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"259.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"279.2\" y=\"284\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">22</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"97\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Ravi\" fill=\"#1f2937\">Ravi</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"147\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Anil\" fill=\"#1f2937\">Anil</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"197\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Sana\" fill=\"#1f2937\">Sana</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"247\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Meena\" fill=\"#1f2937\">Meena</text>\n<rect class=\"bar\" data-cat=\"Ravi\" data-series=\"Test one\" x=\"59.2\" y=\"75\" width=\"140\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Ravi\" data-series=\"Test two\" x=\"59.2\" y=\"93\" width=\"120\" height=\"18\" fill=\"url(#chfd1ace03-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Anil\" data-series=\"Test one\" x=\"59.2\" y=\"125\" width=\"100\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Anil\" data-series=\"Test two\" x=\"59.2\" y=\"143\" width=\"170\" height=\"18\" fill=\"url(#chfd1ace03-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sana\" data-series=\"Test one\" x=\"59.2\" y=\"175\" width=\"180\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sana\" data-series=\"Test two\" x=\"59.2\" y=\"193\" width=\"200\" height=\"18\" fill=\"url(#chfd1ace03-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Meena\" data-series=\"Test one\" x=\"59.2\" y=\"225\" width=\"120\" height=\"18\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Meena\" data-series=\"Test two\" x=\"59.2\" y=\"243\" width=\"180\" height=\"18\" fill=\"url(#chfd1ace03-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"59.2\" y1=\"68\" x2=\"59.2\" y2=\"268\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"59.2\" y1=\"268\" x2=\"279.2\" y2=\"268\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"169.2\" y=\"302\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">marks</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(27\\) marks",
        "correct": false,
        "feedback": "Chose \\(27\\) marks. Added the two bars, \\(17 + 10 = 27\\), instead of finding the difference; \\(17 − 10 = 7\\) marks.",
        "misconceptionId": "G7-WRONGOP:r10-A"
      },
      {
        "text": "\\(12\\) marks",
        "correct": false,
        "feedback": "Chose \\(12\\) marks. Used the scale for the Test two bar but counted the Test one bar as \\(5\\) squares, \\(5\\) marks, \\(17 − 5 = 12\\); each square is \\(2\\) marks, so the Test one bar is \\(10\\) marks and \\(17 − 10 = 7\\) marks.",
        "misconceptionId": "G7-BARREAD:r10-B"
      },
      {
        "text": "\\(7\\) marks",
        "correct": true,
        "feedback": "Correct. Anil's Test two bar stops half way between the 8th and 9th squares, \\(16\\) marks and half a square more, which is \\(17\\) marks; the Test one bar is \\(10\\) marks, so \\(17 − 10 = 7\\) marks."
      },
      {
        "text": "\\(10\\) marks",
        "correct": false,
        "feedback": "Chose \\(10\\) marks. Gave the Test one bar for Anil, \\(10\\) marks; the question asks how many more marks in test two, \\(17 − 10 = 7\\) marks.",
        "misconceptionId": "G7-WRONGQ:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the difference between two bars of a double bar chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-WRONGOP:r10-A",
        "description": "Chose \\(27\\) marks",
        "rootCause": "Wrong Operation Substituted — Added the two bars, \\(17 + 10 = 27\\), instead of finding the difference; \\(17 − 10 = 7\\) marks.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-BARREAD:r10-B",
        "description": "Chose \\(12\\) marks",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Used the scale for the Test two bar but counted the Test one bar as \\(5\\) squares, \\(5\\) marks, \\(17 − 5 = 12\\); each square is \\(2\\) marks, so the Test one bar is \\(10\\) marks and \\(17 − 10 = 7\\) marks.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G7-WRONGQ:r10-D",
        "description": "Chose \\(10\\) marks",
        "rootCause": "Wrong Value Reported — Gave the Test one bar for Anil, \\(10\\) marks; the question asks how many more marks in test two, \\(17 − 10 = 7\\) marks.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median of \\(12\\), \\(40\\), \\(9\\), \\(31\\), \\(22\\), \\(15\\) minutes.",
    "options": [
      {
        "text": "\\(21.5\\) minutes",
        "correct": false,
        "feedback": "Chose \\(21.5\\) minutes. Found the mean of all six values \\((129 ÷ 6 = 21.5)\\) instead of the middle of the sorted list; the median is halfway between \\(15\\) and \\(22\\), \\(18.5\\) minutes.",
        "misconceptionId": "G7-MEDIANORDER:r11-A"
      },
      {
        "text": "\\(18.5\\) minutes",
        "correct": true,
        "feedback": "Correct. Sorted, the list is \\(9\\), \\(12\\), \\(15\\), \\(22\\), \\(31\\), \\(40\\); the middle two are \\(15\\) and \\(22\\), so the median is \\((15 + 22) ÷ 2 = 18.5\\) minutes."
      },
      {
        "text": "\\(37\\) minutes",
        "correct": false,
        "feedback": "Chose \\(37\\) minutes. Added the two middle values \\((15 + 22 = 37)\\) and did not halve; the median is \\((15 + 22) ÷ 2 = 18.5\\) minutes.",
        "misconceptionId": "G7-AVGTYPE:r11-C"
      },
      {
        "text": "\\(31\\) minutes",
        "correct": false,
        "feedback": "Chose \\(31\\) minutes. Found the range, \\(40 − 9 = 31\\), instead of the middle of the sorted list; the median is halfway between \\(15\\) and \\(22\\), \\(18.5\\) minutes.",
        "misconceptionId": "G7-MEDIANORDER:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the median of an even list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-MEDIANORDER:r11-A",
        "description": "Chose \\(21.5\\) minutes",
        "rootCause": "Median Taken Without Ordering the Data — Found the mean of all six values \\((129 ÷ 6 = 21.5)\\) instead of the middle of the sorted list; the median is halfway between \\(15\\) and \\(22\\), \\(18.5\\) minutes.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G7-AVGTYPE:r11-C",
        "description": "Chose \\(37\\) minutes",
        "rootCause": "Mean, Median, Mode and Range Confused — Added the two middle values \\((15 + 22 = 37)\\) and did not halve; the median is \\((15 + 22) ÷ 2 = 18.5\\) minutes.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G7-MEDIANORDER:r11-D",
        "description": "Chose \\(31\\) minutes",
        "rootCause": "Median Taken Without Ordering the Data — Found the range, \\(40 − 9 = 31\\), instead of the middle of the sorted list; the median is halfway between \\(15\\) and \\(22\\), \\(18.5\\) minutes.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Line graphs, scatter graphs and stem-and-leaf",
    "question": "Find the library's change in books from month \\(2\\) to month \\(5\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 308 792\" width=\"308\" height=\"792\" role=\"img\" aria-label=\"A library stock graph drawn on a coordinate grid with m from 0 to 6 and b from 0 to 50; one square across is 1 month and one square up is 2 books; a graph is drawn in straight sections through (0, 6), (1, 10), (2, 12), (3, 24), (4, 30), (5, 40), (6, 46).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A library stock graph drawn on a coordinate grid with m from 0 to 6 and b from 0 to 50; one square across is 1 month and one square up is 2 books; a graph is drawn in straight sections through (0, 6), (1, 10), (2, 12), (3, 24), (4, 30), (5, 40), (6, 46).</title>\n<text class=\"caption\" x=\"154.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">library stock graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"758\" x2=\"202\" y2=\"758\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"730\" x2=\"202\" y2=\"730\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"702\" x2=\"202\" y2=\"702\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"674\" x2=\"202\" y2=\"674\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"646\" x2=\"202\" y2=\"646\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"202\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"202\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"202\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"202\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"202\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"758\" x2=\"214\" y2=\"758\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,758 211,753 211,763\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"768\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"778\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">m (month)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">b (books)</text>\n<text class=\"xt\" x=\"62\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"773\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"734\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"706\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"678\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"650\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"622\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">42</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">44</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">46</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">48</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"origin\" x=\"29\" y=\"773\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,674 62,618 90,590 118,422 146,338 174,198 202,114\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"674\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"618\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"590\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"422\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"338\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(28\\) books",
        "correct": true,
        "feedback": "Correct. At month \\(2\\) the library has \\(12\\) books and at month \\(5\\) it has \\(40\\) books, so the change is \\(40 − 12 = 28\\) books."
      },
      {
        "text": "\\(14\\) books",
        "correct": false,
        "feedback": "Chose \\(14\\) books. Counted the squares between the two corners, \\(20 − 6 = 14\\), but each square is \\(2\\) books; \\(14 × 2 = 28\\) books.",
        "misconceptionId": "G7-PROBEVENT:r12-B"
      },
      {
        "text": "\\(34\\) books",
        "correct": false,
        "feedback": "Chose \\(34\\) books. Ended at month \\(6\\), \\(46 − 12 = 34\\), instead of month \\(5\\); the change to month \\(5\\) is \\(40 − 12 = 28\\) books.",
        "misconceptionId": "G7-WRONGOP:r12-C"
      },
      {
        "text": "\\(52\\) books",
        "correct": false,
        "feedback": "Chose \\(52\\) books. Added the two readings, \\(12 + 40 = 52\\), instead of finding the difference; the change is \\(40 − 12 = 28\\) books.",
        "misconceptionId": "G7-LINEREAD:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the change between two times on a line graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G7-PROBEVENT:r12-B",
        "description": "Chose \\(14\\) books",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the squares between the two corners, \\(20 − 6 = 14\\), but each square is \\(2\\) books; \\(14 × 2 = 28\\) books.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G7-WRONGOP:r12-C",
        "description": "Chose \\(34\\) books",
        "rootCause": "Wrong Operation Substituted — Ended at month \\(6\\), \\(46 − 12 = 34\\), instead of month \\(5\\); the change to month \\(5\\) is \\(40 − 12 = 28\\) books.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G7-LINEREAD:r12-D",
        "description": "Chose \\(52\\) books",
        "rootCause": "Line Graph Point or Change Misread — Added the two readings, \\(12 + 40 = 52\\), instead of finding the difference; the change is \\(40 − 12 = 28\\) books.",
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
  title: "Statistics — Advanced Core",
  subtitle: "Grade 7 · Level 2 · Advanced Core",
  description: "Collecting data and sampling, organising data in tables and Venn diagrams, averages and range, comparing two distributions, bar and pie charts, and line graphs, scatter graphs and stem-and-leaf diagrams — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with larger numbers and questions that take two steps. It is untimed. Write your working on paper before you choose. In this chapter data are shown in several ways. A Data line lists the values of one group with the unit in brackets, such as Data (runs): 3, 7, 11; a blank ☐ stands for one missing value. A Table line gives each label with its number, such as Table: tea 12, coffee 8; a table with rows and columns writes each row as its name, a dash and its cells, with the rows separated by semicolons. A Tally line shows each stroke | as 1 and each struck bundle ||||/ as 5. A Stem-and-leaf line shows each stem, a bar and its leaves, such as 2 | 0 3 3 8, and the Key line says what one entry means, such as 2 | 3 means 23 kg. A Venn line and a Carroll line give the number in each part of the diagram. A Pie line gives each sector's angle, such as walk 90°; a degree sign is used in this chapter only for these angles. The mean is the total of the values divided by how many there are. The median is the middle value when the values are in order (the mean of the two middle values when there are two). The mode is the value or category that occurs most often. The range is the largest value minus the smallest. Some questions show a chart or a graph; a value that a question asks for is not printed on it. Where a rule is needed, the question gives it. Multiplication between numbers is written × and division ÷.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
