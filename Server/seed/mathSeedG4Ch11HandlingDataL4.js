// Handling Data — Grade 4, Level 4 (Speed & Strategy).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch11-level-4.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch11HandlingDataL4.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-11-handling-data";
const CHAPTER_NAME = "Handling Data";
const LEVEL = 4;

const CLUSTER_NAMES = {
  "C1": "Collecting and organising data",
  "C2": "Pictograms",
  "C3": "Bar charts and scale",
  "C4": "Line graphs",
  "C5": "The mode and conclusions",
  "C6": "Chance language and synthesis"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "tier": "S",
    "question": "Kavya wants to find out which festival the children of her class like best. Which list puts the first three steps in the right order?",
    "options": [
      {
        "text": "Ask each child, tally the answers, then put the counts in a frequency table",
        "correct": true,
        "feedback": "Correct. The answers must be collected first, then tallied one by one, and only then can the counts be put in a frequency table."
      },
      {
        "text": "Tally the answers, ask each child, then put the counts in a frequency table",
        "correct": false,
        "feedback": "Chose tally first. Placed the tally before the asking, but there are no answers to tally until each child has been asked.",
        "misconceptionId": "G4-TALLY:w1-B"
      },
      {
        "text": "Put the counts in a frequency table, ask each child, then tally the answers",
        "correct": false,
        "feedback": "Chose the table first. Placed the frequency table before the asking and the tally, although a table needs counts that come from the tally.",
        "misconceptionId": "G4-TALLY:w1-C"
      },
      {
        "text": "Ask each child, put the counts in a frequency table, then tally the answers",
        "correct": false,
        "feedback": "Chose the table before the tally. Asked first, which is right, but then wrote the table before tallying, so there were no counts to put in it.",
        "misconceptionId": "G4-TALLY:w1-D"
      }
    ],
    "retryHint": "Think what you must have in your hands before each step can start: answers, then counts, then a table.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:w1-B",
        "description": "Chose Tally the answers, ask each child, then put the counts in a frequency table",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Placed the tally before the asking, but there are no answers to tally until each child has been asked.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:w1-C",
        "description": "Chose Put the counts in a frequency table, ask each child, then tally the answers",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Placed the frequency table before the asking and the tally, although a table needs counts that come from the tally.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:w1-D",
        "description": "Chose Ask each child, put the counts in a frequency table, then tally the answers",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Asked first, which is right, but then wrote the table before tallying, so there were no counts to put in it.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "tier": "S",
    "question": "A line graph of a plant's height has a corner \\(6\\) squares up that shows a height of \\(30\\) centimetres. How many centimetres does one square up stand for?",
    "options": [
      {
        "text": "\\(24\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(24\\) centimetres. Took \\(6\\) squares away from \\(30\\) centimetres instead of sharing the \\(30\\) centimetres between the squares. Six squares share \\(30\\) centimetres, so each is \\(30 ÷ 6 = 5\\) centimetres.",
        "misconceptionId": "G4-BARHEIGHT:w2-A"
      },
      {
        "text": "\\(5\\) centimetres",
        "correct": true,
        "feedback": "Correct. The \\(6\\) squares together are \\(30\\) centimetres, so one square is \\(30 ÷ 6 = 5\\) centimetres."
      },
      {
        "text": "\\(6\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(6\\) centimetres. Gave the number of squares as the centimetres of one square. The squares share the \\(30\\) centimetres, so one square is \\(30 ÷ 6 = 5\\) centimetres.",
        "misconceptionId": "G4-BARHEIGHT:w2-C"
      },
      {
        "text": "\\(36\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(36\\) centimetres. Added the \\(6\\) squares to the \\(30\\) centimetres instead of sharing the \\(30\\) centimetres between the squares. One square is \\(30 ÷ 6 = 5\\) centimetres.",
        "misconceptionId": "G4-BARHEIGHT:w2-D"
      }
    ],
    "retryHint": "The \\(6\\) squares are worth \\(30\\) centimetres together, so share the \\(30\\) centimetres equally between the squares.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:w2-A",
        "description": "Chose \\(24\\) centimetres",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Took \\(6\\) squares away from \\(30\\) centimetres instead of sharing the \\(30\\) centimetres between the squares.",
        "remediation": "Six squares share \\(30\\) centimetres, so each is \\(30 ÷ 6 = 5\\) centimetres."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w2-C",
        "description": "Chose \\(6\\) centimetres",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Gave the number of squares as the centimetres of one square.",
        "remediation": "The squares share the \\(30\\) centimetres, so one square is \\(30 ÷ 6 = 5\\) centimetres."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w2-D",
        "description": "Chose \\(36\\) centimetres",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the \\(6\\) squares to the \\(30\\) centimetres instead of sharing the \\(30\\) centimetres between the squares.",
        "remediation": "One square is \\(30 ÷ 6 = 5\\) centimetres."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "tier": "S",
    "question": "In a pictogram one square stands for \\(40\\) children. What does a half square stand for?",
    "options": [
      {
        "text": "\\(40\\) children",
        "correct": false,
        "feedback": "Chose \\(40\\) children. Took the half square to be as much as a whole square, so the \\(40\\) children of a whole square were given to it.",
        "misconceptionId": "G4-KEY:w3-A"
      },
      {
        "text": "\\(0\\) children",
        "correct": false,
        "feedback": "Chose \\(0\\) children. Treated the half square as too small to count, so no children were given to it.",
        "misconceptionId": "G4-KEY:w3-B"
      },
      {
        "text": "\\(20\\) children",
        "correct": true,
        "feedback": "Correct. A half square is half of a whole square, and half of \\(40\\) children is \\(20\\) children."
      },
      {
        "text": "\\(80\\) children",
        "correct": false,
        "feedback": "Chose \\(80\\) children. Doubled the \\(40\\) children instead of halving them, so the half square came out bigger than a whole one.",
        "misconceptionId": "G4-KEY:w3-D"
      }
    ],
    "retryHint": "Find half of the number that a whole square stands for.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:w3-A",
        "description": "Chose \\(40\\) children",
        "rootCause": "Pictogram Key Not Used — Took the half square to be as much as a whole square, so the \\(40\\) children of a whole square were given to it.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w3-B",
        "description": "Chose \\(0\\) children",
        "rootCause": "Pictogram Key Not Used — Treated the half square as too small to count, so no children were given to it.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w3-D",
        "description": "Chose \\(80\\) children",
        "rootCause": "Pictogram Key Not Used — Doubled the \\(40\\) children instead of halving them, so the half square came out bigger than a whole one.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "tier": "S",
    "question": "A shop asks \\(30\\) children their shoe size. Size \\(3\\) has \\(6\\) children, size \\(4\\) has \\(11\\) children, size \\(5\\) has \\(8\\) children and size \\(6\\) has \\(5\\) children. Which sentence is true?",
    "options": [
      {
        "text": "Size \\(6\\) is the mode, because it is the biggest size in the table",
        "correct": false,
        "feedback": "Chose \"Size \\(6\\) is the mode, because it is the biggest size in the table\". Took the biggest shoe size as the mode. Only \\(5\\) children wear size \\(6\\), which is the fewest.",
        "misconceptionId": "G4-MODE:w4-A"
      },
      {
        "text": "The mode is \\(11\\), because \\(11\\) is the biggest number in the table",
        "correct": false,
        "feedback": "Chose \"The mode is \\(11\\), because \\(11\\) is the biggest number in the table\". Gave the number of children instead of the shoe size they wear. The mode is the size, and \\(11\\) is only how many children wear it.",
        "misconceptionId": "G4-MODE:w4-B"
      },
      {
        "text": "Size \\(3\\) is the mode, because it is the first size in the table",
        "correct": false,
        "feedback": "Chose \"Size \\(3\\) is the mode, because it is the first size in the table\". Took the first row as the mode. Size \\(3\\) has \\(6\\) children, and size \\(4\\) has more.",
        "misconceptionId": "G4-MODE:w4-C"
      },
      {
        "text": "Size \\(4\\) is the mode, because more children wear it than any other size",
        "correct": true,
        "feedback": "Correct. Size \\(4\\) has \\(11\\) children, which is more than \\(6\\), \\(8\\) or \\(5\\), so size \\(4\\) is worn by more children than any other size and is the mode."
      }
    ],
    "retryHint": "Find the size with the biggest number of children, then read the size and not the number of children.",
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:w4-A",
        "description": "Chose Size \\(6\\) is the mode, because it is the biggest size in the table",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because it is the biggest size in the table\".",
        "remediation": "Took the biggest shoe size as the mode. Only \\(5\\) children wear size \\(6\\), which is the fewest."
      },
      {
        "misconceptionId": "G4-MODE:w4-B",
        "description": "Chose The mode is \\(11\\), because \\(11\\) is the biggest number in the table",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because \\(11\\) is the biggest number in the table\".",
        "remediation": "Gave the number of children instead of the shoe size they wear. The mode is the size, and \\(11\\) is only how many children wear it."
      },
      {
        "misconceptionId": "G4-MODE:w4-C",
        "description": "Chose Size \\(3\\) is the mode, because it is the first size in the table",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because it is the first size in the table\".",
        "remediation": "Took the first row as the mode. Size \\(3\\) has \\(6\\) children, and size \\(4\\) has more."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "tier": "S",
    "question": "A bar chart for a school fair uses one square for \\(20\\) visitors. The bar for Friday is \\(7\\) squares tall. How many visitors came on Friday?",
    "options": [
      {
        "text": "\\(7\\) visitors",
        "correct": false,
        "feedback": "Chose \\(7\\) visitors. Gave the number of squares as the visitors, forgetting that one square is \\(20\\) visitors.",
        "misconceptionId": "G4-BARHEIGHT:w5-A"
      },
      {
        "text": "\\(27\\) visitors",
        "correct": false,
        "feedback": "Chose \\(27\\) visitors. Added the \\(20\\) visitors of one square to the \\(7\\) squares instead of multiplying the squares by \\(20\\).",
        "misconceptionId": "G4-BARHEIGHT:w5-B"
      },
      {
        "text": "\\(120\\) visitors",
        "correct": false,
        "feedback": "Chose \\(120\\) visitors. Counted only \\(6\\) squares of the Friday bar, one square too few, and multiplied \\(6 × 20\\).",
        "misconceptionId": "G4-BARHEIGHT:w5-C"
      },
      {
        "text": "\\(140\\) visitors",
        "correct": true,
        "feedback": "Correct. The bar is \\(7\\) squares tall and one square is \\(20\\) visitors, so \\(7 × 20 = 140\\) visitors."
      }
    ],
    "retryHint": "Multiply the number of squares by the number of visitors that one square stands for.",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:w5-A",
        "description": "Chose \\(7\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Gave the number of squares as the visitors, forgetting that one square is \\(20\\) visitors.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w5-B",
        "description": "Chose \\(27\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the \\(20\\) visitors of one square to the \\(7\\) squares instead of multiplying the squares by \\(20\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w5-C",
        "description": "Chose \\(120\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Counted only \\(6\\) squares of the Friday bar, one square too few, and multiplied \\(6 × 20\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "tier": "S",
    "question": "A spinner is split into equal parts and has \\(9\\) blue parts, \\(2\\) red parts and \\(4\\) green parts. Which colour is the pointer most likely to stop on, and why?",
    "options": [
      {
        "text": "Red, because red has the smallest number and is the easiest to remember",
        "correct": false,
        "feedback": "Chose Red. Picked the colour with the smallest number, which is the least likely colour and not the most likely one. The most likely colour has the most parts.",
        "misconceptionId": "G4-CHANCE:w6-A"
      },
      {
        "text": "Blue, because the spinner has more blue parts than red parts or green parts",
        "correct": true,
        "feedback": "Correct. Blue has \\(9\\) parts, red has \\(2\\) parts and green has \\(4\\) parts, so blue has the most parts and is the most likely stop."
      },
      {
        "text": "Green, because \\(4\\) is the number in the middle of the three numbers",
        "correct": false,
        "feedback": "Chose Green. Took the colour in the middle of the three numbers, \\(2\\), \\(4\\) and \\(9\\), as the answer. The most likely colour is the one with the biggest number, not the middle one.",
        "misconceptionId": "G4-CHANCE:w6-C"
      },
      {
        "text": "Red or green, because two colours are more than one colour",
        "correct": false,
        "feedback": "Chose Red or green. Counted the colours instead of the parts, so \\(2\\) colours looked better than \\(1\\) colour. Red and green together have \\(6\\) parts, and blue alone has \\(9\\).",
        "misconceptionId": "G4-WRONGOP:w6-D"
      }
    ],
    "retryHint": "Find the biggest number of parts, then name its colour.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:w6-A",
        "description": "Chose Red, because red has the smallest number and is the easiest to remember",
        "rootCause": "Chance Judged Without Checking Every Outcome — Picked the colour with the smallest number, which is the least likely colour and not the most likely one.",
        "remediation": "The most likely colour has the most parts."
      },
      {
        "misconceptionId": "G4-CHANCE:w6-C",
        "description": "Chose Green, because \\(4\\) is the number in the middle of the three numbers",
        "rootCause": "Chance Judged Without Checking Every Outcome — Took the colour in the middle of the three numbers, \\(2\\), \\(4\\) and \\(9\\), as the answer.",
        "remediation": "The most likely colour is the one with the biggest number, not the middle one."
      },
      {
        "misconceptionId": "G4-WRONGOP:w6-D",
        "description": "Chose Red or green, because two colours are more than one colour",
        "rootCause": "Wrong Operation Substituted — Counted the colours instead of the parts, so \\(2\\) colours looked better than \\(1\\) colour.",
        "remediation": "Red and green together have \\(6\\) parts, and blue alone has \\(9\\)."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "tier": "S",
    "question": "Tara's tally of the crows in her garden shows \\(6\\) groups of five marks and then \\(3\\) more marks. How many more marks does she need to make \\(7\\) full groups of five marks?",
    "options": [
      {
        "text": "\\(2\\) more marks",
        "correct": true,
        "feedback": "Correct. A full group has \\(5\\) marks and \\(3\\) loose marks are already made, so \\(5 − 3 = 2\\) more marks."
      },
      {
        "text": "\\(3\\) more marks",
        "correct": false,
        "feedback": "Chose \\(3\\) more marks. Gave the loose marks she has already made as the number still needed, instead of taking them away from a full group.",
        "misconceptionId": "G4-TALLY:w7-B"
      },
      {
        "text": "\\(5\\) more marks",
        "correct": false,
        "feedback": "Chose \\(5\\) more marks. Added a whole new group of five marks and ignored that \\(3\\) loose marks are already part of the next group.",
        "misconceptionId": "G4-TALLY:w7-C"
      },
      {
        "text": "\\(1\\) more mark",
        "correct": false,
        "feedback": "Chose \\(1\\) more mark. Subtracted \\(6\\) groups from \\(7\\) groups and gave the answer \\(1\\) as a number of marks, although each group holds five marks.",
        "misconceptionId": "G4-TALLY:w7-D"
      }
    ],
    "retryHint": "Find how many marks make one full group, and take away the loose marks that are already there.",
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:w7-B",
        "description": "Chose \\(3\\) more marks",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Gave the loose marks she has already made as the number still needed, instead of taking them away from a full group.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:w7-C",
        "description": "Chose \\(5\\) more marks",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Added a whole new group of five marks and ignored that \\(3\\) loose marks are already part of the next group.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:w7-D",
        "description": "Chose \\(1\\) more mark",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Subtracted \\(6\\) groups from \\(7\\) groups and gave the answer \\(1\\) as a number of marks, although each group holds five marks.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "tier": "S",
    "question": "In a class raffle, Sneha's name was written on slips, and the slips were counted by tally. Her name has \\(3\\) groups of five marks and then \\(2\\) more marks. How many slips have her name?",
    "options": [
      {
        "text": "\\(32\\) slips",
        "correct": false,
        "feedback": "Chose \\(32\\) slips. Wrote the digits \\(3\\) and \\(2\\) side by side as one number. A tally is worth \\(5\\) for each group plus the single marks.",
        "misconceptionId": "G4-TALLY:w8-A"
      },
      {
        "text": "\\(5\\) slips",
        "correct": false,
        "feedback": "Chose \\(5\\) slips. Added \\(3 + 2\\) and counted every group as one mark. A group of five marks is worth \\(5\\) slips.",
        "misconceptionId": "G4-COUNT:w8-B"
      },
      {
        "text": "\\(17\\) slips",
        "correct": true,
        "feedback": "Correct. Three groups of five are \\(3 × 5 = 15\\), and \\(15 + 2\\) more marks = \\(17\\) slips."
      },
      {
        "text": "\\(14\\) slips",
        "correct": false,
        "feedback": "Chose \\(14\\) slips. Counted each group of five as \\(4\\) slips, \\(3 × 4 = 12\\), and then added the \\(2\\) single marks. Every group is worth \\(5\\).",
        "misconceptionId": "G4-TALLY:w8-D"
      }
    ],
    "retryHint": "Count \\(5\\) for each group of five marks, then add the single marks.",
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:w8-A",
        "description": "Chose \\(32\\) slips",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Wrote the digits \\(3\\) and \\(2\\) side by side as one number.",
        "remediation": "A tally is worth \\(5\\) for each group plus the single marks."
      },
      {
        "misconceptionId": "G4-COUNT:w8-B",
        "description": "Chose \\(5\\) slips",
        "rootCause": "Counting Off-By-One — Added \\(3 + 2\\) and counted every group as one mark.",
        "remediation": "A group of five marks is worth \\(5\\) slips."
      },
      {
        "misconceptionId": "G4-TALLY:w8-D",
        "description": "Chose \\(14\\) slips",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted each group of five as \\(4\\) slips, \\(3 × 4 = 12\\), and then added the \\(2\\) single marks.",
        "remediation": "Every group is worth \\(5\\)."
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
    "question": "Sneha asks ten children which snack they want at the canteen and writes the answers in order: samosa, idli, samosa, dosa, samosa, idli, samosa, samosa, dosa, samosa. She makes one tally mark for each samosa answer. How many tally marks does she make?",
    "options": [
      {
        "text": "\\(4\\) tally marks",
        "correct": false,
        "feedback": "Chose \\(4\\) tally marks. Counted the idli and dosa answers instead of the samosa answers, \\(2\\) and \\(2\\) together, so the wrong snacks were tallied.",
        "misconceptionId": "G4-WRONGOP:d1-A"
      },
      {
        "text": "\\(5\\) tally marks",
        "correct": false,
        "feedback": "Chose \\(5\\) tally marks. Counted the samosa answers up to the ninth answer and stopped, so the samosa in the last place was left out.",
        "misconceptionId": "G4-STOPPED:d1-B"
      },
      {
        "text": "\\(10\\) tally marks",
        "correct": false,
        "feedback": "Chose \\(10\\) tally marks. Made one mark for every answer on the list, so the idli and dosa answers were tallied as samosas too.",
        "misconceptionId": "G4-TALLY:d1-C"
      },
      {
        "text": "\\(6\\) tally marks",
        "correct": true,
        "feedback": "Correct. The samosa answers are in places \\(1\\), \\(3\\), \\(5\\), \\(7\\), \\(8\\) and \\(10\\), so she makes \\(6\\) tally marks."
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:d1-A",
        "description": "Chose \\(4\\) tally marks",
        "rootCause": "Wrong Operation Substituted — Counted the idli and dosa answers instead of the samosa answers, \\(2\\) and \\(2\\) together, so the wrong snacks were tallied.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-STOPPED:d1-B",
        "description": "Chose \\(5\\) tally marks",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Counted the samosa answers up to the ninth answer and stopped, so the samosa in the last place was left out.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-TALLY:d1-C",
        "description": "Chose \\(10\\) tally marks",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Made one mark for every answer on the list, so the idli and dosa answers were tallied as samosas too.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "tier": "C",
    "question": "On a line graph of the people inside a museum, one square up is \\(20\\) people. The corner for \\(2\\) hours after opening is \\(3\\) squares up and the corner for \\(5\\) hours after opening is \\(8\\) squares up. How many more people were inside at \\(5\\) hours than at \\(2\\) hours?",
    "options": [
      {
        "text": "\\(100\\) people",
        "correct": true,
        "feedback": "Correct. The corners are \\(8 − 3 = 5\\) squares apart and one square up is \\(20\\) people, so \\(5 × 20 = 100\\) people."
      },
      {
        "text": "\\(120\\) people",
        "correct": false,
        "feedback": "Chose \\(120\\) people. Counted both corner squares from \\(3\\) to \\(8\\) as \\(6\\) squares and multiplied \\(6 × 20\\). The squares between the corners are \\(8 − 3 = 5\\), not \\(6\\).",
        "misconceptionId": "G4-LINEGRAPH:d2-B"
      },
      {
        "text": "\\(160\\) people",
        "correct": false,
        "feedback": "Chose \\(160\\) people. Multiplied only the later corner, \\(8 × 20\\), and did not take away the \\(60\\) people at \\(2\\) hours. The difference is \\(160 − 60 = 100\\) people.",
        "misconceptionId": "G4-LINEGRAPH:d2-C"
      },
      {
        "text": "\\(5\\) people",
        "correct": false,
        "feedback": "Chose \\(5\\) people. Took \\(8 − 3 = 5\\) squares and gave that as the number of people, forgetting that one square up is \\(20\\) people. Five squares are \\(5 × 20 = 100\\) people.",
        "misconceptionId": "G4-BARHEIGHT:d2-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d2-B",
        "description": "Chose \\(120\\) people",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Counted both corner squares from \\(3\\) to \\(8\\) as \\(6\\) squares and multiplied \\(6 × 20\\).",
        "remediation": "The squares between the corners are \\(8 − 3 = 5\\), not \\(6\\)."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d2-C",
        "description": "Chose \\(160\\) people",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Multiplied only the later corner, \\(8 × 20\\), and did not take away the \\(60\\) people at \\(2\\) hours.",
        "remediation": "The difference is \\(160 − 60 = 100\\) people."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d2-D",
        "description": "Chose \\(5\\) people",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Took \\(8 − 3 = 5\\) squares and gave that as the number of people, forgetting that one square up is \\(20\\) people.",
        "remediation": "Five squares are \\(5 × 20 = 100\\) people."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "tier": "T",
    "question": "The pictogram shown gives how the children of one school travel to school in three ways. How many fewer children walk than come by bus?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 362 204\" width=\"362\" height=\"204\" role=\"img\" aria-label=\"A pictogram titled “How the children of a school travel”, with rows for Cycle, Walk and Bus; key: one square stands for 20 children; Cycle 3 squares (60 children); the rows for Walk and Bus show their squares, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “How the children of a school travel”, with rows for Cycle, Walk and Bus; key: one square stands for 20 children; Cycle 3 squares (60 children); the rows for Walk and Bus show their squares, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"362\" height=\"204\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"180.75\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">How the children of a school travel</text>\n<text class=\"cat-label\" x=\"91.9\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Cycle\" fill=\"#1f2937\">Cycle</text>\n<rect class=\"sym\" data-cat=\"Cycle\" x=\"105.9\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Cycle\" x=\"135.9\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Cycle\" x=\"165.9\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"51.6\" y1=\"80\" x2=\"309.9\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"91.9\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Walk\" fill=\"#1f2937\">Walk</text>\n<rect class=\"sym\" data-cat=\"Walk\" x=\"105.9\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Walk\" x=\"135.9\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Walk\" x=\"165.9\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Walk\" x=\"195.9\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Walk\" x=\"225.9\" y=\"86\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"51.6\" y1=\"116\" x2=\"309.9\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"91.9\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Bus\" fill=\"#1f2937\">Bus</text>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"105.9\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"135.9\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"165.9\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"195.9\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"225.9\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"255.9\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"285.9\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"51.6\" y1=\"152\" x2=\"309.9\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"51.6\" y=\"164\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"83.6\" y=\"180.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 20 children</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) children",
        "correct": false,
        "feedback": "Chose \\(40\\) children. Counted the half square in the Walk row as a whole square, so the Walk row was given \\(100\\) children and \\(140 − 100\\) was worked out.",
        "misconceptionId": "G4-KEY:d3-A"
      },
      {
        "text": "\\(50\\) children",
        "correct": true,
        "feedback": "Correct. The Bus row has \\(7\\) squares, \\(140\\) children, and the Walk row has \\(4\\) squares and a half square, \\(90\\) children, so \\(140 − 90 = 50\\) children."
      },
      {
        "text": "\\(60\\) children",
        "correct": false,
        "feedback": "Chose \\(60\\) children. Left out the half square in the Walk row, so the Walk row was given \\(80\\) children and \\(140 − 80\\) was worked out.",
        "misconceptionId": "G4-KEY:d3-C"
      },
      {
        "text": "\\(230\\) children",
        "correct": false,
        "feedback": "Chose \\(230\\) children. Added the Walk and Bus rows, \\(90 + 140\\), when the question asks how many fewer walk than come by bus.",
        "misconceptionId": "G4-WRONGQ:d3-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d3-A",
        "description": "Chose \\(40\\) children",
        "rootCause": "Pictogram Key Not Used — Counted the half square in the Walk row as a whole square, so the Walk row was given \\(100\\) children and \\(140 − 100\\) was worked out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d3-C",
        "description": "Chose \\(60\\) children",
        "rootCause": "Pictogram Key Not Used — Left out the half square in the Walk row, so the Walk row was given \\(80\\) children and \\(140 − 80\\) was worked out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-WRONGQ:d3-D",
        "description": "Chose \\(230\\) children",
        "rootCause": "Wrong Value Reported — Added the Walk and Bus rows, \\(90 + 140\\), when the question asks how many fewer walk than come by bus.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "tier": "H",
    "question": "The pictogram shown gives the favourite festival of the children in a school. Only one sentence about the festivals is shown to be true by the data. Which sentence is it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 235 240\" width=\"235\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Favourite festival”, with rows for Diwali, Holi, Eid and Pongal; key: one circle stands for 20 children; Holi 3 and a half circles (70 children), Eid 2 circles (40 children), Pongal 1 and a half circles (30 children); the row for Diwali shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Favourite festival”, with rows for Diwali, Holi, Eid and Pongal; key: one circle stands for 20 children; Holi 3 and a half circles (70 children), Eid 2 circles (40 children), Pongal 1 and a half circles (30 children); the row for Diwali shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"235\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"117.18\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Favourite festival</text>\n<text class=\"cat-label\" x=\"62.36\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Diwali\" fill=\"#1f2937\">Diwali</text>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"88.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"118.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"148.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"178.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"208.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"220.36\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Holi\" fill=\"#1f2937\">Holi</text>\n<circle class=\"sym\" data-cat=\"Holi\" cx=\"88.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Holi\" cx=\"118.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Holi\" cx=\"148.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Holi\" d=\"M 178.36 86 A 12 12 0 0 0 178.36 110 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"220.36\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Eid\" fill=\"#1f2937\">Eid</text>\n<circle class=\"sym\" data-cat=\"Eid\" cx=\"88.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eid\" cx=\"118.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"220.36\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Pongal\" fill=\"#1f2937\">Pongal</text>\n<circle class=\"sym\" data-cat=\"Pongal\" cx=\"88.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Pongal\" d=\"M 118.36 158 A 12 12 0 0 0 118.36 182 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"220.36\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 20 children</text>\n</svg></div>",
    "options": [
      {
        "text": "More than half of all the children chose Diwali",
        "correct": false,
        "feedback": "Chose \"More than half of all the children chose Diwali\". Judged by eye that the longest row is more than half of all the rows without adding them. The total is \\(240\\), half is \\(120\\), and Diwali has only \\(100\\).",
        "misconceptionId": "G4-MODE:d4-A"
      },
      {
        "text": "Diwali is the favourite festival of every child in India",
        "correct": false,
        "feedback": "Chose \"Diwali is the favourite festival of every child in India\". Stretched the result of one school to every child in the country. The pictogram shows only the children of this school.",
        "misconceptionId": "G4-INCOMPLETE:d4-B"
      },
      {
        "text": "Diwali was chosen by \\(30\\) more children than Holi",
        "correct": true,
        "feedback": "Correct. The Diwali row has \\(5\\) symbols, so \\(5 × 20 = 100\\) children, the Holi row has \\(70\\), and \\(100 − 70 = 30\\) more children chose Diwali than Holi."
      },
      {
        "text": "Eid was chosen by twice as many children as Pongal",
        "correct": false,
        "feedback": "Chose \"Eid was chosen by twice as many children as Pongal\". Counted the half symbol of the Pongal row as nothing, so Eid showed \\(2\\) symbols and Pongal \\(1\\). Pongal has \\(1\\) symbol and a half, so Eid has \\(40\\) and Pongal \\(30\\).",
        "misconceptionId": "G4-KEY:d4-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d4-A",
        "description": "Chose More than half of all the children chose Diwali",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Judged by eye that the longest row is more than half of all the rows without adding them.",
        "remediation": "The total is \\(240\\), half is \\(120\\), and Diwali has only \\(100\\)."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d4-B",
        "description": "Chose Diwali is the favourite festival of every child in India",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stretched the result of one school to every child in the country.",
        "remediation": "The pictogram shows only the children of this school."
      },
      {
        "misconceptionId": "G4-KEY:d4-D",
        "description": "Chose Eid was chosen by twice as many children as Pongal",
        "rootCause": "Pictogram Key Not Used — Counted the half symbol of the Pongal row as nothing, so Eid showed \\(2\\) symbols and Pongal \\(1\\).",
        "remediation": "Pongal has \\(1\\) symbol and a half, so Eid has \\(40\\) and Pongal \\(30\\)."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "tier": "C",
    "question": "Meera's votes for class captain are shown on chart P by a bar \\(6\\) squares tall, where one square stands for \\(10\\) votes. Chart Q shows the same votes with one square standing for \\(5\\) votes. How many squares tall is Meera's bar on chart Q?",
    "options": [
      {
        "text": "\\(6\\) squares",
        "correct": false,
        "feedback": "Chose \\(6\\) squares. Kept the number of squares from chart P, as if the bar had the same height on both charts. The squares are smaller on chart Q, so more are needed.",
        "misconceptionId": "G4-BARHEIGHT:d5-A"
      },
      {
        "text": "\\(12\\) squares",
        "correct": true,
        "feedback": "Correct. On chart P the bar is \\(6 × 10 = 60\\) votes, and on chart Q one square is \\(5\\) votes, so \\(60 ÷ 5 = 12\\) squares."
      },
      {
        "text": "\\(3\\) squares",
        "correct": false,
        "feedback": "Chose \\(3\\) squares. Halved the \\(6\\) squares because the scale changed from \\(10\\) to \\(5\\). A smaller scale needs more squares, not fewer.",
        "misconceptionId": "G4-BARHEIGHT:d5-C"
      },
      {
        "text": "\\(11\\) squares",
        "correct": false,
        "feedback": "Chose \\(11\\) squares. Added the \\(5\\) votes of one square on chart Q to the \\(6\\) squares of chart P instead of working out the votes first.",
        "misconceptionId": "G4-BARHEIGHT:d5-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d5-A",
        "description": "Chose \\(6\\) squares",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Kept the number of squares from chart P, as if the bar had the same height on both charts.",
        "remediation": "The squares are smaller on chart Q, so more are needed."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d5-C",
        "description": "Chose \\(3\\) squares",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Halved the \\(6\\) squares because the scale changed from \\(10\\) to \\(5\\).",
        "remediation": "A smaller scale needs more squares, not fewer."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d5-D",
        "description": "Chose \\(11\\) squares",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the \\(5\\) votes of one square on chart Q to the \\(6\\) squares of chart P instead of working out the votes first.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "tier": "T",
    "question": "Isha's teacher counted the chalk in the cupboard by tally. White chalk got \\(2\\) groups of five marks and then \\(1\\) more mark. Yellow chalk got \\(3\\) groups of five marks. Pink chalk got \\(1\\) group of five marks and then \\(4\\) more marks. One stick is taken without looking. Which colour is the most likely to be taken, and why?",
    "options": [
      {
        "text": "White, because its tally reads \\(21\\), the biggest number",
        "correct": false,
        "feedback": "Chose White, because its tally reads \\(21\\). Wrote the \\(2\\) groups and the \\(1\\) mark side by side as \\(21\\) and compared it with \\(3\\) and \\(14\\). A group of five marks is worth \\(5\\), so white is \\(11\\).",
        "misconceptionId": "G4-TALLY:d6-A"
      },
      {
        "text": "Pink, because it has the most single marks, \\(4\\)",
        "correct": false,
        "feedback": "Chose Pink, because it has the most single marks. Compared only the loose marks after the groups, \\(1\\), \\(0\\) and \\(4\\), and left out the groups of five. The groups hold most of the sticks.",
        "misconceptionId": "G4-TALLY:d6-B"
      },
      {
        "text": "White, because it is the first colour named in the tally",
        "correct": false,
        "feedback": "Chose White, because it is the first colour named. Took the colour that comes first in the story to be the most likely one. Position in the sentence does not change how many sticks a colour has.",
        "misconceptionId": "G4-CHANCE:d6-C"
      },
      {
        "text": "Yellow, because \\(15\\) sticks is more than the \\(11\\) white sticks or the \\(9\\) pink sticks",
        "correct": true,
        "feedback": "Correct. White is \\(2 × 5 + 1 = 11\\), yellow is \\(3 × 5 = 15\\) and pink is \\(1 × 5 + 4 = 9\\), so yellow has the most sticks and is the most likely colour."
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:d6-A",
        "description": "Chose White, because its tally reads \\(21\\), the biggest number",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Because its tally reads \\(21\\).",
        "remediation": "Wrote the \\(2\\) groups and the \\(1\\) mark side by side as \\(21\\) and compared it with \\(3\\) and \\(14\\). A group of five marks is worth \\(5\\), so white is \\(11\\)."
      },
      {
        "misconceptionId": "G4-TALLY:d6-B",
        "description": "Chose Pink, because it has the most single marks, \\(4\\)",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Because it has the most single marks.",
        "remediation": "Compared only the loose marks after the groups, \\(1\\), \\(0\\) and \\(4\\), and left out the groups of five. The groups hold most of the sticks."
      },
      {
        "misconceptionId": "G4-CHANCE:d6-C",
        "description": "Chose White, because it is the first colour named in the tally",
        "rootCause": "Chance Judged Without Checking Every Outcome — Because it is the first colour named.",
        "remediation": "Took the colour that comes first in the story to be the most likely one. Position in the sentence does not change how many sticks a colour has."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "tier": "S",
    "question": "Each of the \\(42\\) children of Class \\(4\\) chose one sport. The counts in the table add up to \\(38\\). How many children are missing from the table?",
    "options": [
      {
        "text": "\\(4\\) children",
        "correct": true,
        "feedback": "Correct. Every child gave one answer, so the counts should add up to \\(42\\), and \\(42 − 38 = 4\\) children are missing."
      },
      {
        "text": "\\(6\\) children",
        "correct": false,
        "feedback": "Chose \\(6\\) children. Took the smaller ones digit from the larger, \\(8 − 2\\), and did not use the tens, so the difference came out as \\(6\\).",
        "misconceptionId": "G4-COMPARE:d7-B"
      },
      {
        "text": "\\(38\\) children",
        "correct": false,
        "feedback": "Chose \\(38\\) children. Gave the total of the counts as the answer, but that total is the number of children who were counted.",
        "misconceptionId": "G4-COUNT:d7-C"
      },
      {
        "text": "\\(80\\) children",
        "correct": false,
        "feedback": "Chose \\(80\\) children. Added \\(42\\) and \\(38\\) instead of finding how far \\(38\\) is from \\(42\\).",
        "misconceptionId": "G4-WRONGOP:d7-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d7-B",
        "description": "Chose \\(6\\) children",
        "rootCause": "Values Not Actually Compared — Took the smaller ones digit from the larger, \\(8 − 2\\), and did not use the tens, so the difference came out as \\(6\\).",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-COUNT:d7-C",
        "description": "Chose \\(38\\) children",
        "rootCause": "Counting Off-By-One — Gave the total of the counts as the answer, but that total is the number of children who were counted.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      },
      {
        "misconceptionId": "G4-WRONGOP:d7-D",
        "description": "Chose \\(80\\) children",
        "rootCause": "Wrong Operation Substituted — Added \\(42\\) and \\(38\\) instead of finding how far \\(38\\) is from \\(42\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "tier": "C",
    "question": "A line graph of the temperature in a coastal town has a corner at \\(14\\) degrees for \\(2\\) hours after noon and a corner at \\(22\\) degrees for \\(4\\) hours after noon, joined by a straight piece of line. Kabir reads the point on the line half way between the two corners. What temperature does he read?",
    "options": [
      {
        "text": "\\(8\\) degrees",
        "correct": false,
        "feedback": "Chose \\(8\\) degrees. Took \\(22 − 14 = 8\\), the gap between the two readings, and gave it as the temperature half way. The gap is only the distance between the readings.",
        "misconceptionId": "G4-LINEGRAPH:d8-A"
      },
      {
        "text": "\\(11\\) degrees",
        "correct": false,
        "feedback": "Chose \\(11\\) degrees. Halved the larger reading, \\(22 ÷ 2 = 11\\), instead of finding the number half way between \\(14\\) and \\(22\\). Half way is \\(14\\) plus half of the gap.",
        "misconceptionId": "G4-WRONGOP:d8-B"
      },
      {
        "text": "\\(18\\) degrees",
        "correct": true,
        "feedback": "Correct. The gap between \\(14\\) and \\(22\\) is \\(8\\), half of \\(8\\) is \\(4\\), and \\(14 + 4 = 18\\) degrees."
      },
      {
        "text": "\\(36\\) degrees",
        "correct": false,
        "feedback": "Chose \\(36\\) degrees. Added the two readings, \\(14 + 22\\), and did not halve the total. Half way between the two readings is \\(18\\) degrees.",
        "misconceptionId": "G4-STOPPED:d8-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d8-A",
        "description": "Chose \\(8\\) degrees",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took \\(22 − 14 = 8\\), the gap between the two readings, and gave it as the temperature half way.",
        "remediation": "The gap is only the distance between the readings."
      },
      {
        "misconceptionId": "G4-WRONGOP:d8-B",
        "description": "Chose \\(11\\) degrees",
        "rootCause": "Wrong Operation Substituted — Halved the larger reading, \\(22 ÷ 2 = 11\\), instead of finding the number half way between \\(14\\) and \\(22\\).",
        "remediation": "Half way is \\(14\\) plus half of the gap."
      },
      {
        "misconceptionId": "G4-STOPPED:d8-D",
        "description": "Chose \\(36\\) degrees",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the two readings, \\(14 + 22\\), and did not halve the total.",
        "remediation": "Half way between the two readings is \\(18\\) degrees."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "tier": "S",
    "question": "A market sold mangoes on four days, and the pictogram shown gives the mangoes sold each day. On which day were the fewest mangoes sold?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 401 240\" width=\"401\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Mangoes sold in a market”, with rows for Friday, Saturday, Sunday and Monday; key: one circle stands for 5 mangoes; Friday 6 circles (30 mangoes), Saturday 10 circles (50 mangoes), Sunday 8 circles (40 mangoes); the row for Monday shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Mangoes sold in a market”, with rows for Friday, Saturday, Sunday and Monday; key: one circle stands for 5 mangoes; Friday 6 circles (30 mangoes), Saturday 10 circles (50 mangoes), Sunday 8 circles (40 mangoes); the row for Monday shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"401\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"200.24\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Mangoes sold in a market</text>\n<text class=\"cat-label\" x=\"78.48\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Friday\" fill=\"#1f2937\">Friday</text>\n<circle class=\"sym\" data-cat=\"Friday\" cx=\"104.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Friday\" cx=\"134.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Friday\" cx=\"164.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Friday\" cx=\"194.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Friday\" cx=\"224.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Friday\" cx=\"254.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"386.48\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"78.48\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Saturday\" fill=\"#1f2937\">Saturday</text>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"104.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"134.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"164.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"194.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"224.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"254.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"284.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"314.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"344.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Saturday\" cx=\"374.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"386.48\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"78.48\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Sunday\" fill=\"#1f2937\">Sunday</text>\n<circle class=\"sym\" data-cat=\"Sunday\" cx=\"104.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sunday\" cx=\"134.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sunday\" cx=\"164.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sunday\" cx=\"194.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sunday\" cx=\"224.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sunday\" cx=\"254.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sunday\" cx=\"284.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sunday\" cx=\"314.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"386.48\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"78.48\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<circle class=\"sym\" data-cat=\"Monday\" cx=\"104.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Monday\" cx=\"134.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Monday\" cx=\"164.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Monday\" cx=\"194.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"386.48\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 5 mangoes</text>\n</svg></div>",
    "options": [
      {
        "text": "Friday has the fewest symbols",
        "correct": false,
        "feedback": "Chose Friday. Took the first row on the list as the shortest and never counted the symbols in the other rows.",
        "misconceptionId": "G4-KEY:d9-A"
      },
      {
        "text": "Monday has the fewest symbols",
        "correct": true,
        "feedback": "Correct. The Monday row has \\(4\\) circles, fewer than any other row, and every row uses the same key, so Monday had the fewest mangoes sold."
      },
      {
        "text": "Sunday has the fewest symbols",
        "correct": false,
        "feedback": "Chose Sunday. Read the row that comes before the last row instead of the last row itself, so the Sunday row was counted in place of the Monday row.",
        "misconceptionId": "G4-WRONGOP:d9-C"
      },
      {
        "text": "Saturday has the fewest symbols",
        "correct": false,
        "feedback": "Chose Saturday. Looked for the longest row instead of the shortest one, and the Saturday row has the most circles.",
        "misconceptionId": "G4-KEY:d9-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d9-A",
        "description": "Chose Friday has the fewest symbols",
        "rootCause": "Pictogram Key Not Used — Took the first row on the list as the shortest and never counted the symbols in the other rows.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-WRONGOP:d9-C",
        "description": "Chose Sunday has the fewest symbols",
        "rootCause": "Wrong Operation Substituted — Read the row that comes before the last row instead of the last row itself, so the Sunday row was counted in place of the Monday row.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-KEY:d9-D",
        "description": "Chose Saturday has the fewest symbols",
        "rootCause": "Pictogram Key Not Used — Looked for the longest row instead of the shortest one, and the Saturday row has the most circles.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "tier": "T",
    "question": "A teacher records the spelling test marks of \\(60\\) children. The table shows \\(5\\) marks \\(12\\) children, \\(6\\) marks \\(15\\) children, \\(7\\) marks \\(20\\) children, \\(8\\) marks \\(9\\) children and \\(9\\) marks \\(4\\) children. Which sentence do the data support?",
    "options": [
      {
        "text": "More children scored \\(7\\) marks than any other mark",
        "correct": true,
        "feedback": "Correct. The row for \\(7\\) marks has \\(20\\) children, which is more than \\(12\\), \\(15\\), \\(9\\) or \\(4\\), so more children scored \\(7\\) marks than any other mark."
      },
      {
        "text": "More than half of the children scored \\(7\\) marks",
        "correct": false,
        "feedback": "Chose \"More than half of the children scored \\(7\\) marks\". Saw that \\(7\\) marks is the mode and read that as a majority. Half of \\(60\\) is \\(30\\), and only \\(20\\) children scored \\(7\\) marks.",
        "misconceptionId": "G4-MODE:d10-B"
      },
      {
        "text": "Children in every school in India score \\(7\\) marks most often",
        "correct": false,
        "feedback": "Chose \"Children in every school in India score \\(7\\) marks most often\". Stretched the marks of these \\(60\\) children to every school in the country. The table says nothing about other schools.",
        "misconceptionId": "G4-OTHER:d10-C"
      },
      {
        "text": "The mode is \\(5\\) marks, because it is the first mark in the table",
        "correct": false,
        "feedback": "Chose \"The mode is \\(5\\) marks, because it is the first mark in the table\". Took the first mark in the table as the mode. Only \\(12\\) children scored \\(5\\) marks, and \\(20\\) scored \\(7\\) marks.",
        "misconceptionId": "G4-MODE:d10-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d10-B",
        "description": "Chose More than half of the children scored \\(7\\) marks",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Saw that \\(7\\) marks is the mode and read that as a majority.",
        "remediation": "Half of \\(60\\) is \\(30\\), and only \\(20\\) children scored \\(7\\) marks."
      },
      {
        "misconceptionId": "G4-OTHER:d10-C",
        "description": "Chose Children in every school in India score \\(7\\) marks most often",
        "rootCause": "Not Yet Grouped (Grade 4) — Stretched the marks of these \\(60\\) children to every school in the country.",
        "remediation": "The table says nothing about other schools."
      },
      {
        "misconceptionId": "G4-MODE:d10-D",
        "description": "Chose The mode is \\(5\\) marks, because it is the first mark in the table",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because it is the first mark in the table\".",
        "remediation": "Took the first mark in the table as the mode. Only \\(12\\) children scored \\(5\\) marks, and \\(20\\) scored \\(7\\) marks."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "tier": "C",
    "question": "The bar chart shown gives the runs scored by four batters in a final. Ishaan scored \\(85\\) runs in the same final. How many more runs did Ishaan score than Diya?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 241 246\" width=\"241\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Runs in the final”, showing runs for Diya, Tara, Kavya and Rohan; one square is 10 runs and the axis is numbered every 10 from 0 to 80; values: Tara 40, Kavya 30, Rohan 55; the bar for Diya is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Runs in the final”, showing runs for Diya, Tara, Kavya and Rohan; one square is 10 runs and the axis is numbered every 10 from 0 to 80; values: Tara 40, Kavya 30, Rohan 55; the bar for Diya is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"241\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"120.32\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs in the final</text>\n<line class=\"grid\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"79.2\" y1=\"44\" x2=\"79.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"99.2\" y1=\"44\" x2=\"99.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"119.2\" y1=\"44\" x2=\"119.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"139.2\" y1=\"44\" x2=\"139.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"159.2\" y1=\"44\" x2=\"159.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"179.2\" y1=\"44\" x2=\"179.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"199.2\" y1=\"44\" x2=\"199.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"219.2\" y1=\"44\" x2=\"219.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"59.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"79.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"99.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"119.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"139.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"159.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"179.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"199.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">70</text>\n<text class=\"tick\" x=\"219.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">80</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Diya\" fill=\"#1f2937\">Diya</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Tara\" fill=\"#1f2937\">Tara</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Kavya\" fill=\"#1f2937\">Kavya</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Rohan\" fill=\"#1f2937\">Rohan</text>\n<rect class=\"bar\" data-cat=\"Diya\" x=\"59.2\" y=\"51\" width=\"130\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tara\" x=\"59.2\" y=\"89\" width=\"80\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kavya\" x=\"59.2\" y=\"127\" width=\"60\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Rohan\" x=\"59.2\" y=\"165\" width=\"110\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"59.2\" y1=\"196\" x2=\"219.2\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"139.2\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(25\\) runs",
        "correct": false,
        "feedback": "Chose \\(25\\) runs. Read the Diya bar, which ends half way between two lines, as the lower line, \\(60\\), and worked out \\(85 − 60\\).",
        "misconceptionId": "G4-BARHEIGHT:d11-A"
      },
      {
        "text": "\\(150\\) runs",
        "correct": false,
        "feedback": "Chose \\(150\\) runs. Added the \\(85\\) runs of Ishaan to the \\(65\\) runs of Diya instead of finding how many more Ishaan scored.",
        "misconceptionId": "G4-JOINTAKE:d11-B"
      },
      {
        "text": "\\(15\\) runs",
        "correct": false,
        "feedback": "Chose \\(15\\) runs. Read the Diya bar, which ends half way between two lines, as the higher line, \\(70\\), and worked out \\(85 − 70\\).",
        "misconceptionId": "G4-BARHEIGHT:d11-C"
      },
      {
        "text": "\\(20\\) runs",
        "correct": true,
        "feedback": "Correct. The Diya bar ends half way between \\(60\\) and \\(70\\), which is \\(65\\), and \\(85 − 65 = 20\\) runs."
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d11-A",
        "description": "Chose \\(25\\) runs",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Diya bar, which ends half way between two lines, as the lower line, \\(60\\), and worked out \\(85 − 60\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d11-B",
        "description": "Chose \\(150\\) runs",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the \\(85\\) runs of Ishaan to the \\(65\\) runs of Diya instead of finding how many more Ishaan scored.",
        "remediation": "Ask whether the amount gets bigger or smaller in the story: \"left\", \"used\" and \"cut off\" take away; \"more\" and \"altogether\" add."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d11-C",
        "description": "Chose \\(15\\) runs",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Diya bar, which ends half way between two lines, as the higher line, \\(70\\), and worked out \\(85 − 70\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "tier": "H",
    "question": "Kavya has a bag with \\(14\\) red counters, \\(9\\) blue counters and \\(6\\) yellow counters. She wants picking a red counter to be certain, so she takes out every counter that is not red. Then she puts \\(10\\) more red counters into the bag. How many counters are in the bag now?",
    "options": [
      {
        "text": "\\(29\\) counters",
        "correct": false,
        "feedback": "Chose \\(29\\) counters. Gave the number of counters at the start, \\(14 + 9 + 6\\), and left out the counters taken out and the ones put in. The bag has changed twice.",
        "misconceptionId": "G4-INCOMPLETE:d12-A"
      },
      {
        "text": "\\(39\\) counters",
        "correct": false,
        "feedback": "Chose \\(39\\) counters. Added the \\(10\\) new red counters to all \\(29\\) counters and never took the blue and yellow counters out. The blue and yellow counters were taken out first.",
        "misconceptionId": "G4-STOPPED:d12-B"
      },
      {
        "text": "\\(24\\) counters",
        "correct": true,
        "feedback": "Correct. Taking out the \\(9\\) blue and \\(6\\) yellow counters leaves \\(14\\) red counters, and \\(14 + 10 = 24\\) counters."
      },
      {
        "text": "\\(10\\) counters",
        "correct": false,
        "feedback": "Chose \\(10\\) counters. Counted only the red counters that were put in. The \\(14\\) red counters that stayed in the bag are still there.",
        "misconceptionId": "G4-INCOMPLETE:d12-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.) (fw: in Chapter 12 several steps are combined in one problem.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d12-A",
        "description": "Chose \\(29\\) counters",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the number of counters at the start, \\(14 + 9 + 6\\), and left out the counters taken out and the ones put in.",
        "remediation": "The bag has changed twice."
      },
      {
        "misconceptionId": "G4-STOPPED:d12-B",
        "description": "Chose \\(39\\) counters",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added the \\(10\\) new red counters to all \\(29\\) counters and never took the blue and yellow counters out.",
        "remediation": "The blue and yellow counters were taken out first."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d12-D",
        "description": "Chose \\(10\\) counters",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only the red counters that were put in.",
        "remediation": "The \\(14\\) red counters that stayed in the bag are still there."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "tier": "H",
    "question": "The books returned to a library in a day are shown as a table in words: story books \\(14\\), comics \\(11\\), and poem books given as a tally of \\(5\\) groups of five marks and then \\(3\\) more marks. How many books were returned in all?",
    "options": [
      {
        "text": "\\(33\\) books",
        "correct": false,
        "feedback": "Chose \\(33\\) books. Read the tally as \\(5 + 3 = 8\\) poem books, counting each group as one mark, and added \\(14 + 11 + 8\\).",
        "misconceptionId": "G4-TALLY:d13-A"
      },
      {
        "text": "\\(78\\) books",
        "correct": false,
        "feedback": "Chose \\(78\\) books. Read the tally as the number \\(53\\) by putting the \\(5\\) groups and the \\(3\\) marks side by side, and added \\(14 + 11 + 53\\).",
        "misconceptionId": "G4-TALLY:d13-B"
      },
      {
        "text": "\\(53\\) books",
        "correct": true,
        "feedback": "Correct. The tally is \\(5 × 5 = 25\\) and \\(3\\) more, which is \\(28\\) poem books, and \\(14 + 11 + 28 = 53\\) books."
      },
      {
        "text": "\\(48\\) books",
        "correct": false,
        "feedback": "Chose \\(48\\) books. Counted each group of five marks as \\(4\\) marks, so the tally gave \\(23\\) poem books, and added \\(14 + 11 + 23\\).",
        "misconceptionId": "G4-TALLY:d13-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:d13-A",
        "description": "Chose \\(33\\) books",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Read the tally as \\(5 + 3 = 8\\) poem books, counting each group as one mark, and added \\(14 + 11 + 8\\).",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:d13-B",
        "description": "Chose \\(78\\) books",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Read the tally as the number \\(53\\) by putting the \\(5\\) groups and the \\(3\\) marks side by side, and added \\(14 + 11 + 53\\).",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:d13-D",
        "description": "Chose \\(48\\) books",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted each group of five marks as \\(4\\) marks, so the tally gave \\(23\\) poem books, and added \\(14 + 11 + 23\\).",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "tier": "T",
    "question": "The line graph shown gives the water left in a tank at the end of each day. The line is level between the end of day \\(1\\) and the end of day \\(2\\). How many litres of water were left at the end of day \\(2\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 261 344\" width=\"261\" height=\"344\" role=\"img\" aria-label=\"A rain barrel graph drawn on a coordinate grid with d from 0 to 5 and W from 0 to 90; one square across is 1 day and one square up is 10 litres; a graph is drawn in straight sections through (0, 80), the point at d = 1, the point at d = 2, (3, 40), (4, 40), (5, 20); the W values at d = 1 and 2 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A rain barrel graph drawn on a coordinate grid with d from 0 to 5 and W from 0 to 90; one square across is 1 day and one square up is 10 litres; a graph is drawn in straight sections through (0, 80), the point at d = 1, the point at d = 2, (3, 40), (4, 40), (5, 20); the W values at d = 1 and 2 are to be read from the graph.</title>\n<text class=\"caption\" x=\"130.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">rain barrel graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"310\" x2=\"186\" y2=\"310\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,310 183,305 183,315\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"320\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"330\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">W (litres)</text>\n<text class=\"xt\" x=\"62\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"origin\" x=\"29\" y=\"325\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,86 62,142 90,142 118,198 146,198 174,254\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"86\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"198\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"198\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"254\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(60\\) litres",
        "correct": true,
        "feedback": "Correct. The level part is \\(6\\) squares up and one square up is \\(10\\) litres, so \\(6 × 10 = 60\\) litres."
      },
      {
        "text": "\\(6\\) litres",
        "correct": false,
        "feedback": "Chose \\(6\\) litres. Counted the \\(6\\) squares up to the level corner and gave that number, forgetting that one square up is \\(10\\) litres. Six squares of \\(10\\) litres each are \\(60\\) litres.",
        "misconceptionId": "G4-LINEGRAPH:d14-B"
      },
      {
        "text": "\\(50\\) litres",
        "correct": false,
        "feedback": "Chose \\(50\\) litres. Read the line one grid line lower than the corner, at \\(5\\) squares, and counted \\(5 × 10\\). The level corner is \\(6\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:d14-C"
      },
      {
        "text": "\\(0\\) litres",
        "correct": false,
        "feedback": "Chose \\(0\\) litres. Read the level part of the line as no water, but a level line shows that the water stayed the same, at the height of the line. That height is \\(6\\) squares, so \\(6 × 10 = 60\\) litres.",
        "misconceptionId": "G4-LINEGRAPH:d14-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d14-B",
        "description": "Chose \\(6\\) litres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Counted the \\(6\\) squares up to the level corner and gave that number, forgetting that one square up is \\(10\\) litres.",
        "remediation": "Six squares of \\(10\\) litres each are \\(60\\) litres."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d14-C",
        "description": "Chose \\(50\\) litres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the line one grid line lower than the corner, at \\(5\\) squares, and counted \\(5 × 10\\).",
        "remediation": "The level corner is \\(6\\) squares up."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d14-D",
        "description": "Chose \\(0\\) litres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the level part of the line as no water, but a level line shows that the water stayed the same, at the height of the line.",
        "remediation": "That height is \\(6\\) squares, so \\(6 × 10 = 60\\) litres."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "tier": "C",
    "question": "In Meera's pictogram one circle stands for \\(10\\) children, and the bus row has \\(5\\) circles and a half circle. Another pictogram has the same row of circles, but there one circle stands for \\(20\\) children. How many children does the row stand for in the other pictogram?",
    "options": [
      {
        "text": "\\(55\\) children",
        "correct": false,
        "feedback": "Chose \\(55\\) children. Kept the old key of \\(10\\) and found \\(5 × 10 + 5\\), so the change to \\(20\\) children for a circle was ignored.",
        "misconceptionId": "G4-KEY:d15-A"
      },
      {
        "text": "\\(120\\) children",
        "correct": false,
        "feedback": "Chose \\(120\\) children. Counted the half circle as a whole circle, so \\(6\\) circles were multiplied by \\(20\\).",
        "misconceptionId": "G4-KEY:d15-B"
      },
      {
        "text": "\\(100\\) children",
        "correct": false,
        "feedback": "Chose \\(100\\) children. Multiplied the \\(5\\) whole circles by \\(20\\) and left out the half circle.",
        "misconceptionId": "G4-KEY:d15-C"
      },
      {
        "text": "\\(110\\) children",
        "correct": true,
        "feedback": "Correct. A circle now stands for \\(20\\) children and a half circle for \\(10\\) children, so \\(5 × 20 + 10 = 110\\) children."
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d15-A",
        "description": "Chose \\(55\\) children",
        "rootCause": "Pictogram Key Not Used — Kept the old key of \\(10\\) and found \\(5 × 10 + 5\\), so the change to \\(20\\) children for a circle was ignored.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d15-B",
        "description": "Chose \\(120\\) children",
        "rootCause": "Pictogram Key Not Used — Counted the half circle as a whole circle, so \\(6\\) circles were multiplied by \\(20\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d15-C",
        "description": "Chose \\(100\\) children",
        "rootCause": "Pictogram Key Not Used — Multiplied the \\(5\\) whole circles by \\(20\\) and left out the half circle.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "tier": "S",
    "question": "Dev asks the children which sport they like best. Seven children choose chess, \\(12\\) choose football and \\(8\\) choose cricket. How many votes did the mode get?",
    "options": [
      {
        "text": "\\(7\\) votes",
        "correct": false,
        "feedback": "Chose \\(7\\) votes. Gave the first number in the sentence without comparing the three sports. Seven is the number for chess, and football has more.",
        "misconceptionId": "G4-INCOMPLETE:d16-A"
      },
      {
        "text": "\\(12\\) votes",
        "correct": true,
        "feedback": "Correct. The biggest of \\(7\\), \\(12\\) and \\(8\\) is \\(12\\), so football is the mode and it got \\(12\\) votes."
      },
      {
        "text": "\\(27\\) votes",
        "correct": false,
        "feedback": "Chose \\(27\\) votes. Added the votes of all three sports, \\(7 + 12 + 8 = 27\\), and gave the total. That is the number of children asked, not the votes of the mode.",
        "misconceptionId": "G4-MODE:d16-C"
      },
      {
        "text": "\\(4\\) votes",
        "correct": false,
        "feedback": "Chose \\(4\\) votes. Took the votes of cricket away from the votes of football and gave the difference. \\(12 − 8 = 4\\) tells how many more, not how many votes the mode got.",
        "misconceptionId": "G4-MODE:d16-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d16-A",
        "description": "Chose \\(7\\) votes",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the first number in the sentence without comparing the three sports.",
        "remediation": "Seven is the number for chess, and football has more."
      },
      {
        "misconceptionId": "G4-MODE:d16-C",
        "description": "Chose \\(27\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Added the votes of all three sports, \\(7 + 12 + 8 = 27\\), and gave the total.",
        "remediation": "That is the number of children asked, not the votes of the mode."
      },
      {
        "misconceptionId": "G4-MODE:d16-D",
        "description": "Chose \\(4\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Took the votes of cricket away from the votes of football and gave the difference.",
        "remediation": "\\(12 − 8 = 4\\) tells how many more, not how many votes the mode got."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "tier": "H",
    "question": "The bar chart shown gives the votes four children got in one class. In another class, Rohan's votes are shown on a second chart where one square stands for \\(10\\) votes, and his bar is \\(5\\) squares tall. How many more votes did Rohan get than Sneha?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 286 276\" width=\"286\" height=\"276\" role=\"img\" aria-label=\"A vertical bar chart titled “Votes on chart P”, showing votes for Sneha, Ananya, Kavya and Dev; one square is 5 votes and the axis is numbered every 5 from 0 to 45; values: Ananya 25, Kavya 35, Dev 15; the bar for Sneha is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Votes on chart P”, showing votes for Sneha, Ananya, Kavya and Dev; one square is 5 votes and the axis is numbered every 5 from 0 to 45; values: Ananya 25, Kavya 35, Dev 15; the bar for Sneha is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"286\" height=\"276\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"142.72\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Votes on chart P</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"271.44\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"271.44\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"271.44\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"271.44\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"271.44\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"271.44\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"271.44\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"271.44\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"271.44\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"271.44\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">votes</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">45</text>\n<text class=\"cat-label\" x=\"66.2\" y=\"260\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Sneha\" fill=\"#1f2937\">Sneha</text>\n<text class=\"cat-label\" x=\"124.84\" y=\"260\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Ananya\" fill=\"#1f2937\">Ananya</text>\n<text class=\"cat-label\" x=\"183.48\" y=\"260\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Kavya\" fill=\"#1f2937\">Kavya</text>\n<text class=\"cat-label\" x=\"242.12\" y=\"260\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Dev\" fill=\"#1f2937\">Dev</text>\n<rect class=\"bar\" data-cat=\"Sneha\" x=\"50.2\" y=\"84\" width=\"32\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Ananya\" x=\"108.84\" y=\"144\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kavya\" x=\"167.48\" y=\"104\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Dev\" x=\"226.12\" y=\"184\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"244\" x2=\"271.44\" y2=\"244\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"244\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(10\\) votes",
        "correct": true,
        "feedback": "Correct. Sneha is \\(8\\) squares of \\(5\\) votes, which is \\(40\\) votes, and Rohan is \\(5\\) squares of \\(10\\) votes, which is \\(50\\) votes, so \\(50 − 40 = 10\\) votes. (fw: in Chapter 12 several steps are combined in one problem.)"
      },
      {
        "text": "\\(15\\) votes",
        "correct": false,
        "feedback": "Chose \\(15\\) votes. Used \\(5\\) votes for every square on both charts, which gives Rohan \\(25\\) votes and Sneha \\(40\\) votes, and worked out \\(40 − 25\\).",
        "misconceptionId": "G4-BARHEIGHT:d17-B"
      },
      {
        "text": "\\(30\\) votes",
        "correct": false,
        "feedback": "Chose \\(30\\) votes. Used \\(10\\) votes for every square on both charts, which gives Sneha \\(80\\) votes and Rohan \\(50\\) votes, and worked out \\(80 − 50\\).",
        "misconceptionId": "G4-BARHEIGHT:d17-C"
      },
      {
        "text": "\\(3\\) votes",
        "correct": false,
        "feedback": "Chose \\(3\\) votes. Took the \\(5\\) squares of the Rohan bar from the \\(8\\) squares of the Sneha bar, forgetting that one square is not the same number of votes on the two charts.",
        "misconceptionId": "G4-BARHEIGHT:d17-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d17-B",
        "description": "Chose \\(15\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Used \\(5\\) votes for every square on both charts, which gives Rohan \\(25\\) votes and Sneha \\(40\\) votes, and worked out \\(40 − 25\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d17-C",
        "description": "Chose \\(30\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Used \\(10\\) votes for every square on both charts, which gives Sneha \\(80\\) votes and Rohan \\(50\\) votes, and worked out \\(80 − 50\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d17-D",
        "description": "Chose \\(3\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Took the \\(5\\) squares of the Rohan bar from the \\(8\\) squares of the Sneha bar, forgetting that one square is not the same number of votes on the two charts.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "tier": "H",
    "question": "A hat holds coloured slips, and the slips were counted. Red slips got \\(3\\) groups of five marks and then \\(3\\) more marks on the tally. Blue slips got \\(2\\) groups of five marks and then \\(3\\) more marks. Green slips got \\(1\\) group of five marks and then \\(4\\) more marks. There are \\(26\\) yellow slips. The teacher takes out every slip of the colours she does not want, so that picking one colour is certain, and she takes out as few slips as she can. How many slips does she take out?",
    "options": [
      {
        "text": "\\(48\\) slips",
        "correct": false,
        "feedback": "Chose \\(48\\) slips. Kept the red slips because red is named first, and took out the blue, green and yellow slips, \\(13 + 9 + 26\\). Keeping the biggest group takes out the fewest slips, and yellow is the biggest.",
        "misconceptionId": "G4-ARITH:d18-A"
      },
      {
        "text": "\\(63\\) slips",
        "correct": false,
        "feedback": "Chose \\(63\\) slips. Read each tally as its digits side by side, \\(33\\), \\(23\\) and \\(14\\), so red looked biggest and was kept. Then the other three groups, \\(23 + 14 + 26\\), were added.",
        "misconceptionId": "G4-TALLY:d18-B"
      },
      {
        "text": "\\(40\\) slips",
        "correct": true,
        "feedback": "Correct. Red is \\(18\\), blue is \\(13\\), green is \\(9\\) and yellow is \\(26\\), so yellow is the biggest group and is kept, and the slips taken out are \\(18 + 13 + 9 = 40\\)."
      },
      {
        "text": "\\(66\\) slips",
        "correct": false,
        "feedback": "Chose \\(66\\) slips. Took out every slip in the hat, \\(18 + 13 + 9 + 26\\). One colour has to stay in the hat, or there is no pick left.",
        "misconceptionId": "G4-ARITH:d18-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.) (fw: in Chapter 12 several steps are combined in one problem.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ARITH:d18-A",
        "description": "Chose \\(48\\) slips",
        "rootCause": "Computation Error — Kept the red slips because red is named first, and took out the blue, green and yellow slips, \\(13 + 9 + 26\\).",
        "remediation": "Keeping the biggest group takes out the fewest slips, and yellow is the biggest."
      },
      {
        "misconceptionId": "G4-TALLY:d18-B",
        "description": "Chose \\(63\\) slips",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Read each tally as its digits side by side, \\(33\\), \\(23\\) and \\(14\\), so red looked biggest and was kept.",
        "remediation": "Then the other three groups, \\(23 + 14 + 26\\), were added."
      },
      {
        "misconceptionId": "G4-ARITH:d18-D",
        "description": "Chose \\(66\\) slips",
        "rootCause": "Computation Error — Took out every slip in the hat, \\(18 + 13 + 9 + 26\\).",
        "remediation": "One colour has to stay in the hat, or there is no pick left."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "tier": "S",
    "question": "Chart P and chart Q show the same votes for one child. On chart P one square stands for \\(5\\) votes, and on chart Q one square stands for \\(10\\) votes. Aarav says the bar for this child is shorter on chart Q. Is Aarav right, and why?",
    "options": [
      {
        "text": "Yes, because chart Q shows fewer votes than chart P",
        "correct": false,
        "feedback": "Chose the first Yes. Decided the data on chart Q were smaller because its bar is shorter. Both charts show the same votes, and only the size of a square is different.",
        "misconceptionId": "G4-BARHEIGHT:d19-A"
      },
      {
        "text": "No, because a bigger scale makes the bars taller",
        "correct": false,
        "feedback": "Chose the second No. Took a bigger scale number as a sign of a taller bar. A bigger scale makes each square worth more, so fewer squares are needed.",
        "misconceptionId": "G4-BARHEIGHT:d19-B"
      },
      {
        "text": "No, because the same votes must make a bar of the same height on every chart",
        "correct": false,
        "feedback": "Chose the first No. Matched the same votes with the same height and ignored the scale. The height depends on how many votes one square stands for.",
        "misconceptionId": "G4-INCOMPLETE:d19-C"
      },
      {
        "text": "Yes, because one square on chart Q stands for more votes, so fewer squares are needed",
        "correct": true,
        "feedback": "Correct. A square on chart Q is worth \\(10\\) votes, so the same votes need only half as many squares as on chart P, and the bar is shorter."
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d19-A",
        "description": "Chose Yes, because chart Q shows fewer votes than chart P",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Decided the data on chart Q were smaller because its bar is shorter.",
        "remediation": "Both charts show the same votes, and only the size of a square is different."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d19-B",
        "description": "Chose No, because a bigger scale makes the bars taller",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Took a bigger scale number as a sign of a taller bar.",
        "remediation": "A bigger scale makes each square worth more, so fewer squares are needed."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d19-C",
        "description": "Chose No, because the same votes must make a bar of the same height on every chart",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Matched the same votes with the same height and ignored the scale.",
        "remediation": "The height depends on how many votes one square stands for."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "tier": "H",
    "question": "On a line graph of the money in Arjun's savings box, one square up is ₹ \\(5\\). The corners for months \\(0\\) to \\(5\\) are \\(14\\), \\(10\\), \\(6\\), \\(12\\), \\(8\\) and \\(3\\) squares up. Arjun put money in only once, and the box went down only when he spent money. How many rupees did he spend altogether?",
    "options": [
      {
        "text": "₹ \\(17\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(17\\). Added the four falls in squares, \\(4 + 4 + 4 + 5 = 17\\), and gave that as rupees, forgetting that one square up is ₹ \\(5\\). Seventeen squares are \\(17 × 5\\) = ₹ \\(85\\).",
        "misconceptionId": "G4-BARHEIGHT:d20-A"
      },
      {
        "text": "₹ \\(85\\)",
        "correct": true,
        "feedback": "Correct. The money fell from \\(14\\) to \\(10\\) to \\(6\\) squares, which is \\(8\\) squares, and from \\(12\\) to \\(8\\) to \\(3\\) squares, which is \\(9\\) squares, so \\(8 + 9 = 17\\) squares and \\(17 × 5\\) = ₹ \\(85\\)."
      },
      {
        "text": "₹ \\(80\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(80\\). Read the last corner one square too high, at \\(4\\) squares, so the falls added to \\(16\\) squares and \\(16 × 5 = 80\\). The last corner is \\(3\\) squares up and the last fall is \\(5\\) squares.",
        "misconceptionId": "G4-LINEGRAPH:d20-C"
      },
      {
        "text": "₹ \\(55\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(55\\). Took the last corner away from the first corner, \\(14 − 3 = 11\\) squares, and multiplied by \\(5\\). That treats the money put in as if it were never put in, so the spending is left short.",
        "misconceptionId": "G4-LINEGRAPH:d20-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.) (fw: in Chapter 12 several steps are combined in one problem.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d20-A",
        "description": "Chose ₹ \\(17\\)",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the four falls in squares, \\(4 + 4 + 4 + 5 = 17\\), and gave that as rupees, forgetting that one square up is ₹ \\(5\\).",
        "remediation": "Seventeen squares are \\(17 × 5\\) = ₹ \\(85\\)."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d20-C",
        "description": "Chose ₹ \\(80\\)",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the last corner one square too high, at \\(4\\) squares, so the falls added to \\(16\\) squares and \\(16 × 5 = 80\\).",
        "remediation": "The last corner is \\(3\\) squares up and the last fall is \\(5\\) squares."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d20-D",
        "description": "Chose ₹ \\(55\\)",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the last corner away from the first corner, \\(14 − 3 = 11\\) squares, and multiplied by \\(5\\).",
        "remediation": "That treats the money put in as if it were never put in, so the spending is left short."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the books read by four children in a reading club. In another club, Zoya's books are shown on a second chart where one square stands for \\(5\\) books, and her bar is \\(12\\) squares tall. How many more books did Tara read than Zoya?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 281 246\" width=\"281\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Books read”, showing books for Tara, Kabir, Diya and Arjun; one square is 20 books and the axis is numbered every 20 from 0 to 140; values: Kabir 120, Diya 80, Arjun 40; the bar for Tara is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Books read”, showing books for Tara, Kabir, Diya and Arjun; one square is 20 books and the axis is numbered every 20 from 0 to 140; values: Kabir 120, Diya 80, Arjun 40; the bar for Tara is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"281\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"140.18\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Books read</text>\n<line class=\"grid\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"87.2\" y1=\"44\" x2=\"87.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"115.2\" y1=\"44\" x2=\"115.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"143.2\" y1=\"44\" x2=\"143.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"171.2\" y1=\"44\" x2=\"171.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"199.2\" y1=\"44\" x2=\"199.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"227.2\" y1=\"44\" x2=\"227.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"255.2\" y1=\"44\" x2=\"255.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"59.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"87.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"115.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"143.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"171.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">80</text>\n<text class=\"tick\" x=\"199.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"227.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">120</text>\n<text class=\"tick\" x=\"255.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">140</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Tara\" fill=\"#1f2937\">Tara</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Kabir\" fill=\"#1f2937\">Kabir</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Diya\" fill=\"#1f2937\">Diya</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Arjun\" fill=\"#1f2937\">Arjun</text>\n<rect class=\"bar\" data-cat=\"Tara\" x=\"59.2\" y=\"51\" width=\"140\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kabir\" x=\"59.2\" y=\"89\" width=\"168\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Diya\" x=\"59.2\" y=\"127\" width=\"112\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Arjun\" x=\"59.2\" y=\"165\" width=\"56\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"59.2\" y1=\"196\" x2=\"255.2\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"157.2\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">books</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(45\\) books",
        "correct": false,
        "feedback": "Chose \\(45\\) books. Read the Zoya bar one square too short, as \\(11\\) squares, which is \\(55\\) books, and worked out \\(100 − 55\\).",
        "misconceptionId": "G4-BARHEIGHT:r1-A"
      },
      {
        "text": "\\(160\\) books",
        "correct": false,
        "feedback": "Chose \\(160\\) books. Added the \\(100\\) books of Tara and the \\(60\\) books of Zoya instead of finding how many more Tara read.",
        "misconceptionId": "G4-WRONGOP:r1-B"
      },
      {
        "text": "\\(40\\) books",
        "correct": true,
        "feedback": "Correct. Tara is \\(5\\) squares of \\(20\\) books, which is \\(100\\) books, and Zoya is \\(12\\) squares of \\(5\\) books, which is \\(60\\) books, so \\(100 − 60 = 40\\) books."
      },
      {
        "text": "\\(7\\) books",
        "correct": false,
        "feedback": "Chose \\(7\\) books. Took the \\(5\\) squares of the Tara bar from the \\(12\\) squares of the Zoya bar, forgetting that one square is not the same number of books on the two charts.",
        "misconceptionId": "G4-BARHEIGHT:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for comparing bars on two charts with different scales by turning each bar into a number first.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:r1-A",
        "description": "Chose \\(45\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Zoya bar one square too short, as \\(11\\) squares, which is \\(55\\) books, and worked out \\(100 − 55\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-WRONGOP:r1-B",
        "description": "Chose \\(160\\) books",
        "rootCause": "Wrong Operation Substituted — Added the \\(100\\) books of Tara and the \\(60\\) books of Zoya instead of finding how many more Tara read.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r1-D",
        "description": "Chose \\(7\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Took the \\(5\\) squares of the Tara bar from the \\(12\\) squares of the Zoya bar, forgetting that one square is not the same number of books on the two charts.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A box on the school bus holds coloured tickets, and the tickets were counted. Pink tickets got \\(2\\) groups of five marks and then \\(4\\) more marks on the tally. Orange tickets got \\(4\\) groups of five marks. White tickets got \\(1\\) group of five marks and then \\(2\\) more marks. There are \\(31\\) green tickets. The conductor takes out every ticket of the colours he does not want, so that picking one colour is certain, and he takes out as few tickets as he can. How many tickets does he take out?",
    "options": [
      {
        "text": "\\(52\\) tickets",
        "correct": false,
        "feedback": "Chose \\(52\\) tickets. Compared only the three tallies and kept orange, the biggest tally, so the \\(31\\) green tickets written as a number were passed over. Green is the biggest group, so \\(14 + 20 + 7\\) is not the smallest number to take out.",
        "misconceptionId": "G4-TALLY:r2-A"
      },
      {
        "text": "\\(31\\) tickets",
        "correct": false,
        "feedback": "Chose \\(31\\) tickets. Gave the number of green tickets that stay in the box in place of the number taken out. The question asks how many tickets leave the box.",
        "misconceptionId": "G4-WRONGQ:r2-B"
      },
      {
        "text": "\\(34\\) tickets",
        "correct": false,
        "feedback": "Chose \\(34\\) tickets. Added the pink and orange tickets, \\(14 + 20\\), and left the white tickets out of the sum. The \\(7\\) white tickets must go as well.",
        "misconceptionId": "G4-OTHER:r2-C"
      },
      {
        "text": "\\(41\\) tickets",
        "correct": true,
        "feedback": "Correct. Pink is \\(14\\), orange is \\(20\\), white is \\(7\\) and green is \\(31\\), so green is the biggest group and is kept, and the tickets taken out are \\(14 + 20 + 7 = 41\\)."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for keeping the biggest colour and adding up the other colours to find how many to take out.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:r2-A",
        "description": "Chose \\(52\\) tickets",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Compared only the three tallies and kept orange, the biggest tally, so the \\(31\\) green tickets written as a number were passed over.",
        "remediation": "Green is the biggest group, so \\(14 + 20 + 7\\) is not the smallest number to take out."
      },
      {
        "misconceptionId": "G4-WRONGQ:r2-B",
        "description": "Chose \\(31\\) tickets",
        "rootCause": "Wrong Value Reported — Gave the number of green tickets that stay in the box in place of the number taken out.",
        "remediation": "The question asks how many tickets leave the box."
      },
      {
        "misconceptionId": "G4-OTHER:r2-C",
        "description": "Chose \\(34\\) tickets",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the pink and orange tickets, \\(14 + 20\\), and left the white tickets out of the sum.",
        "remediation": "The \\(7\\) white tickets must go as well."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "Chart R and chart S show the books read by one child. On chart R one square stands for \\(20\\) books, and on chart S one square stands for \\(5\\) books. Kavya says the bar is taller on chart S. Is Kavya right, and why?",
    "options": [
      {
        "text": "Yes, because one square on chart S stands for fewer books, so more squares are needed",
        "correct": true,
        "feedback": "Correct. A square on chart S is worth only \\(5\\) books, so the same books need four times as many squares as on chart R, and the bar is taller."
      },
      {
        "text": "No, because chart S has the smaller numbers on its axis, so its bar is shorter",
        "correct": false,
        "feedback": "Chose the first No. Read the small numbers printed on the axis of chart S as the height of the bar. The height of a bar is the number of squares it covers, not the numbers on the axis.",
        "misconceptionId": "G4-BARHEIGHT:r3-B"
      },
      {
        "text": "Yes, because chart S has more squares up its axis than chart R",
        "correct": false,
        "feedback": "Chose the second Yes. Counted the squares up the axis of each chart and decided the longer axis gives longer bars. The bar depends on the books each square stands for, not on the axis.",
        "misconceptionId": "G4-BARHEIGHT:r3-C"
      },
      {
        "text": "No, because a bigger scale makes the bars taller, and \\(20\\) is bigger than \\(5\\)",
        "correct": false,
        "feedback": "Chose the second No. Read the bigger scale number as a longer bar. With \\(20\\) for each square instead of \\(5\\), the same value needs fewer squares, so the bar gets shorter.",
        "misconceptionId": "G4-BARHEIGHT:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding how the height of a bar changes when the scale changes.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:r3-B",
        "description": "Chose No, because chart S has the smaller numbers on its axis, so its bar is shorter",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the small numbers printed on the axis of chart S as the height of the bar.",
        "remediation": "The height of a bar is the number of squares it covers, not the numbers on the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r3-C",
        "description": "Chose Yes, because chart S has more squares up its axis than chart R",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Counted the squares up the axis of each chart and decided the longer axis gives longer bars.",
        "remediation": "The bar depends on the books each square stands for, not on the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r3-D",
        "description": "Chose No, because a bigger scale makes the bars taller, and \\(20\\) is bigger than \\(5\\)",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the bigger scale number as a longer bar.",
        "remediation": "With \\(20\\) for each square instead of \\(5\\), the same value needs fewer squares, so the bar gets shorter."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "Three friends collected stickers in one month, and the pictogram shown gives what each friend collected. How many fewer stickers did Vihaan collect than Ananya?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 385 204\" width=\"385\" height=\"204\" role=\"img\" aria-label=\"A pictogram titled “Stickers collected in a month”, with rows for Ananya, Vihaan and Meera; key: one circle stands for 2 stickers; Meera 4 and a half circles (9 stickers); the rows for Ananya and Vihaan show their circles, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Stickers collected in a month”, with rows for Ananya, Vihaan and Meera; key: one circle stands for 2 stickers; Meera 4 and a half circles (9 stickers); the rows for Ananya and Vihaan show their circles, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"385\" height=\"204\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"192.18\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Stickers collected in a month</text>\n<text class=\"cat-label\" x=\"62.36\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Ananya\" fill=\"#1f2937\">Ananya</text>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"88.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"118.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"148.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"178.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"208.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"238.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"268.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"298.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"328.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ananya\" cx=\"358.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"370.36\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Vihaan\" fill=\"#1f2937\">Vihaan</text>\n<circle class=\"sym\" data-cat=\"Vihaan\" cx=\"88.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Vihaan\" cx=\"118.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Vihaan\" cx=\"148.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Vihaan\" cx=\"178.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Vihaan\" cx=\"208.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Vihaan\" cx=\"238.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Vihaan\" d=\"M 268.36 86 A 12 12 0 0 0 268.36 110 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"370.36\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Meera\" fill=\"#1f2937\">Meera</text>\n<circle class=\"sym\" data-cat=\"Meera\" cx=\"88.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Meera\" cx=\"118.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Meera\" cx=\"148.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Meera\" cx=\"178.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Meera\" d=\"M 208.36 122 A 12 12 0 0 0 208.36 146 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"370.36\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"176\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"180.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 2 stickers</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) stickers",
        "correct": false,
        "feedback": "Chose \\(6\\) stickers. Counted the half circle in the Vihaan row as a whole circle, so Vihaan was given \\(14\\) stickers and \\(20 − 14\\) was worked out.",
        "misconceptionId": "G4-KEY:r4-A"
      },
      {
        "text": "\\(7\\) stickers",
        "correct": true,
        "feedback": "Correct. The Ananya row has \\(10\\) circles, \\(20\\) stickers, and the Vihaan row has \\(6\\) circles and a half circle, \\(13\\) stickers, so \\(20 − 13 = 7\\) stickers."
      },
      {
        "text": "\\(11\\) stickers",
        "correct": false,
        "feedback": "Chose \\(11\\) stickers. Took the Meera row, \\(9\\) stickers, away from the Ananya row instead of the Vihaan row, so \\(20 − 9\\) was worked out.",
        "misconceptionId": "G4-WRONGOP:r4-C"
      },
      {
        "text": "\\(3\\) stickers",
        "correct": false,
        "feedback": "Chose \\(3\\) stickers. Counted the half circle as a whole circle and took \\(7\\) circles away from \\(10\\) circles without using the key.",
        "misconceptionId": "G4-KEY:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many fewer one pictogram row has than another when the smaller row ends in a half symbol.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:r4-A",
        "description": "Chose \\(6\\) stickers",
        "rootCause": "Pictogram Key Not Used — Counted the half circle in the Vihaan row as a whole circle, so Vihaan was given \\(14\\) stickers and \\(20 − 14\\) was worked out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-WRONGOP:r4-C",
        "description": "Chose \\(11\\) stickers",
        "rootCause": "Wrong Operation Substituted — Took the Meera row, \\(9\\) stickers, away from the Ananya row instead of the Vihaan row, so \\(20 − 9\\) was worked out.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-KEY:r4-D",
        "description": "Chose \\(3\\) stickers",
        "rootCause": "Pictogram Key Not Used — Counted the half circle as a whole circle and took \\(7\\) circles away from \\(10\\) circles without using the key.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "The bar chart shown gives the favourite colour of the children in a school. Only one sentence about the colours is shown to be true by the data. Which sentence is it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 349 246\" width=\"349\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Favourite colour”, showing votes for red, blue, green and yellow; one square is 5 votes and the axis is numbered every 5 from 0 to 65; values: red 35, green 25, yellow 40; the bar for blue is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Favourite colour”, showing votes for red, blue, green and yellow; one square is 5 votes and the axis is numbered every 5 from 0 to 65; values: red 35, green 25, yellow 40; the bar for blue is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"349\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"174.04\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Favourite colour</text>\n<line class=\"grid\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"86.64\" y1=\"44\" x2=\"86.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"106.64\" y1=\"44\" x2=\"106.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"126.64\" y1=\"44\" x2=\"126.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"146.64\" y1=\"44\" x2=\"146.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"166.64\" y1=\"44\" x2=\"166.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"186.64\" y1=\"44\" x2=\"186.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"206.64\" y1=\"44\" x2=\"206.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"226.64\" y1=\"44\" x2=\"226.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"246.64\" y1=\"44\" x2=\"246.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"266.64\" y1=\"44\" x2=\"266.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"286.64\" y1=\"44\" x2=\"286.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"306.64\" y1=\"44\" x2=\"306.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"326.64\" y1=\"44\" x2=\"326.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"66.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"86.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"106.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"126.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"146.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"166.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"186.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"206.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"226.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"246.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"266.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"286.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">55</text>\n<text class=\"tick\" x=\"306.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"326.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">65</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"yellow\" fill=\"#1f2937\">yellow</text>\n<rect class=\"bar\" data-cat=\"red\" x=\"66.64\" y=\"51\" width=\"140\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" x=\"66.64\" y=\"89\" width=\"240\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"green\" x=\"66.64\" y=\"127\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"yellow\" x=\"66.64\" y=\"165\" width=\"160\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"66.64\" y1=\"196\" x2=\"326.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"196.64\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">votes</text>\n</svg></div>",
    "options": [
      {
        "text": "Blue was chosen by \\(4\\) more children than yellow",
        "correct": false,
        "feedback": "Chose \"Blue was chosen by \\(4\\) more children than yellow\". Counted the squares of the two bars, \\(12\\) and \\(8\\), and forgot that each square is \\(5\\) votes. \\(12 − 8 = 4\\) squares is \\(4 × 5 = 20\\) votes.",
        "misconceptionId": "G4-BARHEIGHT:r5-A"
      },
      {
        "text": "More than half of all the children chose blue",
        "correct": false,
        "feedback": "Chose \"More than half of all the children chose blue\". Took the longest bar as more than half of all the votes without adding them. The total is \\(160\\), half is \\(80\\), and blue has only \\(60\\).",
        "misconceptionId": "G4-MODE:r5-B"
      },
      {
        "text": "Blue was chosen by \\(100\\) more children than yellow",
        "correct": false,
        "feedback": "Chose \"Blue was chosen by \\(100\\) more children than yellow\". Added the votes of blue and yellow instead of finding the difference. \\(60 + 40 = 100\\) tells how many together, not how many more.",
        "misconceptionId": "G4-WRONGOP:r5-C"
      },
      {
        "text": "Blue was chosen by \\(20\\) more children than yellow",
        "correct": true,
        "feedback": "Correct. The blue bar is \\(12\\) squares, so \\(12 × 5 = 60\\) votes, the yellow bar has \\(40\\) votes, and \\(60 − 40 = 20\\) more children chose blue than yellow."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding from a chart how many more votes one bar got than another.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:r5-A",
        "description": "Chose Blue was chosen by \\(4\\) more children than yellow",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Counted the squares of the two bars, \\(12\\) and \\(8\\), and forgot that each square is \\(5\\) votes.",
        "remediation": "\\(12 − 8 = 4\\) squares is \\(4 × 5 = 20\\) votes."
      },
      {
        "misconceptionId": "G4-MODE:r5-B",
        "description": "Chose More than half of all the children chose blue",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Took the longest bar as more than half of all the votes without adding them.",
        "remediation": "The total is \\(160\\), half is \\(80\\), and blue has only \\(60\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:r5-C",
        "description": "Chose Blue was chosen by \\(100\\) more children than yellow",
        "rootCause": "Wrong Operation Substituted — Added the votes of blue and yellow instead of finding the difference.",
        "remediation": "\\(60 + 40 = 100\\) tells how many together, not how many more."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "Pooja kept a tally of the weather on the school days of one month. Sunny days got \\(2\\) groups of five marks and then \\(4\\) more marks. Cloudy days got \\(3\\) groups of five marks and then \\(2\\) more marks. Rainy days got \\(1\\) group of five marks and then \\(3\\) more marks. One of these days is picked without looking at its date. Which kind of day is the most likely to be picked, and why?",
    "options": [
      {
        "text": "Sunny, because every group of five counted as one mark gives sunny \\(6\\) marks, cloudy \\(5\\) marks and rainy \\(4\\) marks",
        "correct": false,
        "feedback": "Chose Sunny, because every group of five counted as one mark gives sunny \\(6\\) marks. Counted each group of five as a single mark, so \\(2 + 4\\), \\(3 + 2\\) and \\(1 + 3\\) were compared. A group of five is worth \\(5\\) days.",
        "misconceptionId": "G4-TALLY:r6-A"
      },
      {
        "text": "Cloudy, because \\(17\\) days is more than the \\(14\\) sunny days or the \\(8\\) rainy days",
        "correct": true,
        "feedback": "Correct. Sunny is \\(2 × 5 + 4 = 14\\), cloudy is \\(3 × 5 + 2 = 17\\) and rainy is \\(1 × 5 + 3 = 8\\), so cloudy has the most days and is the most likely kind."
      },
      {
        "text": "Rainy, because rainy is the last kind of day named in the tally",
        "correct": false,
        "feedback": "Chose Rainy, because rainy is the last named. Used the place of rainy at the end of the tally as the reason for it to be the pick. The order of the words does not change how many rainy days there are.",
        "misconceptionId": "G4-TALLY:r6-C"
      },
      {
        "text": "Sunny, because it has the most single marks, \\(4\\)",
        "correct": false,
        "feedback": "Chose Sunny, because it has the most single marks. Looked only at the loose marks after the groups, \\(4\\), \\(2\\) and \\(3\\), and set the groups aside. Most of the days are in the groups of five.",
        "misconceptionId": "G4-TALLY:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for turning each tally into a number and choosing the colour with the biggest number.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:r6-A",
        "description": "Chose Sunny, because every group of five counted as one mark gives sunny \\(6\\) marks, cloudy \\(5\\) marks and rainy \\(4\\) marks",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Because every group of five counted as one mark gives sunny \\(6\\) marks.",
        "remediation": "Counted each group of five as a single mark, so \\(2 + 4\\), \\(3 + 2\\) and \\(1 + 3\\) were compared. A group of five is worth \\(5\\) days."
      },
      {
        "misconceptionId": "G4-TALLY:r6-C",
        "description": "Chose Rainy, because rainy is the last kind of day named in the tally",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Because rainy is the last named.",
        "remediation": "Used the place of rainy at the end of the tally as the reason for it to be the pick. The order of the words does not change how many rainy days there are."
      },
      {
        "misconceptionId": "G4-TALLY:r6-D",
        "description": "Chose Sunny, because it has the most single marks, \\(4\\)",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Because it has the most single marks.",
        "remediation": "Looked only at the loose marks after the groups, \\(4\\), \\(2\\) and \\(3\\), and set the groups aside. Most of the days are in the groups of five."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "Four batters played in a cricket match, and the pictogram shown gives the runs each batter scored. Which batter scored the fewest runs?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 240\" width=\"390\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Runs scored by four batters in a match”, with rows for Latha, Ravi, Anand and Farah; key: one square stands for 2 runs; Latha 7 squares (14 runs), Ravi 5 squares (10 runs), Farah 4 squares (8 runs); the row for Anand shows its squares, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Runs scored by four batters in a match”, with rows for Latha, Ravi, Anand and Farah; key: one square stands for 2 runs; Latha 7 squares (14 runs), Ravi 5 squares (10 runs), Farah 4 squares (8 runs); the row for Anand shows its squares, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"390\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"194.7\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs scored by four batters in a match</text>\n<text class=\"cat-label\" x=\"105.85\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Latha\" fill=\"#1f2937\">Latha</text>\n<rect class=\"sym\" data-cat=\"Latha\" x=\"119.85\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Latha\" x=\"149.85\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Latha\" x=\"179.85\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Latha\" x=\"209.85\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Latha\" x=\"239.85\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Latha\" x=\"269.85\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Latha\" x=\"299.85\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"65.55\" y1=\"80\" x2=\"323.85\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"105.85\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Ravi\" fill=\"#1f2937\">Ravi</text>\n<rect class=\"sym\" data-cat=\"Ravi\" x=\"119.85\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Ravi\" x=\"149.85\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Ravi\" x=\"179.85\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Ravi\" x=\"209.85\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Ravi\" x=\"239.85\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"65.55\" y1=\"116\" x2=\"323.85\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"105.85\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Anand\" fill=\"#1f2937\">Anand</text>\n<rect class=\"sym\" data-cat=\"Anand\" x=\"119.85\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Anand\" x=\"149.85\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Anand\" x=\"179.85\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"65.55\" y1=\"152\" x2=\"323.85\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"105.85\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Farah\" fill=\"#1f2937\">Farah</text>\n<rect class=\"sym\" data-cat=\"Farah\" x=\"119.85\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Farah\" x=\"149.85\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Farah\" x=\"179.85\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Farah\" x=\"209.85\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"65.55\" y1=\"188\" x2=\"323.85\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"65.55\" y=\"200\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"97.55\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 2 runs</text>\n</svg></div>",
    "options": [
      {
        "text": "Anand has the fewest symbols",
        "correct": true,
        "feedback": "Correct. The Anand row has \\(3\\) squares, fewer than any other row, and every row uses the same key, so Anand scored the fewest runs."
      },
      {
        "text": "Ravi has the fewest symbols",
        "correct": false,
        "feedback": "Chose Ravi. Read the batters' names instead of the rows and picked the shortest name, which is not the shortest row.",
        "misconceptionId": "G4-WRONGOP:r7-B"
      },
      {
        "text": "Latha has the fewest symbols",
        "correct": false,
        "feedback": "Chose Latha. Looked for the longest row instead of the shortest one, and the Latha row has the most squares.",
        "misconceptionId": "G4-BARHEIGHT:r7-C"
      },
      {
        "text": "Farah has the fewest symbols",
        "correct": false,
        "feedback": "Chose Farah. Found a short row and stopped there, and the Farah row with \\(4\\) squares is the second shortest, not the shortest.",
        "misconceptionId": "G4-BARHEIGHT:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the row with the fewest symbols in a pictogram.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r7-B",
        "description": "Chose Ravi has the fewest symbols",
        "rootCause": "Wrong Operation Substituted — Read the batters' names instead of the rows and picked the shortest name, which is not the shortest row.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r7-C",
        "description": "Chose Latha has the fewest symbols",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Looked for the longest row instead of the shortest one, and the Latha row has the most squares.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r7-D",
        "description": "Chose Farah has the fewest symbols",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Found a short row and stopped there, and the Farah row with \\(4\\) squares is the second shortest, not the shortest.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A teacher records the brothers and sisters of \\(40\\) children. The table shows none \\(8\\) children, one \\(14\\) children, two \\(11\\) children, three \\(5\\) children and four \\(2\\) children. Which sentence do the data support?",
    "options": [
      {
        "text": "More than half of the children have one brother or sister",
        "correct": false,
        "feedback": "Chose \"More than half of the children have one brother or sister\". Saw that one is the mode and read that as a majority. Half of \\(40\\) is \\(20\\), and only \\(14\\) children have one brother or sister.",
        "misconceptionId": "G4-MODE:r8-A"
      },
      {
        "text": "The mode is \\(14\\), because \\(14\\) is the biggest number in the table",
        "correct": false,
        "feedback": "Chose \"The mode is \\(14\\), because \\(14\\) is the biggest number in the table\". Gave the biggest number of children as the mode. The mode is the number of brothers and sisters, and \\(14\\) only tells how many children have it.",
        "misconceptionId": "G4-MODE:r8-B"
      },
      {
        "text": "More children have one brother or sister than any other number",
        "correct": true,
        "feedback": "Correct. The row for one brother or sister has \\(14\\) children, which is more than \\(8\\), \\(11\\), \\(5\\) or \\(2\\), so more children have one brother or sister than any other number."
      },
      {
        "text": "The mode is four brothers and sisters, because four is the biggest number of brothers and sisters in the table",
        "correct": false,
        "feedback": "Chose \"The mode is four brothers and sisters, because four is the biggest number of brothers and sisters in the table\". Took the biggest value in the first column as the mode. Only \\(2\\) children have four, which is the fewest.",
        "misconceptionId": "G4-MODE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for checking a claim about the mode against all the rows of the table.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:r8-A",
        "description": "Chose More than half of the children have one brother or sister",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Saw that one is the mode and read that as a majority.",
        "remediation": "Half of \\(40\\) is \\(20\\), and only \\(14\\) children have one brother or sister."
      },
      {
        "misconceptionId": "G4-MODE:r8-B",
        "description": "Chose The mode is \\(14\\), because \\(14\\) is the biggest number in the table",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because \\(14\\) is the biggest number in the table\".",
        "remediation": "Gave the biggest number of children as the mode. The mode is the number of brothers and sisters, and \\(14\\) only tells how many children have it."
      },
      {
        "misconceptionId": "G4-MODE:r8-D",
        "description": "Chose The mode is four brothers and sisters, because four is the biggest number of brothers and sisters in the table",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because four is the biggest number of brothers and sisters in the table\".",
        "remediation": "Took the biggest value in the first column as the mode. Only \\(2\\) children have four, which is the fewest."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "The vehicles at a school gate in a morning are shown as a table in words: cars \\(17\\), autos \\(9\\), and buses given as a tally of \\(4\\) groups of five marks and then \\(4\\) more marks. How many vehicles passed the gate in all?",
    "options": [
      {
        "text": "\\(46\\) vehicles",
        "correct": false,
        "feedback": "Chose \\(46\\) vehicles. Counted each group of five marks as \\(4\\) marks, so the tally gave \\(20\\) buses, and added \\(17 + 9 + 20\\).",
        "misconceptionId": "G4-TALLY:r9-A"
      },
      {
        "text": "\\(50\\) vehicles",
        "correct": true,
        "feedback": "Correct. The tally is \\(4 × 5 = 20\\) and \\(4\\) more, which is \\(24\\) buses, and \\(17 + 9 + 24 = 50\\) vehicles."
      },
      {
        "text": "\\(26\\) vehicles",
        "correct": false,
        "feedback": "Chose \\(26\\) vehicles. Added only the cars and the autos, \\(17 + 9\\), so the buses given as a tally were left out of the total.",
        "misconceptionId": "G4-TALLY:r9-C"
      },
      {
        "text": "\\(66\\) vehicles",
        "correct": false,
        "feedback": "Chose \\(66\\) vehicles. Counted each of the \\(4\\) loose marks as a full group, so \\(8\\) groups gave \\(40\\) buses, and added \\(17 + 9 + 40\\).",
        "misconceptionId": "G4-TALLY:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding a table that holds one category as a tally to find the total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:r9-A",
        "description": "Chose \\(46\\) vehicles",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted each group of five marks as \\(4\\) marks, so the tally gave \\(20\\) buses, and added \\(17 + 9 + 20\\).",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:r9-C",
        "description": "Chose \\(26\\) vehicles",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Added only the cars and the autos, \\(17 + 9\\), so the buses given as a tally were left out of the total.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:r9-D",
        "description": "Chose \\(66\\) vehicles",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted each of the \\(4\\) loose marks as a full group, so \\(8\\) groups gave \\(40\\) buses, and added \\(17 + 9 + 40\\).",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the temperature in a desert town every two hours after sunrise. The line is level between \\(4\\) hours and \\(6\\) hours after sunrise. What was the temperature \\(6\\) hours after sunrise?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 372\" width=\"410\" height=\"372\" role=\"img\" aria-label=\"A noon heat graph drawn on a coordinate grid with t from 0 to 10 and T from 0 to 50; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 20), (2, 30), the point at t = 4, the point at t = 6, (8, 30), (10, 15); the T values at t = 4 and 6 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A noon heat graph drawn on a coordinate grid with t from 0 to 10 and T from 0 to 50; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 20), (2, 30), the point at t = 4, the point at t = 6, (8, 30), (10, 15); the T values at t = 4 and 6 are to be read from the graph.</title>\n<text class=\"caption\" x=\"205.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">noon heat graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"338\" x2=\"326\" y2=\"338\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,338 323,333 323,343\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"348\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"358\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (degrees)</text>\n<text class=\"xt\" x=\"62\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"origin\" x=\"29\" y=\"353\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,226 90,170 146,86 202,86 258,170 314,254\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"226\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"86\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"86\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"254\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(15\\) degrees",
        "correct": false,
        "feedback": "Chose \\(15\\) degrees. Read the last corner of the line, at \\(10\\) hours, instead of the corner at \\(6\\) hours. That corner is \\(3\\) squares up, and \\(3 × 5 = 15\\).",
        "misconceptionId": "G4-LINEGRAPH:r10-A"
      },
      {
        "text": "\\(50\\) degrees",
        "correct": false,
        "feedback": "Chose \\(50\\) degrees. Read the line one grid line higher than the corner, at \\(10\\) squares, and counted \\(10 × 5\\). The level corner is only \\(9\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:r10-B"
      },
      {
        "text": "\\(45\\) degrees",
        "correct": true,
        "feedback": "Correct. The level part is \\(9\\) squares up and one square up is \\(5\\) degrees, so \\(9 × 5 = 45\\) degrees."
      },
      {
        "text": "\\(30\\) degrees",
        "correct": false,
        "feedback": "Chose \\(30\\) degrees. Read the corner at \\(8\\) hours, which is the first corner after the level part, instead of the corner at \\(6\\) hours. That corner is \\(6\\) squares up, and \\(6 × 5 = 30\\).",
        "misconceptionId": "G4-LINEGRAPH:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the height of a level part of a line graph.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:r10-A",
        "description": "Chose \\(15\\) degrees",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the last corner of the line, at \\(10\\) hours, instead of the corner at \\(6\\) hours.",
        "remediation": "That corner is \\(3\\) squares up, and \\(3 × 5 = 15\\)."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r10-B",
        "description": "Chose \\(50\\) degrees",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the line one grid line higher than the corner, at \\(10\\) squares, and counted \\(10 × 5\\).",
        "remediation": "The level corner is only \\(9\\) squares up."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r10-D",
        "description": "Chose \\(30\\) degrees",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the corner at \\(8\\) hours, which is the first corner after the level part, instead of the corner at \\(6\\) hours.",
        "remediation": "That corner is \\(6\\) squares up, and \\(6 × 5 = 30\\)."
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
  title: "Handling Data — Speed & Strategy",
  subtitle: "Grade 4 · Level 4 · Speed & Strategy · Olympiad Simulation",
  description: "A 30-minute timed diagnostic mixing Speed, Core, Hard and Trap items across every handling data cluster.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> The first 16 diagnostic questions are timed: you have 30 minutes for them. Some are quick; others take two or three steps, so plan your time. Some look routine but hide a common pitfall: read each question carefully before you answer. The last 4 diagnostic questions are challenge questions and are not timed. The re-check questions after the diagnostic are not timed either. If a question is eating your time, make your best choice and move on. Many questions show a chart, a pictogram or a graph to read, and the rest are described in words. In a picture a number is not always written: read it from the scale or the key. Every number in these questions is a whole number.</p><p>You will meet all six topics, mixed together. The clock starts when you continue, and it stops after question 16.</p>",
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
