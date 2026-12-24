// Statistics and Probability — Grade 6, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-statistics-probability-level-2.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch12StatisticsProbabilityL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-12-statistics-probability";
const CHAPTER_NAME = "Statistics and Probability";
const LEVEL = 2;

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
    "question": "Which of these is continuous data?",
    "options": [
      {
        "text": "the number of pupils on each bus",
        "correct": false,
        "feedback": "Chose the number of pupils on each bus. Took a count for a measurement: pupils are counted in whole numbers, never \\(31\\) and a bit, so this is discrete. A running time is measured and can take any value, so it is continuous.",
        "misconceptionId": "G6-DATATYPE:w1-A"
      },
      {
        "text": "the house each pupil belongs to",
        "correct": false,
        "feedback": "Chose the house each pupil belongs to. Mixed up a name with a measure: a house is a name such as Red or Blue, so it is categorical. A running time is measured, so it is continuous.",
        "misconceptionId": "G6-DATATYPE:w1-B"
      },
      {
        "text": "the time each pupil takes to run \\(50\\) m",
        "correct": true,
        "feedback": "Correct. A time is measured, and it can fall anywhere between two readings on a stopwatch, so it is continuous."
      },
      {
        "text": "the marks each pupil scores out of \\(20\\)",
        "correct": false,
        "feedback": "Chose the marks each pupil scores out of \\(20\\). Treated test marks as measured data, but marks go up in whole steps, \\(14\\), \\(15\\), \\(16\\), so they are discrete. A running time can take any value, so it is continuous.",
        "misconceptionId": "G6-DATATYPE:w1-D"
      }
    ],
    "retryHint": "For each option ask whether it is a name, a count, or something read off a measuring tool.",
    "backward": "New in this chapter; no Stage 6 source covers data types.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DATATYPE:w1-A",
        "description": "Chose the number of pupils on each bus",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Took a count for a measurement: pupils are counted in whole numbers, never \\(31\\) and a bit, so this is discrete.",
        "remediation": "A running time is measured and can take any value, so it is continuous."
      },
      {
        "misconceptionId": "G6-DATATYPE:w1-B",
        "description": "Chose the house each pupil belongs to",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Mixed up a name with a measure: a house is a name such as Red or Blue, so it is categorical.",
        "remediation": "A running time is measured, so it is continuous."
      },
      {
        "misconceptionId": "G6-DATATYPE:w1-D",
        "description": "Chose the marks each pupil scores out of \\(20\\)",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Treated test marks as measured data, but marks go up in whole steps, \\(14\\), \\(15\\), \\(16\\), so they are discrete.",
        "remediation": "A running time can take any value, so it is continuous."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "Which representation best shows how \\(30\\) pupils split between three games?",
    "options": [
      {
        "text": "a pie chart",
        "correct": true,
        "feedback": "Correct. The \\(30\\) pupils are one whole split into three parts, and a pie chart shows each game as a share of that whole."
      },
      {
        "text": "a line graph",
        "correct": false,
        "feedback": "Chose a line graph. Picked a graph for change over time; the three games are not times in order, so joining them with a line means nothing.",
        "misconceptionId": "G6-REPCHOICE:w2-B"
      },
      {
        "text": "a Venn diagram",
        "correct": false,
        "feedback": "Chose a Venn diagram. Picked a diagram for sorting into overlapping sets; each pupil chose one game, so no pupil sits in two sets.",
        "misconceptionId": "G6-REPCHOICE:w2-C"
      },
      {
        "text": "a scatter graph",
        "correct": false,
        "feedback": "Chose a scatter graph. Picked a graph for two measures of the same people, such as height and arm span; here each pupil gives only one answer, a game.",
        "misconceptionId": "G6-REPCHOICE:w2-D"
      }
    ],
    "retryHint": "Ask whether the data is a change over time, a whole split into parts, or two groups compared.",
    "backward": "New in this chapter; no Stage 6 source covers choosing a representation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPCHOICE:w2-B",
        "description": "Chose a line graph",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — Picked a graph for change over time; the three games are not times in order, so joining them with a line means nothing.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      },
      {
        "misconceptionId": "G6-REPCHOICE:w2-C",
        "description": "Chose a Venn diagram",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — Picked a diagram for sorting into overlapping sets; each pupil chose one game, so no pupil sits in two sets.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      },
      {
        "misconceptionId": "G6-REPCHOICE:w2-D",
        "description": "Chose a scatter graph",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — Picked a graph for two measures of the same people, such as height and arm span; here each pupil gives only one answer, a game.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "How many stamps does Ayaan have? Pictogram (one symbol = \\(10\\) stamps): Ayaan \\(5\\), Bela \\(2\\), Chitra \\(3\\)",
    "options": [
      {
        "text": "\\(40\\) stamps",
        "correct": false,
        "feedback": "Chose \\(40\\) stamps. Took the \\(4\\) spaces between Ayaan's \\(5\\) symbols, \\(4 × 10 = 40\\), rather than the symbols themselves.",
        "misconceptionId": "G6-WRONGQ:w3-A"
      },
      {
        "text": "\\(5\\) stamps",
        "correct": false,
        "feedback": "Chose \\(5\\) stamps. Counted Ayaan's \\(5\\) symbols as \\(5\\) stamps and did not use the key of \\(10\\) stamps for each symbol.",
        "misconceptionId": "G6-PICTKEY:w3-B"
      },
      {
        "text": "\\(15\\) stamps",
        "correct": false,
        "feedback": "Chose \\(15\\) stamps. Joined the symbol count and the key, \\(5 + 10 = 15\\), rather than taking \\(10\\) stamps for every symbol.",
        "misconceptionId": "G6-WRONGQ:w3-C"
      },
      {
        "text": "\\(50\\) stamps",
        "correct": true,
        "feedback": "Correct. Ayaan's row has \\(5\\) symbols and each is \\(10\\) stamps, so \\(5 × 10 = 50\\) stamps."
      }
    ],
    "retryHint": "Read the key first, then count Ayaan's symbols and think what each one is worth.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-WRONGQ:w3-A",
        "description": "Chose \\(40\\) stamps",
        "rootCause": "Wrong Value Reported — Took the \\(4\\) spaces between Ayaan's \\(5\\) symbols, \\(4 × 10 = 40\\), rather than the symbols themselves.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-PICTKEY:w3-B",
        "description": "Chose \\(5\\) stamps",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Counted Ayaan's \\(5\\) symbols as \\(5\\) stamps and did not use the key of \\(10\\) stamps for each symbol.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-WRONGQ:w3-C",
        "description": "Chose \\(15\\) stamps",
        "rootCause": "Wrong Value Reported — Joined the symbol count and the key, \\(5 + 10 = 15\\), rather than taking \\(10\\) stamps for every symbol.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A spinner has \\(8\\) equal sections; \\(7\\) are blue. How likely is landing on blue?",
    "options": [
      {
        "text": "certain",
        "correct": false,
        "feedback": "Chose certain. Treated the \\(7\\) blue sections as if they were all \\(8\\), but \\(8 − 7 = 1\\) section is not blue, so the spinner can miss blue. Blue is likely, not certain.",
        "misconceptionId": "G6-EXPPROB:w4-A"
      },
      {
        "text": "likely",
        "correct": true,
        "feedback": "Correct. \\(7\\) of the \\(8\\) sections are blue and only \\(1\\) is not, so blue will probably come up: likely."
      },
      {
        "text": "even chance",
        "correct": false,
        "feedback": "Chose even chance. Sorted the result into blue or not blue and treated the two as equal, but blue has \\(7\\) sections and not blue only \\(1\\). Blue is likely.",
        "misconceptionId": "G6-INCOMPLETE:w4-C"
      },
      {
        "text": "unlikely",
        "correct": false,
        "feedback": "Chose unlikely. Judged by a single blue section, only \\(1\\) of the \\(8\\), but any of the \\(7\\) blue sections gives blue. Blue is likely.",
        "misconceptionId": "G6-INCOMPLETE:w4-D"
      }
    ],
    "retryHint": "Count the blue sections and the sections that are not blue, and compare the two counts.",
    "backward": "6Db1, using the language of probability, likelihood and risk, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EXPPROB:w4-A",
        "description": "Chose certain",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Treated the \\(7\\) blue sections as if they were all \\(8\\), but \\(8 − 7 = 1\\) section is not blue, so the spinner can miss blue.",
        "remediation": "Blue is likely, not certain."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w4-C",
        "description": "Chose even chance",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Sorted the result into blue or not blue and treated the two as equal, but blue has \\(7\\) sections and not blue only \\(1\\).",
        "remediation": "Blue is likely."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w4-D",
        "description": "Chose unlikely",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Judged by a single blue section, only \\(1\\) of the \\(8\\), but any of the \\(7\\) blue sections gives blue.",
        "remediation": "Blue is likely."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Six friends wrote down their shoe sizes. Find the mode. Data: \\(4\\), \\(6\\), \\(6\\), \\(9\\), \\(9\\), \\(11\\)",
    "options": [
      {
        "text": "only \\(9\\)",
        "correct": false,
        "feedback": "Chose only \\(9\\). Kept the larger of the two repeated sizes and dropped the other, though \\(6\\) also appears \\(2\\) times. Sizes \\(6\\) and \\(9\\) tie, so both are modes.",
        "misconceptionId": "G6-LINEREAD:w5-A"
      },
      {
        "text": "no mode",
        "correct": false,
        "feedback": "Chose no mode. Decided that a tie between \\(6\\) and \\(9\\) means the list has no mode at all. When two values tie for most often, both are modes: \\(6\\) and \\(9\\).",
        "misconceptionId": "G6-AVGTYPE:w5-B"
      },
      {
        "text": "only \\(2\\)",
        "correct": false,
        "feedback": "Chose only \\(2\\). Gave how many times each repeated size appears, \\(2\\), instead of the sizes themselves. The sizes that appear \\(2\\) times are \\(6\\) and \\(9\\), so both are modes.",
        "misconceptionId": "G6-WRONGOP:w5-C"
      },
      {
        "text": "both \\(6\\) and \\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(6\\) appears \\(2\\) times and \\(9\\) appears \\(2\\) times, and every other size appears once, so the data has two modes, \\(6\\) and \\(9\\)."
      }
    ],
    "retryHint": "Count how many times each shoe size appears in the list before you choose.",
    "backward": "6Dh2, finding the mode and the range of a set of data, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:w5-A",
        "description": "Chose only \\(9\\)",
        "rootCause": "Line Graph Point or Change Misread — Kept the larger of the two repeated sizes and dropped the other, though \\(6\\) also appears \\(2\\) times.",
        "remediation": "Sizes \\(6\\) and \\(9\\) tie, so both are modes."
      },
      {
        "misconceptionId": "G6-AVGTYPE:w5-B",
        "description": "Chose no mode",
        "rootCause": "Mean, Median, Mode and Range Confused — Decided that a tie between \\(6\\) and \\(9\\) means the list has no mode at all.",
        "remediation": "When two values tie for most often, both are modes: \\(6\\) and \\(9\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:w5-C",
        "description": "Chose only \\(2\\)",
        "rootCause": "Wrong Operation Substituted — Gave how many times each repeated size appears, \\(2\\), instead of the sizes themselves.",
        "remediation": "The sizes that appear \\(2\\) times are \\(6\\) and \\(9\\), so both are modes."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A pencil is taken from the box at random. Find the probability it is blue. Tally: red 卌 |, blue |||, green ||||",
    "options": [
      {
        "text": "\\(\\frac{10}{13}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{10}{13}\\). Found the share of pencils that are not blue, \\(6 + 4 = 10\\) out of \\(13\\), which is the chance of red or green; blue is \\(3\\) of \\(13\\), so \\(\\frac{3}{13}\\).",
        "misconceptionId": "G6-PROBTOTAL:w6-A"
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Put the blue pencils over the pencils that are not blue, \\(3\\) over \\(6 + 4 = 10\\); the box holds \\(6 + 3 + 4 = 13\\) pencils, so \\(\\frac{3}{13}\\).",
        "misconceptionId": "G6-PROBTOTAL:w6-B"
      },
      {
        "text": "\\(\\frac{3}{13}\\)",
        "correct": true,
        "feedback": "Correct. The tally shows \\(5 + 1 = 6\\) red, \\(3\\) blue and \\(4\\) green pencils, \\(6 + 3 + 4 = 13\\) in all, so the probability of blue is \\(\\frac{3}{13}\\)."
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Gave each of the three colours the same chance, but the tallies are \\(6\\), \\(3\\) and \\(4\\) pencils; blue is \\(3\\) of the \\(13\\) pencils, so \\(\\frac{3}{13}\\).",
        "misconceptionId": "G6-EQUALLIKELY:w6-D"
      }
    ],
    "retryHint": "Turn each colour's tally into a number, then count all the pencils in the box.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:w6-A",
        "description": "Chose \\(\\frac{10}{13}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Found the share of pencils that are not blue, \\(6 + 4 = 10\\) out of \\(13\\), which is the chance of red or green; blue is \\(3\\) of \\(13\\), so \\(\\frac{3}{13}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:w6-B",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the blue pencils over the pencils that are not blue, \\(3\\) over \\(6 + 4 = 10\\); the box holds \\(6 + 3 + 4 = 13\\) pencils, so \\(\\frac{3}{13}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G6-EQUALLIKELY:w6-D",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Gave each of the three colours the same chance, but the tallies are \\(6\\), \\(3\\) and \\(4\\) pencils; blue is \\(3\\) of the \\(13\\) pencils, so \\(\\frac{3}{13}\\).",
        "remediation": "Colours or numbers are equally likely only if they cover the same number of equal sections. Count the sections or items for each."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "If one square is \\(10\\) pupils, how long is the bus bar? Tally: walk 卌 卌 卌, bus 卌 卌 卌 卌, cycle 卌 卌",
    "options": [
      {
        "text": "\\(2\\) squares",
        "correct": true,
        "feedback": "Correct. The bus tally has \\(4\\) bundles of five, \\(5 + 5 + 5 + 5 = 20\\) pupils, and \\(20 ÷ 10 = 2\\) squares."
      },
      {
        "text": "\\(4\\) squares",
        "correct": false,
        "feedback": "Chose \\(4\\) squares. Gave one square to each of the \\(4\\) bundles of five marks, but one square here stands for \\(10\\) pupils, not \\(5\\).",
        "misconceptionId": "G6-TALLY:w7-B"
      },
      {
        "text": "\\(20\\) squares",
        "correct": false,
        "feedback": "Chose \\(20\\) squares. Counted the \\(20\\) tally marks and used that count as the bar's length, with no scale at all.",
        "misconceptionId": "G6-TALLY:w7-C"
      },
      {
        "text": "\\(3\\) squares",
        "correct": false,
        "feedback": "Chose \\(3\\) squares. Counted the grid lines \\(0\\), \\(10\\) and \\(20\\), which are \\(3\\) lines, instead of the \\(2\\) squares between them.",
        "misconceptionId": "G6-BARREAD:w7-D"
      }
    ],
    "retryHint": "Count the bus marks first, then ask how many lots of the square's value fit into that count.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TALLY:w7-B",
        "description": "Chose \\(4\\) squares",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Gave one square to each of the \\(4\\) bundles of five marks, but one square here stands for \\(10\\) pupils, not \\(5\\).",
        "remediation": "Each 卌 is five marks, four upright and one across. Count the bundles in fives, then add the single marks."
      },
      {
        "misconceptionId": "G6-TALLY:w7-C",
        "description": "Chose \\(20\\) squares",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted the \\(20\\) tally marks and used that count as the bar's length, with no scale at all.",
        "remediation": "Each 卌 is five marks, four upright and one across. Count the bundles in fives, then add the single marks."
      },
      {
        "misconceptionId": "G6-BARREAD:w7-D",
        "description": "Chose \\(3\\) squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Counted the grid lines \\(0\\), \\(10\\) and \\(20\\), which are \\(3\\) lines, instead of the \\(2\\) squares between them.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "Which decimal is the same probability as \\(\\frac{3}{4}\\)?",
    "options": [
      {
        "text": "\\(0.34\\)",
        "correct": false,
        "feedback": "Chose \\(0.34\\). Wrote the digits \\(3\\) and \\(4\\) side by side after the point, but \\(\\frac{3}{4}\\) means \\(3\\) of \\(4\\) equal parts. \\(\\frac{3}{4} = \\frac{75}{100} = 0.75\\).",
        "misconceptionId": "G6-LINEREAD:w8-A"
      },
      {
        "text": "\\(0.75\\)",
        "correct": true,
        "feedback": "Correct. Make the bottom \\(100\\), so \\(\\frac{3}{4} = \\frac{75}{100} = 0.75\\)."
      },
      {
        "text": "\\(0.7\\)",
        "correct": false,
        "feedback": "Chose \\(0.7\\). Added the top and the bottom, \\(3 + 4 = 7\\), and wrote the \\(7\\) as \\(7\\) tenths, but a fraction is a division, not a sum. \\(\\frac{3}{4} = \\frac{75}{100} = 0.75\\).",
        "misconceptionId": "G6-PROBEVENT:w8-C"
      },
      {
        "text": "\\(0.3\\)",
        "correct": false,
        "feedback": "Chose \\(0.3\\). Used only the \\(3\\) of \\(\\frac{3}{4}\\) and read it as \\(3\\) tenths, ignoring the \\(4\\) on the bottom. \\(\\frac{3}{4} = \\frac{75}{100} = 0.75\\).",
        "misconceptionId": "G6-INCOMPLETE:w8-D"
      }
    ],
    "retryHint": "Picture \\(100\\) squares cut into \\(4\\) equal parts, and count how many squares \\(3\\) of those parts hold.",
    "backward": "Chapter 5 of this grade, a fraction as a decimal.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:w8-A",
        "description": "Chose \\(0.34\\)",
        "rootCause": "Line Graph Point or Change Misread — Wrote the digits \\(3\\) and \\(4\\) side by side after the point, but \\(\\frac{3}{4}\\) means \\(3\\) of \\(4\\) equal parts.",
        "remediation": "\\(\\frac{3}{4} = \\frac{75}{100} = 0.75\\)."
      },
      {
        "misconceptionId": "G6-PROBEVENT:w8-C",
        "description": "Chose \\(0.7\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Added the top and the bottom, \\(3 + 4 = 7\\), and wrote the \\(7\\) as \\(7\\) tenths, but a fraction is a division, not a sum.",
        "remediation": "\\(\\frac{3}{4} = \\frac{75}{100} = 0.75\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w8-D",
        "description": "Chose \\(0.3\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Used only the \\(3\\) of \\(\\frac{3}{4}\\) and read it as \\(3\\) tenths, ignoring the \\(4\\) on the bottom.",
        "remediation": "\\(\\frac{3}{4} = \\frac{75}{100} = 0.75\\)."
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
    "question": "Farah predicts that most pupils walk to school. Which sample tests this best?",
    "options": [
      {
        "text": "\\(1\\) pupil from each of the \\(8\\) classes",
        "correct": false,
        "feedback": "Chose \\(1\\) pupil from each of the \\(8\\) classes. Trusted a sample of only \\(1 × 8 = 8\\) pupils because it reaches every class; \\(8\\) answers are too few, since one or two unusual pupils swing the result. \\(6\\) from each class gives \\(6 × 8 = 48\\) answers from every class.",
        "misconceptionId": "G6-ALWAYSTRUE:d1-A"
      },
      {
        "text": "all \\(48\\) pupils in Class VI",
        "correct": false,
        "feedback": "Chose all \\(48\\) pupils in Class VI. Picked a big sample from one class only, but Class VI pupils may travel differently from older pupils, so one class cannot speak for the school. \\(6\\) from each of the \\(8\\) classes is just as big and fair: \\(6 × 8 = 48\\).",
        "misconceptionId": "G6-SAMPLE:d1-B"
      },
      {
        "text": "\\(6\\) pupils from each of the \\(8\\) classes",
        "correct": true,
        "feedback": "Correct. \\(6 × 8 = 48\\), so this sample is as large as the biggest others, and it takes pupils from every class, so it is fair to the whole school."
      },
      {
        "text": "the first \\(48\\) pupils at the bus stop",
        "correct": false,
        "feedback": "Chose the first \\(48\\) pupils at the bus stop. Asked pupils who mostly came by bus, so walkers are left out and the sample leans against the prediction. \\(6\\) from each of the \\(8\\) classes, \\(6 × 8 = 48\\), gives every pupil a fair chance.",
        "misconceptionId": "G6-SAMPLE:d1-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers samples.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d1-A",
        "description": "Chose \\(1\\) pupil from each of the \\(8\\) classes",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Trusted a sample of only \\(1 × 8 = 8\\) pupils because it reaches every class; \\(8\\) answers are too few, since one or two unusual pupils swing the result.",
        "remediation": "\\(6\\) from each class gives \\(6 × 8 = 48\\) answers from every class."
      },
      {
        "misconceptionId": "G6-SAMPLE:d1-B",
        "description": "Chose all \\(48\\) pupils in Class VI",
        "rootCause": "Biased or Too-Small Sample Trusted — Picked a big sample from one class only, but Class VI pupils may travel differently from older pupils, so one class cannot speak for the school.",
        "remediation": "\\(6\\) from each of the \\(8\\) classes is just as big and fair: \\(6 × 8 = 48\\)."
      },
      {
        "misconceptionId": "G6-SAMPLE:d1-D",
        "description": "Chose the first \\(48\\) pupils at the bus stop",
        "rootCause": "Biased or Too-Small Sample Trusted — Asked pupils who mostly came by bus, so walkers are left out and the sample leans against the prediction.",
        "remediation": "\\(6\\) from each of the \\(8\\) classes, \\(6 × 8 = 48\\), gives every pupil a fair chance."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "How many pupils in the pie chart play kabaddi?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 381 335\" width=\"381\" height=\"335\" role=\"img\" aria-label=\"A pie chart titled “Games we play” of 60 pupils, with sectors for cricket, kabaddi, kho-kho and chess, drawn clockwise from the top in that order; angles: cricket 150°, kabaddi 78°, kho-kho 72°, chess 60°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Games we play” of 60 pupils, with sectors for cricket, kabaddi, kho-kho and chess, drawn clockwise from the top in that order; angles: cricket 150°, kabaddi 78°, kho-kho 72°, chess 60°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"381\" height=\"335\" fill=\"#ffffff\"/>\n<defs><pattern id=\"chd1573a89-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"chd1573a89-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"190.05\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Games we play</text>\n<text class=\"of\" x=\"190.05\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">60 pupils in all</text>\n<path class=\"sector\" data-cat=\"cricket\" d=\"M 191.76 182.97 L 191.76 72.97 A 110 110 0 0 1 246.76 278.24 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"kabaddi\" d=\"M 191.76 182.97 L 246.76 278.24 A 110 110 0 0 1 110.02 256.58 Z\" fill=\"url(#chd1573a89-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"kho-kho\" d=\"M 191.76 182.97 L 110.02 256.58 A 110 110 0 0 1 96.5 127.97 Z\" fill=\"url(#chd1573a89-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"chess\" d=\"M 191.76 182.97 L 96.5 127.97 A 110 110 0 0 1 191.76 72.97 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"307.67\" y=\"155.91\" font-size=\"13\" text-anchor=\"start\" data-cat=\"cricket\" fill=\"#1f2937\">cricket</text>\n<text class=\"angle\" x=\"257.64\" y=\"169.82\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"cricket\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">150°</text>\n<text class=\"cat-label\" x=\"172.99\" y=\"315.5\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"kabaddi\" fill=\"#1f2937\">kabaddi</text>\n<text class=\"angle\" x=\"181.09\" y=\"254.83\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"kabaddi\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">78°</text>\n<text class=\"cat-label\" x=\"72.42\" y=\"199.52\" font-size=\"13\" text-anchor=\"end\" data-cat=\"kho-kho\" fill=\"#1f2937\">kho-kho</text>\n<text class=\"angle\" x=\"123.94\" y=\"194.6\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"kho-kho\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">72°</text>\n<text class=\"cat-label\" x=\"131.76\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"chess\" fill=\"#1f2937\">chess</text>\n<text class=\"angle\" x=\"157.66\" y=\"128.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"chess\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) pupils",
        "correct": false,
        "feedback": "Chose \\(12\\) pupils. Read the angle of the next sector round, kho-kho's \\(72\\)°, so \\(72 ÷ 6 = 12\\); the kabaddi sector is \\(78\\)°, and \\(78 ÷ 6 = 13\\).",
        "misconceptionId": "G6-PIEANGLE:d2-A"
      },
      {
        "text": "\\(13\\) pupils",
        "correct": true,
        "feedback": "Correct. The whole pie chart, \\(360\\)°, stands for \\(60\\) pupils, so one pupil is \\(360 ÷ 60 = 6\\) degrees. Kabaddi has \\(78\\)°, and \\(78 ÷ 6 = 13\\), so \\(13\\) pupils."
      },
      {
        "text": "\\(15\\) pupils",
        "correct": false,
        "feedback": "Chose \\(15\\) pupils. Shared the \\(60\\) pupils equally among the four sectors, \\(60 ÷ 4 = 15\\), as if every sector were the same size; the kabaddi sector is much smaller than the cricket one.",
        "misconceptionId": "G6-PIEANGLE:d2-C"
      },
      {
        "text": "\\(18\\) pupils",
        "correct": false,
        "feedback": "Chose \\(18\\) pupils. Took the \\(60\\) pupils away from the angle, \\(78 − 60 = 18\\), mixing degrees with pupils; one pupil is \\(360 ÷ 60 = 6\\) degrees.",
        "misconceptionId": "G6-PIEANGLE:d2-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pie charts; \\(360\\)° about a point from Chapter 9 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:d2-A",
        "description": "Chose \\(12\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Read the angle of the next sector round, kho-kho's \\(72\\)°, so \\(72 ÷ 6 = 12\\); the kabaddi sector is \\(78\\)°, and \\(78 ÷ 6 = 13\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d2-C",
        "description": "Chose \\(15\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Shared the \\(60\\) pupils equally among the four sectors, \\(60 ÷ 4 = 15\\), as if every sector were the same size; the kabaddi sector is much smaller than the cricket one.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d2-D",
        "description": "Chose \\(18\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Took the \\(60\\) pupils away from the angle, \\(78 − 60 = 18\\), mixing degrees with pupils; one pupil is \\(360 ÷ 60 = 6\\) degrees.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "Which is the largest key that gives whole symbols for every row? Table: Telugu \\(20\\), Hindi \\(50\\), Urdu \\(30\\)",
    "options": [
      {
        "text": "\\(5\\) books",
        "correct": false,
        "feedback": "Chose \\(5\\) books. Picked \\(5\\), a common factor of \\(20\\), \\(50\\) and \\(30\\), but \\(10\\) also divides all three and is larger, so \\(5\\) is not the largest.",
        "misconceptionId": "G6-HCFLCM:d3-A"
      },
      {
        "text": "\\(300\\) books",
        "correct": false,
        "feedback": "Chose \\(300\\) books. Found \\(300\\), the LCM of \\(20\\), \\(50\\) and \\(30\\), which every count divides into, instead of a number that divides every count.",
        "misconceptionId": "G6-HCFLCM:d3-B"
      },
      {
        "text": "\\(50\\) books",
        "correct": false,
        "feedback": "Chose \\(50\\) books. Took the largest count as the key, but \\(20 ÷ 50\\) and \\(30 ÷ 50\\) are less than one symbol, so those rows would not be whole.",
        "misconceptionId": "G6-PICTKEY:d3-C"
      },
      {
        "text": "\\(10\\) books",
        "correct": true,
        "feedback": "Correct. The factors shared by \\(20\\), \\(50\\) and \\(30\\) are \\(1\\), \\(2\\), \\(5\\) and \\(10\\), so the HCF is \\(10\\): Telugu \\(20 ÷ 10 = 2\\), Hindi \\(50 ÷ 10 = 5\\), Urdu \\(30 ÷ 10 = 3\\) whole symbols."
      }
    ],
    "backward": "Chapter 3 of this grade, the HCF of a set of numbers.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-HCFLCM:d3-A",
        "description": "Chose \\(5\\) books",
        "rootCause": "HCF and LCM Confused — Picked \\(5\\), a common factor of \\(20\\), \\(50\\) and \\(30\\), but \\(10\\) also divides all three and is larger, so \\(5\\) is not the largest.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-HCFLCM:d3-B",
        "description": "Chose \\(300\\) books",
        "rootCause": "HCF and LCM Confused — Found \\(300\\), the LCM of \\(20\\), \\(50\\) and \\(30\\), which every count divides into, instead of a number that divides every count.",
        "remediation": "The HCF divides both numbers (lowest power of each shared prime); the LCM is divided by both (highest power of every prime). HCF × LCM = the product of the two numbers."
      },
      {
        "misconceptionId": "G6-PICTKEY:d3-C",
        "description": "Chose \\(50\\) books",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Took the largest count as the key, but \\(20 ÷ 50\\) and \\(30 ÷ 50\\) are less than one symbol, so those rows would not be whole.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "An ordinary dice is rolled. What is the probability of not getting a \\(2\\)?",
    "options": [
      {
        "text": "\\(\\frac{5}{6}\\)",
        "correct": true,
        "feedback": "Correct. The faces that are not \\(2\\) are \\(1\\), \\(3\\), \\(4\\), \\(5\\) and \\(6\\), which is \\(5\\) of the \\(6\\) faces, so the probability is \\(\\frac{5}{6}\\)."
      },
      {
        "text": "\\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{6}\\). Counted only the outcome \\(2\\), \\(1\\) face of the \\(6\\), which is the probability of getting a \\(2\\). Not a \\(2\\) is every other face, \\(1\\), \\(3\\), \\(4\\), \\(5\\) and \\(6\\), so \\(\\frac{5}{6}\\).",
        "misconceptionId": "G6-PROBEVENT:d4-B"
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Split the roll into two results, a \\(2\\) or not a \\(2\\), and gave each an even chance, but not a \\(2\\) covers \\(5\\) faces and a \\(2\\) only \\(1\\). The probability is \\(\\frac{5}{6}\\).",
        "misconceptionId": "G6-EQUALLIKELY:d4-C"
      },
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Read \"not a \\(2\\)\" as \"more than \\(2\\)\" and counted only \\(3\\), \\(4\\), \\(5\\) and \\(6\\), \\(\\frac{4}{6} = \\frac{2}{3}\\), leaving out the \\(1\\). The \\(1\\) is not a \\(2\\) either, so \\(\\frac{5}{6}\\).",
        "misconceptionId": "G6-PROBEVENT:d4-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers theoretical probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBEVENT:d4-B",
        "description": "Chose \\(\\frac{1}{6}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted only the outcome \\(2\\), \\(1\\) face of the \\(6\\), which is the probability of getting a \\(2\\).",
        "remediation": "Not a \\(2\\) is every other face, \\(1\\), \\(3\\), \\(4\\), \\(5\\) and \\(6\\), so \\(\\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G6-EQUALLIKELY:d4-C",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Split the roll into two results, a \\(2\\) or not a \\(2\\), and gave each an even chance, but not a \\(2\\) covers \\(5\\) faces and a \\(2\\) only \\(1\\).",
        "remediation": "The probability is \\(\\frac{5}{6}\\)."
      },
      {
        "misconceptionId": "G6-PROBEVENT:d4-D",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Read \"not a \\(2\\)\" as \"more than \\(2\\)\" and counted only \\(3\\), \\(4\\), \\(5\\) and \\(6\\), \\(\\frac{4}{6} = \\frac{2}{3}\\), leaving out the \\(1\\).",
        "remediation": "The \\(1\\) is not a \\(2\\) either, so \\(\\frac{5}{6}\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "A class measured six bean plants. Find their median height. Data (cm): \\(23\\), \\(18\\), \\(31\\), \\(26\\), \\(14\\), \\(29\\)",
    "options": [
      {
        "text": "\\(23\\) cm",
        "correct": false,
        "feedback": "Chose \\(23\\) cm. Gave one of the two middle heights after ordering, though six heights have no single middle one. Half-way between \\(23\\) and \\(26\\) is the median: \\(23 + 26 = 49\\) and \\(49 ÷ 2 = 24.5\\), so \\(24.5\\) cm.",
        "misconceptionId": "G6-MEDIANORDER:d5-A"
      },
      {
        "text": "\\(49\\) cm",
        "correct": false,
        "feedback": "Chose \\(49\\) cm. Added the middle pair, \\(23 + 26 = 49\\), and stopped before halving. Half-way between them is \\(49 ÷ 2 = 24.5\\), so \\(24.5\\) cm.",
        "misconceptionId": "G6-MEDIANORDER:d5-B"
      },
      {
        "text": "\\(24.5\\) cm",
        "correct": true,
        "feedback": "Correct. In order: \\(14\\), \\(18\\), \\(23\\), \\(26\\), \\(29\\), \\(31\\). The middle pair is \\(23\\) and \\(26\\), so \\(23 + 26 = 49\\) and \\(49 ÷ 2 = 24.5\\), giving \\(24.5\\) cm."
      },
      {
        "text": "\\(28.5\\) cm",
        "correct": false,
        "feedback": "Chose \\(28.5\\) cm. Paired the two heights in the middle of the list as written, \\(31\\) and \\(26\\), without ordering: \\(31 + 26 = 57\\) and \\(57 ÷ 2 = 28.5\\). In order the middle pair is \\(23\\) and \\(26\\), so the median is \\(24.5\\) cm.",
        "misconceptionId": "G6-MEDIANORDER:d5-D"
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years, extended here to the median of an even count.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEDIANORDER:d5-A",
        "description": "Chose \\(23\\) cm",
        "rootCause": "Median Taken Without Ordering the Data — Gave one of the two middle heights after ordering, though six heights have no single middle one.",
        "remediation": "Half-way between \\(23\\) and \\(26\\) is the median: \\(23 + 26 = 49\\) and \\(49 ÷ 2 = 24.5\\), so \\(24.5\\) cm."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:d5-B",
        "description": "Chose \\(49\\) cm",
        "rootCause": "Median Taken Without Ordering the Data — Added the middle pair, \\(23 + 26 = 49\\), and stopped before halving.",
        "remediation": "Half-way between them is \\(49 ÷ 2 = 24.5\\), so \\(24.5\\) cm."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:d5-D",
        "description": "Chose \\(28.5\\) cm",
        "rootCause": "Median Taken Without Ordering the Data — Paired the two heights in the middle of the list as written, \\(31\\) and \\(26\\), without ordering: \\(31 + 26 = 57\\) and \\(57 ÷ 2 = 28.5\\).",
        "remediation": "In order the middle pair is \\(23\\) and \\(26\\), so the median is \\(24.5\\) cm."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Meena says the mean is \\(10\\) votes. Is she right? Bar chart (one square = \\(2\\) votes): tea \\(6\\) squares, milk \\(3\\) squares, lassi \\(4\\) squares, coffee \\(7\\) squares",
    "options": [
      {
        "text": "No: the mean is \\(5\\) votes, since \\(6 + 3 + 4 + 7 = 20\\) and \\(20 ÷ 4 = 5\\)",
        "correct": false,
        "feedback": "Chose No: the mean is \\(5\\) votes, since \\(6 + 3 + 4 + 7 = 20\\) and \\(20 ÷ 4 = 5\\). Averaged the squares without the scale and so corrected a true statement into a false one; each square is \\(2\\) votes, so the drinks have \\(12\\), \\(6\\), \\(8\\) and \\(14\\) votes and the mean is \\(10\\).",
        "misconceptionId": "G6-BARREAD:d6-A"
      },
      {
        "text": "Yes: \\(10\\) is halfway between the smallest bar, \\(6\\), and the largest, \\(14\\)",
        "correct": false,
        "feedback": "Chose Yes: \\(10\\) is halfway between the smallest bar, \\(6\\), and the largest, \\(14\\). Took the halfway point of the extremes, \\(6 + 14 = 20\\) and \\(20 ÷ 2 = 10\\), which only happens to match; the mean uses every bar, \\(40 ÷ 4 = 10\\).",
        "misconceptionId": "G6-BARREAD:d6-B"
      },
      {
        "text": "No: the mean is \\(40\\) votes, the total of all four bars",
        "correct": false,
        "feedback": "Chose No: the mean is \\(40\\) votes, the total of all four bars. Added the four bars, \\(12 + 6 + 8 + 14 = 40\\), and did not share the total among the \\(4\\) drinks: \\(40 ÷ 4 = 10\\), so the statement is true.",
        "misconceptionId": "G6-PROBTOTAL:d6-C"
      },
      {
        "text": "Yes: \\(12 + 6 + 8 + 14 = 40\\) and \\(40 ÷ 4 = 10\\)",
        "correct": true,
        "feedback": "Correct. With the scale the drinks have \\(6 × 2 = 12\\), \\(3 × 2 = 6\\), \\(4 × 2 = 8\\) and \\(7 × 2 = 14\\) votes; \\(12 + 6 + 8 + 14 = 40\\) and \\(40 ÷ 4 = 10\\), so Meena is right."
      }
    ],
    "backward": "Earlier in this chapter: reading a bar chart with its scale, and the mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d6-A",
        "description": "Chose No: the mean is \\(5\\) votes, since \\(6 + 3 + 4 + 7 = 20\\) and \\(20 ÷ 4 = 5\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Averaged the squares without the scale and so corrected a true statement into a false one; each square is \\(2\\) votes, so the drinks have \\(12\\), \\(6\\), \\(8\\) and \\(14\\) votes and the mean is \\(10\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d6-B",
        "description": "Chose Yes: \\(10\\) is halfway between the smallest bar, \\(6\\), and the largest, \\(14\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the halfway point of the extremes, \\(6 + 14 = 20\\) and \\(20 ÷ 2 = 10\\), which only happens to match; the mean uses every bar, \\(40 ÷ 4 = 10\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d6-C",
        "description": "Chose No: the mean is \\(40\\) votes, the total of all four bars",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the four bars, \\(12 + 6 + 8 + 14 = 40\\), and did not share the total among the \\(4\\) drinks: \\(40 ÷ 4 = 10\\), so the statement is true.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Nine batters' runs are grouped in tens. How many scores are in the class \\(10\\)-\\(19\\)? Data (runs): \\(14\\), \\(27\\), \\(19\\), \\(7\\), \\(10\\), \\(33\\), \\(18\\), \\(20\\), \\(9\\)",
    "options": [
      {
        "text": "\\(4\\) scores",
        "correct": true,
        "feedback": "Correct. The class \\(10\\)-\\(19\\) runs from \\(10\\) up to \\(19\\), so it holds \\(14\\), \\(19\\), \\(10\\) and \\(18\\), and \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) scores."
      },
      {
        "text": "\\(3\\) scores",
        "correct": false,
        "feedback": "Chose \\(3\\) scores. Put \\(19\\) in the class \\(20\\)-\\(29\\), as if being close to \\(20\\) moved it up, so only \\(3\\) scores were left in \\(10\\)-\\(19\\). But \\(19\\) lies between \\(10\\) and \\(19\\): the class holds \\(14\\), \\(19\\), \\(10\\) and \\(18\\), and \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) scores.",
        "misconceptionId": "G6-CLASSES:d7-B"
      },
      {
        "text": "\\(5\\) scores",
        "correct": false,
        "feedback": "Chose \\(5\\) scores. Counted \\(20\\) in the class \\(10\\)-\\(19\\) because the class seemed to end at \\(20\\), making \\(5\\) scores, but \\(20\\) starts the class \\(20\\)-\\(29\\). Without it the class holds \\(14\\), \\(19\\), \\(10\\) and \\(18\\), so \\(4\\) scores.",
        "misconceptionId": "G6-CLASSES:d7-C"
      },
      {
        "text": "\\(6\\) scores",
        "correct": false,
        "feedback": "Chose \\(6\\) scores. Counted all \\(6\\) scores under \\(20\\), so \\(7\\) and \\(9\\) from the class \\(0\\)-\\(9\\) came in as well. The class \\(10\\)-\\(19\\) starts at \\(10\\) and holds \\(14\\), \\(19\\), \\(10\\) and \\(18\\), so \\(4\\) scores.",
        "misconceptionId": "G6-CLASSES:d7-D"
      }
    ],
    "backward": "6Dh1, grouped discrete data in a frequency table, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-CLASSES:d7-B",
        "description": "Chose \\(3\\) scores",
        "rootCause": "Grouped Class Boundary Misread — Put \\(19\\) in the class \\(20\\)-\\(29\\), as if being close to \\(20\\) moved it up, so only \\(3\\) scores were left in \\(10\\)-\\(19\\).",
        "remediation": "But \\(19\\) lies between \\(10\\) and \\(19\\): the class holds \\(14\\), \\(19\\), \\(10\\) and \\(18\\), and \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) scores."
      },
      {
        "misconceptionId": "G6-CLASSES:d7-C",
        "description": "Chose \\(5\\) scores",
        "rootCause": "Grouped Class Boundary Misread — Counted \\(20\\) in the class \\(10\\)-\\(19\\) because the class seemed to end at \\(20\\), making \\(5\\) scores, but \\(20\\) starts the class \\(20\\)-\\(29\\).",
        "remediation": "Without it the class holds \\(14\\), \\(19\\), \\(10\\) and \\(18\\), so \\(4\\) scores."
      },
      {
        "misconceptionId": "G6-CLASSES:d7-D",
        "description": "Chose \\(6\\) scores",
        "rootCause": "Grouped Class Boundary Misread — Counted all \\(6\\) scores under \\(20\\), so \\(7\\) and \\(9\\) from the class \\(0\\)-\\(9\\) came in as well.",
        "remediation": "The class \\(10\\)-\\(19\\) starts at \\(10\\) and holds \\(14\\), \\(19\\), \\(10\\) and \\(18\\), so \\(4\\) scores."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "In the line graph, what was the plant's greatest rise in one week?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 298 596\" width=\"298\" height=\"596\" role=\"img\" aria-label=\"A bean plant graph drawn on a coordinate grid with t from 0 to 6 and H from 0 to 36; one square across is 1 week and one square up is 2 cm; a graph is drawn in straight sections through (0, 4), (1, 8), the point at t = 2, the point at t = 3, (4, 28), (5, 32), (6, 34); the H values at t = 2 and 3 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bean plant graph drawn on a coordinate grid with t from 0 to 6 and H from 0 to 36; one square across is 1 week and one square up is 2 cm; a graph is drawn in straight sections through (0, 4), (1, 8), the point at t = 2, the point at t = 3, (4, 28), (5, 32), (6, 34); the H values at t = 2 and 3 are to be read from the graph.</title>\n<text class=\"caption\" x=\"149.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">bean plant graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"202\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"202\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"202\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"202\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"202\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"202\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"202\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"202\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"202\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"202\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"202\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"202\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"202\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"202\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"202\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"562\" x2=\"214\" y2=\"562\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"220,562 211,557 211,567\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"572\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"218\" y=\"582\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (week)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">H (cm)</text>\n<text class=\"xt\" x=\"62\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"577\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"origin\" x=\"29\" y=\"577\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,506 62,450 90,394 118,198 146,170 174,114 202,86\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"506\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"450\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"394\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) cm",
        "correct": false,
        "feedback": "Chose \\(16\\) cm. Measured from week \\(2\\) to week \\(4\\), \\(28 − 12 = 16\\), which runs one week past the steep section; the rise in one week is \\(26 − 12 = 14\\).",
        "misconceptionId": "G6-DATATYPE:d8-A"
      },
      {
        "text": "\\(14\\) cm",
        "correct": true,
        "feedback": "Correct. The heights at weeks \\(0\\) to \\(6\\) are \\(4\\), \\(8\\), \\(12\\), \\(26\\), \\(28\\), \\(32\\) and \\(34\\) cm. The weekly rises are \\(4\\), \\(4\\), \\(14\\), \\(2\\), \\(4\\) and \\(2\\), and the greatest is \\(26 − 12 = 14\\), so \\(14\\) cm."
      },
      {
        "text": "\\(26\\) cm",
        "correct": false,
        "feedback": "Chose \\(26\\) cm. Gave the height at week \\(3\\), where the steepest section ends, instead of how much the plant grew in that week: \\(26 − 12 = 14\\).",
        "misconceptionId": "G6-LINEREAD:d8-C"
      },
      {
        "text": "\\(30\\) cm",
        "correct": false,
        "feedback": "Chose \\(30\\) cm. Found the rise over all six weeks, \\(34 − 4 = 30\\), instead of the greatest rise in a single week.",
        "misconceptionId": "G6-LINEREAD:d8-D"
      }
    ],
    "backward": "6Dh1, representing, extracting and interpreting data in tables, graphs, charts and diagrams, including line graphs, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DATATYPE:d8-A",
        "description": "Chose \\(16\\) cm",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Measured from week \\(2\\) to week \\(4\\), \\(28 − 12 = 16\\), which runs one week past the steep section; the rise in one week is \\(26 − 12 = 14\\).",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G6-LINEREAD:d8-C",
        "description": "Chose \\(26\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Gave the height at week \\(3\\), where the steepest section ends, instead of how much the plant grew in that week: \\(26 − 12 = 14\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:d8-D",
        "description": "Chose \\(30\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Found the rise over all six weeks, \\(34 − 4 = 30\\), instead of the greatest rise in a single week.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "In the dual bar chart, how many more girls than boys chose kabaddi?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 267 340\" width=\"267\" height=\"340\" role=\"img\" aria-label=\"A vertical dual bar chart titled “Games we like”, showing pupils for each game: cricket, kabaddi and chess, with two bars for each: Boys and Girls; one square is 2 pupils and the axis is numbered every 2 from 0 to 20; Boys: cricket 16, chess 6; Girls: cricket 14, chess 12; the Boys bar for kabaddi and the Girls bar for kabaddi are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical dual bar chart titled “Games we like”, showing pupils for each game: cricket, kabaddi and chess, with two bars for each: Boys and Girls; one square is 2 pupils and the axis is numbered every 2 from 0 to 20; Boys: cricket 16, chess 6; Girls: cricket 14, chess 12; the Boys bar for kabaddi and the Girls bar for kabaddi are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"267\" height=\"340\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch9d5150d4-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"133.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Games we like</text>\n<rect class=\"swatch\" data-series=\"Boys\" x=\"70.96\" y=\"42\" width=\"14\" height=\"14\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"90.96\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Boys\" fill=\"#1f2937\">Boys</text>\n<rect class=\"swatch\" data-series=\"Girls\" x=\"138.72\" y=\"42\" width=\"14\" height=\"14\" fill=\"url(#ch9d5150d4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"158.72\" y=\"53\" font-size=\"12\" text-anchor=\"start\" data-series=\"Girls\" fill=\"#1f2937\">Girls</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"288\" x2=\"252.88\" y2=\"288\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"268\" x2=\"252.88\" y2=\"268\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"248\" x2=\"252.88\" y2=\"248\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"228\" x2=\"252.88\" y2=\"228\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"208\" x2=\"252.88\" y2=\"208\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"188\" x2=\"252.88\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"168\" x2=\"252.88\" y2=\"168\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"148\" x2=\"252.88\" y2=\"148\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"128\" x2=\"252.88\" y2=\"128\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"108\" x2=\"252.88\" y2=\"108\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"88\" x2=\"252.88\" y2=\"88\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"76\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">pupils</text>\n<text class=\"tick\" x=\"30.88\" y=\"292\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"272\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"252\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"232\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"212\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"192\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"172\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"152\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"132\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"112\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"92\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"cat-label\" x=\"72.88\" y=\"304\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"cricket\" fill=\"#1f2937\">cricket</text>\n<text class=\"cat-label\" x=\"144.88\" y=\"304\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"kabaddi\" fill=\"#1f2937\">kabaddi</text>\n<text class=\"cat-label\" x=\"216.88\" y=\"304\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"chess\" fill=\"#1f2937\">chess</text>\n<rect class=\"bar\" data-cat=\"cricket\" data-series=\"Boys\" x=\"48.88\" y=\"128\" width=\"24\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"cricket\" data-series=\"Girls\" x=\"72.88\" y=\"148\" width=\"24\" height=\"140\" fill=\"url(#ch9d5150d4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"kabaddi\" data-series=\"Boys\" x=\"120.88\" y=\"208\" width=\"24\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"kabaddi\" data-series=\"Girls\" x=\"144.88\" y=\"108\" width=\"24\" height=\"180\" fill=\"url(#ch9d5150d4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"chess\" data-series=\"Boys\" x=\"192.88\" y=\"228\" width=\"24\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"chess\" data-series=\"Girls\" x=\"216.88\" y=\"168\" width=\"24\" height=\"120\" fill=\"url(#ch9d5150d4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"288\" x2=\"252.88\" y2=\"288\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"288\" x2=\"36.88\" y2=\"88\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"144.88\" y=\"324\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">game</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) pupils",
        "correct": true,
        "feedback": "Correct. The Girls bar for kabaddi is \\(9\\) squares, \\(9 × 2 = 18\\), and the Boys bar is \\(4\\) squares, \\(4 × 2 = 8\\), so \\(18 − 8 = 10\\) more girls."
      },
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Compared the chess bars next to kabaddi, \\(12 − 6 = 6\\), instead of the kabaddi pair, which gives \\(18 − 8 = 10\\).",
        "misconceptionId": "G6-COMPARE:d9-B"
      },
      {
        "text": "\\(26\\) pupils",
        "correct": false,
        "feedback": "Chose \\(26\\) pupils. Added the two kabaddi bars, \\(18 + 8 = 26\\), which gives how many chose kabaddi in all, not how many more girls there are.",
        "misconceptionId": "G6-OTHER:d9-C"
      },
      {
        "text": "\\(18\\) pupils",
        "correct": false,
        "feedback": "Chose \\(18\\) pupils. Read only the Girls bar for kabaddi and gave its \\(18\\) pupils, without taking away the \\(8\\) boys.",
        "misconceptionId": "G6-BARREAD:d9-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers dual or compound bar charts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COMPARE:d9-B",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Values Not Actually Compared — Compared the chess bars next to kabaddi, \\(12 − 6 = 6\\), instead of the kabaddi pair, which gives \\(18 − 8 = 10\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G6-OTHER:d9-C",
        "description": "Chose \\(26\\) pupils",
        "rootCause": "Not Yet Grouped (Grade 6) — Added the two kabaddi bars, \\(18 + 8 = 26\\), which gives how many chose kabaddi in all, not how many more girls there are.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G6-BARREAD:d9-D",
        "description": "Chose \\(18\\) pupils",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read only the Girls bar for kabaddi and gave its \\(18\\) pupils, without taking away the \\(8\\) boys.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A drawing pin was dropped many times. Find the experimental probability of landing point up. Table: point up \\(20\\), point down \\(30\\)",
    "options": [
      {
        "text": "\\(\\frac{2}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{2}{3}\\). Put the \\(20\\) point-up drops over the \\(30\\) point-down drops, \\(\\frac{20}{30} = \\frac{2}{3}\\), instead of over all the drops. \\(20 + 30 = 50\\) drops, so \\(\\frac{20}{50} = \\frac{2}{5}\\).",
        "misconceptionId": "G6-EXPPROB:d10-A"
      },
      {
        "text": "\\(\\frac{2}{5}\\)",
        "correct": true,
        "feedback": "Correct. The pin was dropped \\(20 + 30 = 50\\) times and landed point up \\(20\\) times, so the experimental probability is \\(\\frac{20}{50} = \\frac{2}{5}\\)."
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Gave each of the two ways of landing an even chance, a guess made without the results, but the question asks what the drops showed. \\(20 + 30 = 50\\), so \\(\\frac{20}{50} = \\frac{2}{5}\\).",
        "misconceptionId": "G6-WRONGQ:d10-C"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Used the point-down count, \\(\\frac{30}{50} = \\frac{3}{5}\\), which is the experimental probability of point down. Point up landed \\(20\\) times, so \\(\\frac{20}{50} = \\frac{2}{5}\\).",
        "misconceptionId": "G6-LINEREAD:d10-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers experimental probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EXPPROB:d10-A",
        "description": "Chose \\(\\frac{2}{3}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Put the \\(20\\) point-up drops over the \\(30\\) point-down drops, \\(\\frac{20}{30} = \\frac{2}{3}\\), instead of over all the drops.",
        "remediation": "\\(20 + 30 = 50\\) drops, so \\(\\frac{20}{50} = \\frac{2}{5}\\)."
      },
      {
        "misconceptionId": "G6-WRONGQ:d10-C",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Wrong Value Reported — Gave each of the two ways of landing an even chance, a guess made without the results, but the question asks what the drops showed.",
        "remediation": "\\(20 + 30 = 50\\), so \\(\\frac{20}{50} = \\frac{2}{5}\\)."
      },
      {
        "misconceptionId": "G6-LINEREAD:d10-D",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Line Graph Point or Change Misread — Used the point-down count, \\(\\frac{30}{50} = \\frac{3}{5}\\), which is the experimental probability of point down.",
        "remediation": "Point up landed \\(20\\) times, so \\(\\frac{20}{50} = \\frac{2}{5}\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Asha recorded the rainfall on six days. Find the mean daily rainfall. Data (mm): \\(24\\), \\(0\\), \\(11\\), \\(28\\), \\(10\\), \\(17\\)",
    "options": [
      {
        "text": "\\(18\\) mm",
        "correct": false,
        "feedback": "Chose \\(18\\) mm. Left out the dry day and divided by \\(5\\), \\(90 ÷ 5 = 18\\), but a day with \\(0\\) mm is still one of the six days. \\(90 ÷ 6 = 15\\), so \\(15\\) mm.",
        "misconceptionId": "G6-MEANCOUNT:d11-A"
      },
      {
        "text": "\\(90\\) mm",
        "correct": false,
        "feedback": "Chose \\(90\\) mm. Added the six amounts, \\(24 + 0 + 11 + 28 + 10 + 17 = 90\\), and gave the total for all six days instead of dividing. \\(90 ÷ 6 = 15\\), so \\(15\\) mm.",
        "misconceptionId": "G6-OPSWAP:d11-B"
      },
      {
        "text": "\\(14\\) mm",
        "correct": false,
        "feedback": "Chose \\(14\\) mm. Ordered the amounts, \\(0\\), \\(10\\), \\(11\\), \\(17\\), \\(24\\), \\(28\\), and went half-way between the middle pair, \\(11 + 17 = 28\\) and \\(28 ÷ 2 = 14\\), which is the median. The mean is \\(90 ÷ 6 = 15\\), so \\(15\\) mm.",
        "misconceptionId": "G6-MEDIANORDER:d11-C"
      },
      {
        "text": "\\(15\\) mm",
        "correct": true,
        "feedback": "Correct. \\(24 + 0 + 11 + 28 + 10 + 17 = 90\\), and there are \\(6\\) days, the dry one included: \\(90 ÷ 6 = 15\\), so \\(15\\) mm."
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEANCOUNT:d11-A",
        "description": "Chose \\(18\\) mm",
        "rootCause": "Mean Shared by the Wrong Count — Left out the dry day and divided by \\(5\\), \\(90 ÷ 5 = 18\\), but a day with \\(0\\) mm is still one of the six days.",
        "remediation": "\\(90 ÷ 6 = 15\\), so \\(15\\) mm."
      },
      {
        "misconceptionId": "G6-OPSWAP:d11-B",
        "description": "Chose \\(90\\) mm",
        "rootCause": "Wrong Operation Substituted — Added the six amounts, \\(24 + 0 + 11 + 28 + 10 + 17 = 90\\), and gave the total for all six days instead of dividing.",
        "remediation": "\\(90 ÷ 6 = 15\\), so \\(15\\) mm."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:d11-C",
        "description": "Chose \\(14\\) mm",
        "rootCause": "Median Taken Without Ordering the Data — Ordered the amounts, \\(0\\), \\(10\\), \\(11\\), \\(17\\), \\(24\\), \\(28\\), and went half-way between the middle pair, \\(11 + 17 = 28\\) and \\(28 ÷ 2 = 14\\), which is the median.",
        "remediation": "The mean is \\(90 ÷ 6 = 15\\), so \\(15\\) mm."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "All \\(40\\) pupils in a class chose one game. Find the missing number for chess. Table: cricket \\(8\\), kabaddi \\(5\\), chess ☐, hockey \\(4\\)",
    "options": [
      {
        "text": "\\(10\\) pupils",
        "correct": false,
        "feedback": "Chose \\(10\\) pupils. Shared the \\(40\\) pupils equally among the \\(4\\) games, \\(40 ÷ 4 = 10\\), but the other games are given: \\(8 + 5 + 4 = 17\\), so \\(40 − 17 = 23\\) chose chess.",
        "misconceptionId": "G6-MEANCOUNT:d12-A"
      },
      {
        "text": "\\(17\\) pupils",
        "correct": false,
        "feedback": "Chose \\(17\\) pupils. Stopped after adding the known games, \\(8 + 5 + 4 = 17\\); the question asks for the rest of the class: \\(40 − 17 = 23\\).",
        "misconceptionId": "G6-WRONGQ:d12-B"
      },
      {
        "text": "\\(23\\) pupils",
        "correct": true,
        "feedback": "Correct. The known games hold \\(8 + 5 + 4 = 17\\) pupils, and the class has \\(40\\), so \\(40 − 17 = 23\\) pupils chose chess."
      },
      {
        "text": "\\(27\\) pupils",
        "correct": false,
        "feedback": "Chose \\(27\\) pupils. Took away only cricket and kabaddi, \\(40 − 8 − 5 = 27\\), and left hockey's \\(4\\) pupils in; \\(27 − 4 = 23\\), so \\(23\\) chose chess.",
        "misconceptionId": "G6-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Earlier in this chapter: a frequency table's total; working back to a missing count is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEANCOUNT:d12-A",
        "description": "Chose \\(10\\) pupils",
        "rootCause": "Mean Shared by the Wrong Count — Shared the \\(40\\) pupils equally among the \\(4\\) games, \\(40 ÷ 4 = 10\\), but the other games are given: \\(8 + 5 + 4 = 17\\), so \\(40 − 17 = 23\\) chose chess.",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G6-WRONGQ:d12-B",
        "description": "Chose \\(17\\) pupils",
        "rootCause": "Wrong Value Reported — Stopped after adding the known games, \\(8 + 5 + 4 = 17\\); the question asks for the rest of the class: \\(40 − 17 = 23\\).",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d12-D",
        "description": "Chose \\(27\\) pupils",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took away only cricket and kabaddi, \\(40 − 8 − 5 = 27\\), and left hockey's \\(4\\) pupils in; \\(27 − 4 = 23\\), so \\(23\\) chose chess.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Sana counts the pupils asked, with one cell missing. Which line contains the first mistake? Table: Boys — tea \\(12\\), milk \\(8\\), total \\(20\\); Girls — tea ☐, milk \\(9\\), total \\(16\\) Line \\(1\\): girls with tea: \\(16 − 9 = 7\\) Line \\(2\\): pupils with tea: \\(20 + 7 = 27\\) Line \\(3\\): pupils with milk: \\(8 + 9 = 17\\) Line \\(4\\): pupils asked: \\(27 + 17 = 44\\)",
    "options": [
      {
        "text": "Line \\(1\\) (girls with tea: \\(16 − 9 = 7\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (girls with tea: \\(16 − 9 = 7\\)). Expected the missing cell to come from the cell above it, \\(16 − 12 = 4\\), so \\(16 − 9\\) looked wrong. The box is in the Girls row: \\(16\\) girls, \\(9\\) chose milk, and \\(16 − 9 = 7\\) is right. The first wrong line is Line \\(2\\).",
        "misconceptionId": "G6-LINEJUDGE:d13-A"
      },
      {
        "text": "Line \\(4\\) (pupils asked: \\(27 + 17 = 44\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (pupils asked: \\(27 + 17 = 44\\)). Spotted that the final total is too big, but Line \\(4\\) adds its two numbers correctly; the error entered at Line \\(2\\). With \\(12 + 7 = 19\\) tea drinkers the total is \\(19 + 17 = 36\\), the same as \\(20 + 16 = 36\\).",
        "misconceptionId": "G6-WRONGOP:d13-B"
      },
      {
        "text": "Line \\(3\\) (pupils with milk: \\(8 + 9 = 17\\))",
        "correct": false,
        "feedback": "Chose Line \\(3\\) (pupils with milk: \\(8 + 9 = 17\\)). Saw that \\(20 + 16 = 36\\) gives the pupils at once and took the longer milk line for the mistake, but a long way round is not wrong: \\(8 + 9 = 17\\). Line \\(2\\) is wrong, since \\(12 + 7 = 19\\) pupils chose tea.",
        "misconceptionId": "G6-ROUND:d13-C"
      },
      {
        "text": "Line \\(2\\) (pupils with tea: \\(20 + 7 = 27\\))",
        "correct": true,
        "feedback": "Correct. Line \\(2\\) adds the boys' row total, \\(20\\), where it needs the \\(12\\) boys who chose tea: it should be \\(12 + 7 = 19\\). Lines \\(1\\) and \\(3\\) are right."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers two-way tables.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d13-A",
        "description": "Chose Line \\(1\\) (girls with tea: \\(16 − 9 = 7\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Expected the missing cell to come from the cell above it, \\(16 − 12 = 4\\), so \\(16 − 9\\) looked wrong.",
        "remediation": "The box is in the Girls row: \\(16\\) girls, \\(9\\) chose milk, and \\(16 − 9 = 7\\) is right. The first wrong line is Line \\(2\\)."
      },
      {
        "misconceptionId": "G6-WRONGOP:d13-B",
        "description": "Chose Line \\(4\\) (pupils asked: \\(27 + 17 = 44\\))",
        "rootCause": "Wrong Operation Substituted — Spotted that the final total is too big, but Line \\(4\\) adds its two numbers correctly; the error entered at Line \\(2\\).",
        "remediation": "With \\(12 + 7 = 19\\) tea drinkers the total is \\(19 + 17 = 36\\), the same as \\(20 + 16 = 36\\)."
      },
      {
        "misconceptionId": "G6-ROUND:d13-C",
        "description": "Chose Line \\(3\\) (pupils with milk: \\(8 + 9 = 17\\))",
        "rootCause": "Rounding or Significant Figures Error — Saw that \\(20 + 16 = 36\\) gives the pupils at once and took the longer milk line for the mistake, but a long way round is not wrong: \\(8 + 9 = 17\\).",
        "remediation": "Line \\(2\\) is wrong, since \\(12 + 7 = 19\\) pupils chose tea."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "How many degrees stand for one pupil in a pie chart of this survey? Table: walk \\(8\\), bus \\(7\\), cycle \\(5\\)",
    "options": [
      {
        "text": "\\(24\\)°",
        "correct": false,
        "feedback": "Chose \\(24\\)°. Added only the walk and bus pupils, \\(8 + 7 = 15\\), then \\(360 ÷ 15 = 24\\); the cycle pupils count too, so the total is \\(20\\).",
        "misconceptionId": "G6-PIEANGLE:d14-A"
      },
      {
        "text": "\\(5\\)°",
        "correct": false,
        "feedback": "Chose \\(5\\)°. Shared \\(100\\) among the \\(20\\) pupils, \\(100 ÷ 20 = 5\\), as if the pie chart were in percentages; a full turn is \\(360\\)°, not \\(100\\).",
        "misconceptionId": "G6-PIEANGLE:d14-B"
      },
      {
        "text": "\\(18\\)°",
        "correct": true,
        "feedback": "Correct. The survey has \\(8 + 7 + 5 = 20\\) pupils, and the whole pie chart is \\(360\\)°, so one pupil is \\(360 ÷ 20 = 18\\), so \\(18\\)°."
      },
      {
        "text": "\\(45\\)°",
        "correct": false,
        "feedback": "Chose \\(45\\)°. Divided \\(360\\) by the \\(8\\) walkers, \\(360 ÷ 8 = 45\\), using one group's count instead of the total of \\(20\\) pupils.",
        "misconceptionId": "G6-PIEANGLE:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pie charts; \\(360\\)° about a point from Chapter 9 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:d14-A",
        "description": "Chose \\(24\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Added only the walk and bus pupils, \\(8 + 7 = 15\\), then \\(360 ÷ 15 = 24\\); the cycle pupils count too, so the total is \\(20\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d14-B",
        "description": "Chose \\(5\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Shared \\(100\\) among the \\(20\\) pupils, \\(100 ÷ 20 = 5\\), as if the pie chart were in percentages; a full turn is \\(360\\)°, not \\(100\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d14-D",
        "description": "Chose \\(45\\)°",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Divided \\(360\\) by the \\(8\\) walkers, \\(360 ÷ 8 = 45\\), using one group's count instead of the total of \\(20\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "Salma finds how many pupils chose tea or milk. Which line contains the first mistake? Pictogram (one symbol = \\(4\\) pupils): tea \\(5\\), milk \\(3\\) and a half, juice \\(2\\) Line \\(1\\): tea \\(5 × 4 = 20\\) Line \\(2\\): milk \\(3 × 4 = 12\\) Line \\(3\\): \\(20 + 12 = 32\\) Line \\(4\\): \\(32\\) pupils chose tea or milk",
    "options": [
      {
        "text": "Line \\(2\\) (milk \\(3 × 4 = 12\\))",
        "correct": true,
        "feedback": "Correct. Milk has \\(3\\) and a half symbols, but Line \\(2\\) drops the half; the half symbol is \\(4 ÷ 2 = 2\\) pupils, so milk is \\(12 + 2 = 14\\) pupils, not \\(12\\)."
      },
      {
        "text": "Line \\(1\\) (tea \\(5 × 4 = 20\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (tea \\(5 × 4 = 20\\)). Treated the key as a number to add, \\(5 + 4 = 9\\), so the × \\(4\\) looked wrong; each of the \\(5\\) symbols is \\(4\\) pupils, and \\(5 × 4 = 20\\) is right.",
        "misconceptionId": "G6-LINEJUDGE:d15-B"
      },
      {
        "text": "Line \\(3\\) \\((20 + 12 = 32)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((20 + 12 = 32)\\). Took \"tea or milk\" to mean only one drink, so adding the rows looked wrong; both rows count, and \\(20 + 12 = 32\\) is a true sum of the \\(12\\) Line \\(2\\) gave.",
        "misconceptionId": "G6-LINEJUDGE:d15-C"
      },
      {
        "text": "Line \\(4\\) (\\(32\\) pupils chose tea or milk)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (\\(32\\) pupils chose tea or milk). Checked the total against \\(20 + 14 = 34\\), saw \\(32\\) was wrong and blamed the line where it shows; the first wrong step is Line \\(2\\), which drops the half.",
        "misconceptionId": "G6-STEP:d15-D"
      }
    ],
    "backward": "6Dh1, reading a pictogram with its key, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEJUDGE:d15-B",
        "description": "Chose Line \\(1\\) (tea \\(5 × 4 = 20\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Treated the key as a number to add, \\(5 + 4 = 9\\), so the × \\(4\\) looked wrong; each of the \\(5\\) symbols is \\(4\\) pupils, and \\(5 × 4 = 20\\) is right.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:d15-C",
        "description": "Chose Line \\(3\\) \\((20 + 12 = 32)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Took \"tea or milk\" to mean only one drink, so adding the rows looked wrong; both rows count, and \\(20 + 12 = 32\\) is a true sum of the \\(12\\) Line \\(2\\) gave.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      },
      {
        "misconceptionId": "G6-STEP:d15-D",
        "description": "Chose Line \\(4\\) (\\(32\\) pupils chose tea or milk)",
        "rootCause": "Error Location Misidentified — Checked the total against \\(20 + 14 = 34\\), saw \\(32\\) was wrong and blamed the line where it shows; the first wrong step is Line \\(2\\), which drops the half.",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "Cards are numbered \\(1\\) to \\(20\\). Find the probability of a multiple of \\(5\\).",
    "options": [
      {
        "text": "\\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{4}\\). Put the \\(4\\) multiples of \\(5\\) over the \\(16\\) cards that are not multiples, \\(\\frac{4}{16} = \\frac{1}{4}\\), instead of over all \\(20\\) cards. \\(\\frac{4}{20} = \\frac{1}{5}\\).",
        "misconceptionId": "G6-PROBTOTAL:d16-A"
      },
      {
        "text": "\\(\\frac{1}{5}\\)",
        "correct": true,
        "feedback": "Correct. The multiples of \\(5\\) are \\(5\\), \\(10\\), \\(15\\) and \\(20\\), which is \\(4\\) of the \\(20\\) cards, so the probability is \\(\\frac{4}{20} = \\frac{1}{5}\\)."
      },
      {
        "text": "\\(\\frac{3}{20}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{20}\\). Listed \\(5\\), \\(10\\) and \\(15\\) but stopped before \\(20\\), which is also a multiple of \\(5\\). With \\(20\\) there are \\(4\\) multiples, so \\(\\frac{4}{20} = \\frac{1}{5}\\).",
        "misconceptionId": "G6-MULTIPLES:d16-C"
      },
      {
        "text": "\\(\\frac{4}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{5}\\). Counted the cards that are not multiples of \\(5\\), \\(20 − 4 = 16\\), and \\(\\frac{16}{20} = \\frac{4}{5}\\) is the probability of not a multiple. The multiples give \\(\\frac{4}{20} = \\frac{1}{5}\\).",
        "misconceptionId": "G6-PROBTOTAL:d16-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers theoretical probability; Chapter 4 of this grade for lowest terms.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:d16-A",
        "description": "Chose \\(\\frac{1}{4}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(4\\) multiples of \\(5\\) over the \\(16\\) cards that are not multiples, \\(\\frac{4}{16} = \\frac{1}{4}\\), instead of over all \\(20\\) cards.",
        "remediation": "\\(\\frac{4}{20} = \\frac{1}{5}\\)."
      },
      {
        "misconceptionId": "G6-MULTIPLES:d16-C",
        "description": "Chose \\(\\frac{3}{20}\\)",
        "rootCause": "Multiple Missed When Counting in a Table — Listed \\(5\\), \\(10\\) and \\(15\\) but stopped before \\(20\\), which is also a multiple of \\(5\\).",
        "remediation": "With \\(20\\) there are \\(4\\) multiples, so \\(\\frac{4}{20} = \\frac{1}{5}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d16-D",
        "description": "Chose \\(\\frac{4}{5}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the cards that are not multiples of \\(5\\), \\(20 − 4 = 16\\), and \\(\\frac{16}{20} = \\frac{4}{5}\\) is the probability of not a multiple.",
        "remediation": "The multiples give \\(\\frac{4}{20} = \\frac{1}{5}\\)."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "The mean of these five marks is \\(14\\). Find the missing mark. Data: \\(12\\), \\(9\\), ☐, \\(18\\), \\(15\\)",
    "options": [
      {
        "text": "\\(14\\)",
        "correct": false,
        "feedback": "Chose \\(14\\). Gave the mean itself as the missing mark, as if the missing mark had to equal the mean. The five marks total \\(5 × 14 = 70\\), the known four make \\(12 + 9 + 18 + 15 = 54\\), and \\(70 − 54 = 16\\).",
        "misconceptionId": "G6-AVGTYPE:d17-A"
      },
      {
        "text": "\\(2\\)",
        "correct": false,
        "feedback": "Chose \\(2\\). Multiplied the mean by \\(4\\), the number of marks given, \\(4 × 14 = 56\\), and \\(56 − 54 = 2\\), but there are five marks. \\(5 × 14 = 70\\) and \\(70 − 54 = 16\\).",
        "misconceptionId": "G6-AVGTYPE:d17-B"
      },
      {
        "text": "\\(70\\)",
        "correct": false,
        "feedback": "Chose \\(70\\). Multiplied the mean by the count, \\(5 × 14 = 70\\), and stopped at the total without taking away the four known marks. \\(70 − 54 = 16\\).",
        "misconceptionId": "G6-AVGTYPE:d17-C"
      },
      {
        "text": "\\(16\\)",
        "correct": true,
        "feedback": "Correct. The five marks total \\(5 × 14 = 70\\). The four known marks make \\(12 + 9 + 18 + 15 = 54\\), so the missing mark is \\(70 − 54 = 16\\)."
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years, extended here to working back from the mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:d17-A",
        "description": "Chose \\(14\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the mean itself as the missing mark, as if the missing mark had to equal the mean.",
        "remediation": "The five marks total \\(5 × 14 = 70\\), the known four make \\(12 + 9 + 18 + 15 = 54\\), and \\(70 − 54 = 16\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d17-B",
        "description": "Chose \\(2\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Multiplied the mean by \\(4\\), the number of marks given, \\(4 × 14 = 56\\), and \\(56 − 54 = 2\\), but there are five marks.",
        "remediation": "\\(5 × 14 = 70\\) and \\(70 − 54 = 16\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d17-C",
        "description": "Chose \\(70\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Multiplied the mean by the count, \\(5 × 14 = 70\\), and stopped at the total without taking away the four known marks.",
        "remediation": "\\(70 − 54 = 16\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "The bar chart shows the results of rolling a dice. Is the dice fair?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 387 376\" width=\"387\" height=\"376\" role=\"img\" aria-label=\"A vertical bar chart titled “Rolling one dice”, showing rolls for each number rolled: one, two, three, four, five and six; one square is 2 rolls and the axis is numbered every 2 from 0 to 26; values: one 8, two 6, three 8, four 6, five 8; the bar for six is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Rolling one dice”, showing rolls for each number rolled: one, two, three, four, five and six; one square is 2 rolls and the axis is numbered every 2 from 0 to 26; values: one 8, two 6, three 8, four 6, five 8; the bar for six is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"387\" height=\"376\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"193.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Rolling one dice</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"324\" x2=\"372.88\" y2=\"324\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"304\" x2=\"372.88\" y2=\"304\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"284\" x2=\"372.88\" y2=\"284\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"372.88\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"372.88\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"372.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"372.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"372.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"372.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"372.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"372.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"372.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"372.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"372.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">rolls</text>\n<text class=\"tick\" x=\"30.88\" y=\"328\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"308\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"288\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"one\" fill=\"#1f2937\">one</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"two\" fill=\"#1f2937\">two</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"three\" fill=\"#1f2937\">three</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"four\" fill=\"#1f2937\">four</text>\n<text class=\"cat-label\" x=\"288.88\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"five\" fill=\"#1f2937\">five</text>\n<text class=\"cat-label\" x=\"344.88\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"six\" fill=\"#1f2937\">six</text>\n<rect class=\"bar\" data-cat=\"one\" x=\"48.88\" y=\"244\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"two\" x=\"104.88\" y=\"264\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"three\" x=\"160.88\" y=\"244\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"four\" x=\"216.88\" y=\"264\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"five\" x=\"272.88\" y=\"244\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"six\" x=\"328.88\" y=\"84\" width=\"32\" height=\"240\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"324\" x2=\"372.88\" y2=\"324\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"324\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"204.88\" y=\"360\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">number rolled</text>\n</svg></div>",
    "options": [
      {
        "text": "Yes: every number from one to six was rolled at least \\(6\\) times",
        "correct": false,
        "feedback": "Chose Yes: every number from one to six was rolled at least \\(6\\) times. Accepted fairness because every number turned up, but a fair dice gives each number about the same share; the six bar reaches \\(24\\) rolls, far more than any other number.",
        "misconceptionId": "G6-ALWAYSTRUE:d18-A"
      },
      {
        "text": "No: the six bar alone is \\(\\frac{2}{5}\\) of all the rolls, far above \\(\\frac{1}{6}\\)",
        "correct": true,
        "feedback": "Correct. The six bar reaches \\(24\\) rolls on the axis; all the bars make \\(8 + 6 + 8 + 6 + 8 + 24 = 60\\) rolls, and \\(\\frac{24}{60} = \\frac{2}{5}\\), far above the \\(\\frac{1}{6}\\) of a fair dice, so the dice is very likely unfair; an experiment can make this likely, never certain."
      },
      {
        "text": "No: the sixes are \\(\\frac{2}{3}\\) of the other rolls, far above \\(\\frac{1}{6}\\)",
        "correct": false,
        "feedback": "Chose No: the sixes are \\(\\frac{2}{3}\\) of the other rolls, far above \\(\\frac{1}{6}\\). Compared the sixes with the other rolls, \\(24\\) against \\(8 + 6 + 8 + 6 + 8 = 36\\), and \\(\\frac{24}{36} = \\frac{2}{3}\\); a probability compares with all \\(36 + 24 = 60\\) rolls, so \\(\\frac{24}{60} = \\frac{2}{5}\\).",
        "misconceptionId": "G6-EXPPROB:d18-C"
      },
      {
        "text": "Yes: a few dozen rolls are too few to show that a dice is unfair",
        "correct": false,
        "feedback": "Chose Yes: a few dozen rolls are too few to show that a dice is unfair. Dismissed a large sample: \\(8 + 6 + 8 + 6 + 8 + 24 = 60\\) rolls is plenty when one number comes up \\(24\\) times and the others \\(6\\) to \\(8\\) times.",
        "misconceptionId": "G6-SAMPLE:d18-D"
      }
    ],
    "backward": "Earlier in this chapter: a bar read with its scale, experimental probability and theoretical probability; comparing the two to judge a dice is new in this chapter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-ALWAYSTRUE:d18-A",
        "description": "Chose Yes: every number from one to six was rolled at least \\(6\\) times",
        "rootCause": "Statement Judged True or False From Too Few Cases (Not Checked) — Accepted fairness because every number turned up, but a fair dice gives each number about the same share; the six bar reaches \\(24\\) rolls, far more than any other number.",
        "remediation": "Test several values, including 0, 1 and a negative. One match does not make a statement always true; one failure makes it not always true."
      },
      {
        "misconceptionId": "G6-EXPPROB:d18-C",
        "description": "Chose No: the sixes are \\(\\frac{2}{3}\\) of the other rolls, far above \\(\\frac{1}{6}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Compared the sixes with the other rolls, \\(24\\) against \\(8 + 6 + 8 + 6 + 8 = 36\\), and \\(\\frac{24}{36} = \\frac{2}{3}\\); a probability compares with all \\(36 + 24 = 60\\) rolls, so \\(\\frac{24}{60} = \\frac{2}{5}\\).",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G6-SAMPLE:d18-D",
        "description": "Chose Yes: a few dozen rolls are too few to show that a dice is unfair",
        "rootCause": "Biased or Too-Small Sample Trusted — Dismissed a large sample: \\(8 + 6 + 8 + 6 + 8 + 24 = 60\\) rolls is plenty when one number comes up \\(24\\) times and the others \\(6\\) to \\(8\\) times.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "One count for this class of \\(30\\) is missing. How many play chess? Venn: only chess \\(8\\), both ☐, only music \\(11\\), neither \\(5\\)",
    "options": [
      {
        "text": "\\(14\\) pupils",
        "correct": true,
        "feedback": "Correct. The box is \\(30 − 8 − 11 − 5 = 6\\) pupils in both clubs. The chess circle holds only chess and both: \\(8 + 6 = 14\\), so \\(14\\) pupils."
      },
      {
        "text": "\\(8\\) pupils",
        "correct": false,
        "feedback": "Chose \\(8\\) pupils. Read only the 'only chess' region and passed over the box, so the pupils in both clubs were left out. The box is \\(30 − 8 − 11 − 5 = 6\\), and \\(8 + 6 = 14\\), so \\(14\\) pupils.",
        "misconceptionId": "G6-PROBTOTAL:d19-B"
      },
      {
        "text": "\\(19\\) pupils",
        "correct": false,
        "feedback": "Chose \\(19\\) pupils. Took every pupil outside 'only music' as a chess player, \\(30 − 11 = 19\\), which brings in the \\(5\\) pupils in no club. \\(19 − 5 = 14\\), so \\(14\\) pupils.",
        "misconceptionId": "G6-OVERLAP:d19-C"
      },
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Found the missing both count, \\(30 − 8 − 11 − 5 = 6\\), and stopped there, though the chess club also holds the \\(8\\) who play only chess. \\(8 + 6 = 14\\), so \\(14\\) pupils.",
        "misconceptionId": "G6-OVERLAP:d19-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers Venn counts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:d19-B",
        "description": "Chose \\(8\\) pupils",
        "rootCause": "Probability Not Put Over All the Outcomes — Read only the 'only chess' region and passed over the box, so the pupils in both clubs were left out.",
        "remediation": "The box is \\(30 − 8 − 11 − 5 = 6\\), and \\(8 + 6 = 14\\), so \\(14\\) pupils."
      },
      {
        "misconceptionId": "G6-OVERLAP:d19-C",
        "description": "Chose \\(19\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Took every pupil outside 'only music' as a chess player, \\(30 − 11 = 19\\), which brings in the \\(5\\) pupils in no club.",
        "remediation": "\\(19 − 5 = 14\\), so \\(14\\) pupils."
      },
      {
        "misconceptionId": "G6-OVERLAP:d19-D",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Found the missing both count, \\(30 − 8 − 11 − 5 = 6\\), and stopped there, though the chess club also holds the \\(8\\) who play only chess.",
        "remediation": "\\(8 + 6 = 14\\), so \\(14\\) pupils."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "In the line graph, what was the pond's depth on the first day above \\(40\\) cm?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 261 428\" width=\"261\" height=\"428\" role=\"img\" aria-label=\"A pond depth graph drawn on a coordinate grid with d from 0 to 5 and D from 0 to 60; one square across is 1 day and one square up is 5 cm; a graph is drawn in straight sections through (0, 20), (1, 30), (2, 35), the point at d = 3, the point at d = 4, (5, 40); the D values at d = 3 and 4 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pond depth graph drawn on a coordinate grid with d from 0 to 5 and D from 0 to 60; one square across is 1 day and one square up is 5 cm; a graph is drawn in straight sections through (0, 20), (1, 30), (2, 35), the point at d = 3, the point at d = 4, (5, 40); the D values at d = 3 and 4 are to be read from the graph.</title>\n<text class=\"caption\" x=\"130.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">pond depth graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"394\" x2=\"186\" y2=\"394\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,394 183,389 183,399\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"404\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"414\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">D (cm)</text>\n<text class=\"xt\" x=\"62\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">55</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"origin\" x=\"29\" y=\"409\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,282 62,226 90,198 118,114 146,86 174,170\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(55\\) cm",
        "correct": false,
        "feedback": "Chose \\(55\\) cm. Read the highest point, at day \\(4\\), instead of the first point above the \\(40\\) cm line, which comes a day earlier, at day \\(3\\).",
        "misconceptionId": "G6-LINEREAD:d20-A"
      },
      {
        "text": "\\(35\\) cm",
        "correct": false,
        "feedback": "Chose \\(35\\) cm. Read day \\(2\\), the last day before the line crosses \\(40\\) cm; \\(35\\) is below \\(40\\), and the first day above it is day \\(3\\).",
        "misconceptionId": "G6-LINEREAD:d20-B"
      },
      {
        "text": "\\(50\\) cm",
        "correct": true,
        "feedback": "Correct. The line first goes above the \\(40\\) cm grid line between day \\(2\\) and day \\(3\\). The point at day \\(3\\) is \\(10\\) squares up, and one square is \\(5\\) cm, so \\(10 × 5 = 50\\), so \\(50\\) cm."
      },
      {
        "text": "\\(15\\) cm",
        "correct": false,
        "feedback": "Chose \\(15\\) cm. Worked out the rise into day \\(3\\) from day \\(2\\), \\(50 − 35 = 15\\), instead of the depth at that point.",
        "misconceptionId": "G6-LINEREAD:d20-D"
      }
    ],
    "backward": "6Dh1, representing, extracting and interpreting data in tables, graphs, charts and diagrams, including line graphs, from earlier years; reading a value from axes from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:d20-A",
        "description": "Chose \\(55\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Read the highest point, at day \\(4\\), instead of the first point above the \\(40\\) cm line, which comes a day earlier, at day \\(3\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:d20-B",
        "description": "Chose \\(35\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Read day \\(2\\), the last day before the line crosses \\(40\\) cm; \\(35\\) is below \\(40\\), and the first day above it is day \\(3\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:d20-D",
        "description": "Chose \\(15\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Worked out the rise into day \\(3\\) from day \\(2\\), \\(50 − 35 = 15\\), instead of the depth at that point.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "How many saplings did Red house and Blue house plant together? Pictogram (one symbol = \\(10\\) saplings): Red house \\(4\\) and a half, Blue house \\(3\\) and a half, Green house \\(2\\)",
    "options": [
      {
        "text": "\\(90\\) saplings",
        "correct": false,
        "feedback": "Chose \\(90\\) saplings. Took both half symbols as whole ones, \\(5 + 4 = 9\\) symbols and \\(9 × 10 = 90\\), though each half is only \\(10 ÷ 2 = 5\\) saplings.",
        "misconceptionId": "G6-PICTKEY:d21-A"
      },
      {
        "text": "\\(70\\) saplings",
        "correct": false,
        "feedback": "Chose \\(70\\) saplings. Dropped both half symbols, \\(4 + 3 = 7\\) and \\(7 × 10 = 70\\), losing the \\(5 + 5 = 10\\) saplings they stand for.",
        "misconceptionId": "G6-PICTKEY:d21-B"
      },
      {
        "text": "\\(8\\) saplings",
        "correct": false,
        "feedback": "Chose \\(8\\) saplings. Counted the symbols, \\(4\\) and a half with \\(3\\) and a half making \\(8\\), and stopped without the key of \\(10\\) saplings.",
        "misconceptionId": "G6-PICTKEY:d21-C"
      },
      {
        "text": "\\(80\\) saplings",
        "correct": true,
        "feedback": "Correct. Red house is \\(4 × 10 = 40\\) and a half symbol \\(10 ÷ 2 = 5\\), so \\(45\\); Blue house is \\(3 × 10 = 30\\) and \\(5\\), so \\(35\\); together \\(45 + 35 = 80\\) saplings."
      }
    ],
    "backward": "6Dh1, reading a pictogram with its key, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d21-A",
        "description": "Chose \\(90\\) saplings",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Took both half symbols as whole ones, \\(5 + 4 = 9\\) symbols and \\(9 × 10 = 90\\), though each half is only \\(10 ÷ 2 = 5\\) saplings.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:d21-B",
        "description": "Chose \\(70\\) saplings",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Dropped both half symbols, \\(4 + 3 = 7\\) and \\(7 × 10 = 70\\), losing the \\(5 + 5 = 10\\) saplings they stand for.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:d21-C",
        "description": "Chose \\(8\\) saplings",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Counted the symbols, \\(4\\) and a half with \\(3\\) and a half making \\(8\\), and stopped without the key of \\(10\\) saplings.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "Six equal spinner sections are coloured as in the table. Are the colours equally likely? Table: red \\(3\\), blue \\(2\\), green \\(1\\)",
    "options": [
      {
        "text": "Yes, each colour is one of three outcomes",
        "correct": false,
        "feedback": "Chose Yes, each colour is one of three outcomes. Counted three colours and gave each the same chance, treating an unequal spinner as equally likely. Red covers \\(3\\) sections and green only \\(1\\), so red is more likely.",
        "misconceptionId": "G6-EQUALLIKELY:d22-A"
      },
      {
        "text": "Yes, all six sections are the same size",
        "correct": false,
        "feedback": "Chose Yes, all six sections are the same size. Confused the sections with the colours: each section is equally likely, but red has \\(3\\) of them and green \\(1\\). The colours are not equally likely.",
        "misconceptionId": "G6-EQUALLIKELY:d22-B"
      },
      {
        "text": "No, red has more sections than green",
        "correct": true,
        "feedback": "Correct. Count the sections for each colour: red \\(3\\), blue \\(2\\), green \\(1\\). Red has \\(3\\) equal sections and green has \\(1\\), so red is more likely than green and the colours are not equally likely."
      },
      {
        "text": "No, green is the most likely colour",
        "correct": false,
        "feedback": "Chose No, green is the most likely colour. Read the table the wrong way round, taking the smallest count as the most likely, but green has the fewest sections. Red, with \\(3\\) sections, is the most likely.",
        "misconceptionId": "G6-LIKELIHOOD:d22-D"
      }
    ],
    "backward": "6Db1, using the language of probability, likelihood and risk, including equally likely outcomes, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EQUALLIKELY:d22-A",
        "description": "Chose Yes, each colour is one of three outcomes",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Counted three colours and gave each the same chance, treating an unequal spinner as equally likely.",
        "remediation": "Red covers \\(3\\) sections and green only \\(1\\), so red is more likely."
      },
      {
        "misconceptionId": "G6-EQUALLIKELY:d22-B",
        "description": "Chose Yes, all six sections are the same size",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Confused the sections with the colours: each section is equally likely, but red has \\(3\\) of them and green \\(1\\).",
        "remediation": "The colours are not equally likely."
      },
      {
        "misconceptionId": "G6-LIKELIHOOD:d22-D",
        "description": "Chose No, green is the most likely colour",
        "rootCause": "Likelihood Judged Without Checking the Numbers — Read the table the wrong way round, taking the smallest count as the most likely, but green has the fewest sections.",
        "remediation": "Red, with \\(3\\) sections, is the most likely."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Kavya's six test marks include one of \\(4\\). Which average does that \\(4\\) change most? Data: \\(14\\), \\(15\\), \\(19\\), \\(4\\), \\(15\\), \\(17\\)",
    "options": [
      {
        "text": "the mean",
        "correct": true,
        "feedback": "Correct. Without the \\(4\\), \\(14 + 15 + 19 + 15 + 17 = 80\\) and \\(80 ÷ 5 = 16\\). With it, \\(80 + 4 = 84\\) and \\(84 ÷ 6 = 14\\). The mean falls by \\(2\\), while the median and the mode stay \\(15\\)."
      },
      {
        "text": "the mode",
        "correct": false,
        "feedback": "Chose the mode. Assumed any extra mark must change the most common mark, but \\(4\\) appears once and \\(15\\) still appears twice. The mode is \\(15\\) with or without the \\(4\\).",
        "misconceptionId": "G6-AVGTYPE:d23-B"
      },
      {
        "text": "the median",
        "correct": false,
        "feedback": "Chose the median. Expected the low mark to pull the median as far as the mean, but the median moves only if the middle marks change. Without the \\(4\\) the median is \\(15\\); with it, \\(15 + 15 = 30\\) and \\(30 ÷ 2 = 15\\), so it stays \\(15\\).",
        "misconceptionId": "G6-MEDIANORDER:d23-C"
      },
      {
        "text": "all three equally",
        "correct": false,
        "feedback": "Chose all three equally. Took for granted that one extra mark shifts every average by the same amount. Only the mean uses the size of every mark: it falls from \\(16\\) to \\(14\\), while the median and the mode stay \\(15\\).",
        "misconceptionId": "G6-NUMLINE:d23-D"
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years, extended here to the effect of an outlier.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:d23-B",
        "description": "Chose the mode",
        "rootCause": "Mean, Median, Mode and Range Confused — Assumed any extra mark must change the most common mark, but \\(4\\) appears once and \\(15\\) still appears twice.",
        "remediation": "The mode is \\(15\\) with or without the \\(4\\)."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:d23-C",
        "description": "Chose the median",
        "rootCause": "Median Taken Without Ordering the Data — Expected the low mark to pull the median as far as the mean, but the median moves only if the middle marks change.",
        "remediation": "Without the \\(4\\) the median is \\(15\\); with it, \\(15 + 15 = 30\\) and \\(30 ÷ 2 = 15\\), so it stays \\(15\\)."
      },
      {
        "misconceptionId": "G6-NUMLINE:d23-D",
        "description": "Chose all three equally",
        "rootCause": "Number Line Reading Error — Took for granted that one extra mark shifts every average by the same amount.",
        "remediation": "Only the mean uses the size of every mark: it falls from \\(16\\) to \\(14\\), while the median and the mode stay \\(15\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the line graph, find the mean of the temperature readings.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 242 512\" width=\"242\" height=\"512\" role=\"img\" aria-label=\"A temperature graph drawn on a coordinate grid with t from 0 to 5 and T from 0 to 30; one square across is 1 h and one square up is 2 °C; a graph is drawn in straight sections through the point at t = 0, the point at t = 1, the point at t = 2, the point at t = 3, the point at t = 4, the point at t = 5; the T values at t = 0, 1, 2, 3, 4 and 5 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A temperature graph drawn on a coordinate grid with t from 0 to 5 and T from 0 to 30; one square across is 1 h and one square up is 2 °C; a graph is drawn in straight sections through the point at t = 0, the point at t = 1, the point at t = 2, the point at t = 3, the point at t = 4, the point at t = 5; the T values at t = 0, 1, 2, 3, 4 and 5 are to be read from the graph.</title>\n<text class=\"caption\" x=\"121.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">temperature graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"174\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"478\" x2=\"186\" y2=\"478\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,478 183,473 183,483\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"488\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"498\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (h)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (°C)</text>\n<text class=\"xt\" x=\"62\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"origin\" x=\"29\" y=\"493\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,198 62,170 90,142 118,86 146,86 174,86\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "a mean of \\(26\\) °C",
        "correct": false,
        "feedback": "Chose a mean of \\(26\\) °C. Found the middle of the six readings instead: in order \\(20\\), \\(22\\), \\(24\\), \\(28\\), \\(28\\), \\(28\\), the middle pair gives \\(24 + 28 = 52\\) and \\(52 ÷ 2 = 26\\), which is the median; the mean is \\(150 ÷ 6 = 25\\).",
        "misconceptionId": "G6-MEDIANORDER:d24-A"
      },
      {
        "text": "a mean of \\(25\\) °C",
        "correct": true,
        "feedback": "Correct. The readings are \\(20\\), \\(22\\), \\(24\\), \\(28\\), \\(28\\) and \\(28\\) °C; \\(20 + 22 + 24 + 28 + 28 + 28 = 150\\) and \\(150 ÷ 6 = 25\\), so the mean is \\(25\\) °C."
      },
      {
        "text": "a mean of \\(30\\) °C",
        "correct": false,
        "feedback": "Chose a mean of \\(30\\) °C. Divided by \\(5\\), the last hour, instead of by the \\(6\\) readings from hour \\(0\\) to hour \\(5\\); \\(150 ÷ 5 = 30\\), but \\(150 ÷ 6 = 25\\).",
        "misconceptionId": "G6-MEANCOUNT:d24-C"
      },
      {
        "text": "a mean of \\(8\\) °C",
        "correct": false,
        "feedback": "Chose a mean of \\(8\\) °C. Worked out the range instead, the highest minus the lowest, \\(28 − 20 = 8\\); the mean shares the total, \\(150 ÷ 6 = 25\\).",
        "misconceptionId": "G6-AVGTYPE:d24-D"
      }
    ],
    "backward": "Earlier in this chapter: reading a line graph, and the mean.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEDIANORDER:d24-A",
        "description": "Chose a mean of \\(26\\) °C",
        "rootCause": "Median Taken Without Ordering the Data — Found the middle of the six readings instead: in order \\(20\\), \\(22\\), \\(24\\), \\(28\\), \\(28\\), \\(28\\), the middle pair gives \\(24 + 28 = 52\\) and \\(52 ÷ 2 = 26\\), which is the median; the mean is \\(150 ÷ 6 = 25\\).",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G6-MEANCOUNT:d24-C",
        "description": "Chose a mean of \\(30\\) °C",
        "rootCause": "Mean Shared by the Wrong Count — Divided by \\(5\\), the last hour, instead of by the \\(6\\) readings from hour \\(0\\) to hour \\(5\\); \\(150 ÷ 5 = 30\\), but \\(150 ÷ 6 = 25\\).",
        "remediation": "The mean shares the total among every value, zeros and repeats included. To work back, total = mean × count."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d24-D",
        "description": "Chose a mean of \\(8\\) °C",
        "rootCause": "Mean, Median, Mode and Range Confused — Worked out the range instead, the highest minus the lowest, \\(28 − 20 = 8\\); the mean shares the total, \\(150 ÷ 6 = 25\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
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
    "question": "A Carroll diagram sorts \\(35\\) pupils; one cell is unknown. How many like coffee? Table: Tea — coffee \\(6\\), no coffee \\(9\\); No tea — coffee ☐, no coffee \\(4\\)",
    "options": [
      {
        "text": "\\(15\\) pupils",
        "correct": false,
        "feedback": "Chose \\(15\\) pupils. Added along the Tea row, \\(6 + 9 = 15\\), which counts the pupils who like tea, not coffee. The unknown cell is \\(35 − 6 − 9 − 4 = 16\\), and the coffee column gives \\(6 + 16 = 22\\), so \\(22\\) pupils.",
        "misconceptionId": "G6-TWOWAY:r1-A"
      },
      {
        "text": "\\(22\\) pupils",
        "correct": true,
        "feedback": "Correct. The unknown cell is \\(35 − 6 − 9 − 4 = 16\\). Coffee drinkers fill the coffee column: \\(6 + 16 = 22\\), so \\(22\\) pupils."
      },
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Took only the cell where tea and coffee meet, so the coffee drinkers who do not like tea were missed. They are \\(35 − 6 − 9 − 4 = 16\\), and \\(6 + 16 = 22\\), so \\(22\\) pupils.",
        "misconceptionId": "G6-TWOWAY:r1-C"
      },
      {
        "text": "\\(16\\) pupils",
        "correct": false,
        "feedback": "Chose \\(16\\) pupils. Gave the unknown cell, \\(35 − 6 − 9 − 4 = 16\\), as the answer; it holds only the coffee drinkers who do not like tea. Add the \\(6\\) who like both: \\(6 + 16 = 22\\), so \\(22\\) pupils.",
        "misconceptionId": "G6-TWOWAY:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back to a missing region, then a set total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TWOWAY:r1-A",
        "description": "Chose \\(15\\) pupils",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added along the Tea row, \\(6 + 9 = 15\\), which counts the pupils who like tea, not coffee.",
        "remediation": "The unknown cell is \\(35 − 6 − 9 − 4 = 16\\), and the coffee column gives \\(6 + 16 = 22\\), so \\(22\\) pupils."
      },
      {
        "misconceptionId": "G6-TWOWAY:r1-C",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Took only the cell where tea and coffee meet, so the coffee drinkers who do not like tea were missed.",
        "remediation": "They are \\(35 − 6 − 9 − 4 = 16\\), and \\(6 + 16 = 22\\), so \\(22\\) pupils."
      },
      {
        "misconceptionId": "G6-TWOWAY:r1-D",
        "description": "Chose \\(16\\) pupils",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Gave the unknown cell, \\(35 − 6 − 9 − 4 = 16\\), as the answer; it holds only the coffee drinkers who do not like tea.",
        "remediation": "Add the \\(6\\) who like both: \\(6 + 16 = 22\\), so \\(22\\) pupils."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "The line graph shows an evening cooling. What was the first reading under \\(30\\) °C?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 242 652\" width=\"242\" height=\"652\" role=\"img\" aria-label=\"An evening temperature graph drawn on a coordinate grid with t from 0 to 5 and T from 0 to 40; one square across is 1 h and one square up is 2 °C; a graph is drawn in straight sections through (0, 34), (1, 32), the point at t = 2, the point at t = 3, (4, 24), the point at t = 5; the T values at t = 2, 3 and 5 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>An evening temperature graph drawn on a coordinate grid with t from 0 to 5 and T from 0 to 40; one square across is 1 h and one square up is 2 °C; a graph is drawn in straight sections through (0, 34), (1, 32), the point at t = 2, the point at t = 3, (4, 24), the point at t = 5; the T values at t = 2, 3 and 5 are to be read from the graph.</title>\n<text class=\"caption\" x=\"121.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">evening temperature graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"174\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"174\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"174\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"174\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"174\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"186\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,618 183,613 183,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (h)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (°C)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,142 62,170 90,226 118,254 146,282 174,310\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"254\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"310\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(32\\) °C",
        "correct": false,
        "feedback": "Chose \\(32\\) °C. Read hour \\(1\\), the last hour before the line crosses \\(30\\) °C; \\(32\\) is still above \\(30\\), and the first hour below it is hour \\(2\\).",
        "misconceptionId": "G6-PIEANGLE:r2-A"
      },
      {
        "text": "\\(22\\) °C",
        "correct": false,
        "feedback": "Chose \\(22\\) °C. Looked for the bottom of the line, at hour \\(5\\), which is the coolest reading of the evening, not the first one under \\(30\\) °C.",
        "misconceptionId": "G6-PIEANGLE:r2-B"
      },
      {
        "text": "\\(26\\) °C",
        "correct": false,
        "feedback": "Chose \\(26\\) °C. Went one point too far along, to hour \\(3\\); by then the temperature had already been below \\(30\\) °C for an hour.",
        "misconceptionId": "G6-PIEANGLE:r2-C"
      },
      {
        "text": "\\(28\\) °C",
        "correct": true,
        "feedback": "Correct. The line first drops below the \\(30\\) °C grid line between hour \\(1\\) and hour \\(2\\). The point at hour \\(2\\) is \\(14\\) squares up, and one square is \\(2\\) °C, so \\(14 × 2 = 28\\), so \\(28\\) °C."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the first depth above a grid line in a line graph of a pond.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:r2-A",
        "description": "Chose \\(32\\) °C",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Read hour \\(1\\), the last hour before the line crosses \\(30\\) °C; \\(32\\) is still above \\(30\\), and the first hour below it is hour \\(2\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:r2-B",
        "description": "Chose \\(22\\) °C",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Looked for the bottom of the line, at hour \\(5\\), which is the coolest reading of the evening, not the first one under \\(30\\) °C.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:r2-C",
        "description": "Chose \\(26\\) °C",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Went one point too far along, to hour \\(3\\); by then the temperature had already been below \\(30\\) °C for an hour.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "How many more laddoos were sold on Monday than on Tuesday? Pictogram (one symbol = \\(4\\) laddoos): Monday \\(10\\), Tuesday \\(2\\) and a half, Wednesday \\(6\\)",
    "options": [
      {
        "text": "\\(50\\) laddoos",
        "correct": false,
        "feedback": "Chose \\(50\\) laddoos. Added the two days, \\(40 + 10 = 50\\), which is how many were sold on both days, not how many more on Monday.",
        "misconceptionId": "G6-OVERLAP:r3-A"
      },
      {
        "text": "\\(31\\) laddoos",
        "correct": false,
        "feedback": "Chose \\(31\\) laddoos. Read the half symbol as just \\(1\\) laddoo, so Tuesday became \\(8 + 1 = 9\\) and \\(40 − 9 = 31\\); half a symbol is \\(4 ÷ 2 = 2\\).",
        "misconceptionId": "G6-PICTKEY:r3-B"
      },
      {
        "text": "\\(30\\) laddoos",
        "correct": true,
        "feedback": "Correct. Monday is \\(10 × 4 = 40\\); Tuesday is \\(2 × 4 = 8\\) and a half symbol of \\(4 ÷ 2 = 2\\), so \\(8 + 2 = 10\\); then \\(40 − 10 = 30\\) more laddoos."
      },
      {
        "text": "\\(28\\) laddoos",
        "correct": false,
        "feedback": "Chose \\(28\\) laddoos. Took Tuesday's half symbol as a whole one, \\(3 × 4 = 12\\), so \\(40 − 12 = 28\\), though the half is only \\(2\\) laddoos.",
        "misconceptionId": "G6-PICTKEY:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding two pictogram rows that end in half symbols.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OVERLAP:r3-A",
        "description": "Chose \\(50\\) laddoos",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added the two days, \\(40 + 10 = 50\\), which is how many were sold on both days, not how many more on Monday.",
        "remediation": "Adding two set totals counts the overlap twice: take it off once for \"at least one\", twice for \"exactly one\". Neither = total − at least one."
      },
      {
        "misconceptionId": "G6-PICTKEY:r3-B",
        "description": "Chose \\(31\\) laddoos",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Read the half symbol as just \\(1\\) laddoo, so Tuesday became \\(8 + 1 = 9\\) and \\(40 − 9 = 31\\); half a symbol is \\(4 ÷ 2 = 2\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:r3-D",
        "description": "Chose \\(28\\) laddoos",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Took Tuesday's half symbol as a whole one, \\(3 × 4 = 12\\), so \\(40 − 12 = 28\\), though the half is only \\(2\\) laddoos.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A special dice's six faces show these numbers. Which statement about one roll is true? Data: \\(1\\), \\(1\\), \\(1\\), \\(1\\), \\(2\\), \\(3\\)",
    "options": [
      {
        "text": "A \\(1\\) is more likely than a \\(2\\)",
        "correct": true,
        "feedback": "Correct. Count the faces: \\(1\\) is on \\(4\\) faces and \\(2\\) is on \\(1\\) face, and \\(4\\) is more than \\(1\\), so a \\(1\\) is more likely than a \\(2\\)."
      },
      {
        "text": "A \\(1\\) is certain",
        "correct": false,
        "feedback": "Chose A \\(1\\) is certain. Took most of the faces as all of the faces, but \\(2\\) faces show \\(2\\) or \\(3\\), so a roll can miss \\(1\\). A \\(1\\) is likely, and more likely than a \\(2\\).",
        "misconceptionId": "G6-EXPPROB:r4-B"
      },
      {
        "text": "\\(1\\), \\(2\\) and \\(3\\) are equally likely",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\) and \\(3\\) are equally likely. Listed the three different numbers and gave them the same chance, but they sit on different numbers of faces: \\(1\\) on \\(4\\) faces, \\(2\\) and \\(3\\) on \\(1\\) face each. They are not equally likely.",
        "misconceptionId": "G6-EQUALLIKELY:r4-C"
      },
      {
        "text": "A \\(3\\) is more likely than a \\(1\\)",
        "correct": false,
        "feedback": "Chose A \\(3\\) is more likely than a \\(1\\). Judged by the size of the number, as if a bigger score comes up more often, but only \\(1\\) face shows \\(3\\) against \\(4\\) faces showing \\(1\\). A \\(1\\) is more likely.",
        "misconceptionId": "G6-COMPARE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a spinner's colours are equally likely.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EXPPROB:r4-B",
        "description": "Chose A \\(1\\) is certain",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Took most of the faces as all of the faces, but \\(2\\) faces show \\(2\\) or \\(3\\), so a roll can miss \\(1\\).",
        "remediation": "A \\(1\\) is likely, and more likely than a \\(2\\)."
      },
      {
        "misconceptionId": "G6-EQUALLIKELY:r4-C",
        "description": "Chose \\(1\\), \\(2\\) and \\(3\\) are equally likely",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Listed the three different numbers and gave them the same chance, but they sit on different numbers of faces: \\(1\\) on \\(4\\) faces, \\(2\\) and \\(3\\) on \\(1\\) face each.",
        "remediation": "They are not equally likely."
      },
      {
        "misconceptionId": "G6-COMPARE:r4-D",
        "description": "Chose A \\(3\\) is more likely than a \\(1\\)",
        "rootCause": "Values Not Actually Compared — Judged by the size of the number, as if a bigger score comes up more often, but only \\(1\\) face shows \\(3\\) against \\(4\\) faces showing \\(1\\).",
        "remediation": "A \\(1\\) is more likely."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Gopal's walk-to-school time of \\(25\\) minutes is corrected to \\(55\\) minutes. Which average stays the same? Table: Gopal \\(25\\), Hari \\(12\\), Isha \\(18\\), Jaya \\(14\\), Kamal \\(21\\)",
    "options": [
      {
        "text": "the mean",
        "correct": false,
        "feedback": "Chose the mean. Thought the mean depends only on how many times there are, and there are still five. The total grows from \\(90\\) to \\(120\\), so the mean rises: before, \\(90 ÷ 5 = 18\\); after, \\(120 ÷ 5 = 24\\).",
        "misconceptionId": "G6-AVGTYPE:r5-A"
      },
      {
        "text": "the median",
        "correct": true,
        "feedback": "Correct. In order, \\(12\\), \\(14\\), \\(18\\), \\(21\\), \\(25\\) becomes \\(12\\), \\(14\\), \\(18\\), \\(21\\), \\(55\\), and the middle time is \\(18\\) both times, so the median stays \\(18\\) minutes. The total rises from \\(90\\) to \\(120\\), so the mean rises from \\(18\\) to \\(24\\) minutes."
      },
      {
        "text": "both the mean and the median",
        "correct": false,
        "feedback": "Chose both the mean and the median. Assumed that correcting one time cannot move any average while the count stays at five. The total goes from \\(90\\) to \\(120\\), so the mean rises to \\(120 ÷ 5 = 24\\) minutes.",
        "misconceptionId": "G6-MEANCOUNT:r5-C"
      },
      {
        "text": "neither the mean nor the median",
        "correct": false,
        "feedback": "Chose neither the mean nor the median. Expected the larger time to pull the median up as well as the mean, but only the end of the ordered list changed. The middle time, \\(18\\), is the same before and after.",
        "misconceptionId": "G6-MEDIANORDER:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the effect of a low mark on each average.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:r5-A",
        "description": "Chose the mean",
        "rootCause": "Mean, Median, Mode and Range Confused — Thought the mean depends only on how many times there are, and there are still five.",
        "remediation": "The total grows from \\(90\\) to \\(120\\), so the mean rises: before, \\(90 ÷ 5 = 18\\); after, \\(120 ÷ 5 = 24\\)."
      },
      {
        "misconceptionId": "G6-MEANCOUNT:r5-C",
        "description": "Chose both the mean and the median",
        "rootCause": "Mean Shared by the Wrong Count — Assumed that correcting one time cannot move any average while the count stays at five.",
        "remediation": "The total goes from \\(90\\) to \\(120\\), so the mean rises to \\(120 ÷ 5 = 24\\) minutes."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:r5-D",
        "description": "Chose neither the mean nor the median",
        "rootCause": "Median Taken Without Ordering the Data — Expected the larger time to pull the median up as well as the mean, but only the end of the ordered list changed.",
        "remediation": "The middle time, \\(18\\), is the same before and after."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "A spinner with \\(4\\) equal colours was spun \\(40\\) times. Is it fair? Tally: red 卌 卌, blue 卌 卌 |, green 卌 ||||, yellow 卌 卌",
    "options": [
      {
        "text": "Yes, it may be fair: each colour's share is between \\(\\frac{9}{40}\\) and \\(\\frac{11}{40}\\), close to \\(\\frac{1}{4}\\)",
        "correct": true,
        "feedback": "Correct. The tallies are \\(5 + 5 = 10\\), \\(5 + 5 + 1 = 11\\), \\(5 + 4 = 9\\) and \\(5 + 5 = 10\\) spins, \\(10 + 11 + 9 + 10 = 40\\); each share, \\(\\frac{9}{40}\\) to \\(\\frac{11}{40}\\), is close to the \\(\\frac{1}{4}\\) of a fair spinner, since \\(\\frac{1}{4} = \\frac{10}{40}\\), so the spinner may well be fair, though \\(40\\) spins cannot make it certain."
      },
      {
        "text": "No: green came up only \\(9\\) times, fewer than the others, so it is unfair",
        "correct": false,
        "feedback": "Chose No: green came up only \\(9\\) times, fewer than the others, so it is unfair. Judged a fair spinner unfair from a gap of one or two spins; \\(9\\), \\(10\\) and \\(11\\) out of \\(40\\) are as close to an even share as \\(40\\) spins can show.",
        "misconceptionId": "G6-EXPPROB:r6-B"
      },
      {
        "text": "Yes, it is certainly fair: \\(40\\) spins settle it for sure",
        "correct": false,
        "feedback": "Chose Yes, it is certainly fair: \\(40\\) spins settle it for sure. Treated a sample as certain; an experiment can make fairness likely, never certain, so \"it may be fair\" is as far as \\(40\\) spins go.",
        "misconceptionId": "G6-SAMPLE:r6-C"
      },
      {
        "text": "No: red's 卌 卌 is only \\(8\\) of the \\(40\\) spins, below \\(\\frac{1}{4}\\)",
        "correct": false,
        "feedback": "Chose No: red's 卌 卌 is only \\(8\\) of the \\(40\\) spins, below \\(\\frac{1}{4}\\). Counted each 卌 as \\(4\\) marks, \\(4 + 4 = 8\\); a bundle is five marks, so red is \\(5 + 5 = 10\\), which is \\(\\frac{10}{40} = \\frac{1}{4}\\).",
        "misconceptionId": "G6-TALLY:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging a dice from its experimental frequencies.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EXPPROB:r6-B",
        "description": "Chose No: green came up only \\(9\\) times, fewer than the others, so it is unfair",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Judged a fair spinner unfair from a gap of one or two spins; \\(9\\), \\(10\\) and \\(11\\) out of \\(40\\) are as close to an even share as \\(40\\) spins can show.",
        "remediation": "The more trials, the more reliable the estimate: pool every trial, and use the results, not a fair-dice guess, for an experimental probability."
      },
      {
        "misconceptionId": "G6-SAMPLE:r6-C",
        "description": "Chose Yes, it is certainly fair: \\(40\\) spins settle it for sure",
        "rootCause": "Biased or Too-Small Sample Trusted — Treated a sample as certain; an experiment can make fairness likely, never certain, so \"it may be fair\" is as far as \\(40\\) spins go.",
        "remediation": "A good sample is large enough and fair to every group: take some from every class or basket, not a few, and not only from one place that leans one way."
      },
      {
        "misconceptionId": "G6-TALLY:r6-D",
        "description": "Chose No: red's 卌 卌 is only \\(8\\) of the \\(40\\) spins, below \\(\\frac{1}{4}\\)",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted each 卌 as \\(4\\) marks, \\(4 + 4 = 8\\); a bundle is five marks, so red is \\(5 + 5 = 10\\), which is \\(\\frac{10}{40} = \\frac{1}{4}\\).",
        "remediation": "Each 卌 is five marks, four upright and one across. Count the bundles in fives, then add the single marks."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Kiran works out the missing Class B chess number. Which line contains the first mistake? Table: Class A — carrom \\(13\\), chess \\(8\\), total \\(21\\); Class B — carrom \\(9\\), chess ☐, total \\(20\\) Line \\(1\\): pupils in all: \\(21 + 20 = 41\\) Line \\(2\\): carrom: \\(13 + 9 = 22\\) Line \\(3\\): chess: \\(41 + 22 = 63\\) Line \\(4\\): Class B chess: \\(63 − 8 = 55\\)",
    "options": [
      {
        "text": "Line \\(1\\) (pupils in all: \\(21 + 20 = 41\\))",
        "correct": false,
        "feedback": "Chose Line \\(1\\) (pupils in all: \\(21 + 20 = 41\\)). Expected the pupils in all from adding every number in the table, totals too, which counts each pupil twice. The two row totals hold every pupil once, so \\(21 + 20 = 41\\) is right; the first wrong line is Line \\(3\\).",
        "misconceptionId": "G6-MULTIPLES:r7-A"
      },
      {
        "text": "Line \\(2\\) (carrom: \\(13 + 9 = 22\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (carrom: \\(13 + 9 = 22\\)). Thought that adding down a column mixes the two classes, but a column total joins Class A and Class B on purpose: \\(13 + 9 = 22\\) pupils chose carrom. Line \\(3\\) is the first wrong line.",
        "misconceptionId": "G6-TWOWAY:r7-B"
      },
      {
        "text": "Line \\(4\\) (Class B chess: \\(63 − 8 = 55\\))",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Class B chess: \\(63 − 8 = 55\\)). Saw that \\(55\\) is more than the \\(20\\) pupils in Class B and blamed the last line, though \\(63 − 8 = 55\\) is subtracted correctly. The error entered at Line \\(3\\): chess is \\(41 − 22 = 19\\).",
        "misconceptionId": "G6-LINEJUDGE:r7-C"
      },
      {
        "text": "Line \\(3\\) (chess: \\(41 + 22 = 63\\))",
        "correct": true,
        "feedback": "Correct. Line \\(3\\) adds the carrom players to the pupils in all, but chess is what is left once they are taken away: \\(41 − 22 = 19\\). Then \\(19 − 8 = 11\\), which agrees with \\(20 − 9 = 11\\). Lines \\(1\\) and \\(2\\) are right."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first mistake in a worked two-way table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MULTIPLES:r7-A",
        "description": "Chose Line \\(1\\) (pupils in all: \\(21 + 20 = 41\\))",
        "rootCause": "Multiple Missed When Counting in a Table — Expected the pupils in all from adding every number in the table, totals too, which counts each pupil twice.",
        "remediation": "The two row totals hold every pupil once, so \\(21 + 20 = 41\\) is right; the first wrong line is Line \\(3\\)."
      },
      {
        "misconceptionId": "G6-TWOWAY:r7-B",
        "description": "Chose Line \\(2\\) (carrom: \\(13 + 9 = 22\\))",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Thought that adding down a column mixes the two classes, but a column total joins Class A and Class B on purpose: \\(13 + 9 = 22\\) pupils chose carrom.",
        "remediation": "Line \\(3\\) is the first wrong line."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r7-C",
        "description": "Chose Line \\(4\\) (Class B chess: \\(63 − 8 = 55\\))",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Saw that \\(55\\) is more than the \\(20\\) pupils in Class B and blamed the last line, though \\(63 − 8 = 55\\) is subtracted correctly.",
        "remediation": "The error entered at Line \\(3\\): chess is \\(41 − 22 = 19\\)."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "How many samosas did the mela stall sell? Pie chart of \\(40\\) snacks: vadas \\(90\\)°, samosas \\(153\\)°, idlis \\(72\\)°, dosas \\(45\\)°",
    "options": [
      {
        "text": "\\(9\\) samosas",
        "correct": false,
        "feedback": "Chose \\(9\\) samosas. Stopped after finding the degrees for one snack, \\(360 ÷ 40 = 9\\), and gave that as the number of samosas.",
        "misconceptionId": "G6-PIEANGLE:r8-A"
      },
      {
        "text": "\\(10\\) samosas",
        "correct": false,
        "feedback": "Chose \\(10\\) samosas. Shared the \\(40\\) snacks equally among the \\(4\\) sectors, \\(40 ÷ 4 = 10\\), as if the sectors were the same size; the samosa sector is the largest.",
        "misconceptionId": "G6-PIEANGLE:r8-B"
      },
      {
        "text": "\\(17\\) samosas",
        "correct": true,
        "feedback": "Correct. \\(360\\)° stands for \\(40\\) snacks, so one snack is \\(360 ÷ 40 = 9\\) degrees. The samosa sector is \\(153\\)°, and \\(153 ÷ 9 = 17\\), so \\(17\\) samosas."
      },
      {
        "text": "\\(23\\) samosas",
        "correct": false,
        "feedback": "Chose \\(23\\) samosas. Worked out the other three sectors instead, \\(90 ÷ 9 = 10\\), \\(72 ÷ 9 = 8\\) and \\(45 ÷ 9 = 5\\), and \\(10 + 8 + 5 = 23\\) snacks that were not samosas.",
        "misconceptionId": "G6-PIEANGLE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the pupils in one sector of a pie chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:r8-A",
        "description": "Chose \\(9\\) samosas",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Stopped after finding the degrees for one snack, \\(360 ÷ 40 = 9\\), and gave that as the number of samosas.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:r8-B",
        "description": "Chose \\(10\\) samosas",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Shared the \\(40\\) snacks equally among the \\(4\\) sectors, \\(40 ÷ 4 = 10\\), as if the sectors were the same size; the samosa sector is the largest.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:r8-D",
        "description": "Chose \\(23\\) samosas",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Worked out the other three sectors instead, \\(90 ÷ 9 = 10\\), \\(72 ÷ 9 = 8\\) and \\(45 ÷ 9 = 5\\), and \\(10 + 8 + 5 = 23\\) snacks that were not samosas.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "Uma compares Lata's kites with Joseph's kites. Which line contains the first mistake? Bar chart (one square = \\(5\\) kites): Imran \\(6\\) squares, Joseph \\(4\\) squares, Lata \\(9\\) squares Line \\(1\\): Joseph \\(6 × 5 = 30\\) Line \\(2\\): Lata \\(9 × 5 = 45\\) Line \\(3\\): \\(45 − 30 = 15\\) Line \\(4\\): Lata flew \\(15\\) more kites than Joseph",
    "options": [
      {
        "text": "Line \\(4\\) (Lata flew \\(15\\) more kites than Joseph)",
        "correct": false,
        "feedback": "Chose Line \\(4\\) (Lata flew \\(15\\) more kites than Joseph). Checked the answer against \\(45 − 20 = 25\\), saw \\(15\\) was wrong and blamed the line where it shows; the first wrong step is Line \\(1\\).",
        "misconceptionId": "G6-STEP:r9-A"
      },
      {
        "text": "Line \\(2\\) (Lata \\(9 × 5 = 45\\))",
        "correct": false,
        "feedback": "Chose Line \\(2\\) (Lata \\(9 × 5 = 45\\)). Took each square as \\(1\\) kite, so \\(9 × 5\\) looked too big; one square is \\(5\\) kites here, and \\(9 × 5 = 45\\) is right.",
        "misconceptionId": "G6-BARREAD:r9-B"
      },
      {
        "text": "Line \\(3\\) \\((45 − 30 = 15)\\)",
        "correct": false,
        "feedback": "Chose Line \\(3\\) \\((45 − 30 = 15)\\). Took \"compares\" to mean adding the two children, \\(45 + 30 = 75\\), so the subtraction looked wrong; \\(45 − 30 = 15\\) is a correct subtraction of the \\(30\\) Line \\(1\\) gave.",
        "misconceptionId": "G6-LINEJUDGE:r9-C"
      },
      {
        "text": "Line \\(1\\) (Joseph \\(6 × 5 = 30\\))",
        "correct": true,
        "feedback": "Correct. Line \\(1\\) reads Imran's bar of \\(6\\) squares for Joseph; Joseph's bar is \\(4\\) squares, so \\(4 × 5 = 20\\) kites, not \\(30\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the first wrong line in a worked pictogram reading.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-STEP:r9-A",
        "description": "Chose Line \\(4\\) (Lata flew \\(15\\) more kites than Joseph)",
        "rootCause": "Error Location Misidentified — Checked the answer against \\(45 − 20 = 25\\), saw \\(15\\) was wrong and blamed the line where it shows; the first wrong step is Line \\(1\\).",
        "remediation": "Check each step against the one before it; the first line that does not follow is the error."
      },
      {
        "misconceptionId": "G6-BARREAD:r9-B",
        "description": "Chose Line \\(2\\) (Lata \\(9 × 5 = 45\\))",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took each square as \\(1\\) kite, so \\(9 × 5\\) looked too big; one square is \\(5\\) kites here, and \\(9 × 5 = 45\\) is right.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-LINEJUDGE:r9-C",
        "description": "Chose Line \\(3\\) \\((45 − 30 = 15)\\)",
        "rootCause": "Correct Line Judged Wrong (Worked Solution Checked) — Took \"compares\" to mean adding the two children, \\(45 + 30 = 75\\), so the subtraction looked wrong; \\(45 − 30 = 15\\) is a correct subtraction of the \\(30\\) Line \\(1\\) gave.",
        "remediation": "Check each line against the one before it, from the top; the first line that does not follow is the mistake, even if later lines look wrong."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "\\(12\\) of \\(40\\) cap throws landed face down. Find the experimental probability of face up.",
    "options": [
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{10}\\). Took the \\(12\\) given in the question as the face-up count, \\(\\frac{12}{40} = \\frac{3}{10}\\), but the \\(12\\) throws landed face down. Face up landed \\(40 − 12 = 28\\) times, so \\(\\frac{28}{40} = \\frac{7}{10}\\).",
        "misconceptionId": "G6-EXPPROB:r10-A"
      },
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{7}\\). Put the \\(12\\) face-down throws over the \\(28\\) face-up ones, \\(\\frac{12}{28} = \\frac{3}{7}\\), comparing the two results with each other instead of with all \\(40\\) throws. Face up is \\(\\frac{28}{40} = \\frac{7}{10}\\).",
        "misconceptionId": "G6-EXPPROB:r10-B"
      },
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": true,
        "feedback": "Correct. Face up landed \\(40 − 12 = 28\\) times out of \\(40\\) throws, so the experimental probability is \\(\\frac{28}{40} = \\frac{7}{10}\\)."
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Gave face up and face down an even chance because a cap has two sides, but the cap is not a fair coin and the question asks what the throws showed. \\(\\frac{28}{40} = \\frac{7}{10}\\).",
        "misconceptionId": "G6-WRONGQ:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the experimental probability of a drawing pin landing point up.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-EXPPROB:r10-A",
        "description": "Chose \\(\\frac{3}{10}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Took the \\(12\\) given in the question as the face-up count, \\(\\frac{12}{40} = \\frac{3}{10}\\), but the \\(12\\) throws landed face down.",
        "remediation": "Face up landed \\(40 − 12 = 28\\) times, so \\(\\frac{28}{40} = \\frac{7}{10}\\)."
      },
      {
        "misconceptionId": "G6-EXPPROB:r10-B",
        "description": "Chose \\(\\frac{3}{7}\\)",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Put the \\(12\\) face-down throws over the \\(28\\) face-up ones, \\(\\frac{12}{28} = \\frac{3}{7}\\), comparing the two results with each other instead of with all \\(40\\) throws.",
        "remediation": "Face up is \\(\\frac{28}{40} = \\frac{7}{10}\\)."
      },
      {
        "misconceptionId": "G6-WRONGQ:r10-D",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Wrong Value Reported — Gave face up and face down an even chance because a cap has two sides, but the cap is not a fair coin and the question asks what the throws showed.",
        "remediation": "\\(\\frac{28}{40} = \\frac{7}{10}\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "The mean number of books these four pupils read is \\(14\\). Find Charu's missing number. Table: Arun \\(17\\), Beena \\(8\\), Charu ☐, Dinesh \\(11\\)",
    "options": [
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Found the mean of the three known pupils, \\(17 + 8 + 11 = 36\\) and \\(36 ÷ 3 = 12\\), as if Charu read their average. The four together read \\(4 × 14 = 56\\) books, so Charu read \\(56 − 36 = 20\\).",
        "misconceptionId": "G6-AVGTYPE:r11-A"
      },
      {
        "text": "\\(20\\)",
        "correct": true,
        "feedback": "Correct. Four pupils with a mean of \\(14\\) read \\(4 × 14 = 56\\) books in all. The other three read \\(17 + 8 + 11 = 36\\), so Charu read \\(56 − 36 = 20\\)."
      },
      {
        "text": "\\(9\\)",
        "correct": false,
        "feedback": "Chose \\(9\\). Divided the known total by the count, \\(36 ÷ 4 = 9\\), instead of multiplying the mean by the count. The total is \\(4 × 14 = 56\\), and \\(56 − 36 = 20\\).",
        "misconceptionId": "G6-OPSWAP:r11-C"
      },
      {
        "text": "\\(56\\)",
        "correct": false,
        "feedback": "Chose \\(56\\). Worked out the four pupils' total, \\(4 × 14 = 56\\), and gave it as Charu's number without taking away what the other three read. \\(56 − 36 = 20\\).",
        "misconceptionId": "G6-INCOMPLETE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing mark from the mean of five marks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:r11-A",
        "description": "Chose \\(12\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Found the mean of the three known pupils, \\(17 + 8 + 11 = 36\\) and \\(36 ÷ 3 = 12\\), as if Charu read their average.",
        "remediation": "The four together read \\(4 × 14 = 56\\) books, so Charu read \\(56 − 36 = 20\\)."
      },
      {
        "misconceptionId": "G6-OPSWAP:r11-C",
        "description": "Chose \\(9\\)",
        "rootCause": "Wrong Operation Substituted — Divided the known total by the count, \\(36 ÷ 4 = 9\\), instead of multiplying the mean by the count.",
        "remediation": "The total is \\(4 × 14 = 56\\), and \\(56 − 36 = 20\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r11-D",
        "description": "Chose \\(56\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Worked out the four pupils' total, \\(4 × 14 = 56\\), and gave it as Charu's number without taking away what the other three read.",
        "remediation": "\\(56 − 36 = 20\\)."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Rain was measured on five days. Find the mean daily rainfall. Bar chart (one square = \\(5\\) mm of rain): Mon \\(2\\) squares, Tue \\(7\\) squares, Wed \\(4\\) squares, Thu \\(9\\) squares, Fri \\(8\\) squares",
    "options": [
      {
        "text": "a mean of \\(30\\) mm",
        "correct": true,
        "feedback": "Correct. With one square as \\(5\\) mm the days had \\(2 × 5 = 10\\), \\(7 × 5 = 35\\), \\(4 × 5 = 20\\), \\(9 × 5 = 45\\) and \\(8 × 5 = 40\\) mm; \\(10 + 35 + 20 + 45 + 40 = 150\\) and \\(150 ÷ 5 = 30\\), so \\(30\\) mm."
      },
      {
        "text": "a mean of \\(25\\) mm",
        "correct": false,
        "feedback": "Chose a mean of \\(25\\) mm. Took the point halfway between the first and last days, \\(10 + 40 = 50\\) and \\(50 ÷ 2 = 25\\); the mean uses all five days, \\(150 ÷ 5 = 30\\).",
        "misconceptionId": "G6-MEDIANORDER:r12-B"
      },
      {
        "text": "a mean of \\(6\\) mm",
        "correct": false,
        "feedback": "Chose a mean of \\(6\\) mm. Averaged the squares without the scale, \\(2 + 7 + 4 + 9 + 8 = 30\\) and \\(30 ÷ 5 = 6\\); each square is \\(5\\) mm, so the days had \\(10\\), \\(35\\), \\(20\\), \\(45\\) and \\(40\\) mm, and \\(150 ÷ 5 = 30\\).",
        "misconceptionId": "G6-BARREAD:r12-C"
      },
      {
        "text": "a mean of \\(35\\) mm",
        "correct": false,
        "feedback": "Chose a mean of \\(35\\) mm. Gave the middle day's rain once the days are in order, \\(10\\), \\(20\\), \\(35\\), \\(40\\), \\(45\\), which is the median; the mean shares the total, \\(150 ÷ 5 = 30\\).",
        "misconceptionId": "G6-MEDIANORDER:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the mean of readings taken from a line graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEDIANORDER:r12-B",
        "description": "Chose a mean of \\(25\\) mm",
        "rootCause": "Median Taken Without Ordering the Data — Took the point halfway between the first and last days, \\(10 + 40 = 50\\) and \\(50 ÷ 2 = 25\\); the mean uses all five days, \\(150 ÷ 5 = 30\\).",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G6-BARREAD:r12-C",
        "description": "Chose a mean of \\(6\\) mm",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Averaged the squares without the scale, \\(2 + 7 + 4 + 9 + 8 = 30\\) and \\(30 ÷ 5 = 6\\); each square is \\(5\\) mm, so the days had \\(10\\), \\(35\\), \\(20\\), \\(45\\) and \\(40\\) mm, and \\(150 ÷ 5 = 30\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:r12-D",
        "description": "Chose a mean of \\(35\\) mm",
        "rootCause": "Median Taken Without Ordering the Data — Gave the middle day's rain once the days are in order, \\(10\\), \\(20\\), \\(35\\), \\(40\\), \\(45\\), which is the median; the mean shares the total, \\(150 ÷ 5 = 30\\).",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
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
  title: "Statistics and Probability — Advanced Core",
  subtitle: "Grade 6 · Level 2 · Advanced Core",
  description: "Collecting and organising data, pictograms and bar charts, averages and range, pie charts, waffle diagrams, line graphs and choosing a representation, probability, and synthesis — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with more questions that need two steps. It is untimed. Write your working on paper before you choose. You do not need a calculator, and you may not use one. Some questions show a chart or a graph: read it carefully; it is drawn exactly, to its scale.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
