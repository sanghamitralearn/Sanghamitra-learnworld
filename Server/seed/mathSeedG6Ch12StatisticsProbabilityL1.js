// Statistics and Probability — Grade 6, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// ch12-statistics-probability-level-1.json (v4 text bank) by seed/tools/convertG6Json.js.
// Run with: node seed/mathSeedG6Ch12StatisticsProbabilityL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-6";
const GRADE_LABEL = "Grade 6";
const CHAPTER_SLUG = "ch-12-statistics-probability";
const CHAPTER_NAME = "Statistics and Probability";
const LEVEL = 1;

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
    "question": "How many strokes are there for mango? Tally: mango 卌 |||, guava 卌 卌 |",
    "options": [
      {
        "text": "\\(7\\) strokes",
        "correct": false,
        "feedback": "Chose \\(7\\) strokes. Counted the bundle 卌 as \\(4\\) strokes, \\(4 + 3 = 7\\), missing the stroke that crosses the other four. A bundle is \\(5\\) strokes: \\(5 + 3 = 8\\), so \\(8\\) strokes.",
        "misconceptionId": "G6-TALLY:w1-A"
      },
      {
        "text": "\\(11\\) strokes",
        "correct": false,
        "feedback": "Chose \\(11\\) strokes. Read the guava row instead of the mango row, \\(5 + 5 + 1 = 11\\), so the wrong fruit was counted. The mango row has one bundle and \\(3\\) strokes: \\(5 + 3 = 8\\), so \\(8\\) strokes.",
        "misconceptionId": "G6-TWOWAY:w1-B"
      },
      {
        "text": "\\(8\\) strokes",
        "correct": true,
        "feedback": "Correct. One bundle 卌 is \\(5\\) strokes and there are \\(3\\) more: \\(5 + 3 = 8\\), so \\(8\\) strokes."
      },
      {
        "text": "\\(19\\) strokes",
        "correct": false,
        "feedback": "Chose \\(19\\) strokes. Added both rows together, \\(8 + 11 = 19\\), though only mango was asked about. Mango alone has \\(5 + 3 = 8\\), so \\(8\\) strokes.",
        "misconceptionId": "G6-OVERLAP:w1-D"
      }
    ],
    "retryHint": "Touch each stroke in the mango row once, remembering that a crossed group holds every stroke you can see.",
    "backward": "6Dh1, reading a tally, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TALLY:w1-A",
        "description": "Chose \\(7\\) strokes",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted the bundle 卌 as \\(4\\) strokes, \\(4 + 3 = 7\\), missing the stroke that crosses the other four.",
        "remediation": "A bundle is \\(5\\) strokes: \\(5 + 3 = 8\\), so \\(8\\) strokes."
      },
      {
        "misconceptionId": "G6-TWOWAY:w1-B",
        "description": "Chose \\(11\\) strokes",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Read the guava row instead of the mango row, \\(5 + 5 + 1 = 11\\), so the wrong fruit was counted.",
        "remediation": "The mango row has one bundle and \\(3\\) strokes: \\(5 + 3 = 8\\), so \\(8\\) strokes."
      },
      {
        "misconceptionId": "G6-OVERLAP:w1-D",
        "description": "Chose \\(19\\) strokes",
        "rootCause": "Overlap Counted Twice or Taken Off Twice (Two Sets) — Added both rows together, \\(8 + 11 = 19\\), though only mango was asked about.",
        "remediation": "Mango alone has \\(5 + 3 = 8\\), so \\(8\\) strokes."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "Of \\(100\\) equal squares, \\(47\\) are shaded. What percentage is shaded?",
    "options": [
      {
        "text": "\\(53\\%\\)",
        "correct": false,
        "feedback": "Chose \\(53\\%\\). Worked out \\(100 − 47 = 53\\), which counts the squares that are not shaded; the \\(47\\) shaded squares are the part asked about.",
        "misconceptionId": "G6-PROBTOTAL:w2-A"
      },
      {
        "text": "\\(47\\%\\)",
        "correct": true,
        "feedback": "Correct. Per cent means out of \\(100\\), and the whole is \\(100\\) equal squares, so each square is \\(1\\%\\). \\(47\\) squares are shaded, so \\(47\\%\\)."
      },
      {
        "text": "\\(100\\%\\)",
        "correct": false,
        "feedback": "Chose \\(100\\%\\). Gave the whole grid of \\(100\\) squares, every square shaded or not, instead of only the \\(47\\) shaded squares.",
        "misconceptionId": "G6-BARREAD:w2-C"
      },
      {
        "text": "\\(1\\%\\)",
        "correct": false,
        "feedback": "Chose \\(1\\%\\). Stopped at what one square is worth, \\(100 ÷ 100 = 1\\), and did not count the \\(47\\) shaded squares.",
        "misconceptionId": "G6-BARREAD:w2-D"
      }
    ],
    "retryHint": "Find what one square stands for when the whole is \\(100\\) squares.",
    "backward": "Percentages as parts of \\(100\\), from Chapter 6 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:w2-A",
        "description": "Chose \\(53\\%\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Worked out \\(100 − 47 = 53\\), which counts the squares that are not shaded; the \\(47\\) shaded squares are the part asked about.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G6-BARREAD:w2-C",
        "description": "Chose \\(100\\%\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Gave the whole grid of \\(100\\) squares, every square shaded or not, instead of only the \\(47\\) shaded squares.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:w2-D",
        "description": "Chose \\(1\\%\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Stopped at what one square is worth, \\(100 ÷ 100 = 1\\), and did not count the \\(47\\) shaded squares.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "One symbol is \\(5\\) kites. How many kites are \\(4\\) symbols?",
    "options": [
      {
        "text": "\\(20\\) kites",
        "correct": true,
        "feedback": "Correct. Each symbol stands for \\(5\\) kites, so \\(4\\) symbols stand for \\(5 + 5 + 5 + 5 = 20\\) kites."
      },
      {
        "text": "\\(9\\) kites",
        "correct": false,
        "feedback": "Chose \\(9\\) kites. Added the symbols and the key, \\(4 + 5 = 9\\), instead of taking \\(5\\) kites once for every symbol: \\(5 + 5 + 5 + 5 = 20\\).",
        "misconceptionId": "G6-PICTKEY:w3-B"
      },
      {
        "text": "\\(4\\) kites",
        "correct": false,
        "feedback": "Chose \\(4\\) kites. Counted the \\(4\\) symbols as \\(4\\) kites and left out that each symbol stands for \\(5\\) kites, so the kites are \\(5 + 5 + 5 + 5 = 20\\).",
        "misconceptionId": "G6-PICTKEY:w3-C"
      },
      {
        "text": "\\(15\\) kites",
        "correct": false,
        "feedback": "Chose \\(15\\) kites. Stopped one symbol early, \\(5 + 5 + 5 = 15\\), so only \\(3\\) of the \\(4\\) symbols were counted; all four make \\(20\\) kites.",
        "misconceptionId": "G6-PICTKEY:w3-D"
      }
    ],
    "retryHint": "Say how many kites one symbol shows, then two symbols, and keep going until every symbol is used.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:w3-B",
        "description": "Chose \\(9\\) kites",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Added the symbols and the key, \\(4 + 5 = 9\\), instead of taking \\(5\\) kites once for every symbol: \\(5 + 5 + 5 + 5 = 20\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:w3-C",
        "description": "Chose \\(4\\) kites",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Counted the \\(4\\) symbols as \\(4\\) kites and left out that each symbol stands for \\(5\\) kites, so the kites are \\(5 + 5 + 5 + 5 = 20\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:w3-D",
        "description": "Chose \\(15\\) kites",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Stopped one symbol early, \\(5 + 5 + 5 = 15\\), so only \\(3\\) of the \\(4\\) symbols were counted; all four make \\(20\\) kites.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "Every section of a spinner is yellow. How likely is yellow?",
    "options": [
      {
        "text": "likely",
        "correct": false,
        "feedback": "Chose likely. Treated yellow as only probably coming up, as if another colour could still appear, but no section is any other colour. Yellow must come up, so it is certain.",
        "misconceptionId": "G6-INCOMPLETE:w4-A"
      },
      {
        "text": "unlikely",
        "correct": false,
        "feedback": "Chose unlikely. Looked at one small section at a time instead of at all the sections together. All of them are yellow, so yellow is certain.",
        "misconceptionId": "G6-WRONGOP:w4-B"
      },
      {
        "text": "even chance",
        "correct": false,
        "feedback": "Chose even chance. Split the spin into two results, yellow or not yellow, and gave each half, but \"not yellow\" has no sections at all. Yellow is certain.",
        "misconceptionId": "G6-EQUALLIKELY:w4-C"
      },
      {
        "text": "certain",
        "correct": true,
        "feedback": "Correct. Every section is yellow, so every spin lands on yellow and the event is certain."
      }
    ],
    "retryHint": "Look at each section in turn and ask which colours the pointer could stop on.",
    "backward": "6Db1, using the language of probability, likelihood and risk, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w4-A",
        "description": "Chose likely",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated yellow as only probably coming up, as if another colour could still appear, but no section is any other colour.",
        "remediation": "Yellow must come up, so it is certain."
      },
      {
        "misconceptionId": "G6-WRONGOP:w4-B",
        "description": "Chose unlikely",
        "rootCause": "Wrong Operation Substituted — Looked at one small section at a time instead of at all the sections together.",
        "remediation": "All of them are yellow, so yellow is certain."
      },
      {
        "misconceptionId": "G6-EQUALLIKELY:w4-C",
        "description": "Chose even chance",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Split the spin into two results, yellow or not yellow, and gave each half, but \"not yellow\" has no sections at all.",
        "remediation": "Yellow is certain."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the total runs Salim scored in these four overs. Data: \\(12\\), \\(7\\), \\(15\\), \\(9\\)",
    "options": [
      {
        "text": "\\(34\\)",
        "correct": false,
        "feedback": "Chose \\(34\\). Stopped after the third over, \\(12 + 7 + 15 = 34\\), and left out the \\(9\\) runs of the last over. All four count: \\(12 + 7 + 15 + 9 = 43\\).",
        "misconceptionId": "G6-INCOMPLETE:w5-A"
      },
      {
        "text": "\\(43\\)",
        "correct": true,
        "feedback": "Correct. \\(12 + 7 = 19\\), \\(19 + 15 = 34\\) and \\(34 + 9 = 43\\), so the total is \\(43\\)."
      },
      {
        "text": "\\(52\\)",
        "correct": false,
        "feedback": "Chose \\(52\\). Counted the last over twice, \\(12 + 7 + 15 + 9 + 9 = 52\\), so \\(9\\) runs were added one time too many. Each over counts once: \\(12 + 7 + 15 + 9 = 43\\).",
        "misconceptionId": "G6-PROBEVENT:w5-C"
      },
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Added only the ones digits, \\(2 + 7 + 5 + 9 = 23\\), and forgot the tens in \\(12\\) and \\(15\\). The tens make \\(10 + 10 = 20\\), so \\(20 + 23 = 43\\).",
        "misconceptionId": "G6-INCOMPLETE:w5-D"
      }
    ],
    "retryHint": "Add the runs one over at a time and write down the running score after each over.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:w5-A",
        "description": "Chose \\(34\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stopped after the third over, \\(12 + 7 + 15 = 34\\), and left out the \\(9\\) runs of the last over.",
        "remediation": "All four count: \\(12 + 7 + 15 + 9 = 43\\)."
      },
      {
        "misconceptionId": "G6-PROBEVENT:w5-C",
        "description": "Chose \\(52\\)",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the last over twice, \\(12 + 7 + 15 + 9 + 9 = 52\\), so \\(9\\) runs were added one time too many.",
        "remediation": "Each over counts once: \\(12 + 7 + 15 + 9 = 43\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:w5-D",
        "description": "Chose \\(23\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added only the ones digits, \\(2 + 7 + 5 + 9 = 23\\), and forgot the tens in \\(12\\) and \\(15\\).",
        "remediation": "The tens make \\(10 + 10 = 20\\), so \\(20 + 23 = 43\\)."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "How many fruits are in Lata's basket altogether? Table: mango \\(8\\), guava \\(6\\), banana \\(5\\)",
    "options": [
      {
        "text": "\\(14\\) fruits",
        "correct": false,
        "feedback": "Chose \\(14\\) fruits. Added the mangoes and guavas, \\(8 + 6 = 14\\), and left out the last row; the \\(5\\) bananas are in the basket too, so \\(14 + 5 = 19\\) fruits.",
        "misconceptionId": "G6-TWOWAY:w6-A"
      },
      {
        "text": "\\(3\\) fruits",
        "correct": false,
        "feedback": "Chose \\(3\\) fruits. Counted the kinds of fruit, mango, guava and banana, instead of the fruits; the rows give \\(8 + 6 + 5 = 19\\) fruits.",
        "misconceptionId": "G6-PROBEVENT:w6-B"
      },
      {
        "text": "\\(19\\) fruits",
        "correct": true,
        "feedback": "Correct. Every row of the table is counted: \\(8 + 6 + 5 = 19\\), so the basket holds \\(19\\) fruits."
      },
      {
        "text": "\\(8\\) fruits",
        "correct": false,
        "feedback": "Chose \\(8\\) fruits. Gave the biggest row, the \\(8\\) mangoes, as the whole basket; all three rows together make \\(8 + 6 + 5 = 19\\) fruits.",
        "misconceptionId": "G6-TWOWAY:w6-D"
      }
    ],
    "retryHint": "Go down the table one row at a time and keep a running count.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TWOWAY:w6-A",
        "description": "Chose \\(14\\) fruits",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added the mangoes and guavas, \\(8 + 6 = 14\\), and left out the last row; the \\(5\\) bananas are in the basket too, so \\(14 + 5 = 19\\) fruits.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G6-PROBEVENT:w6-B",
        "description": "Chose \\(3\\) fruits",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Counted the kinds of fruit, mango, guava and banana, instead of the fruits; the rows give \\(8 + 6 + 5 = 19\\) fruits.",
        "remediation": "Read whether the question asks for the event or for \"not\" the event. P(not A) = 1 − P(A)."
      },
      {
        "misconceptionId": "G6-TWOWAY:w6-D",
        "description": "Chose \\(8\\) fruits",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Gave the biggest row, the \\(8\\) mangoes, as the whole basket; all three rows together make \\(8 + 6 + 5 = 19\\) fruits.",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Sohan wrote down each dice throw. How many showed a \\(2\\)? Data: \\(2\\), \\(5\\), \\(2\\), \\(6\\), \\(1\\), \\(2\\), \\(6\\), \\(2\\)",
    "options": [
      {
        "text": "\\(3\\) throws",
        "correct": false,
        "feedback": "Chose \\(3\\) throws. Counted only \\(3\\) of the 2s and skipped one while reading along, so the count came out one short. The 2s are the first, third, sixth and eighth throws: \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) throws.",
        "misconceptionId": "G6-MEANCOUNT:w7-A"
      },
      {
        "text": "\\(2\\) throws",
        "correct": false,
        "feedback": "Chose \\(2\\) throws. Wrote the number being looked for, \\(2\\), as if it were its own count. The question asks how often a \\(2\\) came up: \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) throws.",
        "misconceptionId": "G6-WRONGQ:w7-B"
      },
      {
        "text": "\\(8\\) throws",
        "correct": false,
        "feedback": "Chose \\(8\\) throws. Counted every throw in the list, \\(8\\) of them, not just the throws that showed a \\(2\\). Only four of them are 2s: \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) throws.",
        "misconceptionId": "G6-EXPPROB:w7-C"
      },
      {
        "text": "\\(4\\) throws",
        "correct": true,
        "feedback": "Correct. The 2s are the first, third, sixth and eighth throws: \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) throws."
      }
    ],
    "retryHint": "Run a finger along the list and make one tally stroke each time you meet the number asked about.",
    "backward": "6Dh1, counting how often a value occurs in a list, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEANCOUNT:w7-A",
        "description": "Chose \\(3\\) throws",
        "rootCause": "Mean Shared by the Wrong Count — Counted only \\(3\\) of the 2s and skipped one while reading along, so the count came out one short.",
        "remediation": "The 2s are the first, third, sixth and eighth throws: \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) throws."
      },
      {
        "misconceptionId": "G6-WRONGQ:w7-B",
        "description": "Chose \\(2\\) throws",
        "rootCause": "Wrong Value Reported — Wrote the number being looked for, \\(2\\), as if it were its own count.",
        "remediation": "The question asks how often a \\(2\\) came up: \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) throws."
      },
      {
        "misconceptionId": "G6-EXPPROB:w7-C",
        "description": "Chose \\(8\\) throws",
        "rootCause": "Small Experiment Trusted Over a Larger One (Experimental Probability) — Counted every throw in the list, \\(8\\) of them, not just the throws that showed a \\(2\\).",
        "remediation": "Only four of them are 2s: \\(1 + 1 + 1 + 1 = 4\\), so \\(4\\) throws."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "How far had the bus gone at hour \\(2\\)? Line graph (km): hour \\(0\\) \\(0\\), hour \\(1\\) \\(12\\), hour \\(2\\) \\(30\\), hour \\(3\\) \\(42\\)",
    "options": [
      {
        "text": "\\(30\\) km",
        "correct": true,
        "feedback": "Correct. The entry for hour \\(2\\) is \\(30\\), so the bus had gone \\(30\\) km."
      },
      {
        "text": "\\(42\\) km",
        "correct": false,
        "feedback": "Chose \\(42\\) km. Read the distance for hour \\(3\\), the next entry along, instead of the entry for hour \\(2\\).",
        "misconceptionId": "G6-LINEREAD:w8-B"
      },
      {
        "text": "\\(18\\) km",
        "correct": false,
        "feedback": "Chose \\(18\\) km. Subtracted the hour \\(1\\) distance from the hour \\(2\\) distance, \\(30 − 12 = 18\\), which is how far the bus went during hour \\(2\\) only.",
        "misconceptionId": "G6-LINEREAD:w8-C"
      },
      {
        "text": "\\(24\\) km",
        "correct": false,
        "feedback": "Chose \\(24\\) km. Doubled the hour \\(1\\) distance, \\(12 + 12 = 24\\), as if the bus went the same distance every hour; the entry for hour \\(2\\) is \\(30\\).",
        "misconceptionId": "G6-LINEREAD:w8-D"
      }
    ],
    "retryHint": "Find hour \\(2\\) in the list and read the distance written beside it.",
    "backward": "6Dh1, representing, extracting and interpreting data in tables, graphs, charts and diagrams, including line graphs for distance and time, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:w8-B",
        "description": "Chose \\(42\\) km",
        "rootCause": "Line Graph Point or Change Misread — Read the distance for hour \\(3\\), the next entry along, instead of the entry for hour \\(2\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:w8-C",
        "description": "Chose \\(18\\) km",
        "rootCause": "Line Graph Point or Change Misread — Subtracted the hour \\(1\\) distance from the hour \\(2\\) distance, \\(30 − 12 = 18\\), which is how far the bus went during hour \\(2\\) only.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:w8-D",
        "description": "Chose \\(24\\) km",
        "rootCause": "Line Graph Point or Change Misread — Doubled the hour \\(1\\) distance, \\(12 + 12 = 24\\), as if the bus went the same distance every hour; the entry for hour \\(2\\) is \\(30\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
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
    "question": "Which data type are a team's jersey numbers, and why?",
    "options": [
      {
        "text": "Discrete, because jersey numbers are whole numbers",
        "correct": false,
        "feedback": "Chose Discrete, because jersey numbers are whole numbers. Treated the jersey numbers as counts just because they are whole numbers. Discrete data counts something, and a jersey number counts nothing: it names a player, so the data is categorical.",
        "misconceptionId": "G6-DATATYPE:d1-A"
      },
      {
        "text": "Categorical, because each number names a player",
        "correct": true,
        "feedback": "Correct. A jersey number is a label: it names a player and counts or measures nothing, so the data is categorical."
      },
      {
        "text": "Categorical, because the numbers are in order",
        "correct": false,
        "feedback": "Chose Categorical, because the numbers are in order. Gave the right type with a false reason: jersey numbers have no useful order, and number \\(10\\) is not more of anything than number \\(7\\). They are categorical because each number names a player.",
        "misconceptionId": "G6-DATATYPE:d1-C"
      },
      {
        "text": "Continuous, because a number can be any size",
        "correct": false,
        "feedback": "Chose Continuous, because a number can be any size. Mixed up a number of any size with continuous data, which is measured and can fall anywhere between two marks, like a height. A jersey number names a player, so it is categorical.",
        "misconceptionId": "G6-DATATYPE:d1-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers data types.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DATATYPE:d1-A",
        "description": "Chose Discrete, because jersey numbers are whole numbers",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Treated the jersey numbers as counts just because they are whole numbers.",
        "remediation": "Discrete data counts something, and a jersey number counts nothing: it names a player, so the data is categorical."
      },
      {
        "misconceptionId": "G6-DATATYPE:d1-C",
        "description": "Chose Categorical, because the numbers are in order",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Gave the right type with a false reason: jersey numbers have no useful order, and number \\(10\\) is not more of anything than number \\(7\\).",
        "remediation": "They are categorical because each number names a player."
      },
      {
        "misconceptionId": "G6-DATATYPE:d1-D",
        "description": "Chose Continuous, because a number can be any size",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Mixed up a number of any size with continuous data, which is measured and can fall anywhere between two marks, like a height.",
        "remediation": "A jersey number names a player, so it is categorical."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "Which representation best shows a temperature changing over a day?",
    "options": [
      {
        "text": "a pie chart",
        "correct": false,
        "feedback": "Chose a pie chart. Picked a chart that splits one whole into parts; a temperature through a day is not parts of a whole, and a pie chart cannot show it rising and falling.",
        "misconceptionId": "G6-REPCHOICE:d2-A"
      },
      {
        "text": "a scatter graph",
        "correct": false,
        "feedback": "Chose a scatter graph. Picked a graph for two measures of the same people, such as height and arm span; a temperature taken hour after hour is one measure in time order.",
        "misconceptionId": "G6-REPCHOICE:d2-B"
      },
      {
        "text": "a dual bar chart",
        "correct": false,
        "feedback": "Chose a dual bar chart. Picked a chart that compares two groups side by side; here there is one temperature, taken again and again through the day.",
        "misconceptionId": "G6-REPCHOICE:d2-C"
      },
      {
        "text": "a line graph",
        "correct": true,
        "feedback": "Correct. The time goes along the bottom and the temperature up the side, so a line graph shows how the temperature rises and falls through the day."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers choosing a representation.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-REPCHOICE:d2-A",
        "description": "Chose a pie chart",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — Picked a chart that splits one whole into parts; a temperature through a day is not parts of a whole, and a pie chart cannot show it rising and falling.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      },
      {
        "misconceptionId": "G6-REPCHOICE:d2-B",
        "description": "Chose a scatter graph",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — Picked a graph for two measures of the same people, such as height and arm span; a temperature taken hour after hour is one measure in time order.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      },
      {
        "misconceptionId": "G6-REPCHOICE:d2-C",
        "description": "Chose a dual bar chart",
        "rootCause": "Wrong Chart Chosen for the Data (Representation) — Picked a chart that compares two groups side by side; here there is one temperature, taken again and again through the day.",
        "remediation": "Change over time: line graph. Parts of one whole: pie chart. Two groups compared: dual bar chart. Two measures of the same people: scatter graph."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "In the pictogram, how many mangoes did Lata pick?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 287 240\" width=\"287\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Mangoes picked”, with rows for Ramu, Lata, Kiran and Farah; key: one circle stands for 5 mangoes; Ramu 4 circles (20 mangoes), Kiran 3 circles (15 mangoes), Farah 5 circles (25 mangoes); the row for Lata shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Mangoes picked”, with rows for Ramu, Lata, Kiran and Farah; key: one circle stands for 5 mangoes; Ramu 4 circles (20 mangoes), Kiran 3 circles (15 mangoes), Farah 5 circles (25 mangoes); the row for Lata shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"287\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"143.15\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Mangoes picked</text>\n<text class=\"cat-label\" x=\"54.3\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Ramu\" fill=\"#1f2937\">Ramu</text>\n<circle class=\"sym\" data-cat=\"Ramu\" cx=\"80.3\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ramu\" cx=\"110.3\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ramu\" cx=\"140.3\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ramu\" cx=\"170.3\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"272.3\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"54.3\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Lata\" fill=\"#1f2937\">Lata</text>\n<circle class=\"sym\" data-cat=\"Lata\" cx=\"80.3\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lata\" cx=\"110.3\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lata\" cx=\"140.3\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lata\" cx=\"170.3\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lata\" cx=\"200.3\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lata\" cx=\"230.3\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lata\" cx=\"260.3\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"272.3\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"54.3\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Kiran\" fill=\"#1f2937\">Kiran</text>\n<circle class=\"sym\" data-cat=\"Kiran\" cx=\"80.3\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kiran\" cx=\"110.3\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kiran\" cx=\"140.3\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"272.3\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"54.3\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Farah\" fill=\"#1f2937\">Farah</text>\n<circle class=\"sym\" data-cat=\"Farah\" cx=\"80.3\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Farah\" cx=\"110.3\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Farah\" cx=\"140.3\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Farah\" cx=\"170.3\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Farah\" cx=\"200.3\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"272.3\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 5 mangoes</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(7\\) mangoes",
        "correct": false,
        "feedback": "Chose \\(7\\) mangoes. Counted Lata's \\(7\\) circles as \\(7\\) mangoes and left out the key, which says each circle stands for \\(5\\) mangoes.",
        "misconceptionId": "G6-PICTKEY:d3-A"
      },
      {
        "text": "\\(12\\) mangoes",
        "correct": false,
        "feedback": "Chose \\(12\\) mangoes. Added the key to the count of circles, \\(7 + 5 = 12\\), when each of the \\(7\\) circles stands for \\(5\\) mangoes: \\(7 × 5 = 35\\).",
        "misconceptionId": "G6-PICTKEY:d3-B"
      },
      {
        "text": "\\(35\\) mangoes",
        "correct": true,
        "feedback": "Correct. Lata's row has \\(7\\) circles and each circle is \\(5\\) mangoes, so \\(7 × 5 = 35\\) mangoes."
      },
      {
        "text": "\\(30\\) mangoes",
        "correct": false,
        "feedback": "Chose \\(30\\) mangoes. Counted only \\(6\\) of Lata's \\(7\\) circles, losing count along the long row, so \\(6 × 5 = 30\\); touching each circle once gives \\(7 × 5 = 35\\).",
        "misconceptionId": "G6-TWOWAY:d3-D"
      }
    ],
    "backward": "6Dh1, reading a pictogram with its key, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d3-A",
        "description": "Chose \\(7\\) mangoes",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Counted Lata's \\(7\\) circles as \\(7\\) mangoes and left out the key, which says each circle stands for \\(5\\) mangoes.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:d3-B",
        "description": "Chose \\(12\\) mangoes",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Added the key to the count of circles, \\(7 + 5 = 12\\), when each of the \\(7\\) circles stands for \\(5\\) mangoes: \\(7 × 5 = 35\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-TWOWAY:d3-D",
        "description": "Chose \\(30\\) mangoes",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted only \\(6\\) of Lata's \\(7\\) circles, losing count along the long row, so \\(6 × 5 = 30\\); touching each circle once gives \\(7 × 5 = 35\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A bead is picked from this bag. How likely is blue? Table: red \\(9\\), blue \\(1\\)",
    "options": [
      {
        "text": "unlikely",
        "correct": true,
        "feedback": "Correct. There are \\(9 + 1 = 10\\) beads and only \\(1\\) is blue, so blue can happen but probably will not: unlikely."
      },
      {
        "text": "impossible",
        "correct": false,
        "feedback": "Chose impossible. Took a single blue bead as too few ever to be picked, but it is in the bag, so it can come out. One bead out of \\(10\\) is unlikely, not impossible.",
        "misconceptionId": "G6-SAMPLE:d4-B"
      },
      {
        "text": "even chance",
        "correct": false,
        "feedback": "Chose even chance. Counted two colours, red and blue, and gave them the same chance, but there are \\(9\\) red beads and only \\(1\\) blue one. Blue is unlikely.",
        "misconceptionId": "G6-EQUALLIKELY:d4-C"
      },
      {
        "text": "likely",
        "correct": false,
        "feedback": "Chose likely. Answered for red, the colour of \\(9\\) of the beads, instead of for blue. Blue is only \\(1\\) bead of the \\(10\\), so it is unlikely.",
        "misconceptionId": "G6-PROBEVENT:d4-D"
      }
    ],
    "backward": "6Db1, using the language of probability, likelihood and risk, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-SAMPLE:d4-B",
        "description": "Chose impossible",
        "rootCause": "Biased or Too-Small Sample Trusted — Took a single blue bead as too few ever to be picked, but it is in the bag, so it can come out.",
        "remediation": "One bead out of \\(10\\) is unlikely, not impossible."
      },
      {
        "misconceptionId": "G6-EQUALLIKELY:d4-C",
        "description": "Chose even chance",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Counted two colours, red and blue, and gave them the same chance, but there are \\(9\\) red beads and only \\(1\\) blue one.",
        "remediation": "Blue is unlikely."
      },
      {
        "misconceptionId": "G6-PROBEVENT:d4-D",
        "description": "Chose likely",
        "rootCause": "Event and Its Opposite Mixed Up (Probability) — Answered for red, the colour of \\(9\\) of the beads, instead of for blue.",
        "remediation": "Blue is only \\(1\\) bead of the \\(10\\), so it is unlikely."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mode of Venkat's runs in seven matches. Data: \\(8\\), \\(15\\), \\(8\\), \\(23\\), \\(17\\), \\(8\\), \\(26\\)",
    "options": [
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Counted how often the most common score appears, \\(3\\) times, and gave that count instead of the score itself. The score that appears \\(3\\) times is \\(8\\), so the mode is \\(8\\).",
        "misconceptionId": "G6-AVGTYPE:d5-A"
      },
      {
        "text": "\\(26\\)",
        "correct": false,
        "feedback": "Chose \\(26\\). Picked the largest score, \\(26\\), as if the mode meant the biggest value in the list. The mode is the score that appears most often: \\(8\\) appears \\(3\\) times, so the mode is \\(8\\).",
        "misconceptionId": "G6-AVGTYPE:d5-B"
      },
      {
        "text": "\\(18\\)",
        "correct": false,
        "feedback": "Chose \\(18\\). Subtracted the smallest score from the largest, \\(26 − 8 = 18\\), which gives the range, not the mode. The mode is the most common score, \\(8\\).",
        "misconceptionId": "G6-AVGTYPE:d5-C"
      },
      {
        "text": "\\(8\\)",
        "correct": true,
        "feedback": "Correct. \\(8\\) appears \\(3\\) times and every other score appears once, so the mode is \\(8\\)."
      }
    ],
    "backward": "6Dh2, finding the mode and the range of a set of data, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:d5-A",
        "description": "Chose \\(3\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Counted how often the most common score appears, \\(3\\) times, and gave that count instead of the score itself.",
        "remediation": "The score that appears \\(3\\) times is \\(8\\), so the mode is \\(8\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d5-B",
        "description": "Chose \\(26\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Picked the largest score, \\(26\\), as if the mode meant the biggest value in the list.",
        "remediation": "The mode is the score that appears most often: \\(8\\) appears \\(3\\) times, so the mode is \\(8\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d5-C",
        "description": "Chose \\(18\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Subtracted the smallest score from the largest, \\(26 − 8 = 18\\), which gives the range, not the mode.",
        "remediation": "The mode is the most common score, \\(8\\)."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the probability a marble picked without looking is yellow. Pictogram (one symbol = \\(4\\) marbles): yellow \\(2\\) and a half, red \\(1\\), blue \\(1\\)",
    "options": [
      {
        "text": "\\(\\frac{9}{17}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{9}{17}\\). Took the half symbol as \\(1\\) marble, so yellow is \\(8 + 1 = 9\\) of \\(9 + 4 + 4 = 17\\); half of a \\(4\\)-marble symbol is \\(2\\), so yellow is \\(8 + 2 = 10\\) of \\(18\\), and \\(\\frac{10}{18} = \\frac{5}{9}\\).",
        "misconceptionId": "G6-PICTKEY:d6-A"
      },
      {
        "text": "\\(\\frac{5}{9}\\)",
        "correct": true,
        "feedback": "Correct. With the key, yellow is \\(2 × 4 = 8\\) and \\(8 + 2 = 10\\) marbles, red \\(4\\) and blue \\(4\\); the jar holds \\(10 + 4 + 4 = 18\\), so the probability is \\(\\frac{10}{18} = \\frac{5}{9}\\)."
      },
      {
        "text": "\\(\\frac{1}{2}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{2}\\). Dropped the half symbol, so yellow is \\(2 × 4 = 8\\) of \\(8 + 4 + 4 = 16\\), and \\(\\frac{8}{16} = \\frac{1}{2}\\); the half symbol adds \\(2\\) marbles, so yellow is \\(10\\) of \\(18\\), which is \\(\\frac{5}{9}\\).",
        "misconceptionId": "G6-PICTKEY:d6-C"
      },
      {
        "text": "\\(\\frac{4}{9}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{9}\\). Found the marbles that are not yellow, \\(4 + 4 = 8\\) of \\(18\\), and \\(\\frac{8}{18} = \\frac{4}{9}\\), which is the chance of red or blue; yellow is \\(10\\) of \\(18\\), so \\(\\frac{5}{9}\\).",
        "misconceptionId": "G6-PROBTOTAL:d6-D"
      }
    ],
    "backward": "Earlier in this chapter: reading a pictogram with its key, extended here to a half symbol; a probability as a fraction is new in this chapter, and no Stage 6 source covers it.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d6-A",
        "description": "Chose \\(\\frac{9}{17}\\)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Took the half symbol as \\(1\\) marble, so yellow is \\(8 + 1 = 9\\) of \\(9 + 4 + 4 = 17\\); half of a \\(4\\)-marble symbol is \\(2\\), so yellow is \\(8 + 2 = 10\\) of \\(18\\), and \\(\\frac{10}{18} = \\frac{5}{9}\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:d6-C",
        "description": "Chose \\(\\frac{1}{2}\\)",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Dropped the half symbol, so yellow is \\(2 × 4 = 8\\) of \\(8 + 4 + 4 = 16\\), and \\(\\frac{8}{16} = \\frac{1}{2}\\); the half symbol adds \\(2\\) marbles, so yellow is \\(10\\) of \\(18\\), which is \\(\\frac{5}{9}\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d6-D",
        "description": "Chose \\(\\frac{4}{9}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Found the marbles that are not yellow, \\(4 + 4 = 8\\) of \\(18\\), and \\(\\frac{8}{18} = \\frac{4}{9}\\), which is the chance of red or blue; yellow is \\(10\\) of \\(18\\), so \\(\\frac{5}{9}\\).",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "How many pupils chose cricket? Tally: cricket 卌 卌 卌 |||, kabaddi 卌 ||",
    "options": [
      {
        "text": "\\(18\\) pupils",
        "correct": true,
        "feedback": "Correct. Each 卌 is \\(5\\) marks and \\(3\\) single marks follow: \\(5 + 5 + 5 + 3 = 18\\), so \\(18\\) pupils."
      },
      {
        "text": "\\(21\\) pupils",
        "correct": false,
        "feedback": "Chose \\(21\\) pupils. Took each 卌 as \\(6\\) marks, \\(6 + 6 + 6 + 3 = 21\\), counting one stroke too many in every bundle. A bundle is four strokes crossed by a fifth: \\(5 + 5 + 5 + 3 = 18\\), so \\(18\\) pupils.",
        "misconceptionId": "G6-TALLY:d7-B"
      },
      {
        "text": "\\(15\\) pupils",
        "correct": false,
        "feedback": "Chose \\(15\\) pupils. Counted each 卌 as \\(4\\) marks, \\(4 + 4 + 4 + 3 = 15\\), leaving out the stroke across each bundle. Every 卌 is \\(5\\) marks: \\(5 + 5 + 5 + 3 = 18\\), so \\(18\\) pupils.",
        "misconceptionId": "G6-TALLY:d7-C"
      },
      {
        "text": "\\(6\\) pupils",
        "correct": false,
        "feedback": "Chose \\(6\\) pupils. Gave each 卌 the value of a single mark, \\(1 + 1 + 1 + 3 = 6\\), as if a bundle were one pupil. A bundle stands for \\(5\\) pupils: \\(5 + 5 + 5 + 3 = 18\\), so \\(18\\) pupils.",
        "misconceptionId": "G6-TALLY:d7-D"
      }
    ],
    "backward": "6Dh1, reading a tally, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TALLY:d7-B",
        "description": "Chose \\(21\\) pupils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Took each 卌 as \\(6\\) marks, \\(6 + 6 + 6 + 3 = 21\\), counting one stroke too many in every bundle.",
        "remediation": "A bundle is four strokes crossed by a fifth: \\(5 + 5 + 5 + 3 = 18\\), so \\(18\\) pupils."
      },
      {
        "misconceptionId": "G6-TALLY:d7-C",
        "description": "Chose \\(15\\) pupils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Counted each 卌 as \\(4\\) marks, \\(4 + 4 + 4 + 3 = 15\\), leaving out the stroke across each bundle.",
        "remediation": "Every 卌 is \\(5\\) marks: \\(5 + 5 + 5 + 3 = 18\\), so \\(18\\) pupils."
      },
      {
        "misconceptionId": "G6-TALLY:d7-D",
        "description": "Chose \\(6\\) pupils",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Gave each 卌 the value of a single mark, \\(1 + 1 + 1 + 3 = 6\\), as if a bundle were one pupil.",
        "remediation": "A bundle stands for \\(5\\) pupils: \\(5 + 5 + 5 + 3 = 18\\), so \\(18\\) pupils."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "In the line graph, what is the temperature at hour \\(3\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 242 512\" width=\"242\" height=\"512\" role=\"img\" aria-label=\"A temperature graph drawn on a coordinate grid with t from 0 to 5 and T from 0 to 30; one square across is 1 h and one square up is 2 °C; a graph is drawn in straight sections through (0, 14), (1, 16), (2, 20), the point at t = 3, (4, 24), (5, 22); the T value at t = 3 is to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A temperature graph drawn on a coordinate grid with t from 0 to 5 and T from 0 to 30; one square across is 1 h and one square up is 2 °C; a graph is drawn in straight sections through (0, 14), (1, 16), (2, 20), the point at t = 3, (4, 24), (5, 22); the T value at t = 3 is to be read from the graph.</title>\n<text class=\"caption\" x=\"121.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">temperature graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"174\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"478\" x2=\"186\" y2=\"478\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,478 183,473 183,483\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"488\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"498\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (h)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (°C)</text>\n<text class=\"xt\" x=\"62\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"origin\" x=\"29\" y=\"493\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,282 62,254 90,198 118,114 146,142 174,170\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"254\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(28\\) °C",
        "correct": false,
        "feedback": "Chose \\(28\\) °C. Read across to the axis label one grid line above the point; the point at hour \\(3\\) sits on the line labelled \\(26\\).",
        "misconceptionId": "G6-DATATYPE:d8-A"
      },
      {
        "text": "\\(24\\) °C",
        "correct": false,
        "feedback": "Chose \\(24\\) °C. Read the point at hour \\(4\\), the one next to hour \\(3\\), instead of the point straight above hour \\(3\\).",
        "misconceptionId": "G6-LINEREAD:d8-B"
      },
      {
        "text": "\\(26\\) °C",
        "correct": true,
        "feedback": "Correct. Go up from hour \\(3\\) to the point: it is \\(13\\) squares up, and one square is \\(2\\) °C, so \\(13 × 2 = 26\\), so \\(26\\) °C."
      },
      {
        "text": "\\(6\\) °C",
        "correct": false,
        "feedback": "Chose \\(6\\) °C. Worked out the rise from hour \\(2\\) to hour \\(3\\), \\(26 − 20 = 6\\), instead of reading the temperature at hour \\(3\\) itself.",
        "misconceptionId": "G6-LINEREAD:d8-D"
      }
    ],
    "backward": "6Dh1, representing, extracting and interpreting data in tables, graphs, charts and diagrams, including line graphs, from earlier years; reading a value from axes from Chapter 8 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-DATATYPE:d8-A",
        "description": "Chose \\(28\\) °C",
        "rootCause": "Data Type Misclassified (Categorical, Discrete, Continuous) — Read across to the axis label one grid line above the point; the point at hour \\(3\\) sits on the line labelled \\(26\\).",
        "remediation": "Categorical data names (a colour, a house, a jersey number); discrete data counts in steps (pupils, shoe sizes); continuous data is measured and can fall between marks (a time, a length)."
      },
      {
        "misconceptionId": "G6-LINEREAD:d8-B",
        "description": "Chose \\(24\\) °C",
        "rootCause": "Line Graph Point or Change Misread — Read the point at hour \\(4\\), the one next to hour \\(3\\), instead of the point straight above hour \\(3\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:d8-D",
        "description": "Chose \\(6\\) °C",
        "rootCause": "Line Graph Point or Change Misread — Worked out the rise from hour \\(2\\) to hour \\(3\\), \\(26 − 20 = 6\\), instead of reading the temperature at hour \\(3\\) itself.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "In the bar chart, how many votes did Imran get?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 261 246\" width=\"261\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Votes for class monitor”, showing votes for Asha, Imran, Divya and Karan; one square is 5 votes and the axis is numbered every 5 from 0 to 45; values: Asha 25, Divya 15, Karan 30; the bar for Imran is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Votes for class monitor”, showing votes for Asha, Imran, Divya and Karan; one square is 5 votes and the axis is numbered every 5 from 0 to 45; values: Asha 25, Divya 15, Karan 30; the bar for Imran is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"261\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"130.32\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Votes for class monitor</text>\n<line class=\"grid\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"79.2\" y1=\"44\" x2=\"79.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"99.2\" y1=\"44\" x2=\"99.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"119.2\" y1=\"44\" x2=\"119.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"139.2\" y1=\"44\" x2=\"139.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"159.2\" y1=\"44\" x2=\"159.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"179.2\" y1=\"44\" x2=\"179.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"199.2\" y1=\"44\" x2=\"199.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"219.2\" y1=\"44\" x2=\"219.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"239.2\" y1=\"44\" x2=\"239.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"59.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"79.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"99.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"119.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"139.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"159.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"179.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"199.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"219.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"239.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">45</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Asha\" fill=\"#1f2937\">Asha</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Imran\" fill=\"#1f2937\">Imran</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Divya\" fill=\"#1f2937\">Divya</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Karan\" fill=\"#1f2937\">Karan</text>\n<rect class=\"bar\" data-cat=\"Asha\" x=\"59.2\" y=\"51\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Imran\" x=\"59.2\" y=\"89\" width=\"160\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Divya\" x=\"59.2\" y=\"127\" width=\"60\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Karan\" x=\"59.2\" y=\"165\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"59.2\" y1=\"196\" x2=\"239.2\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"149.2\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">votes</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(35\\) votes",
        "correct": false,
        "feedback": "Chose \\(35\\) votes. Read the grid line one square before the end of Imran's bar, \\(7 × 5 = 35\\), but the bar runs on to the line numbered \\(40\\).",
        "misconceptionId": "G6-BARREAD:d9-A"
      },
      {
        "text": "\\(25\\) votes",
        "correct": false,
        "feedback": "Chose \\(25\\) votes. Read Asha's bar, the one just above Imran's, which ends at \\(25\\); Imran's own bar ends at the line numbered \\(40\\).",
        "misconceptionId": "G6-BARREAD:d9-B"
      },
      {
        "text": "\\(40\\) votes",
        "correct": true,
        "feedback": "Correct. Imran's bar is \\(8\\) squares long and one square is \\(5\\) votes, so \\(8 × 5 = 40\\) votes."
      },
      {
        "text": "\\(45\\) votes",
        "correct": false,
        "feedback": "Chose \\(45\\) votes. Read the grid line one square past the end of Imran's bar, \\(9 × 5 = 45\\), but the bar stops at the line numbered \\(40\\).",
        "misconceptionId": "G6-BARREAD:d9-D"
      }
    ],
    "backward": "6Dh1, reading a bar chart against its scale, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d9-A",
        "description": "Chose \\(35\\) votes",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the grid line one square before the end of Imran's bar, \\(7 × 5 = 35\\), but the bar runs on to the line numbered \\(40\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d9-B",
        "description": "Chose \\(25\\) votes",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read Asha's bar, the one just above Imran's, which ends at \\(25\\); Imran's own bar ends at the line numbered \\(40\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d9-D",
        "description": "Chose \\(45\\) votes",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read the grid line one square past the end of Imran's bar, \\(9 × 5 = 45\\), but the bar stops at the line numbered \\(40\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "Which percentage gives an even chance on the \\(0\\)-\\(1\\) scale?",
    "options": [
      {
        "text": "\\(5\\%\\)",
        "correct": false,
        "feedback": "Chose \\(5\\%\\). Turned \\(0.5\\), the halfway point, into \\(5\\%\\), reading \\(5\\) tenths as \\(5\\) hundredths. \\(0.5 = \\frac{50}{100} = 50\\%\\), so an even chance is \\(50\\%\\).",
        "misconceptionId": "G6-LINEREAD:d10-A"
      },
      {
        "text": "\\(100\\%\\)",
        "correct": false,
        "feedback": "Chose \\(100\\%\\). Placed an even chance at the top end of the scale, but \\(100\\%\\) is the place for a certain event. An even chance sits halfway, at \\(\\frac{1}{2} = 50\\%\\).",
        "misconceptionId": "G6-BARREAD:d10-B"
      },
      {
        "text": "\\(10\\%\\)",
        "correct": false,
        "feedback": "Chose \\(10\\%\\). Wrote the \\(1\\) on top of \\(\\frac{1}{2}\\) as \\(1\\) tenth, \\(\\frac{1}{10} = 10\\%\\), and ignored the \\(2\\) underneath. An even chance is \\(1\\) out of \\(2\\), so \\(\\frac{1}{2} = 50\\%\\).",
        "misconceptionId": "G6-INCOMPLETE:d10-C"
      },
      {
        "text": "\\(50\\%\\)",
        "correct": true,
        "feedback": "Correct. An even chance is halfway between \\(0\\) and \\(1\\), and \\(\\frac{1}{2} = \\frac{50}{100} = 50\\%\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers probability as a number; Chapter 6 of this grade for a fraction as a percentage.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:d10-A",
        "description": "Chose \\(5\\%\\)",
        "rootCause": "Line Graph Point or Change Misread — Turned \\(0.5\\), the halfway point, into \\(5\\%\\), reading \\(5\\) tenths as \\(5\\) hundredths.",
        "remediation": "\\(0.5 = \\frac{50}{100} = 50\\%\\), so an even chance is \\(50\\%\\)."
      },
      {
        "misconceptionId": "G6-BARREAD:d10-B",
        "description": "Chose \\(100\\%\\)",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Placed an even chance at the top end of the scale, but \\(100\\%\\) is the place for a certain event.",
        "remediation": "An even chance sits halfway, at \\(\\frac{1}{2} = 50\\%\\)."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d10-C",
        "description": "Chose \\(10\\%\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Wrote the \\(1\\) on top of \\(\\frac{1}{2}\\) as \\(1\\) tenth, \\(\\frac{1}{10} = 10\\%\\), and ignored the \\(2\\) underneath.",
        "remediation": "An even chance is \\(1\\) out of \\(2\\), so \\(\\frac{1}{2} = 50\\%\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "What is the range of these noon temperatures in Hyderabad? Data (°C): \\(31\\), \\(23\\), \\(36\\), \\(28\\), \\(33\\)",
    "options": [
      {
        "text": "\\(36\\) °C",
        "correct": false,
        "feedback": "Chose \\(36\\) °C. Gave the highest temperature as the range, leaving out the lowest one altogether. The range is the spread from lowest to highest: \\(36 − 23 = 13\\), so \\(13\\) °C.",
        "misconceptionId": "G6-AVGTYPE:d11-A"
      },
      {
        "text": "\\(13\\) °C",
        "correct": true,
        "feedback": "Correct. The highest is \\(36\\) and the lowest is \\(23\\), so \\(36 − 23 = 13\\), giving \\(13\\) °C."
      },
      {
        "text": "\\(59\\) °C",
        "correct": false,
        "feedback": "Chose \\(59\\) °C. Added the highest and the lowest temperatures, \\(36 + 23 = 59\\), instead of subtracting. The range is \\(36 − 23 = 13\\), so \\(13\\) °C.",
        "misconceptionId": "G6-OPSWAP:d11-C"
      },
      {
        "text": "\\(5\\) °C",
        "correct": false,
        "feedback": "Chose \\(5\\) °C. Subtracted the first temperature from the highest, \\(36 − 31 = 5\\), taking \\(31\\) as the lowest without checking the list. The lowest is really \\(23\\), so \\(36 − 23 = 13\\), giving \\(13\\) °C.",
        "misconceptionId": "G6-INCOMPLETE:d11-D"
      }
    ],
    "backward": "6Dh2, finding the mode and the range of a set of data, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:d11-A",
        "description": "Chose \\(36\\) °C",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the highest temperature as the range, leaving out the lowest one altogether.",
        "remediation": "The range is the spread from lowest to highest: \\(36 − 23 = 13\\), so \\(13\\) °C."
      },
      {
        "misconceptionId": "G6-OPSWAP:d11-C",
        "description": "Chose \\(59\\) °C",
        "rootCause": "Wrong Operation Substituted — Added the highest and the lowest temperatures, \\(36 + 23 = 59\\), instead of subtracting.",
        "remediation": "The range is \\(36 − 23 = 13\\), so \\(13\\) °C."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:d11-D",
        "description": "Chose \\(5\\) °C",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the first temperature from the highest, \\(36 − 31 = 5\\), taking \\(31\\) as the lowest without checking the list.",
        "remediation": "The lowest is really \\(23\\), so \\(36 − 23 = 13\\), giving \\(13\\) °C."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Which list shows a mean need not be one of its values?",
    "options": [
      {
        "text": "\\(3\\), \\(4\\), \\(11\\)",
        "correct": true,
        "feedback": "Correct. \\(3 + 4 + 11 = 18\\) and \\(18 ÷ 3 = 6\\), and \\(6\\) is not one of \\(3\\), \\(4\\) and \\(11\\), so one list is enough to show the mean need not be a value."
      },
      {
        "text": "\\(2\\), \\(6\\), \\(10\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(6\\), \\(10\\). Tested the total instead of the mean: \\(2 + 6 + 10 = 18\\) is not in the list, but the mean is \\(18 ÷ 3 = 6\\), which is in the list.",
        "misconceptionId": "G6-AVGTYPE:d12-B"
      },
      {
        "text": "\\(3\\), \\(6\\), \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(3\\), \\(6\\), \\(9\\). Picked a list that agrees with the claim: \\(3 + 6 + 9 = 18\\) and \\(18 ÷ 3 = 6\\), and \\(6\\) is in the list, so this list cannot show the claim is false.",
        "misconceptionId": "G6-COUNTEREX:d12-C"
      },
      {
        "text": "\\(1\\), \\(5\\), \\(9\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(5\\), \\(9\\). Tested the range instead of the mean: \\(9 − 1 = 8\\) is not in the list, but the total is \\(1 + 5 + 9 = 15\\) and the mean is \\(15 ÷ 3 = 5\\), which is in the list.",
        "misconceptionId": "G6-AVGTYPE:d12-D"
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years, extended here to testing a claim with a counterexample.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:d12-B",
        "description": "Chose \\(2\\), \\(6\\), \\(10\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Tested the total instead of the mean: \\(2 + 6 + 10 = 18\\) is not in the list, but the mean is \\(18 ÷ 3 = 6\\), which is in the list.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-COUNTEREX:d12-C",
        "description": "Chose \\(3\\), \\(6\\), \\(9\\)",
        "rootCause": "Claim Accepted Without Checking It — Picked a list that agrees with the claim: \\(3 + 6 + 9 = 18\\) and \\(18 ÷ 3 = 6\\), and \\(6\\) is in the list, so this list cannot show the claim is false.",
        "remediation": "To show a claim is wrong, find one number that fits the start of the claim but breaks the end of it."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d12-D",
        "description": "Chose \\(1\\), \\(5\\), \\(9\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Tested the range instead of the mean: \\(9 − 1 = 8\\) is not in the list, but the total is \\(1 + 5 + 9 = 15\\) and the mean is \\(15 ÷ 3 = 5\\), which is in the list.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "In how many overs were \\(7\\) runs scored? Data (runs): \\(7\\), \\(3\\), \\(7\\), \\(8\\), \\(7\\), \\(7\\), \\(2\\), \\(7\\), \\(7\\)",
    "options": [
      {
        "text": "\\(5\\) overs",
        "correct": false,
        "feedback": "Chose \\(5\\) overs. Lost one of the 7s in a list where they sit close together, so only \\(5\\) overs were counted. Ticking each \\(7\\) gives \\(1 + 1 + 1 + 1 + 1 + 1 = 6\\), so \\(6\\) overs.",
        "misconceptionId": "G6-COUNT:d13-A"
      },
      {
        "text": "\\(9\\) overs",
        "correct": false,
        "feedback": "Chose \\(9\\) overs. Counted all \\(9\\) values in the list, including the overs with \\(3\\), \\(8\\) and \\(2\\) runs. Only the 7s count: \\(1 + 1 + 1 + 1 + 1 + 1 = 6\\), so \\(6\\) overs.",
        "misconceptionId": "G6-COUNT:d13-B"
      },
      {
        "text": "\\(7\\) overs",
        "correct": false,
        "feedback": "Chose \\(7\\) overs. Gave the number of runs, \\(7\\), as the number of overs, but \\(7\\) is the value being counted, not how often it occurs. The \\(7\\) appears \\(1 + 1 + 1 + 1 + 1 + 1 = 6\\) times, so \\(6\\) overs.",
        "misconceptionId": "G6-COUNT:d13-C"
      },
      {
        "text": "\\(6\\) overs",
        "correct": true,
        "feedback": "Correct. The 7s are the first, third, fifth, sixth, eighth and ninth values: \\(1 + 1 + 1 + 1 + 1 + 1 = 6\\), so \\(6\\) overs."
      }
    ],
    "backward": "6Dh1, counting how often a value occurs in a list, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-COUNT:d13-A",
        "description": "Chose \\(5\\) overs",
        "rootCause": "Counting Off-By-One — Lost one of the 7s in a list where they sit close together, so only \\(5\\) overs were counted.",
        "remediation": "Ticking each \\(7\\) gives \\(1 + 1 + 1 + 1 + 1 + 1 = 6\\), so \\(6\\) overs."
      },
      {
        "misconceptionId": "G6-COUNT:d13-B",
        "description": "Chose \\(9\\) overs",
        "rootCause": "Counting Off-By-One — Counted all \\(9\\) values in the list, including the overs with \\(3\\), \\(8\\) and \\(2\\) runs.",
        "remediation": "Only the 7s count: \\(1 + 1 + 1 + 1 + 1 + 1 = 6\\), so \\(6\\) overs."
      },
      {
        "misconceptionId": "G6-COUNT:d13-C",
        "description": "Chose \\(7\\) overs",
        "rootCause": "Counting Off-By-One — Gave the number of runs, \\(7\\), as the number of overs, but \\(7\\) is the value being counted, not how often it occurs.",
        "remediation": "The \\(7\\) appears \\(1 + 1 + 1 + 1 + 1 + 1 = 6\\) times, so \\(6\\) overs."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "In the waffle diagram, what percentage of visitors chose tea?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 343 280\" width=\"343\" height=\"280\" role=\"img\" aria-label=\"A waffle diagram of 100 squares, 10 by 10, titled “Drinks chosen at a mela”, with squares shaded for tea and coffee and the unshaded squares for water; coffee 27 squares; the squares for tea are shaded, for their number to be counted from the diagram.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A waffle diagram of 100 squares, 10 by 10, titled “Drinks chosen at a mela”, with squares shaded for tea and coffee and the unshaded squares for water; coffee 27 squares; the squares for tea are shaded, for their number to be counted from the diagram.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"343\" height=\"280\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch97c0c506-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern></defs>\n<text class=\"title\" x=\"171.18\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Drinks chosen at a mela</text>\n<rect class=\"cell\" data-cat=\"tea\" x=\"14\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"36\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"58\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"80\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"102\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"124\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"146\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"168\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"190\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"212\" y=\"44\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"14\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"36\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"58\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"80\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"102\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"124\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"146\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"168\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"190\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"212\" y=\"66\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"14\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"36\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"58\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"80\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"102\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"124\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"146\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"168\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"190\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"212\" y=\"88\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"14\" y=\"110\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"36\" y=\"110\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"58\" y=\"110\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"80\" y=\"110\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"102\" y=\"110\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"124\" y=\"110\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"146\" y=\"110\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"tea\" x=\"168\" y=\"110\" width=\"22\" height=\"22\" fill=\"#5a82b3\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"190\" y=\"110\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"212\" y=\"110\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"14\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"36\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"58\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"80\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"102\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"124\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"146\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"168\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"190\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"212\" y=\"132\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"14\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"36\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"58\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"80\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"102\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"124\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"146\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"168\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"190\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"212\" y=\"154\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"14\" y=\"176\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"36\" y=\"176\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"58\" y=\"176\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"80\" y=\"176\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"coffee\" x=\"102\" y=\"176\" width=\"22\" height=\"22\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"124\" y=\"176\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"146\" y=\"176\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"168\" y=\"176\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"190\" y=\"176\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"212\" y=\"176\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"14\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"36\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"58\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"80\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"102\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"124\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"146\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"168\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"190\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"212\" y=\"198\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"14\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"36\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"58\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"80\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"102\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"124\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"146\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"168\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"190\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"212\" y=\"220\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"14\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"36\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"58\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"80\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"102\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"124\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"146\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"168\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"190\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"cell\" data-cat=\"\" x=\"212\" y=\"242\" width=\"22\" height=\"22\" fill=\"#ffffff\" stroke=\"#9ca3af\" stroke-width=\"1\"/>\n<rect class=\"frame\" x=\"14\" y=\"44\" width=\"220\" height=\"220\" fill=\"none\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n<rect class=\"swatch\" data-cat=\"tea\" x=\"256\" y=\"119\" width=\"16\" height=\"16\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"280\" y=\"132\" font-size=\"13\" text-anchor=\"start\" data-cat=\"tea\" fill=\"#1f2937\">tea</text>\n<rect class=\"swatch\" data-cat=\"coffee\" x=\"256\" y=\"145\" width=\"16\" height=\"16\" fill=\"url(#ch97c0c506-hatch)\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"280\" y=\"158\" font-size=\"13\" text-anchor=\"start\" data-cat=\"coffee\" fill=\"#1f2937\">coffee</text>\n<rect class=\"swatch\" data-cat=\"water\" x=\"256\" y=\"171\" width=\"16\" height=\"16\" fill=\"#ffffff\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<text class=\"legend\" x=\"280\" y=\"184\" font-size=\"13\" text-anchor=\"start\" data-cat=\"water\" fill=\"#1f2937\">water</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(62\\%\\)",
        "correct": false,
        "feedback": "Chose \\(62\\%\\). Took the tea squares away from \\(100\\), \\(100 − 38 = 62\\), which gives the squares that are not tea; the tea squares themselves are the answer.",
        "misconceptionId": "G6-PROBTOTAL:d14-A"
      },
      {
        "text": "\\(38\\%\\)",
        "correct": true,
        "feedback": "Correct. The waffle has \\(100\\) squares, so each square is \\(1\\%\\) of the visitors. \\(38\\) squares are shaded for tea, so \\(38\\%\\)."
      },
      {
        "text": "\\(30\\%\\)",
        "correct": false,
        "feedback": "Chose \\(30\\%\\). Counted only the \\(3\\) full rows of tea, \\(3 × 10 = 30\\), and missed the \\(8\\) tea squares at the start of the fourth row: \\(30 + 8 = 38\\).",
        "misconceptionId": "G6-TWOWAY:d14-C"
      },
      {
        "text": "\\(65\\%\\)",
        "correct": false,
        "feedback": "Chose \\(65\\%\\). Counted every shaded square, tea and coffee together, \\(38 + 27 = 65\\); only the squares shaded for tea show the visitors who chose tea.",
        "misconceptionId": "G6-COUNT:d14-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers waffle diagrams; percentages from Chapter 6 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:d14-A",
        "description": "Chose \\(62\\%\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Took the tea squares away from \\(100\\), \\(100 − 38 = 62\\), which gives the squares that are not tea; the tea squares themselves are the answer.",
        "remediation": "Probability = favourable outcomes ÷ all equally likely outcomes. The bottom is the whole total, never just the rest."
      },
      {
        "misconceptionId": "G6-TWOWAY:d14-C",
        "description": "Chose \\(30\\%\\)",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Counted only the \\(3\\) full rows of tea, \\(3 × 10 = 30\\), and missed the \\(8\\) tea squares at the start of the fourth row: \\(30 + 8 = 38\\).",
        "remediation": "A row total adds along its row and a column total adds down its column. Find the cell where the two labels meet."
      },
      {
        "misconceptionId": "G6-COUNT:d14-D",
        "description": "Chose \\(65\\%\\)",
        "rootCause": "Counting Off-By-One — Counted every shaded square, tea and coffee together, \\(38 + 27 = 65\\); only the squares shaded for tea show the visitors who chose tea.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "If one square is \\(2\\) votes, how tall is the tea bar? Table: tea \\(12\\), coffee \\(8\\), milk \\(10\\)",
    "options": [
      {
        "text": "\\(6\\) squares",
        "correct": true,
        "feedback": "Correct. Each square holds \\(2\\) votes, so \\(12\\) votes need \\(12 ÷ 2 = 6\\) squares."
      },
      {
        "text": "\\(24\\) squares",
        "correct": false,
        "feedback": "Chose \\(24\\) squares. Multiplied by the scale, \\(12 × 2 = 24\\), instead of sharing the \\(12\\) votes into squares of \\(2\\) votes each.",
        "misconceptionId": "G6-BARREAD:d15-B"
      },
      {
        "text": "\\(12\\) squares",
        "correct": false,
        "feedback": "Chose \\(12\\) squares. Took the \\(12\\) votes as the height in squares, as if one square were \\(1\\) vote, not \\(2\\) votes.",
        "misconceptionId": "G6-BARREAD:d15-C"
      },
      {
        "text": "\\(7\\) squares",
        "correct": false,
        "feedback": "Chose \\(7\\) squares. Counted the grid lines \\(0\\), \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(10\\) and \\(12\\), which are \\(7\\) lines, instead of the \\(6\\) squares between them.",
        "misconceptionId": "G6-BARREAD:d15-D"
      }
    ],
    "backward": "6Dh1, the scale of a bar chart, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:d15-B",
        "description": "Chose \\(24\\) squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Multiplied by the scale, \\(12 × 2 = 24\\), instead of sharing the \\(12\\) votes into squares of \\(2\\) votes each.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d15-C",
        "description": "Chose \\(12\\) squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the \\(12\\) votes as the height in squares, as if one square were \\(1\\) vote, not \\(2\\) votes.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:d15-D",
        "description": "Chose \\(7\\) squares",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Counted the grid lines \\(0\\), \\(2\\), \\(4\\), \\(6\\), \\(8\\), \\(10\\) and \\(12\\), which are \\(7\\) lines, instead of the \\(6\\) squares between them.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A counter is taken from this box. Which list shows every outcome? Table: red \\(4\\), blue \\(3\\), green \\(1\\)",
    "options": [
      {
        "text": "red, blue",
        "correct": false,
        "feedback": "Chose red, blue. Left out green because the box holds only \\(1\\) green counter, but that counter can still be taken. Every colour in the box is an outcome: red, blue, green.",
        "misconceptionId": "G6-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(4\\), \\(3\\), \\(1\\)",
        "correct": false,
        "feedback": "Chose \\(4\\), \\(3\\), \\(1\\). Copied the numbers of counters from the table instead of the colours they stand for. An outcome is what can happen, a colour: red, blue, green.",
        "misconceptionId": "G6-WRONGOP:d16-B"
      },
      {
        "text": "red, blue, green",
        "correct": true,
        "feedback": "Correct. A counter taken from the box can be red, blue or green, so the outcomes are red, blue, green."
      },
      {
        "text": "red",
        "correct": false,
        "feedback": "Chose red. Gave only the colour with the most counters, the result most likely to happen, but an outcome is anything that can happen. The outcomes are red, blue, green.",
        "misconceptionId": "G6-LIKELIHOOD:d16-D"
      }
    ],
    "backward": "6Ps4, using ordered lists and tables to solve problems systematically, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-INCOMPLETE:d16-A",
        "description": "Chose red, blue",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out green because the box holds only \\(1\\) green counter, but that counter can still be taken.",
        "remediation": "Every colour in the box is an outcome: red, blue, green."
      },
      {
        "misconceptionId": "G6-WRONGOP:d16-B",
        "description": "Chose \\(4\\), \\(3\\), \\(1\\)",
        "rootCause": "Wrong Operation Substituted — Copied the numbers of counters from the table instead of the colours they stand for.",
        "remediation": "An outcome is what can happen, a colour: red, blue, green."
      },
      {
        "misconceptionId": "G6-LIKELIHOOD:d16-D",
        "description": "Chose red",
        "rootCause": "Likelihood Judged Without Checking the Numbers — Gave only the colour with the most counters, the result most likely to happen, but an outcome is anything that can happen.",
        "remediation": "The outcomes are red, blue, green."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median of these test marks. Data: \\(14\\), \\(9\\), \\(23\\), \\(11\\), \\(17\\)",
    "options": [
      {
        "text": "\\(23\\)",
        "correct": false,
        "feedback": "Chose \\(23\\). Took the middle number of the list as it is written, without putting the marks in order first. In order, \\(9\\), \\(11\\), \\(14\\), \\(17\\), \\(23\\), the middle mark is \\(14\\).",
        "misconceptionId": "G6-MEDIANORDER:d17-A"
      },
      {
        "text": "\\(3\\)",
        "correct": false,
        "feedback": "Chose \\(3\\). Gave the position of the middle mark, the 3rd of \\(5\\), instead of the mark in that position. In order, \\(9\\), \\(11\\), \\(14\\), \\(17\\), \\(23\\), the 3rd mark is \\(14\\).",
        "misconceptionId": "G6-MEDIANORDER:d17-B"
      },
      {
        "text": "\\(16\\)",
        "correct": false,
        "feedback": "Chose \\(16\\). Went half-way between the two end marks, \\(9 + 23 = 32\\) and \\(32 ÷ 2 = 16\\), instead of finding the middle mark. In order, \\(9\\), \\(11\\), \\(14\\), \\(17\\), \\(23\\), the median is \\(14\\).",
        "misconceptionId": "G6-MEDIANORDER:d17-C"
      },
      {
        "text": "\\(14\\)",
        "correct": true,
        "feedback": "Correct. In order the marks are \\(9\\), \\(11\\), \\(14\\), \\(17\\), \\(23\\), and the 3rd of the \\(5\\) marks is \\(14\\), so the median is \\(14\\)."
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEDIANORDER:d17-A",
        "description": "Chose \\(23\\)",
        "rootCause": "Median Taken Without Ordering the Data — Took the middle number of the list as it is written, without putting the marks in order first.",
        "remediation": "In order, \\(9\\), \\(11\\), \\(14\\), \\(17\\), \\(23\\), the middle mark is \\(14\\)."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:d17-B",
        "description": "Chose \\(3\\)",
        "rootCause": "Median Taken Without Ordering the Data — Gave the position of the middle mark, the 3rd of \\(5\\), instead of the mark in that position.",
        "remediation": "In order, \\(9\\), \\(11\\), \\(14\\), \\(17\\), \\(23\\), the 3rd mark is \\(14\\)."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:d17-C",
        "description": "Chose \\(16\\)",
        "rootCause": "Median Taken Without Ordering the Data — Went half-way between the two end marks, \\(9 + 23 = 32\\) and \\(32 ÷ 2 = 16\\), instead of finding the middle mark.",
        "remediation": "In order, \\(9\\), \\(11\\), \\(14\\), \\(17\\), \\(23\\), the median is \\(14\\)."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Find the range of the books these pupils read. Pictogram (one symbol = \\(4\\) books): Anil \\(6\\), Bina \\(2\\), Chetan \\(5\\), Divya \\(4\\)",
    "options": [
      {
        "text": "a range of \\(4\\) books",
        "correct": false,
        "feedback": "Chose a range of \\(4\\) books. Subtracted the symbol counts, \\(6 − 2 = 4\\), without the key; each symbol is \\(4\\) books, so Anil read \\(6 × 4 = 24\\) and Bina \\(2 × 4 = 8\\), and \\(24 − 8 = 16\\).",
        "misconceptionId": "G6-PICTKEY:d18-A"
      },
      {
        "text": "a range of \\(24\\) books",
        "correct": false,
        "feedback": "Chose a range of \\(24\\) books. Gave the largest number, Anil's \\(6 × 4 = 24\\), as the range, but the range is the largest minus the smallest: \\(24 − 8 = 16\\).",
        "misconceptionId": "G6-AVGTYPE:d18-B"
      },
      {
        "text": "a range of \\(16\\) books",
        "correct": true,
        "feedback": "Correct. With the key, the pupils read \\(6 × 4 = 24\\), \\(2 × 4 = 8\\), \\(5 × 4 = 20\\) and \\(4 × 4 = 16\\) books; the range is \\(24 − 8 = 16\\), so \\(16\\) books."
      },
      {
        "text": "a range of \\(17\\) books",
        "correct": false,
        "feedback": "Chose a range of \\(17\\) books. Worked out the mean instead, \\(24 + 8 + 20 + 16 = 68\\) and \\(68 ÷ 4 = 17\\); the range is the spread, \\(24 − 8 = 16\\).",
        "misconceptionId": "G6-AVGTYPE:d18-D"
      }
    ],
    "backward": "Earlier in this chapter: reading a pictogram with its key, and the range.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d18-A",
        "description": "Chose a range of \\(4\\) books",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Subtracted the symbol counts, \\(6 − 2 = 4\\), without the key; each symbol is \\(4\\) books, so Anil read \\(6 × 4 = 24\\) and Bina \\(2 × 4 = 8\\), and \\(24 − 8 = 16\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d18-B",
        "description": "Chose a range of \\(24\\) books",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the largest number, Anil's \\(6 × 4 = 24\\), as the range, but the range is the largest minus the smallest: \\(24 − 8 = 16\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d18-D",
        "description": "Chose a range of \\(17\\) books",
        "rootCause": "Mean, Median, Mode and Range Confused — Worked out the mean instead, \\(24 + 8 + 20 + 16 = 68\\) and \\(68 ÷ 4 = 17\\); the range is the spread, \\(24 − 8 = 16\\).",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Find the missing total for the boys. Table: Boys — cricket \\(9\\), kabaddi \\(7\\), total ☐; Girls — cricket \\(5\\), kabaddi \\(8\\), total \\(13\\)",
    "options": [
      {
        "text": "\\(14\\) boys",
        "correct": false,
        "feedback": "Chose \\(14\\) boys. Added down the cricket column, \\(9 + 5 = 14\\), which mixes boys and girls. The boys' total runs along the Boys row: \\(9 + 7 = 16\\), so \\(16\\) boys.",
        "misconceptionId": "G6-TWOWAY:d19-A"
      },
      {
        "text": "\\(16\\) boys",
        "correct": true,
        "feedback": "Correct. The boys' total is the sum of the Boys row: \\(9 + 7 = 16\\), so \\(16\\) boys."
      },
      {
        "text": "\\(13\\) boys",
        "correct": false,
        "feedback": "Chose \\(13\\) boys. Copied the girls' total, \\(13\\), from the Girls row instead of working out the boys' own total. The Boys row gives \\(9 + 7 = 16\\), so \\(16\\) boys.",
        "misconceptionId": "G6-TWOWAY:d19-C"
      },
      {
        "text": "\\(2\\) boys",
        "correct": false,
        "feedback": "Chose \\(2\\) boys. Subtracted the two boys' cells, \\(9 − 7 = 2\\), which only says how many more chose cricket. A row total adds the row: \\(9 + 7 = 16\\), so \\(16\\) boys.",
        "misconceptionId": "G6-TWOWAY:d19-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers two-way tables.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TWOWAY:d19-A",
        "description": "Chose \\(14\\) boys",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added down the cricket column, \\(9 + 5 = 14\\), which mixes boys and girls.",
        "remediation": "The boys' total runs along the Boys row: \\(9 + 7 = 16\\), so \\(16\\) boys."
      },
      {
        "misconceptionId": "G6-TWOWAY:d19-C",
        "description": "Chose \\(13\\) boys",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Copied the girls' total, \\(13\\), from the Girls row instead of working out the boys' own total.",
        "remediation": "The Boys row gives \\(9 + 7 = 16\\), so \\(16\\) boys."
      },
      {
        "misconceptionId": "G6-TWOWAY:d19-D",
        "description": "Chose \\(2\\) boys",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Subtracted the two boys' cells, \\(9 − 7 = 2\\), which only says how many more chose cricket.",
        "remediation": "A row total adds the row: \\(9 + 7 = 16\\), so \\(16\\) boys."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "Find the line graph's rise from hour \\(1\\) to hour \\(3\\).<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 242 512\" width=\"242\" height=\"512\" role=\"img\" aria-label=\"A rain graph drawn on a coordinate grid with t from 0 to 5 and R from 0 to 30; one square across is 1 h and one square up is 2 mm; a graph is drawn in straight sections through (0, 2), the point at t = 1, (2, 10), the point at t = 3, (4, 22), (5, 26); the R values at t = 1 and 3 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rain graph drawn on a coordinate grid with t from 0 to 5 and R from 0 to 30; one square across is 1 h and one square up is 2 mm; a graph is drawn in straight sections through (0, 2), the point at t = 1, (2, 10), the point at t = 3, (4, 22), (5, 26); the R values at t = 1 and 3 are to be read from the graph.</title>\n<text class=\"caption\" x=\"121.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">rain graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"174\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"478\" x2=\"186\" y2=\"478\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,478 183,473 183,483\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"488\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"498\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (h)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">R (mm)</text>\n<text class=\"xt\" x=\"62\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"493\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"origin\" x=\"29\" y=\"493\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,450 62,394 90,338 118,226 146,170 174,114\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"450\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"394\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"338\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"114\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(12\\) mm",
        "correct": true,
        "feedback": "Correct. At hour \\(1\\) the graph shows \\(6\\) mm of rain and at hour \\(3\\) it shows \\(18\\) mm. The rise is \\(18 − 6 = 12\\), so \\(12\\) mm."
      },
      {
        "text": "\\(16\\) mm",
        "correct": false,
        "feedback": "Chose \\(16\\) mm. Read the end point one hour late, at hour \\(4\\), so \\(22 − 6 = 16\\); the rise asked for stops at hour \\(3\\), at \\(18\\) mm.",
        "misconceptionId": "G6-LINEREAD:d20-B"
      },
      {
        "text": "\\(18\\) mm",
        "correct": false,
        "feedback": "Chose \\(18\\) mm. Read the amount at hour \\(3\\) and stopped; the rise is how much it grew after hour \\(1\\), \\(18 − 6 = 12\\).",
        "misconceptionId": "G6-LINEREAD:d20-C"
      },
      {
        "text": "\\(24\\) mm",
        "correct": false,
        "feedback": "Chose \\(24\\) mm. Added the two readings, \\(6 + 18 = 24\\), instead of taking the smaller from the larger: \\(18 − 6 = 12\\).",
        "misconceptionId": "G6-LINEREAD:d20-D"
      }
    ],
    "backward": "6Dh1, representing, extracting and interpreting data in tables, graphs, charts and diagrams, including line graphs, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:d20-B",
        "description": "Chose \\(16\\) mm",
        "rootCause": "Line Graph Point or Change Misread — Read the end point one hour late, at hour \\(4\\), so \\(22 − 6 = 16\\); the rise asked for stops at hour \\(3\\), at \\(18\\) mm.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:d20-C",
        "description": "Chose \\(18\\) mm",
        "rootCause": "Line Graph Point or Change Misread — Read the amount at hour \\(3\\) and stopped; the rise is how much it grew after hour \\(1\\), \\(18 − 6 = 12\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:d20-D",
        "description": "Chose \\(24\\) mm",
        "rootCause": "Line Graph Point or Change Misread — Added the two readings, \\(6 + 18 = 24\\), instead of taking the smaller from the larger: \\(18 − 6 = 12\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "In the pictogram, how many pupils in Class VII walk to school?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 269 204\" width=\"269\" height=\"204\" role=\"img\" aria-label=\"A pictogram titled “Pupils who walk to school”, with rows for Class VI, Class VII and Class VIII; key: one square stands for 10 pupils; Class VI 5 squares (50 pupils), Class VIII 2 squares (20 pupils); the row for Class VII shows its squares, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Pupils who walk to school”, with rows for Class VI, Class VII and Class VIII; key: one square stands for 10 pupils; Class VI 5 squares (50 pupils), Class VIII 2 squares (20 pupils); the row for Class VII shows its squares, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"269\" height=\"204\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"134.25\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Pupils who walk to school</text>\n<text class=\"cat-label\" x=\"95.55\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Class VI\" fill=\"#1f2937\">Class VI</text>\n<rect class=\"sym\" data-cat=\"Class VI\" x=\"109.55\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Class VI\" x=\"139.55\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Class VI\" x=\"169.55\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Class VI\" x=\"199.55\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Class VI\" x=\"229.55\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14.95\" y1=\"80\" x2=\"253.55\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"95.55\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Class VII\" fill=\"#1f2937\">Class VII</text>\n<rect class=\"sym\" data-cat=\"Class VII\" x=\"109.55\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Class VII\" x=\"139.55\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Class VII\" x=\"169.55\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Class VII\" x=\"199.55\" y=\"86\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14.95\" y1=\"116\" x2=\"253.55\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"95.55\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Class VIII\" fill=\"#1f2937\">Class VIII</text>\n<rect class=\"sym\" data-cat=\"Class VIII\" x=\"109.55\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Class VIII\" x=\"139.55\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14.95\" y1=\"152\" x2=\"253.55\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"14.95\" y=\"164\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46.95\" y=\"180.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 pupils</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) pupils",
        "correct": false,
        "feedback": "Chose \\(40\\) pupils. Counted the half square as a whole square, \\(4 × 10 = 40\\), but half a square stands for only \\(10 ÷ 2 = 5\\) pupils.",
        "misconceptionId": "G6-PICTKEY:d21-A"
      },
      {
        "text": "\\(4\\) pupils",
        "correct": false,
        "feedback": "Chose \\(4\\) pupils. Counted the \\(4\\) squares in the row, the half one as a whole, and never used the key of \\(10\\) pupils for each square.",
        "misconceptionId": "G6-PICTKEY:d21-B"
      },
      {
        "text": "\\(35\\) pupils",
        "correct": true,
        "feedback": "Correct. Class VII has \\(3\\) whole squares and a half square: \\(3 × 10 = 30\\) and \\(10 ÷ 2 = 5\\), so \\(30 + 5 = 35\\) pupils."
      },
      {
        "text": "\\(30\\) pupils",
        "correct": false,
        "feedback": "Chose \\(30\\) pupils. Left the half square out, \\(3 × 10 = 30\\), though it stands for \\(10 ÷ 2 = 5\\) more pupils.",
        "misconceptionId": "G6-BARREAD:d21-D"
      }
    ],
    "backward": "6Dh1, reading a pictogram with its key, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:d21-A",
        "description": "Chose \\(40\\) pupils",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Counted the half square as a whole square, \\(4 × 10 = 40\\), but half a square stands for only \\(10 ÷ 2 = 5\\) pupils.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-PICTKEY:d21-B",
        "description": "Chose \\(4\\) pupils",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Counted the \\(4\\) squares in the row, the half one as a whole, and never used the key of \\(10\\) pupils for each square.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-BARREAD:d21-D",
        "description": "Chose \\(30\\) pupils",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Left the half square out, \\(3 × 10 = 30\\), though it stands for \\(10 ÷ 2 = 5\\) more pupils.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A bead is picked at random. Find the probability of green. Table: green \\(3\\), yellow \\(5\\), white \\(2\\)",
    "options": [
      {
        "text": "\\(\\frac{7}{10}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{7}{10}\\). Counted the beads that are not green, \\(5 + 2 = 7\\), and put them over the \\(10\\) beads, which is the probability of not green. Green has \\(3\\) beads, so \\(\\frac{3}{10}\\).",
        "misconceptionId": "G6-PROBTOTAL:d22-A"
      },
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{7}\\). Put the \\(3\\) green beads over the \\(7\\) beads that are not green, but a probability compares the green beads with all the beads. \\(3 + 5 + 2 = 10\\), so \\(\\frac{3}{10}\\).",
        "misconceptionId": "G6-PROBTOTAL:d22-B"
      },
      {
        "text": "\\(\\frac{1}{3}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{3}\\). Counted three colours and gave green one of them, as if each colour were equally likely, but there are more yellow beads than green. \\(3 + 5 + 2 = 10\\) beads, so \\(\\frac{3}{10}\\).",
        "misconceptionId": "G6-EQUALLIKELY:d22-C"
      },
      {
        "text": "\\(\\frac{3}{10}\\)",
        "correct": true,
        "feedback": "Correct. There are \\(3 + 5 + 2 = 10\\) beads and \\(3\\) are green, so the probability is \\(\\frac{3}{10}\\)."
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers theoretical probability.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:d22-A",
        "description": "Chose \\(\\frac{7}{10}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the beads that are not green, \\(5 + 2 = 7\\), and put them over the \\(10\\) beads, which is the probability of not green.",
        "remediation": "Green has \\(3\\) beads, so \\(\\frac{3}{10}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:d22-B",
        "description": "Chose \\(\\frac{3}{7}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Put the \\(3\\) green beads over the \\(7\\) beads that are not green, but a probability compares the green beads with all the beads.",
        "remediation": "\\(3 + 5 + 2 = 10\\), so \\(\\frac{3}{10}\\)."
      },
      {
        "misconceptionId": "G6-EQUALLIKELY:d22-C",
        "description": "Chose \\(\\frac{1}{3}\\)",
        "rootCause": "Outcomes Given the Same Chance Without Checking (Probability) — Counted three colours and gave green one of them, as if each colour were equally likely, but there are more yellow beads than green.",
        "remediation": "\\(3 + 5 + 2 = 10\\) beads, so \\(\\frac{3}{10}\\)."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mean of Meena's four test marks. Data: \\(7\\), \\(13\\), \\(6\\), \\(10\\)",
    "options": [
      {
        "text": "\\(9\\)",
        "correct": true,
        "feedback": "Correct. \\(7 + 13 + 6 + 10 = 36\\), and \\(36 ÷ 4 = 9\\), so the mean is \\(9\\)."
      },
      {
        "text": "\\(36\\)",
        "correct": false,
        "feedback": "Chose \\(36\\). Added the four marks, \\(7 + 13 + 6 + 10 = 36\\), and stopped without sharing the total among the marks. \\(36 ÷ 4 = 9\\), so the mean is \\(9\\).",
        "misconceptionId": "G6-PROBTOTAL:d23-B"
      },
      {
        "text": "\\(12\\)",
        "correct": false,
        "feedback": "Chose \\(12\\). Divided the total by \\(3\\), \\(36 ÷ 3 = 12\\), counting the gaps between the four marks instead of the marks. There are \\(4\\) marks: \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G6-MEANCOUNT:d23-C"
      },
      {
        "text": "\\(7\\)",
        "correct": false,
        "feedback": "Chose \\(7\\). Subtracted the smallest mark from the largest, \\(13 − 6 = 7\\), which gives the spread of the marks, not their mean. The mean is \\(36 ÷ 4 = 9\\).",
        "misconceptionId": "G6-AVGTYPE:d23-D"
      }
    ],
    "backward": "6Dh3, beginning to find the median and the mean, from earlier years.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PROBTOTAL:d23-B",
        "description": "Chose \\(36\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Added the four marks, \\(7 + 13 + 6 + 10 = 36\\), and stopped without sharing the total among the marks.",
        "remediation": "\\(36 ÷ 4 = 9\\), so the mean is \\(9\\)."
      },
      {
        "misconceptionId": "G6-MEANCOUNT:d23-C",
        "description": "Chose \\(12\\)",
        "rootCause": "Mean Shared by the Wrong Count — Divided the total by \\(3\\), \\(36 ÷ 3 = 12\\), counting the gaps between the four marks instead of the marks.",
        "remediation": "There are \\(4\\) marks: \\(36 ÷ 4 = 9\\)."
      },
      {
        "misconceptionId": "G6-AVGTYPE:d23-D",
        "description": "Chose \\(7\\)",
        "rootCause": "Mean, Median, Mode and Range Confused — Subtracted the smallest mark from the largest, \\(13 − 6 = 7\\), which gives the spread of the marks, not their mean.",
        "remediation": "The mean is \\(36 ÷ 4 = 9\\)."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "In the pie chart, how many more pupils chose kabaddi than chess?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 326 309\" width=\"326\" height=\"309\" role=\"img\" aria-label=\"A pie chart titled “Games we play” of 72 pupils, with sectors for cricket, kabaddi, chess and hockey, drawn clockwise from the top in that order; angles: cricket 65°, kabaddi 145°, chess 90°, hockey 60°.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pie chart titled “Games we play” of 72 pupils, with sectors for cricket, kabaddi, chess and hockey, drawn clockwise from the top in that order; angles: cricket 65°, kabaddi 145°, chess 90°, hockey 60°.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"326\" height=\"309\" fill=\"#ffffff\"/>\n<defs><pattern id=\"ch37d81ef4-hatch\" width=\"7\" height=\"7\" patternUnits=\"userSpaceOnUse\" patternTransform=\"rotate(45)\"><rect width=\"7\" height=\"7\" fill=\"#ebd3a2\"/><line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"7\" stroke=\"#ae5224\" stroke-width=\"2.4\"/></pattern><pattern id=\"ch37d81ef4-dots\" width=\"6\" height=\"6\" patternUnits=\"userSpaceOnUse\"><rect width=\"6\" height=\"6\" fill=\"#ffffff\"/><circle cx=\"3\" cy=\"3\" r=\"1.5\" fill=\"#064f6e\"/></pattern></defs>\n<text class=\"title\" x=\"162.85\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Games we play</text>\n<text class=\"of\" x=\"162.85\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">72 pupils in all</text>\n<path class=\"sector\" data-cat=\"cricket\" d=\"M 172.21 182.97 L 172.21 72.97 A 110 110 0 0 1 271.9 136.49 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"kabaddi\" d=\"M 172.21 182.97 L 271.9 136.49 A 110 110 0 0 1 117.21 278.24 Z\" fill=\"url(#ch37d81ef4-hatch)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"chess\" d=\"M 172.21 182.97 L 117.21 278.24 A 110 110 0 0 1 76.95 127.97 Z\" fill=\"url(#ch37d81ef4-dots)\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<path class=\"sector\" data-cat=\"hockey\" d=\"M 172.21 182.97 L 76.95 127.97 A 110 110 0 0 1 172.21 72.97 Z\" fill=\"#b6bfc1\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n<text class=\"cat-label\" x=\"236.69\" y=\"77.77\" font-size=\"13\" text-anchor=\"start\" data-cat=\"cricket\" fill=\"#1f2937\">cricket</text>\n<text class=\"angle\" x=\"208.85\" y=\"129.95\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"cricket\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">65°</text>\n<text class=\"cat-label\" x=\"253.28\" y=\"285.45\" font-size=\"13\" text-anchor=\"start\" data-cat=\"kabaddi\" fill=\"#1f2937\">kabaddi</text>\n<text class=\"angle\" x=\"218.29\" y=\"237.76\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"kabaddi\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">145°</text>\n<text class=\"cat-label\" x=\"56.3\" y=\"218.03\" font-size=\"13\" text-anchor=\"end\" data-cat=\"chess\" fill=\"#1f2937\">chess</text>\n<text class=\"angle\" x=\"106.33\" y=\"205.12\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"chess\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">90°</text>\n<text class=\"cat-label\" x=\"112.21\" y=\"75.05\" font-size=\"13\" text-anchor=\"end\" data-cat=\"hockey\" fill=\"#1f2937\">hockey</text>\n<text class=\"angle\" x=\"138.11\" y=\"128.41\" font-size=\"13\" text-anchor=\"middle\" data-cat=\"hockey\" font-weight=\"bold\" paint-order=\"stroke\" stroke=\"#ffffff\" stroke-width=\"4\" fill=\"#1f2937\">60°</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(55\\) pupils",
        "correct": false,
        "feedback": "Chose \\(55\\) pupils. Took the angles as the counts, \\(145 − 90 = 55\\), but an angle is not a number of pupils; each pupil is \\(360 ÷ 72 = 5\\) degrees, so the difference is \\(29 − 18 = 11\\) pupils.",
        "misconceptionId": "G6-PIEANGLE:d24-A"
      },
      {
        "text": "\\(11\\) pupils",
        "correct": true,
        "feedback": "Correct. Each pupil is \\(360 ÷ 72 = 5\\) degrees, so kabaddi is \\(145 ÷ 5 = 29\\) pupils and chess is \\(90 ÷ 5 = 18\\) pupils; \\(29 − 18 = 11\\), so \\(11\\) pupils."
      },
      {
        "text": "\\(18\\) pupils",
        "correct": false,
        "feedback": "Chose \\(18\\) pupils. Converted only the chess sector, \\(90 ÷ 5 = 18\\), and stopped; kabaddi is \\(145 ÷ 5 = 29\\) pupils, so it has \\(29 − 18 = 11\\) more.",
        "misconceptionId": "G6-PIEANGLE:d24-C"
      },
      {
        "text": "\\(47\\) pupils",
        "correct": false,
        "feedback": "Chose \\(47\\) pupils. Added the two counts, \\(29 + 18 = 47\\), instead of comparing them; \"how many more\" asks for the difference, \\(29 − 18 = 11\\), so \\(11\\) pupils.",
        "misconceptionId": "G6-WRONGQ:d24-D"
      }
    ],
    "backward": "New in this chapter; no Stage 6 source covers pie charts; \\(360\\)° about a point is from Chapter 9 of this grade.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:d24-A",
        "description": "Chose \\(55\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Took the angles as the counts, \\(145 − 90 = 55\\), but an angle is not a number of pupils; each pupil is \\(360 ÷ 72 = 5\\) degrees, so the difference is \\(29 − 18 = 11\\) pupils.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:d24-C",
        "description": "Chose \\(18\\) pupils",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Converted only the chess sector, \\(90 ÷ 5 = 18\\), and stopped; kabaddi is \\(145 ÷ 5 = 29\\) pupils, so it has \\(29 − 18 = 11\\) more.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-WRONGQ:d24-D",
        "description": "Chose \\(47\\) pupils",
        "rootCause": "Wrong Value Reported — Added the two counts, \\(29 + 18 = 47\\), instead of comparing them; \"how many more\" asks for the difference, \\(29 − 18 = 11\\), so \\(11\\) pupils.",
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
    "clusterName": "Collecting and organising data",
    "question": "The library's English total is missing. How many English books are there? Table: Telugu — fiction \\(14\\), non-fiction \\(9\\), total \\(23\\); English — fiction \\(12\\), non-fiction \\(6\\), total ☐",
    "options": [
      {
        "text": "\\(21\\) books",
        "correct": false,
        "feedback": "Chose \\(21\\) books. Joined the English fiction cell to the Telugu non-fiction cell, \\(12 + 9 = 21\\), mixing the two rows. The English total adds the English row only: \\(12 + 6 = 18\\), so \\(18\\) books.",
        "misconceptionId": "G6-TWOWAY:r1-A"
      },
      {
        "text": "\\(41\\) books",
        "correct": false,
        "feedback": "Chose \\(41\\) books. Added every cell in both rows, \\(14 + 9 + 12 + 6 = 41\\), which counts the whole library, Telugu books too. Only the English row is asked for: \\(12 + 6 = 18\\), so \\(18\\) books.",
        "misconceptionId": "G6-TWOWAY:r1-B"
      },
      {
        "text": "\\(26\\) books",
        "correct": false,
        "feedback": "Chose \\(26\\) books. Added down the fiction column, \\(14 + 12 = 26\\), which gives fiction in both languages. The English total runs along its own row: \\(12 + 6 = 18\\), so \\(18\\) books.",
        "misconceptionId": "G6-TWOWAY:r1-C"
      },
      {
        "text": "\\(18\\) books",
        "correct": true,
        "feedback": "Correct. The English total is the sum of the English row: \\(12 + 6 = 18\\), so \\(18\\) books."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for a missing total in a two-way table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TWOWAY:r1-A",
        "description": "Chose \\(21\\) books",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Joined the English fiction cell to the Telugu non-fiction cell, \\(12 + 9 = 21\\), mixing the two rows.",
        "remediation": "The English total adds the English row only: \\(12 + 6 = 18\\), so \\(18\\) books."
      },
      {
        "misconceptionId": "G6-TWOWAY:r1-B",
        "description": "Chose \\(41\\) books",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added every cell in both rows, \\(14 + 9 + 12 + 6 = 41\\), which counts the whole library, Telugu books too.",
        "remediation": "Only the English row is asked for: \\(12 + 6 = 18\\), so \\(18\\) books."
      },
      {
        "misconceptionId": "G6-TWOWAY:r1-C",
        "description": "Chose \\(26\\) books",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Added down the fiction column, \\(14 + 12 = 26\\), which gives fiction in both languages.",
        "remediation": "The English total runs along its own row: \\(12 + 6 = 18\\), so \\(18\\) books."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "How much did the line graph fall between hours \\(1\\) and \\(4\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 214 652\" width=\"214\" height=\"652\" role=\"img\" aria-label=\"A temperature graph drawn on a coordinate grid with t from 0 to 4 and T from 0 to 40; one square across is 1 h and one square up is 2 °C; a graph is drawn in straight sections through (0, 32), the point at t = 1, (2, 32), (3, 30), the point at t = 4; the T values at t = 1 and 4 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A temperature graph drawn on a coordinate grid with t from 0 to 4 and T from 0 to 40; one square across is 1 h and one square up is 2 °C; a graph is drawn in straight sections through (0, 32), the point at t = 1, (2, 32), (3, 30), the point at t = 4; the T values at t = 1 and 4 are to be read from the graph.</title>\n<text class=\"caption\" x=\"107.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">temperature graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"146\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"146\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"146\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"146\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"146\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"146\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"146\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"146\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"146\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"146\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"146\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"146\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"146\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"146\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"146\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"146\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"146\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"146\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"146\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"146\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"158\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,618 155,613 155,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (h)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (°C)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,170 62,142 90,170 118,198 146,254\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"170\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"254\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(26\\) °C",
        "correct": false,
        "feedback": "Chose \\(26\\) °C. Gave the temperature at hour \\(4\\), where the line ended, instead of how far it dropped after hour \\(1\\), \\(34 − 26 = 8\\).",
        "misconceptionId": "G6-LINEREAD:r2-A"
      },
      {
        "text": "\\(8\\) °C",
        "correct": true,
        "feedback": "Correct. Hour \\(1\\) is \\(17\\) squares up, and one square is \\(2\\) °C, so \\(17 × 2 = 34\\), so \\(34\\) °C. Hour \\(4\\) is \\(13\\) squares up, so \\(13 × 2 = 26\\), so \\(26\\) °C. The fall is \\(34 − 26 = 8\\), so \\(8\\) °C."
      },
      {
        "text": "\\(6\\) °C",
        "correct": false,
        "feedback": "Chose \\(6\\) °C. Started from hour \\(0\\) instead of hour \\(1\\), so \\(32 − 26 = 6\\). The fall asked for starts at hour \\(1\\), at \\(34\\) °C.",
        "misconceptionId": "G6-LINEREAD:r2-C"
      },
      {
        "text": "\\(4\\) °C",
        "correct": false,
        "feedback": "Chose \\(4\\) °C. Found only the last hour's fall, \\(30 − 26 = 4\\), from hour \\(3\\) to hour \\(4\\), and left out the drops from hour \\(1\\) to hour \\(3\\).",
        "misconceptionId": "G6-LINEREAD:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the rise between two hours read from a line graph of rain.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:r2-A",
        "description": "Chose \\(26\\) °C",
        "rootCause": "Line Graph Point or Change Misread — Gave the temperature at hour \\(4\\), where the line ended, instead of how far it dropped after hour \\(1\\), \\(34 − 26 = 8\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:r2-C",
        "description": "Chose \\(6\\) °C",
        "rootCause": "Line Graph Point or Change Misread — Started from hour \\(0\\) instead of hour \\(1\\), so \\(32 − 26 = 6\\).",
        "remediation": "The fall asked for starts at hour \\(1\\), at \\(34\\) °C."
      },
      {
        "misconceptionId": "G6-LINEREAD:r2-D",
        "description": "Chose \\(4\\) °C",
        "rootCause": "Line Graph Point or Change Misread — Found only the last hour's fall, \\(30 − 26 = 4\\), from hour \\(3\\) to hour \\(4\\), and left out the drops from hour \\(1\\) to hour \\(3\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "How many bangles does Rani have? Pictogram (one symbol = \\(4\\) bangles): Rani \\(7\\) and a half, Gita \\(5\\), Uma \\(6\\)",
    "options": [
      {
        "text": "\\(30\\) bangles",
        "correct": true,
        "feedback": "Correct. Rani has \\(7\\) whole symbols and a half: \\(7 × 4 = 28\\) and \\(4 ÷ 2 = 2\\), so \\(28 + 2 = 30\\) bangles."
      },
      {
        "text": "\\(29\\) bangles",
        "correct": false,
        "feedback": "Chose \\(29\\) bangles. Treated the half symbol as \\(1\\) bangle, \\(28 + 1 = 29\\), but half of a \\(4\\)-bangle symbol is \\(4 ÷ 2 = 2\\) bangles.",
        "misconceptionId": "G6-PICTKEY:r3-B"
      },
      {
        "text": "\\(11\\) bangles",
        "correct": false,
        "feedback": "Chose \\(11\\) bangles. Added the key to the whole symbols, \\(7 + 4 = 11\\), and left the half symbol out, instead of \\(4\\) bangles for every symbol.",
        "misconceptionId": "G6-WRONGQ:r3-C"
      },
      {
        "text": "\\(32\\) bangles",
        "correct": false,
        "feedback": "Chose \\(32\\) bangles. Counted the half symbol as a whole one, \\(8 × 4 = 32\\), so it gave \\(4\\) bangles where it stands for only \\(2\\).",
        "misconceptionId": "G6-PICTKEY:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a pictogram row that ends in a half square.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PICTKEY:r3-B",
        "description": "Chose \\(29\\) bangles",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Treated the half symbol as \\(1\\) bangle, \\(28 + 1 = 29\\), but half of a \\(4\\)-bangle symbol is \\(4 ÷ 2 = 2\\) bangles.",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      },
      {
        "misconceptionId": "G6-WRONGQ:r3-C",
        "description": "Chose \\(11\\) bangles",
        "rootCause": "Wrong Value Reported — Added the key to the whole symbols, \\(7 + 4 = 11\\), and left the half symbol out, instead of \\(4\\) bangles for every symbol.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      },
      {
        "misconceptionId": "G6-PICTKEY:r3-D",
        "description": "Chose \\(32\\) bangles",
        "rootCause": "Pictogram Key Not Used, or Half Symbol Misread — Counted the half symbol as a whole one, \\(8 × 4 = 32\\), so it gave \\(4\\) bangles where it stands for only \\(2\\).",
        "remediation": "Read the key first: each symbol stands for the key value, and half a symbol for half of it. Multiply the symbols by the key."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "Spinner sections are all equal. What is the probability of grey? Table: grey \\(3\\), red \\(2\\), blue \\(2\\)",
    "options": [
      {
        "text": "\\(\\frac{1}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{1}{7}\\). Took the chance of landing on one grey section, but \\(3\\) sections are grey and any of them gives grey. \\(3 + 2 + 2 = 7\\), so \\(3\\) grey out of \\(7\\) give \\(\\frac{3}{7}\\).",
        "misconceptionId": "G6-OTHER:r4-A"
      },
      {
        "text": "\\(\\frac{3}{5}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{3}{5}\\). Missed a colour when finding the total, \\(3 + 2 = 5\\), but the blue sections count too. \\(3 + 2 + 2 = 7\\), so \\(\\frac{3}{7}\\).",
        "misconceptionId": "G6-PROBTOTAL:r4-B"
      },
      {
        "text": "\\(\\frac{3}{7}\\)",
        "correct": true,
        "feedback": "Correct. The spinner has \\(3 + 2 + 2 = 7\\) equal sections and \\(3\\) are grey, so the probability of grey is \\(\\frac{3}{7}\\)."
      },
      {
        "text": "\\(\\frac{4}{7}\\)",
        "correct": false,
        "feedback": "Chose \\(\\frac{4}{7}\\). Counted the sections that are not grey, \\(2 + 2 = 4\\), which answers \"not grey\". Grey has \\(3\\) of the \\(7\\) sections, so \\(\\frac{3}{7}\\).",
        "misconceptionId": "G6-PROBTOTAL:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the probability of a colour of bead.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-OTHER:r4-A",
        "description": "Chose \\(\\frac{1}{7}\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Took the chance of landing on one grey section, but \\(3\\) sections are grey and any of them gives grey.",
        "remediation": "\\(3 + 2 + 2 = 7\\), so \\(3\\) grey out of \\(7\\) give \\(\\frac{3}{7}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:r4-B",
        "description": "Chose \\(\\frac{3}{5}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Missed a colour when finding the total, \\(3 + 2 = 5\\), but the blue sections count too.",
        "remediation": "\\(3 + 2 + 2 = 7\\), so \\(\\frac{3}{7}\\)."
      },
      {
        "misconceptionId": "G6-PROBTOTAL:r4-D",
        "description": "Chose \\(\\frac{4}{7}\\)",
        "rootCause": "Probability Not Put Over All the Outcomes — Counted the sections that are not grey, \\(2 + 2 = 4\\), which answers \"not grey\".",
        "remediation": "Grey has \\(3\\) of the \\(7\\) sections, so \\(\\frac{3}{7}\\)."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the mean number of minutes these pupils walk to school. Table: Rahul \\(16\\), Sita \\(11\\), Arjun \\(20\\), Lata \\(13\\), Kiran \\(25\\)",
    "options": [
      {
        "text": "\\(16\\) minutes",
        "correct": false,
        "feedback": "Chose \\(16\\) minutes. Ordered the times, \\(11\\), \\(13\\), \\(16\\), \\(20\\), \\(25\\), and gave the middle one, which is the median, not the mean. \\(16 + 11 + 20 + 13 + 25 = 85\\), and \\(85 ÷ 5 = 17\\), so \\(17\\) minutes.",
        "misconceptionId": "G6-MEDIANORDER:r5-A"
      },
      {
        "text": "\\(17\\) minutes",
        "correct": true,
        "feedback": "Correct. \\(16 + 11 + 20 + 13 + 25 = 85\\), and \\(85 ÷ 5 = 17\\), so \\(17\\) minutes."
      },
      {
        "text": "\\(18\\) minutes",
        "correct": false,
        "feedback": "Chose \\(18\\) minutes. Halved the sum of the shortest and longest walks, \\(11 + 25 = 36\\) and \\(36 ÷ 2 = 18\\), using only two of the five times. The mean uses all five: \\(85 ÷ 5 = 17\\), so \\(17\\) minutes.",
        "misconceptionId": "G6-INCOMPLETE:r5-C"
      },
      {
        "text": "\\(85\\) minutes",
        "correct": false,
        "feedback": "Chose \\(85\\) minutes. Totalled all five walks, \\(16 + 11 + 20 + 13 + 25 = 85\\), which is how long the pupils walk altogether. Sharing it among \\(5\\) pupils: \\(85 ÷ 5 = 17\\), so \\(17\\) minutes.",
        "misconceptionId": "G6-TIME:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the mean of four test marks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEDIANORDER:r5-A",
        "description": "Chose \\(16\\) minutes",
        "rootCause": "Median Taken Without Ordering the Data — Ordered the times, \\(11\\), \\(13\\), \\(16\\), \\(20\\), \\(25\\), and gave the middle one, which is the median, not the mean.",
        "remediation": "\\(16 + 11 + 20 + 13 + 25 = 85\\), and \\(85 ÷ 5 = 17\\), so \\(17\\) minutes."
      },
      {
        "misconceptionId": "G6-INCOMPLETE:r5-C",
        "description": "Chose \\(18\\) minutes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved the sum of the shortest and longest walks, \\(11 + 25 = 36\\) and \\(36 ÷ 2 = 18\\), using only two of the five times.",
        "remediation": "The mean uses all five: \\(85 ÷ 5 = 17\\), so \\(17\\) minutes."
      },
      {
        "misconceptionId": "G6-TIME:r5-D",
        "description": "Chose \\(85\\) minutes",
        "rootCause": "Time Conversion Error (Hours/Minutes, Time Zones) — Totalled all five walks, \\(16 + 11 + 20 + 13 + 25 = 85\\), which is how long the pupils walk altogether.",
        "remediation": "Sharing it among \\(5\\) pupils: \\(85 ÷ 5 = 17\\), so \\(17\\) minutes."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "How many more visitors chose the giant wheel than the toy train? Pie chart of \\(180\\) visitors: giant wheel \\(96\\)°, toy train \\(74\\)°, food stalls \\(110\\)°, magic show \\(80\\)°",
    "options": [
      {
        "text": "\\(22\\) visitors",
        "correct": false,
        "feedback": "Chose \\(22\\) visitors. Read the gap between the two angles, \\(96 − 74 = 22\\), as visitors, but each visitor is only \\(360 ÷ 180 = 2\\) degrees, so \\(22 ÷ 2 = 11\\) visitors.",
        "misconceptionId": "G6-PIEANGLE:r6-A"
      },
      {
        "text": "\\(59\\) visitors",
        "correct": false,
        "feedback": "Chose \\(59\\) visitors. Changed only the toy train's angle into visitors, \\(74 ÷ 2 = 37\\), and took it from the giant wheel's angle, \\(96 − 37 = 59\\); the giant wheel is \\(96 ÷ 2 = 48\\) visitors, and \\(48 − 37 = 11\\).",
        "misconceptionId": "G6-PIEANGLE:r6-B"
      },
      {
        "text": "\\(44\\) visitors",
        "correct": false,
        "feedback": "Chose \\(44\\) visitors. Multiplied the angle gap by \\(2\\) instead of dividing, \\(22 × 2 = 44\\), as if each degree held \\(2\\) visitors; each visitor takes \\(2\\) degrees, so \\(22 ÷ 2 = 11\\).",
        "misconceptionId": "G6-OPSWAP:r6-C"
      },
      {
        "text": "\\(11\\) visitors",
        "correct": true,
        "feedback": "Correct. One visitor is \\(360 ÷ 180 = 2\\) degrees, so the giant wheel has \\(96 ÷ 2 = 48\\) visitors and the toy train \\(74 ÷ 2 = 37\\); \\(48 − 37 = 11\\), so \\(11\\) visitors."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing two pie chart sectors as counts.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-PIEANGLE:r6-A",
        "description": "Chose \\(22\\) visitors",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Read the gap between the two angles, \\(96 − 74 = 22\\), as visitors, but each visitor is only \\(360 ÷ 180 = 2\\) degrees, so \\(22 ÷ 2 = 11\\) visitors.",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-PIEANGLE:r6-B",
        "description": "Chose \\(59\\) visitors",
        "rootCause": "Pie Chart Sector Read as a Count (Degrees per Item) — Changed only the toy train's angle into visitors, \\(74 ÷ 2 = 37\\), and took it from the giant wheel's angle, \\(96 − 37 = 59\\); the giant wheel is \\(96 ÷ 2 = 48\\) visitors, and \\(48 − 37 = 11\\).",
        "remediation": "The whole pie is 360°: one item is 360 ÷ the total degrees. Divide a sector's angle by that to get its count."
      },
      {
        "misconceptionId": "G6-OPSWAP:r6-C",
        "description": "Chose \\(44\\) visitors",
        "rootCause": "Wrong Operation Substituted — Multiplied the angle gap by \\(2\\) instead of dividing, \\(22 × 2 = 44\\), as if each degree held \\(2\\) visitors; each visitor takes \\(2\\) degrees, so \\(22 ÷ 2 = 11\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Rani tallied the vehicles passing her school. How many buses passed? Tally: buses 卌 卌 卌 |, autos 卌 ||||",
    "options": [
      {
        "text": "\\(15\\) buses",
        "correct": false,
        "feedback": "Chose \\(15\\) buses. Stopped at the last full bundle, \\(5 + 5 + 5 = 15\\), and left out the single stroke after it. That stroke is one more bus: \\(5 + 5 + 5 + 1 = 16\\), so \\(16\\) buses.",
        "misconceptionId": "G6-TALLY:r7-A"
      },
      {
        "text": "\\(9\\) buses",
        "correct": false,
        "feedback": "Chose \\(9\\) buses. Read the autos row, \\(5 + 4 = 9\\), instead of the buses row, so the wrong vehicle was counted. The buses row has three bundles and one stroke: \\(5 + 5 + 5 + 1 = 16\\), so \\(16\\) buses.",
        "misconceptionId": "G6-TWOWAY:r7-B"
      },
      {
        "text": "\\(16\\) buses",
        "correct": true,
        "feedback": "Correct. Each 卌 is \\(5\\) buses and one single stroke follows: \\(5 + 5 + 5 + 1 = 16\\), so \\(16\\) buses."
      },
      {
        "text": "\\(13\\) buses",
        "correct": false,
        "feedback": "Chose \\(13\\) buses. Saw only the four upright strokes in each 卌, \\(4 + 4 + 4 + 1 = 13\\), and missed the stroke drawn across them. A bundle holds \\(5\\) strokes, so \\(5 + 5 + 5 + 1 = 16\\), so \\(16\\) buses.",
        "misconceptionId": "G6-TALLY:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a tally.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-TALLY:r7-A",
        "description": "Chose \\(15\\) buses",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Stopped at the last full bundle, \\(5 + 5 + 5 = 15\\), and left out the single stroke after it.",
        "remediation": "That stroke is one more bus: \\(5 + 5 + 5 + 1 = 16\\), so \\(16\\) buses."
      },
      {
        "misconceptionId": "G6-TWOWAY:r7-B",
        "description": "Chose \\(9\\) buses",
        "rootCause": "Two-Way Table Read Along the Wrong Line — Read the autos row, \\(5 + 4 = 9\\), instead of the buses row, so the wrong vehicle was counted.",
        "remediation": "The buses row has three bundles and one stroke: \\(5 + 5 + 5 + 1 = 16\\), so \\(16\\) buses."
      },
      {
        "misconceptionId": "G6-TALLY:r7-D",
        "description": "Chose \\(13\\) buses",
        "rootCause": "Tally Bundle Miscounted (Groups of Five) — Saw only the four upright strokes in each 卌, \\(4 + 4 + 4 + 1 = 13\\), and missed the stroke drawn across them.",
        "remediation": "A bundle holds \\(5\\) strokes, so \\(5 + 5 + 5 + 1 = 16\\), so \\(16\\) buses."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Pie charts, waffle diagrams, line graphs and choosing a representation",
    "question": "How tall was the plant in week \\(3\\) on the line graph?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 242 344\" width=\"242\" height=\"344\" role=\"img\" aria-label=\"A plant height graph drawn on a coordinate grid with t from 0 to 4 and H from 0 to 45; one square across is 1 week and one square up is 5 cm; a graph is drawn in straight sections through (0, 5), (1, 15), (2, 20), the point at t = 3, (4, 40); the H value at t = 3 is to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A plant height graph drawn on a coordinate grid with t from 0 to 4 and H from 0 to 45; one square across is 1 week and one square up is 5 cm; a graph is drawn in straight sections through (0, 5), (1, 15), (2, 20), the point at t = 3, (4, 40); the H value at t = 3 is to be read from the graph.</title>\n<text class=\"caption\" x=\"121.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">plant height graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"146\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"146\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"146\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"146\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"146\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"146\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"146\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"146\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"146\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"146\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"310\" x2=\"158\" y2=\"310\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"164,310 155,305 155,315\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"320\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"162\" y=\"330\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (week)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">H (cm)</text>\n<text class=\"xt\" x=\"62\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"origin\" x=\"29\" y=\"325\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,282 62,226 90,198 118,142 146,86\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"282\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"226\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"198\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"142\" r=\"3\" fill=\"#1d4ed8\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"86\" r=\"3\" fill=\"#1d4ed8\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(30\\) cm",
        "correct": true,
        "feedback": "Correct. Go up from week \\(3\\) to the point: it is \\(6\\) squares up, and one square is \\(5\\) cm, so \\(6 × 5 = 30\\), so \\(30\\) cm."
      },
      {
        "text": "\\(20\\) cm",
        "correct": false,
        "feedback": "Chose \\(20\\) cm. Counted three points along the line, calling the first point one, and so stopped at week \\(2\\); the first point is week \\(0\\), so week \\(3\\) is the fourth point.",
        "misconceptionId": "G6-LINEREAD:r8-B"
      },
      {
        "text": "\\(25\\) cm",
        "correct": false,
        "feedback": "Chose \\(25\\) cm. Worked out how much the plant grew after week \\(0\\), \\(30 − 5 = 25\\), instead of its height in week \\(3\\).",
        "misconceptionId": "G6-LINEREAD:r8-C"
      },
      {
        "text": "\\(10\\) cm",
        "correct": false,
        "feedback": "Chose \\(10\\) cm. Found the growth during week \\(3\\) only, \\(30 − 20 = 10\\), instead of reading the height itself.",
        "misconceptionId": "G6-LINEREAD:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the temperature at hour \\(3\\) in a line graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:r8-B",
        "description": "Chose \\(20\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Counted three points along the line, calling the first point one, and so stopped at week \\(2\\); the first point is week \\(0\\), so week \\(3\\) is the fourth point.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:r8-C",
        "description": "Chose \\(25\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Worked out how much the plant grew after week \\(0\\), \\(30 − 5 = 25\\), instead of its height in week \\(3\\).",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      },
      {
        "misconceptionId": "G6-LINEREAD:r8-D",
        "description": "Chose \\(10\\) cm",
        "rootCause": "Line Graph Point or Change Misread — Found the growth during week \\(3\\) only, \\(30 − 20 = 10\\), instead of reading the height itself.",
        "remediation": "Go straight up from the time you need to the point, then across to the axis. A rise or fall is the difference between two readings."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms and bar charts",
    "question": "Use the bar chart to find Kiran's runs in the final.<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275 256\" width=\"275\" height=\"256\" role=\"img\" aria-label=\"A vertical bar chart titled “Runs in the final”, showing runs for each batter: Dev, Kiran, Farah and Joel; one square is 10 runs and the axis is numbered every 10 from 0 to 70; values: Dev 20, Farah 40, Joel 60; the bar for Kiran is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Runs in the final”, showing runs for each batter: Dev, Kiran, Farah and Joel; one square is 10 runs and the axis is numbered every 10 from 0 to 70; values: Dev 20, Farah 40, Joel 60; the bar for Kiran is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"275\" height=\"256\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"137.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs in the final</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"260.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"260.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"260.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"260.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"260.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"260.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"260.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"260.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Dev\" fill=\"#1f2937\">Dev</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Kiran\" fill=\"#1f2937\">Kiran</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Farah\" fill=\"#1f2937\">Farah</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Joel\" fill=\"#1f2937\">Joel</text>\n<rect class=\"bar\" data-cat=\"Dev\" x=\"48.88\" y=\"164\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kiran\" x=\"104.88\" y=\"144\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Farah\" x=\"160.88\" y=\"124\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Joel\" x=\"216.88\" y=\"84\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"204\" x2=\"260.88\" y2=\"204\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"204\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"148.88\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">batter</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) runs",
        "correct": false,
        "feedback": "Chose \\(10\\) runs. Found how far Kiran's bar sits below Farah's, \\(40 − 30 = 10\\), which is the difference between them, not Kiran's own runs.",
        "misconceptionId": "G6-BARREAD:r9-A"
      },
      {
        "text": "\\(35\\) runs",
        "correct": false,
        "feedback": "Chose \\(35\\) runs. Took the top of Kiran's bar as halfway into the next square, \\(30 + 5 = 35\\), but it stops right on the line numbered \\(30\\).",
        "misconceptionId": "G6-BARREAD:r9-B"
      },
      {
        "text": "\\(30\\) runs",
        "correct": true,
        "feedback": "Correct. Kiran's bar is \\(3\\) squares tall and one square is \\(10\\) runs, so \\(3 × 10 = 30\\) runs."
      },
      {
        "text": "\\(40\\) runs",
        "correct": false,
        "feedback": "Chose \\(40\\) runs. Read across from Farah's bar, the taller one beside Kiran's, which reaches \\(40\\); Kiran's bar stops at \\(30\\).",
        "misconceptionId": "G6-BARREAD:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading Imran's votes from a bar chart.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-BARREAD:r9-A",
        "description": "Chose \\(10\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Found how far Kiran's bar sits below Farah's, \\(40 − 30 = 10\\), which is the difference between them, not Kiran's own runs.",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:r9-B",
        "description": "Chose \\(35\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Took the top of Kiran's bar as halfway into the next square, \\(30 + 5 = 35\\), but it stops right on the line numbered \\(30\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      },
      {
        "misconceptionId": "G6-BARREAD:r9-D",
        "description": "Chose \\(40\\) runs",
        "rootCause": "Bar Height Misread (What One Grid Step Is Worth) — Read across from Farah's bar, the taller one beside Kiran's, which reaches \\(40\\); Kiran's bar stops at \\(30\\).",
        "remediation": "Find what one square is worth from the axis, then count the squares to the top of the bar, including any half square."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Probability",
    "question": "A spinner's sections show these numbers. Which numbers can it land on? Data: \\(2\\), \\(5\\), \\(5\\), \\(7\\), \\(2\\), \\(5\\)",
    "options": [
      {
        "text": "\\(2\\), \\(5\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(5\\). Dropped the \\(7\\) because only one section shows it, but the pointer can still stop on that section. The numbers it can land on are \\(2\\), \\(5\\), \\(7\\).",
        "misconceptionId": "G6-LINEREAD:r10-A"
      },
      {
        "text": "\\(2\\), \\(5\\), \\(7\\)",
        "correct": true,
        "feedback": "Correct. Reading every section and writing each different number once gives \\(2\\), \\(5\\), \\(7\\)."
      },
      {
        "text": "\\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\)",
        "correct": false,
        "feedback": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\). Numbered the six sections \\(1\\) to \\(6\\) instead of reading the number each section shows. The sections show only \\(2\\), \\(5\\) and \\(7\\), so the outcomes are \\(2\\), \\(5\\), \\(7\\).",
        "misconceptionId": "G6-LINEREAD:r10-C"
      },
      {
        "text": "\\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\)",
        "correct": false,
        "feedback": "Chose \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\). Filled in every whole number from the smallest, \\(2\\), to the largest, \\(7\\), but no section shows \\(3\\), \\(4\\) or \\(6\\). The outcomes are \\(2\\), \\(5\\), \\(7\\).",
        "misconceptionId": "G6-OTHER:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for listing every outcome of taking a counter.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-LINEREAD:r10-A",
        "description": "Chose \\(2\\), \\(5\\)",
        "rootCause": "Line Graph Point or Change Misread — Dropped the \\(7\\) because only one section shows it, but the pointer can still stop on that section.",
        "remediation": "The numbers it can land on are \\(2\\), \\(5\\), \\(7\\)."
      },
      {
        "misconceptionId": "G6-LINEREAD:r10-C",
        "description": "Chose \\(1\\), \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\)",
        "rootCause": "Line Graph Point or Change Misread — Numbered the six sections \\(1\\) to \\(6\\) instead of reading the number each section shows.",
        "remediation": "The sections show only \\(2\\), \\(5\\) and \\(7\\), so the outcomes are \\(2\\), \\(5\\), \\(7\\)."
      },
      {
        "misconceptionId": "G6-OTHER:r10-D",
        "description": "Chose \\(2\\), \\(3\\), \\(4\\), \\(5\\), \\(6\\), \\(7\\)",
        "rootCause": "Not Yet Grouped (Grade 6) — Filled in every whole number from the smallest, \\(2\\), to the largest, \\(7\\), but no section shows \\(3\\), \\(4\\) or \\(6\\).",
        "remediation": "The outcomes are \\(2\\), \\(5\\), \\(7\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Averages and range",
    "question": "Find the median mass of mangoes each child picked, in kg. Table: Arif \\(15\\), Uma \\(8\\), Joseph \\(22\\), Fatima \\(8\\), Kabir \\(17\\)",
    "options": [
      {
        "text": "\\(8\\) kg",
        "correct": false,
        "feedback": "Chose \\(8\\) kg. Picked the mass that appears twice, which is the mode, not the median. In order, \\(8\\), \\(8\\), \\(15\\), \\(17\\), \\(22\\), the middle mass is \\(15\\), so \\(15\\) kg.",
        "misconceptionId": "G6-AVGTYPE:r11-A"
      },
      {
        "text": "\\(14\\) kg",
        "correct": false,
        "feedback": "Chose \\(14\\) kg. Shared the total equally, \\(15 + 8 + 22 + 8 + 17 = 70\\) and \\(70 ÷ 5 = 14\\), which is the mean, not the median. In order, \\(8\\), \\(8\\), \\(15\\), \\(17\\), \\(22\\), the middle mass is \\(15\\), so \\(15\\) kg.",
        "misconceptionId": "G6-AVGTYPE:r11-B"
      },
      {
        "text": "\\(16\\) kg",
        "correct": false,
        "feedback": "Chose \\(16\\) kg. Wrote the repeated \\(8\\) only once, \\(8\\), \\(15\\), \\(17\\), \\(22\\), then went half-way between \\(15\\) and \\(17\\), with \\(15 + 17 = 32\\) and \\(32 ÷ 2 = 16\\). Both children who picked \\(8\\) kg count, so the list is \\(8\\), \\(8\\), \\(15\\), \\(17\\), \\(22\\) and its middle mass is \\(15\\) kg.",
        "misconceptionId": "G6-MEDIANORDER:r11-C"
      },
      {
        "text": "\\(15\\) kg",
        "correct": true,
        "feedback": "Correct. In order the masses are \\(8\\), \\(8\\), \\(15\\), \\(17\\), \\(22\\), and the 3rd of the \\(5\\) masses is \\(15\\), so \\(15\\) kg."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for the median of five test marks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-AVGTYPE:r11-A",
        "description": "Chose \\(8\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Picked the mass that appears twice, which is the mode, not the median.",
        "remediation": "In order, \\(8\\), \\(8\\), \\(15\\), \\(17\\), \\(22\\), the middle mass is \\(15\\), so \\(15\\) kg."
      },
      {
        "misconceptionId": "G6-AVGTYPE:r11-B",
        "description": "Chose \\(14\\) kg",
        "rootCause": "Mean, Median, Mode and Range Confused — Shared the total equally, \\(15 + 8 + 22 + 8 + 17 = 70\\) and \\(70 ÷ 5 = 14\\), which is the mean, not the median.",
        "remediation": "In order, \\(8\\), \\(8\\), \\(15\\), \\(17\\), \\(22\\), the middle mass is \\(15\\), so \\(15\\) kg."
      },
      {
        "misconceptionId": "G6-MEDIANORDER:r11-C",
        "description": "Chose \\(16\\) kg",
        "rootCause": "Median Taken Without Ordering the Data — Wrote the repeated \\(8\\) only once, \\(8\\), \\(15\\), \\(17\\), \\(22\\), then went half-way between \\(15\\) and \\(17\\), with \\(15 + 17 = 32\\) and \\(32 ÷ 2 = 16\\).",
        "remediation": "Both children who picked \\(8\\) kg count, so the list is \\(8\\), \\(8\\), \\(15\\), \\(17\\), \\(22\\) and its middle mass is \\(15\\) kg."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Synthesis",
    "question": "Is a mean always a mark? Which fact shows it is not? Data: \\(2\\), \\(2\\), \\(5\\), \\(9\\), \\(12\\)",
    "options": [
      {
        "text": "a mean of \\(6\\), which is not one of the marks",
        "correct": true,
        "feedback": "Correct. \\(2 + 2 + 5 + 9 + 12 = 30\\) and \\(30 ÷ 5 = 6\\), and no mark is \\(6\\), so this one list shows that a mean need not be one of the values."
      },
      {
        "text": "a mean of \\(5\\), the middle mark",
        "correct": false,
        "feedback": "Chose a mean of \\(5\\), the middle mark. Took the middle mark for the mean; \\(5\\) is the median, while the mean is \\(2 + 2 + 5 + 9 + 12 = 30\\) and \\(30 ÷ 5 = 6\\), which is not a mark.",
        "misconceptionId": "G6-MEDIANORDER:r12-B"
      },
      {
        "text": "a mean of \\(2\\), the most common mark",
        "correct": false,
        "feedback": "Chose a mean of \\(2\\), the most common mark. Gave the mode as the mean; the mean shares the total, \\(30 ÷ 5 = 6\\), and \\(6\\) is not one of the marks.",
        "misconceptionId": "G6-AVGTYPE:r12-C"
      },
      {
        "text": "a total of \\(30\\), which is not one of the marks",
        "correct": false,
        "feedback": "Chose a total of \\(30\\), which is not one of the marks. Tested the total instead of the mean; the total is true but the claim is about the mean, \\(30 ÷ 5 = 6\\), and it is \\(6\\) that is missing from the marks.",
        "misconceptionId": "G6-AVGTYPE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing the claim that a mean is always one of its values.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G6-MEDIANORDER:r12-B",
        "description": "Chose a mean of \\(5\\), the middle mark",
        "rootCause": "Median Taken Without Ordering the Data — Took the middle mark for the mean; \\(5\\) is the median, while the mean is \\(2 + 2 + 5 + 9 + 12 = 30\\) and \\(30 ÷ 5 = 6\\), which is not a mark.",
        "remediation": "Put the values in order first. With an odd count the median is the middle value; with an even count it is halfway between the middle pair."
      },
      {
        "misconceptionId": "G6-AVGTYPE:r12-C",
        "description": "Chose a mean of \\(2\\), the most common mark",
        "rootCause": "Mean, Median, Mode and Range Confused — Gave the mode as the mean; the mean shares the total, \\(30 ÷ 5 = 6\\), and \\(6\\) is not one of the marks.",
        "remediation": "Mean: total ÷ count. Median: middle value in order. Mode: the most common value. Range: largest − smallest. Use the one the question names."
      },
      {
        "misconceptionId": "G6-AVGTYPE:r12-D",
        "description": "Chose a total of \\(30\\), which is not one of the marks",
        "rootCause": "Mean, Median, Mode and Range Confused — Tested the total instead of the mean; the total is true but the claim is about the mean, \\(30 ÷ 5 = 6\\), and it is \\(6\\) that is missing from the marks.",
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
  title: "Statistics and Probability — Core Fluency",
  subtitle: "Grade 6 · Level 1 · Core Fluency",
  description: "Collecting and organising data, pictograms and bar charts, averages and range, pie charts, waffle diagrams, line graphs and choosing a representation, probability, and synthesis — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: collecting and organising data, pictograms and bar charts, averages and the range, pie charts, waffle diagrams and line graphs, probability, and problems that need two of these at once. Write your working on paper before you choose. Data is written on its own line under each question, for example \"Data: 4, 7, 7, 9\" or \"Table: tea 12, coffee 8\". In a tally, 卌 is a bundle of five marks and | is one mark. Fractions are written 3/8, percentages 35% and angles 90°. You do not need a calculator, and you may not use one. Some questions show a chart or a graph: read it carefully; it is drawn exactly, to its scale.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
