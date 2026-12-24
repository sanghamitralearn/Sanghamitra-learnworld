// Handling Data — Grade 4, Level 3 (Synthesis).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch11-level-3.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch11HandlingDataL3.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-11-handling-data";
const CHAPTER_NAME = "Handling Data";
const LEVEL = 3;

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
    "question": "Rohan asks the \\(38\\) children of his class which fruit they like best. The table in words shows mango \\(15\\), banana \\(9\\) and apple \\(8\\), and all the other children chose guava. How many children chose guava?",
    "options": [
      {
        "text": "\\(14\\) children",
        "correct": false,
        "feedback": "Chose \\(14\\) children. Added mango and banana to get \\(24\\) and subtracted that from \\(38\\), so the apple count of \\(8\\) was not taken away.",
        "misconceptionId": "G4-OTHER:w1-A"
      },
      {
        "text": "\\(23\\) children",
        "correct": false,
        "feedback": "Chose \\(23\\) children. Subtracted only the mango count from \\(38\\), so the banana and apple counts were not taken away.",
        "misconceptionId": "G4-INCOMPLETE:w1-B"
      },
      {
        "text": "\\(6\\) children",
        "correct": true,
        "feedback": "Correct. Mango, banana and apple make \\(15 + 9 + 8 = 32\\), and \\(38 − 32 = 6\\) children chose guava."
      },
      {
        "text": "\\(32\\) children",
        "correct": false,
        "feedback": "Chose \\(32\\) children. Added the three counts shown and gave that sum as the answer, so the subtraction from \\(38\\) was not made.",
        "misconceptionId": "G4-OTHER:w1-D"
      }
    ],
    "retryHint": "Add the counts that are shown first, and then find what is left of the number of children asked.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:w1-A",
        "description": "Chose \\(14\\) children",
        "rootCause": "Not Yet Grouped (Grade 4) — Added mango and banana to get \\(24\\) and subtracted that from \\(38\\), so the apple count of \\(8\\) was not taken away.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w1-B",
        "description": "Chose \\(23\\) children",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted only the mango count from \\(38\\), so the banana and apple counts were not taken away.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OTHER:w1-D",
        "description": "Chose \\(32\\) children",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the three counts shown and gave that sum as the answer, so the subtraction from \\(38\\) was not made.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "At a hill station, the corner on a line graph for \\(8\\) in the morning is at \\(18\\) degrees and the corner for \\(2\\) in the afternoon is at \\(27\\) degrees. How many degrees did the temperature rise between the two times?",
    "options": [
      {
        "text": "\\(11\\) degrees",
        "correct": false,
        "feedback": "Chose \\(11\\) degrees. Subtracted the smaller digit from the larger digit in each place, \\(8 − 7 = 1\\) and \\(2 − 1 = 1\\), instead of regrouping a ten. The rise is \\(27 − 18 = 9\\) degrees.",
        "misconceptionId": "G4-WRONGOP:w2-A"
      },
      {
        "text": "\\(45\\) degrees",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Added \\(18\\) and \\(27\\) instead of finding how much the temperature rose. The rise is the difference, \\(27 − 18 = 9\\) degrees.",
        "misconceptionId": "G4-WRONGOP:w2-B"
      },
      {
        "text": "\\(27\\) degrees",
        "correct": false,
        "feedback": "Chose \\(27\\) degrees. Gave the later reading and did not take the earlier reading away from it. The rise is \\(27 − 18 = 9\\) degrees.",
        "misconceptionId": "G4-STOPPED:w2-C"
      },
      {
        "text": "\\(9\\) degrees",
        "correct": true,
        "feedback": "Correct. The rise is the later reading take away the earlier reading, \\(27 − 18 = 9\\) degrees."
      }
    ],
    "retryHint": "A rise is the later reading take away the earlier reading, so regroup a ten in the ones place if you need to.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:w2-A",
        "description": "Chose \\(11\\) degrees",
        "rootCause": "Wrong Operation Substituted — Subtracted the smaller digit from the larger digit in each place, \\(8 − 7 = 1\\) and \\(2 − 1 = 1\\), instead of regrouping a ten.",
        "remediation": "The rise is \\(27 − 18 = 9\\) degrees."
      },
      {
        "misconceptionId": "G4-WRONGOP:w2-B",
        "description": "Chose \\(45\\) degrees",
        "rootCause": "Wrong Operation Substituted — Added \\(18\\) and \\(27\\) instead of finding how much the temperature rose.",
        "remediation": "The rise is the difference, \\(27 − 18 = 9\\) degrees."
      },
      {
        "misconceptionId": "G4-STOPPED:w2-C",
        "description": "Chose \\(27\\) degrees",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Gave the later reading and did not take the earlier reading away from it.",
        "remediation": "The rise is \\(27 − 18 = 9\\) degrees."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "In a pictogram a row of \\(8\\) circles stands for \\(40\\) books. What does one circle stand for?",
    "options": [
      {
        "text": "\\(5\\) books",
        "correct": true,
        "feedback": "Correct. The \\(40\\) books are shared among \\(8\\) circles, so one circle stands for \\(40 ÷ 8 = 5\\) books, because \\(8 × 5 = 40\\)."
      },
      {
        "text": "\\(8\\) books",
        "correct": false,
        "feedback": "Chose \\(8\\) books. Gave the number of circles as the answer and never shared the \\(40\\) books among them.",
        "misconceptionId": "G4-KEY:w3-B"
      },
      {
        "text": "\\(32\\) books",
        "correct": false,
        "feedback": "Chose \\(32\\) books. Took the \\(8\\) circles away from the \\(40\\) books, \\(40 − 8\\), when the books have to be shared among the circles.",
        "misconceptionId": "G4-KEY:w3-C"
      },
      {
        "text": "\\(48\\) books",
        "correct": false,
        "feedback": "Chose \\(48\\) books. Added the \\(8\\) circles to the \\(40\\) books, \\(40 + 8\\), when the books have to be shared among the circles.",
        "misconceptionId": "G4-KEY:w3-D"
      }
    ],
    "retryHint": "Ask which number times \\(8\\) gives \\(40\\).",
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:w3-B",
        "description": "Chose \\(8\\) books",
        "rootCause": "Pictogram Key Not Used — Gave the number of circles as the answer and never shared the \\(40\\) books among them.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w3-C",
        "description": "Chose \\(32\\) books",
        "rootCause": "Pictogram Key Not Used — Took the \\(8\\) circles away from the \\(40\\) books, \\(40 − 8\\), when the books have to be shared among the circles.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w3-D",
        "description": "Chose \\(48\\) books",
        "rootCause": "Pictogram Key Not Used — Added the \\(8\\) circles to the \\(40\\) books, \\(40 + 8\\), when the books have to be shared among the circles.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A table shows the number of brothers and sisters of \\(33\\) children: none \\(6\\) children, one \\(14\\) children, two \\(9\\) children and three \\(4\\) children. How many more children had the mode than the fewest?",
    "options": [
      {
        "text": "\\(5\\) children",
        "correct": false,
        "feedback": "Chose \\(5\\) children. Took the children for two brothers and sisters, \\(9\\), away from the mode instead of the fewest. \\(14 − 9 = 5\\), and \\(9\\) is not the fewest.",
        "misconceptionId": "G4-MODE:w4-A"
      },
      {
        "text": "\\(10\\) children",
        "correct": true,
        "feedback": "Correct. The mode is one brother or sister with \\(14\\) children, the fewest is three with \\(4\\) children, and \\(14 − 4 = 10\\) children."
      },
      {
        "text": "\\(18\\) children",
        "correct": false,
        "feedback": "Chose \\(18\\) children. Added the children of the mode and of the fewest instead of finding how many more. \\(14 + 4 = 18\\) is a total, not a difference.",
        "misconceptionId": "G4-MODE:w4-C"
      },
      {
        "text": "\\(14\\) children",
        "correct": false,
        "feedback": "Chose \\(14\\) children. Gave the number of children for the mode and did not take away the number for the fewest. The question asks how many more, which needs a subtraction.",
        "misconceptionId": "G4-MODE:w4-D"
      }
    ],
    "retryHint": "Find the biggest number of children and the smallest number of children in the table, then take the smaller away from the bigger.",
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:w4-A",
        "description": "Chose \\(5\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Took the children for two brothers and sisters, \\(9\\), away from the mode instead of the fewest.",
        "remediation": "\\(14 − 9 = 5\\), and \\(9\\) is not the fewest."
      },
      {
        "misconceptionId": "G4-MODE:w4-C",
        "description": "Chose \\(18\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Added the children of the mode and of the fewest instead of finding how many more.",
        "remediation": "\\(14 + 4 = 18\\) is a total, not a difference."
      },
      {
        "misconceptionId": "G4-MODE:w4-D",
        "description": "Chose \\(14\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Gave the number of children for the mode and did not take away the number for the fewest.",
        "remediation": "The question asks how many more, which needs a subtraction."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "Chart P and chart Q show the same rain on the same days at a hill station. On chart P one square stands for \\(5\\) millimetres of rain, and on chart Q one square stands for \\(20\\) millimetres of rain. Which chart has the taller bar for Monday, and why?",
    "options": [
      {
        "text": "The bars for Monday are equally tall on both charts, because both charts show the same rain",
        "correct": false,
        "feedback": "Chose the first answer. Matched the data on the two charts and decided the bars must look the same. The size of a square is different on the two charts, so the heights are different.",
        "misconceptionId": "G4-BARHEIGHT:w5-A"
      },
      {
        "text": "The bar on chart Q is taller, because \\(20\\) is a bigger number than \\(5\\)",
        "correct": false,
        "feedback": "Chose the bar on chart Q. Compared the scale numbers and took the bigger number as a sign of the taller bar. A bigger scale needs fewer squares, so the bar is shorter.",
        "misconceptionId": "G4-BARHEIGHT:w5-B"
      },
      {
        "text": "The bar on chart P is taller, because one square on chart P stands for fewer millimetres",
        "correct": true,
        "feedback": "Correct. The same rain needs more squares on chart P, where a square is only \\(5\\) millimetres, than on chart Q, where a square is \\(20\\) millimetres, so the bar on chart P is taller."
      },
      {
        "text": "The bar on chart P is shorter, because chart P shows less rain than chart Q",
        "correct": false,
        "feedback": "Chose the shorter bar on chart P. Took the smaller scale as a sign that chart P shows less rain. The two charts show the same rain, so the bar on chart P needs more squares.",
        "misconceptionId": "G4-BARHEIGHT:w5-D"
      }
    ],
    "retryHint": "Think how many squares the same amount of rain needs when one square is small and when one square is large.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:w5-A",
        "description": "Chose The bars for Monday are equally tall on both charts, because both charts show the same rain",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Matched the data on the two charts and decided the bars must look the same.",
        "remediation": "The size of a square is different on the two charts, so the heights are different."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w5-B",
        "description": "Chose The bar on chart Q is taller, because \\(20\\) is a bigger number than \\(5\\)",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Compared the scale numbers and took the bigger number as a sign of the taller bar.",
        "remediation": "A bigger scale needs fewer squares, so the bar is shorter."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w5-D",
        "description": "Chose The bar on chart P is shorter, because chart P shows less rain than chart Q",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Took the smaller scale as a sign that chart P shows less rain.",
        "remediation": "The two charts show the same rain, so the bar on chart P needs more squares."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "Ishaan helped in the school library and counted the returned books by tally. Story books got \\(4\\) groups of five marks and then \\(2\\) more marks. Science books got \\(3\\) groups of five marks and then \\(4\\) more marks. How many books were returned in all?",
    "options": [
      {
        "text": "\\(76\\) books in all",
        "correct": false,
        "feedback": "Chose \\(76\\) books. Read each tally as its digits side by side, \\(42\\) and \\(34\\), and added them. A tally is worth \\(5\\) for each group plus the single marks.",
        "misconceptionId": "G4-TALLY:w6-A"
      },
      {
        "text": "\\(35\\) books in all",
        "correct": false,
        "feedback": "Chose \\(35\\) books. Counted only the groups of five, \\(20\\) and \\(15\\), and left out the \\(2\\) and the \\(4\\) single marks. The single marks are books too.",
        "misconceptionId": "G4-TALLY:w6-B"
      },
      {
        "text": "\\(13\\) books in all",
        "correct": false,
        "feedback": "Chose \\(13\\) books. Counted every group of five as one mark and added \\(4 + 2 + 3 + 4\\). A group of five marks is worth \\(5\\) books.",
        "misconceptionId": "G4-TALLY:w6-C"
      },
      {
        "text": "\\(41\\) books in all",
        "correct": true,
        "feedback": "Correct. Story books are \\(4 × 5 + 2 = 22\\) and science books are \\(3 × 5 + 4 = 19\\), and \\(22 + 19 = 41\\) books."
      }
    ],
    "retryHint": "Turn each tally into a number first, with \\(5\\) for every group, then add the two numbers.",
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:w6-A",
        "description": "Chose \\(76\\) books in all",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Read each tally as its digits side by side, \\(42\\) and \\(34\\), and added them.",
        "remediation": "A tally is worth \\(5\\) for each group plus the single marks."
      },
      {
        "misconceptionId": "G4-TALLY:w6-B",
        "description": "Chose \\(35\\) books in all",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted only the groups of five, \\(20\\) and \\(15\\), and left out the \\(2\\) and the \\(4\\) single marks.",
        "remediation": "The single marks are books too."
      },
      {
        "misconceptionId": "G4-TALLY:w6-C",
        "description": "Chose \\(13\\) books in all",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted every group of five as one mark and added \\(4 + 2 + 3 + 4\\).",
        "remediation": "A group of five marks is worth \\(5\\) books."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "Ananya must show the votes \\(40\\), \\(60\\), \\(80\\) and \\(90\\) on a bar chart with \\(10\\) squares up its axis. One square can stand for \\(2\\), \\(5\\), \\(10\\) or \\(20\\) votes. Which scale should she choose so that the tallest bar fits and the bars are as tall as they can be?",
    "options": [
      {
        "text": "One square for \\(10\\) votes",
        "correct": true,
        "feedback": "Correct. \\(90 ÷ 10 = 9\\) squares fits in the \\(10\\) squares, and a scale of \\(5\\) would need \\(18\\) squares, so \\(10\\) is the smallest scale that fits."
      },
      {
        "text": "One square for \\(5\\) votes",
        "correct": false,
        "feedback": "Chose one square for \\(5\\) votes. Divided \\(90\\) by \\(5\\) and got \\(18\\) squares, which is more than the \\(10\\) squares on the axis, so the tallest bar would not fit.",
        "misconceptionId": "G4-BARHEIGHT:w7-B"
      },
      {
        "text": "One square for \\(2\\) votes",
        "correct": false,
        "feedback": "Chose one square for \\(2\\) votes. Picked the smallest scale to make the bars tall without checking that the tallest bar, \\(90\\) votes, would need \\(45\\) squares. The axis has only \\(10\\) squares.",
        "misconceptionId": "G4-BARHEIGHT:w7-C"
      },
      {
        "text": "One square for \\(20\\) votes",
        "correct": false,
        "feedback": "Chose one square for \\(20\\) votes. Checked only that the tallest bar fits, at \\(4\\) and a half squares, and stopped. Every bar would be shorter than it needs to be.",
        "misconceptionId": "G4-KEY:w7-D"
      }
    ],
    "retryHint": "Divide the biggest value by each scale and keep the smallest scale whose answer is \\(10\\) or less.",
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:w7-B",
        "description": "Chose One square for \\(5\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Divided \\(90\\) by \\(5\\) and got \\(18\\) squares, which is more than the \\(10\\) squares on the axis, so the tallest bar would not fit.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w7-C",
        "description": "Chose One square for \\(2\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Picked the smallest scale to make the bars tall without checking that the tallest bar, \\(90\\) votes, would need \\(45\\) squares.",
        "remediation": "The axis has only \\(10\\) squares."
      },
      {
        "misconceptionId": "G4-KEY:w7-D",
        "description": "Chose One square for \\(20\\) votes",
        "rootCause": "Pictogram Key Not Used — Checked only that the tallest bar fits, at \\(4\\) and a half squares, and stopped.",
        "remediation": "Every bar would be shorter than it needs to be."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A bag holds \\(10\\) red marbles and \\(2\\) blue marbles. Ananya says: If I take one marble without looking, picking a red marble is certain. Is Ananya right, and why?",
    "options": [
      {
        "text": "Yes, because red is most of the marbles in the bag",
        "correct": false,
        "feedback": "Chose Yes, because red is most of the marbles. Took the colour with the most marbles to be the colour that must come out. The most marbles make red likely, but a blue marble can still be picked.",
        "misconceptionId": "G4-CHANCE:w8-A"
      },
      {
        "text": "No, because \\(2\\) blue marbles are in the bag, so a blue one can come out and red is likely, not certain",
        "correct": true,
        "feedback": "Correct. The bag holds \\(2\\) blue marbles as well, so a blue marble can still come out, and red is likely, not certain."
      },
      {
        "text": "Yes, because only \\(2\\) marbles in the bag are blue, so a blue one will not come out",
        "correct": false,
        "feedback": "Chose Yes, because only \\(2\\) marbles are blue. Treated a few blue marbles as no blue marbles at all. The \\(2\\) blue marbles are really in the bag, so one of them can come out.",
        "misconceptionId": "G4-INCOMPLETE:w8-C"
      },
      {
        "text": "No, because red would be certain only if the bag held more than \\(10\\) red marbles",
        "correct": false,
        "feedback": "Chose No, because red would be certain only with more than \\(10\\) red marbles. Believed that certain needs a bigger number of red marbles. Adding red marbles never makes red certain while a blue marble is still in the bag.",
        "misconceptionId": "G4-CHANCE:w8-D"
      }
    ],
    "retryHint": "Ask whether any marble of another colour could still come out of the bag.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:w8-A",
        "description": "Chose Yes, because red is most of the marbles in the bag",
        "rootCause": "Chance Judged Without Checking Every Outcome — Because red is most of the marbles.",
        "remediation": "Took the colour with the most marbles to be the colour that must come out. The most marbles make red likely, but a blue marble can still be picked."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w8-C",
        "description": "Chose Yes, because only \\(2\\) marbles in the bag are blue, so a blue one will not come out",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because only \\(2\\) marbles are blue.",
        "remediation": "Treated a few blue marbles as no blue marbles at all. The \\(2\\) blue marbles are really in the bag, so one of them can come out."
      },
      {
        "misconceptionId": "G4-CHANCE:w8-D",
        "description": "Chose No, because red would be certain only if the bag held more than \\(10\\) red marbles",
        "rootCause": "Chance Judged Without Checking Every Outcome — Because red would be certain only with more than \\(10\\) red marbles.",
        "remediation": "Believed that certain needs a bigger number of red marbles. Adding red marbles never makes red certain while a blue marble is still in the bag."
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
    "question": "Zoya adds the counts of a table of vehicles at the school gate: cars \\(17\\), autos \\(12\\), bikes \\(9\\) and buses \\(14\\). She says the total is \\(38\\). Which mistake did Zoya make?",
    "options": [
      {
        "text": "She left out the cars row",
        "correct": false,
        "feedback": "Chose the cars row. If the cars row were the one missed, Zoya's total would be \\(52 − 17 = 35\\), and \\(35\\) does not match her \\(38\\).",
        "misconceptionId": "G4-OTHER:d1-A"
      },
      {
        "text": "She left out the buses row, so her total is \\(14\\) too small",
        "correct": true,
        "feedback": "Correct. The true total is \\(17 + 12 + 9 + 14 = 52\\), and \\(52 − 38 = 14\\), which is the count of the buses row."
      },
      {
        "text": "She left out the autos row",
        "correct": false,
        "feedback": "Chose the autos row. Leaving out the autos row gives \\(52 − 12 = 40\\), and Zoya found \\(38\\), so this row cannot be the one she missed.",
        "misconceptionId": "G4-INCOMPLETE:d1-C"
      },
      {
        "text": "She left out the bikes row",
        "correct": false,
        "feedback": "Chose the bikes row. Counting the bikes row as the missing one makes the total \\(43\\) and not \\(38\\), so the error is somewhere else.",
        "misconceptionId": "G4-COUNT:d1-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d1-A",
        "description": "Chose She left out the cars row",
        "rootCause": "Not Yet Grouped (Grade 4) — If the cars row were the one missed, Zoya's total would be \\(52 − 17 = 35\\), and \\(35\\) does not match her \\(38\\).",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d1-C",
        "description": "Chose She left out the autos row",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Leaving out the autos row gives \\(52 − 12 = 40\\), and Zoya found \\(38\\), so this row cannot be the one she missed.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-COUNT:d1-D",
        "description": "Chose She left out the bikes row",
        "rootCause": "Counting Off-By-One — Counting the bikes row as the missing one makes the total \\(43\\) and not \\(38\\), so the error is somewhere else.",
        "remediation": "Count with a small case first and decide whether the end points are included."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "Kavya looks at a line graph of her plant's height, where one square up is \\(2\\) centimetres. The corner for week \\(2\\) is \\(5\\) squares up and the corner for week \\(6\\) is \\(9\\) squares up. She says the plant grew \\(4\\) centimetres between week \\(2\\) and week \\(6\\). What should her answer be, and why?",
    "options": [
      {
        "text": "\\(8\\) centimetres, because the growth is \\(4\\) squares and each square is \\(2\\) centimetres",
        "correct": true,
        "feedback": "Correct. The corners are \\(9 − 5 = 4\\) squares apart and one square up is \\(2\\) centimetres, so the plant grew \\(4 × 2 = 8\\) centimetres."
      },
      {
        "text": "\\(4\\) centimetres, because the plant grew by \\(4\\) squares and her answer is the count of squares",
        "correct": false,
        "feedback": "Chose \\(4\\) centimetres. Kept Kavya's answer and counted the \\(4\\) squares of growth, \\(9 − 5\\), and gave that count as centimetres, forgetting that one square up is \\(2\\) centimetres.",
        "misconceptionId": "G4-BARHEIGHT:d2-B"
      },
      {
        "text": "\\(18\\) centimetres, because the corner for week \\(6\\) is \\(9\\) squares and each square is \\(2\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(18\\) centimetres. Used only the corner for week \\(6\\), \\(9\\) squares times \\(2\\), and did not take away the \\(5\\) squares of week \\(2\\). The growth is the difference of the two corners.",
        "misconceptionId": "G4-LINEGRAPH:d2-C"
      },
      {
        "text": "\\(28\\) centimetres, because the two corners make \\(14\\) squares and each square is \\(2\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(28\\) centimetres. Added the two corners, \\(5 + 9 = 14\\) squares, and multiplied by \\(2\\) instead of taking one corner from the other. The growth is \\(4\\) squares, which is \\(8\\) centimetres.",
        "misconceptionId": "G4-LINEGRAPH:d2-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d2-B",
        "description": "Chose \\(4\\) centimetres, because the plant grew by \\(4\\) squares and her answer is the count of squares",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Kept Kavya's answer and counted the \\(4\\) squares of growth, \\(9 − 5\\), and gave that count as centimetres, forgetting that one square up is \\(2\\) centimetres.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d2-C",
        "description": "Chose \\(18\\) centimetres, because the corner for week \\(6\\) is \\(9\\) squares and each square is \\(2\\) centimetres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Used only the corner for week \\(6\\), \\(9\\) squares times \\(2\\), and did not take away the \\(5\\) squares of week \\(2\\).",
        "remediation": "The growth is the difference of the two corners."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d2-D",
        "description": "Chose \\(28\\) centimetres, because the two corners make \\(14\\) squares and each square is \\(2\\) centimetres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Added the two corners, \\(5 + 9 = 14\\) squares, and multiplied by \\(2\\) instead of taking one corner from the other.",
        "remediation": "The growth is \\(4\\) squares, which is \\(8\\) centimetres."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "The pictogram shown gives how the children of a school club travel to school. The total number of children in the club is to be shown by circles, with one circle standing for \\(20\\) children. How many circles stand for all the children together?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 343 240\" width=\"343\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “How the children of a club travel”, with rows for Walk, Cycle, Bus and Car; key: one circle stands for 5 children; Walk 5 circles (25 children), Bus 3 circles (15 children), Car 4 circles (20 children); the row for Cycle shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “How the children of a club travel”, with rows for Walk, Cycle, Bus and Car; key: one circle stands for 5 children; Walk 5 circles (25 children), Bus 3 circles (15 children), Car 4 circles (20 children); the row for Cycle shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"343\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"171.45\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">How the children of a club travel</text>\n<text class=\"cat-label\" x=\"67.6\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Walk\" fill=\"#1f2937\">Walk</text>\n<circle class=\"sym\" data-cat=\"Walk\" cx=\"93.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Walk\" cx=\"123.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Walk\" cx=\"153.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Walk\" cx=\"183.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Walk\" cx=\"213.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"27.3\" y1=\"80\" x2=\"315.6\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"67.6\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Cycle\" fill=\"#1f2937\">Cycle</text>\n<circle class=\"sym\" data-cat=\"Cycle\" cx=\"93.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cycle\" cx=\"123.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cycle\" cx=\"153.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cycle\" cx=\"183.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cycle\" cx=\"213.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cycle\" cx=\"243.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cycle\" cx=\"273.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cycle\" cx=\"303.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"27.3\" y1=\"116\" x2=\"315.6\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"67.6\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Bus\" fill=\"#1f2937\">Bus</text>\n<circle class=\"sym\" data-cat=\"Bus\" cx=\"93.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Bus\" cx=\"123.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Bus\" cx=\"153.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"27.3\" y1=\"152\" x2=\"315.6\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"67.6\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Car\" fill=\"#1f2937\">Car</text>\n<circle class=\"sym\" data-cat=\"Car\" cx=\"93.6\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Car\" cx=\"123.6\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Car\" cx=\"153.6\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Car\" cx=\"183.6\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"27.3\" y1=\"188\" x2=\"315.6\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"39.3\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"59.3\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 5 children</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\) circles",
        "correct": false,
        "feedback": "Chose \\(20\\) circles. Added up the circles of the four rows in the shown pictogram, \\(5 + 8 + 3 + 4\\), and gave that count although one new circle stands for more children.",
        "misconceptionId": "G4-KEY:d3-A"
      },
      {
        "text": "\\(10\\) circles",
        "correct": false,
        "feedback": "Chose \\(10\\) circles. Halved the \\(20\\) circles because the key got bigger, but one new circle stands for \\(4\\) times as many children as one old circle, so the circles must be divided by \\(4\\).",
        "misconceptionId": "G4-KEY:d3-B"
      },
      {
        "text": "\\(3\\) circles",
        "correct": false,
        "feedback": "Chose \\(3\\) circles. Left the Cycle row out of the total, so only \\(60\\) children were counted, and \\(60 ÷ 20 = 3\\).",
        "misconceptionId": "G4-INCOMPLETE:d3-C"
      },
      {
        "text": "\\(5\\) circles",
        "correct": true,
        "feedback": "Correct. The rows have \\(5\\), \\(8\\), \\(3\\) and \\(4\\) circles, which is \\(20\\) circles of \\(5\\) children, so \\(100\\) children; \\(100 ÷ 20 = 5\\) circles."
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d3-A",
        "description": "Chose \\(20\\) circles",
        "rootCause": "Pictogram Key Not Used — Added up the circles of the four rows in the shown pictogram, \\(5 + 8 + 3 + 4\\), and gave that count although one new circle stands for more children.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d3-B",
        "description": "Chose \\(10\\) circles",
        "rootCause": "Pictogram Key Not Used — Halved the \\(20\\) circles because the key got bigger, but one new circle stands for \\(4\\) times as many children as one old circle, so the circles must be divided by \\(4\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d3-C",
        "description": "Chose \\(3\\) circles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left the Cycle row out of the total, so only \\(60\\) children were counted, and \\(60 ÷ 20 = 3\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A table shows the favourite colour of the children in a class: green \\(11\\), blue \\(15\\), yellow \\(9\\) and red \\(8\\). The teacher asks which colour is the mode, and Aarav says \\(15\\). Which sentence tells Aarav's mistake?",
    "options": [
      {
        "text": "He gave the first colour, so he should have said that the mode is green",
        "correct": false,
        "feedback": "Chose \"He gave the first colour, so he should have said that the mode is green\". Described the first colour in the table as the right answer. Green has \\(11\\) votes, which is fewer than the \\(15\\) votes of blue.",
        "misconceptionId": "G4-MODE:d4-A"
      },
      {
        "text": "He gave the colour with the fewest votes, so he should have said that the mode is red",
        "correct": false,
        "feedback": "Chose \"He gave the colour with the fewest votes, so he should have said that the mode is red\". Used the smallest number of votes to name the mode. Red has \\(8\\) votes, the fewest, so it cannot be the mode.",
        "misconceptionId": "G4-MODE:d4-B"
      },
      {
        "text": "He gave the number of votes instead of the colour, so he should have said that the mode is blue",
        "correct": true,
        "feedback": "Correct. The mode is the colour with the most votes, and blue has the most, \\(15\\). Aarav gave the \\(15\\) votes and not the colour, so the mode is blue."
      },
      {
        "text": "He gave one row only, so he should have added all the rows and said that the mode is \\(43\\)",
        "correct": false,
        "feedback": "Chose \"He gave one row only, so he should have added all the rows and said that the mode is \\(43\\)\". Added all the votes, \\(11 + 15 + 9 + 8 = 43\\), and named the total as the mode. The total is the number of children, not the mode.",
        "misconceptionId": "G4-MODE:d4-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d4-A",
        "description": "Chose He gave the first colour, so he should have said that the mode is green",
        "rootCause": "Mode Confused With the Largest Value or a Majority — He should have said that the mode is green\".",
        "remediation": "Described the first colour in the table as the right answer. Green has \\(11\\) votes, which is fewer than the \\(15\\) votes of blue."
      },
      {
        "misconceptionId": "G4-MODE:d4-B",
        "description": "Chose He gave the colour with the fewest votes, so he should have said that the mode is red",
        "rootCause": "Mode Confused With the Largest Value or a Majority — He should have said that the mode is red\".",
        "remediation": "Used the smallest number of votes to name the mode. Red has \\(8\\) votes, the fewest, so it cannot be the mode."
      },
      {
        "misconceptionId": "G4-MODE:d4-D",
        "description": "Chose He gave one row only, so he should have added all the rows and said that the mode is \\(43\\)",
        "rootCause": "Mode Confused With the Largest Value or a Majority — He should have added all the rows and said that the mode is \\(43\\)\".",
        "remediation": "Added all the votes, \\(11 + 15 + 9 + 8 = 43\\), and named the total as the mode. The total is the number of children, not the mode."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the visitors to a museum on four days. Sana says that Wednesday had twice as many visitors as Tuesday. Is Sana right, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 251 246\" width=\"251\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Visitors by day”, showing visitors for Monday, Tuesday, Wednesday and Thursday; one square is 10 visitors and the axis is numbered every 10 from 0 to 70; values: Monday 40, Thursday 20; the bars for Tuesday and Wednesday are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Visitors by day”, showing visitors for Monday, Tuesday, Wednesday and Thursday; one square is 10 visitors and the axis is numbered every 10 from 0 to 70; values: Monday 40, Thursday 20; the bars for Tuesday and Wednesday are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"251\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"125.2\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Visitors by day</text>\n<line class=\"grid\" x1=\"88.96\" y1=\"44\" x2=\"88.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"108.96\" y1=\"44\" x2=\"108.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"128.96\" y1=\"44\" x2=\"128.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"148.96\" y1=\"44\" x2=\"148.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"168.96\" y1=\"44\" x2=\"168.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"188.96\" y1=\"44\" x2=\"188.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"208.96\" y1=\"44\" x2=\"208.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"228.96\" y1=\"44\" x2=\"228.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"88.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"108.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"128.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"148.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"168.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"188.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"208.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"228.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Tuesday\" fill=\"#1f2937\">Tuesday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Wednesday\" fill=\"#1f2937\">Wednesday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Thursday\" fill=\"#1f2937\">Thursday</text>\n<rect class=\"bar\" data-cat=\"Monday\" x=\"88.96\" y=\"51\" width=\"80\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tuesday\" x=\"88.96\" y=\"89\" width=\"70\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wednesday\" x=\"88.96\" y=\"127\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thursday\" x=\"88.96\" y=\"165\" width=\"40\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"88.96\" y1=\"44\" x2=\"88.96\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"88.96\" y1=\"196\" x2=\"228.96\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"158.96\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">visitors</text>\n</svg></div>",
    "options": [
      {
        "text": "Yes, because the Tuesday bar ends at the lower of its two nearest lines, and doubling that line gives the Wednesday bar",
        "correct": false,
        "feedback": "Chose the first Yes. Read the Tuesday bar, which ends half way between two lines, as the lower line, \\(30\\), and doubled it to get \\(60\\). The bar is at \\(35\\).",
        "misconceptionId": "G4-BARHEIGHT:d5-A"
      },
      {
        "text": "Yes, because the Wednesday bar is taller than the Tuesday bar on the same chart",
        "correct": false,
        "feedback": "Chose the second Yes. Took a taller bar as exactly twice as many visitors. A taller bar only shows more, and twice means \\(2\\) times the Tuesday value.",
        "misconceptionId": "G4-BARHEIGHT:d5-B"
      },
      {
        "text": "No, because twice the Tuesday bar, which ends half way between two lines, is longer than the Wednesday bar",
        "correct": true,
        "feedback": "Correct. Tuesday ends half way between \\(30\\) and \\(40\\), which is \\(35\\), and \\(2 × 35 = 70\\) visitors, which is not the \\(60\\) visitors of Wednesday."
      },
      {
        "text": "No, because twice the Wednesday bar is not the same as the Tuesday bar",
        "correct": false,
        "feedback": "Chose the second No. Doubled the Wednesday value, \\(60\\), to get \\(120\\) and compared it with Tuesday. The claim needs the Tuesday value doubled and compared with Wednesday.",
        "misconceptionId": "G4-COMPARE:d5-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d5-A",
        "description": "Chose Yes, because the Tuesday bar ends at the lower of its two nearest lines, and doubling that line gives the Wednesday bar",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Tuesday bar, which ends half way between two lines, as the lower line, \\(30\\), and doubled it to get \\(60\\).",
        "remediation": "The bar is at \\(35\\)."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d5-B",
        "description": "Chose Yes, because the Wednesday bar is taller than the Tuesday bar on the same chart",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Took a taller bar as exactly twice as many visitors.",
        "remediation": "A taller bar only shows more, and twice means \\(2\\) times the Tuesday value."
      },
      {
        "misconceptionId": "G4-COMPARE:d5-D",
        "description": "Chose No, because twice the Wednesday bar is not the same as the Tuesday bar",
        "rootCause": "Values Not Actually Compared — Doubled the Wednesday value, \\(60\\), to get \\(120\\) and compared it with Tuesday.",
        "remediation": "The claim needs the Tuesday value doubled and compared with Wednesday."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "The bar chart shown gives the sticks of chalk in a box. Karan takes out one stick without looking. How likely is it that he takes a white stick, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 219 296\" width=\"219\" height=\"296\" role=\"img\" aria-label=\"A vertical bar chart titled “Chalk in a box”, showing sticks for white, red and blue; one square is 5 sticks and the axis is numbered every 5 from 0 to 50; values: red 10, blue 5; the bar for white is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Chalk in a box”, showing sticks for white, red and blue; one square is 5 sticks and the axis is numbered every 5 from 0 to 50; values: red 10, blue 5; the bar for white is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"219\" height=\"296\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"109.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Chalk in a box</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"204.88\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"204.88\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"204.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"204.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"204.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"204.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"204.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"204.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"204.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"204.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"204.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">sticks</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"white\" fill=\"#1f2937\">white</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"red\" fill=\"#1f2937\">red</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<rect class=\"bar\" data-cat=\"white\" x=\"48.88\" y=\"84\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"red\" x=\"104.88\" y=\"224\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"blue\" x=\"160.88\" y=\"244\" width=\"32\" height=\"20\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"264\" x2=\"204.88\" y2=\"264\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"264\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Likely, because the white bar is taller than the red and blue bars put together",
        "correct": true,
        "feedback": "Correct. The white bar is \\(9\\) squares high, which is \\(45\\) sticks at \\(5\\) for each square, and the red and blue bars together are only \\(15\\) sticks, so a white stick is likely."
      },
      {
        "text": "Certain, because the white bar is the tallest bar on the chart",
        "correct": false,
        "feedback": "Chose Certain. Saw that the white bar is the tallest and took the most sticks to be all the sticks. The red and blue bars show sticks of other colours that can still be taken.",
        "misconceptionId": "G4-BARHEIGHT:d6-B"
      },
      {
        "text": "Unlikely, because the chart shows two bars that are not white and only one white bar",
        "correct": false,
        "feedback": "Chose Unlikely. Counted the bars instead of reading their heights, so \\(2\\) bars looked bigger than \\(1\\). A taller bar shows more sticks, and the one white bar is taller than the other two put together.",
        "misconceptionId": "G4-BARHEIGHT:d6-C"
      },
      {
        "text": "Impossible, because the white bar has no number written on it",
        "correct": false,
        "feedback": "Chose Impossible. Read a bar with no number written on it as a bar of nothing. The white bar is tall, so its number is large, even though the number is not printed.",
        "misconceptionId": "G4-BARHEIGHT:d6-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d6-B",
        "description": "Chose Certain, because the white bar is the tallest bar on the chart",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Saw that the white bar is the tallest and took the most sticks to be all the sticks.",
        "remediation": "The red and blue bars show sticks of other colours that can still be taken."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d6-C",
        "description": "Chose Unlikely, because the chart shows two bars that are not white and only one white bar",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Counted the bars instead of reading their heights, so \\(2\\) bars looked bigger than \\(1\\).",
        "remediation": "A taller bar shows more sticks, and the one white bar is taller than the other two put together."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d6-D",
        "description": "Chose Impossible, because the white bar has no number written on it",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read a bar with no number written on it as a bar of nothing.",
        "remediation": "The white bar is tall, so its number is large, even though the number is not printed."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Aarav and Sneha tally the diyas lit at the Diwali stall. Aarav's tally shows \\(4\\) groups of five marks and then \\(4\\) more marks, and Sneha's tally shows \\(5\\) groups of five marks. Aarav says his tally shows more diyas, because \\(4\\) and \\(4\\) make \\(8\\) and \\(8\\) is more than \\(5\\). Is Aarav right, and why?",
    "options": [
      {
        "text": "Yes, because every group and every loose mark counts as one, so Aarav has \\(8\\) and Sneha has \\(5\\)",
        "correct": false,
        "feedback": "Chose Yes with one mark for each group. Added the \\(4\\) groups and \\(4\\) loose marks as \\(8\\) single marks, but a group of five marks stands for five diyas.",
        "misconceptionId": "G4-TALLY:d7-A"
      },
      {
        "text": "No, because Aarav has \\(4 × 5 + 4 = 24\\) diyas and Sneha has \\(5 × 5 = 25\\) diyas",
        "correct": true,
        "feedback": "Correct. Aarav's tally is \\(4 × 5 = 20\\) and \\(4\\) more, which is \\(24\\) diyas, and Sneha's is \\(5 × 5 = 25\\) diyas, so Sneha has one more."
      },
      {
        "text": "Yes, because each of his \\(4\\) loose marks counts as a group of five, so he has \\(8\\) groups against \\(5\\)",
        "correct": false,
        "feedback": "Chose Yes with four more groups. Counted each loose mark as a whole group of five, so \\(4\\) groups and \\(4\\) more made \\(8\\) groups, or \\(40\\) diyas.",
        "misconceptionId": "G4-TALLY:d7-C"
      },
      {
        "text": "No, because only the groups of five count in a tally, and Aarav has \\(4\\) groups against \\(5\\)",
        "correct": false,
        "feedback": "Chose No because only groups count. Left the \\(4\\) loose marks out of Aarav's tally, but loose marks do count, and with them Aarav has \\(24\\) diyas.",
        "misconceptionId": "G4-TALLY:d7-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:d7-A",
        "description": "Chose Yes, because every group and every loose mark counts as one, so Aarav has \\(8\\) and Sneha has \\(5\\)",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Added the \\(4\\) groups and \\(4\\) loose marks as \\(8\\) single marks, but a group of five marks stands for five diyas.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:d7-C",
        "description": "Chose Yes, because each of his \\(4\\) loose marks counts as a group of five, so he has \\(8\\) groups against \\(5\\)",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted each loose mark as a whole group of five, so \\(4\\) groups and \\(4\\) more made \\(8\\) groups, or \\(40\\) diyas.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:d7-D",
        "description": "Chose No, because only the groups of five count in a tally, and Aarav has \\(4\\) groups against \\(5\\)",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Left the \\(4\\) loose marks out of Aarav's tally, but loose marks do count, and with them Aarav has \\(24\\) diyas.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the water left in Vihaan's tank at the end of each day. The tank was filled up once during the five days. How many more litres of water were in the tank at its fullest than at its emptiest?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 261 540\" width=\"261\" height=\"540\" role=\"img\" aria-label=\"A water supply graph drawn on a coordinate grid with d from 0 to 5 and W from 0 to 80; one square across is 1 day and one square up is 5 litres; a graph is drawn in straight sections through the point at d = 0, (1, 55), (2, 40), (3, 40), (4, 60), (5, 50); the W value at d = 0 is to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A water supply graph drawn on a coordinate grid with d from 0 to 5 and W from 0 to 80; one square across is 1 day and one square up is 5 litres; a graph is drawn in straight sections through the point at d = 0, (1, 55), (2, 40), (3, 40), (4, 60), (5, 50); the W value at d = 0 is to be read from the graph.</title>\n<text class=\"caption\" x=\"130.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">water supply graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"174\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"174\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"174\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"174\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"174\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"506\" x2=\"186\" y2=\"506\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,506 183,501 183,511\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"516\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"526\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">W (litres)</text>\n<text class=\"xt\" x=\"62\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">55</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">65</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">75</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"origin\" x=\"29\" y=\"521\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,114 62,198 90,282 118,282 146,170 174,226\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"114\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"198\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"282\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"282\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"226\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) litres",
        "correct": false,
        "feedback": "Chose \\(6\\) litres. Counted the squares at the fullest and emptiest corners, \\(14\\) squares and \\(8\\) squares, and took \\(14 − 8 = 6\\), forgetting that one square up is \\(5\\) litres. Six squares are \\(30\\) litres.",
        "misconceptionId": "G4-LINEGRAPH:d8-A"
      },
      {
        "text": "\\(110\\) litres",
        "correct": false,
        "feedback": "Chose \\(110\\) litres. Added the fullest and the emptiest readings, \\(70 + 40\\), instead of finding how many more litres there were. The difference is \\(70 − 40 = 30\\) litres.",
        "misconceptionId": "G4-WRONGOP:d8-B"
      },
      {
        "text": "\\(35\\) litres",
        "correct": false,
        "feedback": "Chose \\(35\\) litres. Read the top corner one grid line too high, at \\(15\\) squares, which is \\(75\\) litres, and took \\(75 − 40 = 35\\). The top corner is \\(14\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:d8-C"
      },
      {
        "text": "\\(30\\) litres",
        "correct": true,
        "feedback": "Correct. The fullest corner is \\(14\\) squares up, which is \\(70\\) litres, and the emptiest is \\(8\\) squares up, which is \\(40\\) litres, so \\(70 − 40 = 30\\) litres."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d8-A",
        "description": "Chose \\(6\\) litres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Counted the squares at the fullest and emptiest corners, \\(14\\) squares and \\(8\\) squares, and took \\(14 − 8 = 6\\), forgetting that one square up is \\(5\\) litres.",
        "remediation": "Six squares are \\(30\\) litres."
      },
      {
        "misconceptionId": "G4-WRONGOP:d8-B",
        "description": "Chose \\(110\\) litres",
        "rootCause": "Wrong Operation Substituted — Added the fullest and the emptiest readings, \\(70 + 40\\), instead of finding how many more litres there were.",
        "remediation": "The difference is \\(70 − 40 = 30\\) litres."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d8-C",
        "description": "Chose \\(35\\) litres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the top corner one grid line too high, at \\(15\\) squares, which is \\(75\\) litres, and took \\(75 − 40 = 35\\).",
        "remediation": "The top corner is \\(14\\) squares up."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "Ishaan says that Kabir and Zoya picked the same number of mangoes. Using the pictogram shown, is Ishaan right, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 325 240\" width=\"325\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Mangoes picked by four children”, with rows for Kabir, Zoya, Sneha and Dev; key: one square stands for 10 mangoes; Sneha 6 squares (60 mangoes), Dev 2 squares (20 mangoes); the rows for Kabir and Zoya show their squares, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Mangoes picked by four children”, with rows for Kabir, Zoya, Sneha and Dev; key: one square stands for 10 mangoes; Sneha 6 squares (60 mangoes), Dev 2 squares (20 mangoes); the rows for Kabir and Zoya show their squares, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"325\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"162.15\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Mangoes picked by four children</text>\n<text class=\"cat-label\" x=\"88.3\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Kabir\" fill=\"#1f2937\">Kabir</text>\n<rect class=\"sym\" data-cat=\"Kabir\" x=\"102.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kabir\" x=\"132.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kabir\" x=\"162.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kabir\" x=\"192.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"48\" y1=\"80\" x2=\"276.3\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"88.3\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Zoya\" fill=\"#1f2937\">Zoya</text>\n<rect class=\"sym\" data-cat=\"Zoya\" x=\"102.3\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Zoya\" x=\"132.3\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Zoya\" x=\"162.3\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Zoya\" x=\"192.3\" y=\"86\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"48\" y1=\"116\" x2=\"276.3\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"88.3\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Sneha\" fill=\"#1f2937\">Sneha</text>\n<rect class=\"sym\" data-cat=\"Sneha\" x=\"102.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Sneha\" x=\"132.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Sneha\" x=\"162.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Sneha\" x=\"192.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Sneha\" x=\"222.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Sneha\" x=\"252.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"48\" y1=\"152\" x2=\"276.3\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"88.3\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Dev\" fill=\"#1f2937\">Dev</text>\n<rect class=\"sym\" data-cat=\"Dev\" x=\"102.3\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Dev\" x=\"132.3\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"48\" y1=\"188\" x2=\"276.3\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"48\" y=\"200\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"80\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 mangoes</text>\n</svg></div>",
    "options": [
      {
        "text": "Yes, because the Kabir row and the Zoya row both have \\(4\\) squares",
        "correct": false,
        "feedback": "Chose Yes with both rows at \\(4\\) squares. Counted the half square in the Zoya row as a whole square, which made the Zoya row look as long as the Kabir row.",
        "misconceptionId": "G4-KEY:d9-A"
      },
      {
        "text": "Yes, because both rows are in one pictogram, so every square stands for the same number of mangoes",
        "correct": false,
        "feedback": "Chose Yes because of the one pictogram. Took one shared key as a reason for every row to stand for the same number, when a shared key only lets the rows be compared.",
        "misconceptionId": "G4-KEY:d9-B"
      },
      {
        "text": "No, because the Zoya row has no half square, so it stands for \\(10\\) mangoes fewer than the Kabir row",
        "correct": false,
        "feedback": "Chose No with \\(10\\) mangoes fewer. Left out the half square in the Zoya row, which gave \\(30\\) mangoes and not \\(35\\), so the reason is wrong although the answer No is right.",
        "misconceptionId": "G4-KEY:d9-C"
      },
      {
        "text": "No, because the Zoya row ends in a half square, so it stands for \\(5\\) mangoes fewer than the Kabir row",
        "correct": true,
        "feedback": "Correct. The Kabir row has \\(4\\) squares, \\(40\\) mangoes, and the Zoya row has \\(3\\) squares and a half square, \\(35\\) mangoes, and \\(35\\) is not \\(40\\), so Ishaan is not right."
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d9-A",
        "description": "Chose Yes, because the Kabir row and the Zoya row both have \\(4\\) squares",
        "rootCause": "Pictogram Key Not Used — Counted the half square in the Zoya row as a whole square, which made the Zoya row look as long as the Kabir row.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d9-B",
        "description": "Chose Yes, because both rows are in one pictogram, so every square stands for the same number of mangoes",
        "rootCause": "Pictogram Key Not Used — Took one shared key as a reason for every row to stand for the same number, when a shared key only lets the rows be compared.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d9-C",
        "description": "Chose No, because the Zoya row has no half square, so it stands for \\(10\\) mangoes fewer than the Kabir row",
        "rootCause": "Pictogram Key Not Used — Left out the half square in the Zoya row, which gave \\(30\\) mangoes and not \\(35\\), so the reason is wrong although the answer No is right.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "Two classes write their shoe sizes in tables. Class A has size \\(3\\) with \\(8\\) children, size \\(4\\) with \\(13\\) children and size \\(5\\) with \\(6\\) children. Class B has size \\(3\\) with \\(15\\) children, size \\(4\\) with \\(9\\) children and size \\(5\\) with \\(7\\) children. Which size is the mode of both classes together, and how many children wear it?",
    "options": [
      {
        "text": "The mode is size \\(4\\), with \\(13\\) children",
        "correct": false,
        "feedback": "Chose \"The mode is size \\(4\\), with \\(13\\) children\". Used the mode of Class A only and left out Class B. The two classes together need all six numbers.",
        "misconceptionId": "G4-MODE:d10-A"
      },
      {
        "text": "The mode is size \\(3\\), with \\(15\\) children",
        "correct": false,
        "feedback": "Chose \"The mode is size \\(3\\), with \\(15\\) children\". Used the mode of Class B only and left out Class A. The two classes together need all six numbers.",
        "misconceptionId": "G4-MODE:d10-B"
      },
      {
        "text": "The mode is size \\(3\\), with \\(23\\) children",
        "correct": true,
        "feedback": "Correct. Together size \\(3\\) has \\(8 + 15 = 23\\), size \\(4\\) has \\(13 + 9 = 22\\) and size \\(5\\) has \\(6 + 7 = 13\\), so size \\(3\\) is the mode with \\(23\\) children."
      },
      {
        "text": "The mode is size \\(4\\), with \\(22\\) children",
        "correct": false,
        "feedback": "Chose \"The mode is size \\(4\\), with \\(22\\) children\". Added the two classes for size \\(4\\) only, because size \\(4\\) was the mode of Class A, and did not add the other sizes. Size \\(3\\) has \\(23\\) children, which is more than \\(22\\).",
        "misconceptionId": "G4-MODE:d10-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d10-A",
        "description": "Chose The mode is size \\(4\\), with \\(13\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(13\\) children\".",
        "remediation": "Used the mode of Class A only and left out Class B. The two classes together need all six numbers."
      },
      {
        "misconceptionId": "G4-MODE:d10-B",
        "description": "Chose The mode is size \\(3\\), with \\(15\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(15\\) children\".",
        "remediation": "Used the mode of Class B only and left out Class A. The two classes together need all six numbers."
      },
      {
        "misconceptionId": "G4-MODE:d10-D",
        "description": "Chose The mode is size \\(4\\), with \\(22\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(22\\) children\".",
        "remediation": "Added the two classes for size \\(4\\) only, because size \\(4\\) was the mode of Class A, and did not add the other sizes. Size \\(3\\) has \\(23\\) children, which is more than \\(22\\)."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the goals scored by four teams in a league. How many more goals did the team with the tallest bar score than the team with the shortest bar?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 345 356\" width=\"345\" height=\"356\" role=\"img\" aria-label=\"A vertical bar chart titled “League goals”, showing goals for Cobras, Falcons, Panthers and Rhinos; one square is 2 goals and the axis is numbered every 2 from 0 to 26; values: Cobras 16, Panthers 12; the bars for Falcons and Rhinos are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “League goals”, showing goals for Cobras, Falcons, Panthers and Rhinos; one square is 2 goals and the axis is numbered every 2 from 0 to 26; values: Cobras 16, Panthers 12; the bars for Falcons and Rhinos are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"345\" height=\"356\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"172.48\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">League goals</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"324\" x2=\"330.96\" y2=\"324\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"304\" x2=\"330.96\" y2=\"304\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"284\" x2=\"330.96\" y2=\"284\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"330.96\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"330.96\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"330.96\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"330.96\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"330.96\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"330.96\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"330.96\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"330.96\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"330.96\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"330.96\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"330.96\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">goals</text>\n<text class=\"tick\" x=\"30.88\" y=\"328\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"308\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"288\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">26</text>\n<text class=\"cat-label\" x=\"73.64\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Cobras\" fill=\"#1f2937\">Cobras</text>\n<text class=\"cat-label\" x=\"147.16\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Falcons\" fill=\"#1f2937\">Falcons</text>\n<text class=\"cat-label\" x=\"220.68\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Panthers\" fill=\"#1f2937\">Panthers</text>\n<text class=\"cat-label\" x=\"294.2\" y=\"340\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Rhinos\" fill=\"#1f2937\">Rhinos</text>\n<rect class=\"bar\" data-cat=\"Cobras\" x=\"57.64\" y=\"164\" width=\"32\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Falcons\" x=\"131.16\" y=\"94\" width=\"32\" height=\"230\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Panthers\" x=\"204.68\" y=\"204\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Rhinos\" x=\"278.2\" y=\"234\" width=\"32\" height=\"90\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"324\" x2=\"330.96\" y2=\"324\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"324\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(14\\) goals",
        "correct": true,
        "feedback": "Correct. The tallest bar ends half way between \\(22\\) and \\(24\\), which is \\(23\\); the shortest ends half way between \\(8\\) and \\(10\\), which is \\(9\\); \\(23 − 9 = 14\\) goals."
      },
      {
        "text": "\\(15\\) goals",
        "correct": false,
        "feedback": "Chose \\(15\\) goals. Read the tallest bar, which ends half way between two lines, as the higher line, \\(24\\), and worked out \\(24 − 9\\).",
        "misconceptionId": "G4-BARHEIGHT:d11-B"
      },
      {
        "text": "\\(13\\) goals",
        "correct": false,
        "feedback": "Chose \\(13\\) goals. Read the shortest bar, which ends half way between two lines, as the higher line, \\(10\\), and worked out \\(23 − 10\\).",
        "misconceptionId": "G4-BARHEIGHT:d11-C"
      },
      {
        "text": "\\(7\\) goals",
        "correct": false,
        "feedback": "Chose \\(7\\) goals. Took the \\(4\\) and a half squares of the shortest bar from the \\(11\\) and a half squares of the tallest bar and forgot that one square is \\(2\\) goals.",
        "misconceptionId": "G4-KEY:d11-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d11-B",
        "description": "Chose \\(15\\) goals",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the tallest bar, which ends half way between two lines, as the higher line, \\(24\\), and worked out \\(24 − 9\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d11-C",
        "description": "Chose \\(13\\) goals",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the shortest bar, which ends half way between two lines, as the higher line, \\(10\\), and worked out \\(23 − 10\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-KEY:d11-D",
        "description": "Chose \\(7\\) goals",
        "rootCause": "Pictogram Key Not Used — Took the \\(4\\) and a half squares of the shortest bar from the \\(11\\) and a half squares of the tallest bar and forgot that one square is \\(2\\) goals.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "Class \\(4\\) voted for a favourite fruit, and the votes were counted by tally. Mango got \\(3\\) groups of five marks and then \\(4\\) more marks. Banana got \\(2\\) groups of five marks and then \\(3\\) more marks. Apple got \\(4\\) groups of five marks. The mode is the fruit with the most votes. What is the mode, and how many children voted in all?",
    "options": [
      {
        "text": "\\(45\\) children voted in all, and the mode is apple",
        "correct": false,
        "feedback": "Chose \\(45\\) children voted in all. Counted only the groups of five, \\(15\\) and \\(10\\) and \\(20\\), and left out the single marks. The \\(4\\) and the \\(3\\) single marks are votes too, so the total is more than \\(45\\).",
        "misconceptionId": "G4-TALLY:d12-A"
      },
      {
        "text": "\\(52\\) children voted in all, and the mode is apple",
        "correct": true,
        "feedback": "Correct. Mango is \\(3 × 5 + 4 = 19\\), banana is \\(2 × 5 + 3 = 13\\) and apple is \\(4 × 5 = 20\\), so the total is \\(19 + 13 + 20 = 52\\) and apple has the most votes."
      },
      {
        "text": "\\(16\\) children voted in all, and the mode is mango",
        "correct": false,
        "feedback": "Chose \\(16\\) children voted in all. Counted every group of five as one vote, so mango was \\(3 + 4 = 7\\), banana \\(2 + 3 = 5\\) and apple \\(4\\). A group of five marks is worth \\(5\\) votes.",
        "misconceptionId": "G4-TALLY:d12-C"
      },
      {
        "text": "\\(52\\) children voted in all, and the mode is mango",
        "correct": false,
        "feedback": "Chose \\(52\\) children, and the mode is mango. Found the total right but gave the first fruit named in the stem as the mode. The mode is the fruit with the most votes, and apple has \\(20\\) votes against \\(19\\) for mango.",
        "misconceptionId": "G4-MODE:d12-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:d12-A",
        "description": "Chose \\(45\\) children voted in all, and the mode is apple",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted only the groups of five, \\(15\\) and \\(10\\) and \\(20\\), and left out the single marks.",
        "remediation": "The \\(4\\) and the \\(3\\) single marks are votes too, so the total is more than \\(45\\)."
      },
      {
        "misconceptionId": "G4-TALLY:d12-C",
        "description": "Chose \\(16\\) children voted in all, and the mode is mango",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted every group of five as one vote, so mango was \\(3 + 4 = 7\\), banana \\(2 + 3 = 5\\) and apple \\(4\\).",
        "remediation": "A group of five marks is worth \\(5\\) votes."
      },
      {
        "misconceptionId": "G4-MODE:d12-D",
        "description": "Chose \\(52\\) children voted in all, and the mode is mango",
        "rootCause": "Mode Confused With the Largest Value or a Majority — The mode is mango.",
        "remediation": "Found the total right but gave the first fruit named in the stem as the mode. The mode is the fruit with the most votes, and apple has \\(20\\) votes against \\(19\\) for mango."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "A school cricket team scored \\(60\\) runs in a match. Arjun scored \\(19\\) runs, Kabir \\(12\\) runs and Dev \\(8\\) runs, and Ishaan scored all the other runs. How many more runs did Ishaan score than Dev?",
    "options": [
      {
        "text": "\\(9\\) more runs",
        "correct": false,
        "feedback": "Chose \\(9\\) more runs. Found Ishaan's \\(21\\) runs correctly but then subtracted Kabir's \\(12\\) runs, so Ishaan was compared with the wrong batter.",
        "misconceptionId": "G4-COMPARE:d13-A"
      },
      {
        "text": "\\(21\\) more runs",
        "correct": false,
        "feedback": "Chose \\(21\\) more runs. Found that Ishaan scored \\(21\\) runs and gave that count as the answer, so the comparison with Dev was not made.",
        "misconceptionId": "G4-OTHER:d13-B"
      },
      {
        "text": "\\(13\\) more runs",
        "correct": true,
        "feedback": "Correct. The three batters scored \\(19 + 12 + 8 = 39\\), so Ishaan scored \\(60 − 39 = 21\\) runs, and \\(21 − 8 = 13\\) more runs."
      },
      {
        "text": "\\(52\\) more runs",
        "correct": false,
        "feedback": "Chose \\(52\\) more runs. Subtracted Dev's \\(8\\) runs from the team's \\(60\\) runs, which does not use the runs of Ishaan at all.",
        "misconceptionId": "G4-OTHER:d13-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d13-A",
        "description": "Chose \\(9\\) more runs",
        "rootCause": "Values Not Actually Compared — Found Ishaan's \\(21\\) runs correctly but then subtracted Kabir's \\(12\\) runs, so Ishaan was compared with the wrong batter.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-OTHER:d13-B",
        "description": "Chose \\(21\\) more runs",
        "rootCause": "Not Yet Grouped (Grade 4) — Found that Ishaan scored \\(21\\) runs and gave that count as the answer, so the comparison with Dev was not made.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d13-D",
        "description": "Chose \\(52\\) more runs",
        "rootCause": "Not Yet Grouped (Grade 4) — Subtracted Dev's \\(8\\) runs from the team's \\(60\\) runs, which does not use the runs of Ishaan at all.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "Meera looks at a line graph of the water left in a bucket. The line is level, above the bottom line of the graph, between the end of day \\(2\\) and the end of day \\(4\\). She says that where the line is level, there is no water in the bucket. Is she right, and why?",
    "options": [
      {
        "text": "No, because a level part shows that nobody read the bucket on those days",
        "correct": false,
        "feedback": "Chose No, because nobody read the bucket. Said readings were missing on the level days, but a level line joins readings that are equal, so the bucket was read and the water stayed the same.",
        "misconceptionId": "G4-LINEGRAPH:d14-A"
      },
      {
        "text": "No, because a level part shows the water stayed the same, and the height of the line still shows how much water was left",
        "correct": true,
        "feedback": "Correct. A level part shows that the water left stayed the same, and the height of the line there is the amount of water, so the bucket still held water."
      },
      {
        "text": "Yes, because a line that does not go up or down shows that nothing is there",
        "correct": false,
        "feedback": "Chose Yes, because the line does not go up or down. Read a line with no change as a quantity of nothing. No change shows that the amount stayed the same, not that the amount is zero.",
        "misconceptionId": "G4-LINEGRAPH:d14-C"
      },
      {
        "text": "Yes, because a level line lies along the across axis",
        "correct": false,
        "feedback": "Chose Yes, because a level line lies along the across axis. Mixed up a level line with the across axis, but a level line can lie at any height, and that height is the amount of water.",
        "misconceptionId": "G4-LINEGRAPH:d14-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d14-A",
        "description": "Chose No, because a level part shows that nobody read the bucket on those days",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Because nobody read the bucket.",
        "remediation": "Said readings were missing on the level days, but a level line joins readings that are equal, so the bucket was read and the water stayed the same."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d14-C",
        "description": "Chose Yes, because a line that does not go up or down shows that nothing is there",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Because the line does not go up or down.",
        "remediation": "Read a line with no change as a quantity of nothing. No change shows that the amount stayed the same, not that the amount is zero."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d14-D",
        "description": "Chose Yes, because a level line lies along the across axis",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Mixed up a level line with the across axis, but a level line can lie at any height, and that height is the amount of water.",
        "remediation": "Read each corner across to the side axis; a level part means no change, a rising part an increase."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "Ananya looks at the pictogram shown and says that the Science row stands for \\(70\\) books. Which mistake did Ananya make?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 303 240\" width=\"303\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Books borrowed in a week”, with rows for Animals, Science, Sports and Poems; key: one circle stands for 10 books; Animals 4 circles (40 books), Sports 3 circles (30 books), Poems 5 circles (50 books); the row for Science shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Books borrowed in a week”, with rows for Animals, Science, Sports and Poems; key: one circle stands for 10 books; Animals 4 circles (40 books), Sports 3 circles (30 books), Poems 5 circles (50 books); the row for Science shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"303\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"151.21\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Books borrowed in a week</text>\n<text class=\"cat-label\" x=\"70.42\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Animals\" fill=\"#1f2937\">Animals</text>\n<circle class=\"sym\" data-cat=\"Animals\" cx=\"96.42\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Animals\" cx=\"126.42\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Animals\" cx=\"156.42\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Animals\" cx=\"186.42\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"288.42\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"70.42\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Science\" fill=\"#1f2937\">Science</text>\n<circle class=\"sym\" data-cat=\"Science\" cx=\"96.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Science\" cx=\"126.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Science\" cx=\"156.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Science\" cx=\"186.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Science\" cx=\"216.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Science\" cx=\"246.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Science\" d=\"M 276.42 86 A 12 12 0 0 0 276.42 110 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"288.42\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"70.42\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Sports\" fill=\"#1f2937\">Sports</text>\n<circle class=\"sym\" data-cat=\"Sports\" cx=\"96.42\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sports\" cx=\"126.42\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sports\" cx=\"156.42\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"288.42\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"70.42\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Poems\" fill=\"#1f2937\">Poems</text>\n<circle class=\"sym\" data-cat=\"Poems\" cx=\"96.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Poems\" cx=\"126.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Poems\" cx=\"156.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Poems\" cx=\"186.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Poems\" cx=\"216.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"288.42\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 books</text>\n</svg></div>",
    "options": [
      {
        "text": "She counted the half circle in the Science row as a whole circle",
        "correct": true,
        "feedback": "Correct. The Science row has \\(6\\) circles and a half circle, \\(65\\) books; counting the half circle as a whole circle gives \\(7 × 10 = 70\\) books, the number Ananya said."
      },
      {
        "text": "She left the half circle out of the Science row",
        "correct": false,
        "feedback": "Chose leaving the half circle out. Took the Science row as \\(6\\) whole circles, which gives \\(60\\) books, so this mistake cannot have produced the \\(70\\) books Ananya said.",
        "misconceptionId": "G4-KEY:d15-B"
      },
      {
        "text": "She counted the circles in the Science row and did not use what one circle stands for",
        "correct": false,
        "feedback": "Chose not using the key. Counted the circles and gave that count, which would be \\(7\\) books, so this mistake cannot have produced the \\(70\\) books Ananya said.",
        "misconceptionId": "G4-KEY:d15-C"
      },
      {
        "text": "She read the Animals row, the row before Science, by mistake",
        "correct": false,
        "feedback": "Chose reading the Animals row. Read the row before Science, which stands for \\(40\\) books, so this mistake cannot have produced the \\(70\\) books Ananya said.",
        "misconceptionId": "G4-KEY:d15-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d15-B",
        "description": "Chose She left the half circle out of the Science row",
        "rootCause": "Pictogram Key Not Used — Took the Science row as \\(6\\) whole circles, which gives \\(60\\) books, so this mistake cannot have produced the \\(70\\) books Ananya said.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d15-C",
        "description": "Chose She counted the circles in the Science row and did not use what one circle stands for",
        "rootCause": "Pictogram Key Not Used — Counted the circles and gave that count, which would be \\(7\\) books, so this mistake cannot have produced the \\(70\\) books Ananya said.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d15-D",
        "description": "Chose She read the Animals row, the row before Science, by mistake",
        "rootCause": "Pictogram Key Not Used — Read the row before Science, which stands for \\(40\\) books, so this mistake cannot have produced the \\(70\\) books Ananya said.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A school fair counts its visitors: Friday \\(40\\), Saturday \\(85\\) and Sunday \\(75\\). Rohan says that Saturday is the mode, so more than half of all the visitors came on Saturday. Is Rohan right, and why?",
    "options": [
      {
        "text": "Yes, because the mode is the day with the most visitors, and so more than half of them",
        "correct": false,
        "feedback": "Chose \"Yes, because the mode is the day with the most visitors, and so more than half of them\". Read the mode as a majority. A mode only needs more than each other day, and it can be less than half of all.",
        "misconceptionId": "G4-MODE:d16-A"
      },
      {
        "text": "No, because the mode is Sunday, with \\(75\\) visitors",
        "correct": false,
        "feedback": "Chose \"No, because the mode is Sunday, with \\(75\\) visitors\". Took the last row of the table as the mode. Saturday has \\(85\\) visitors, which is more than the \\(75\\) of Sunday.",
        "misconceptionId": "G4-MODE:d16-B"
      },
      {
        "text": "Yes, because \\(85\\) is the biggest number in the table, and the biggest number is always more than half",
        "correct": false,
        "feedback": "Chose \"Yes, because \\(85\\) is the biggest number in the table, and the biggest number is always more than half\". Treated the biggest number as more than half without finding the total. Half of \\(200\\) is \\(100\\), and \\(85\\) is less.",
        "misconceptionId": "G4-MODE:d16-C"
      },
      {
        "text": "No, because Saturday is the mode, but \\(85\\) is less than half of the \\(200\\) visitors",
        "correct": true,
        "feedback": "Correct. The mode is Saturday with \\(85\\), the total is \\(40 + 85 + 75 = 200\\), and half of \\(200\\) is \\(100\\). Since \\(85\\) is less than \\(100\\), fewer than half came on Saturday."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d16-A",
        "description": "Chose Yes, because the mode is the day with the most visitors, and so more than half of them",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is the day with the most visitors, and so more than half of them\".",
        "remediation": "Read the mode as a majority. A mode only needs more than each other day, and it can be less than half of all."
      },
      {
        "misconceptionId": "G4-MODE:d16-B",
        "description": "Chose No, because the mode is Sunday, with \\(75\\) visitors",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is Sunday, with \\(75\\) visitors\".",
        "remediation": "Took the last row of the table as the mode. Saturday has \\(85\\) visitors, which is more than the \\(75\\) of Sunday."
      },
      {
        "misconceptionId": "G4-MODE:d16-C",
        "description": "Chose Yes, because \\(85\\) is the biggest number in the table, and the biggest number is always more than half",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because \\(85\\) is the biggest number in the table, and the biggest number is always more than half\".",
        "remediation": "Treated the biggest number as more than half without finding the total. Half of \\(200\\) is \\(100\\), and \\(85\\) is less."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the visitors to a science fair on four days. How many visitors came on the four days in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 353 176\" width=\"353\" height=\"176\" role=\"img\" aria-label=\"A vertical bar chart titled “Science fair visitors”, showing visitors for Thursday, Friday, Saturday and Sunday; one square is 100 visitors and the axis is numbered every 100 from 0 to 400; values: Friday 300, Sunday 100; the bars for Thursday and Saturday are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Science fair visitors”, showing visitors for Thursday, Friday, Saturday and Sunday; one square is 100 visitors and the axis is numbered every 100 from 0 to 400; values: Friday 300, Sunday 100; the bars for Thursday and Saturday are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"353\" height=\"176\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"176.2\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Science fair visitors</text>\n<line class=\"grid\" x1=\"44.32\" y1=\"144\" x2=\"338.4\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"124\" x2=\"338.4\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"104\" x2=\"338.4\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"84\" x2=\"338.4\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"64\" x2=\"338.4\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">visitors</text>\n<text class=\"tick\" x=\"38.32\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"38.32\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"38.32\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">200</text>\n<text class=\"tick\" x=\"38.32\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">300</text>\n<text class=\"tick\" x=\"38.32\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">400</text>\n<text class=\"cat-label\" x=\"81.08\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Thursday\" fill=\"#1f2937\">Thursday</text>\n<text class=\"cat-label\" x=\"154.6\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Friday\" fill=\"#1f2937\">Friday</text>\n<text class=\"cat-label\" x=\"228.12\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Saturday\" fill=\"#1f2937\">Saturday</text>\n<text class=\"cat-label\" x=\"301.64\" y=\"160\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Sunday\" fill=\"#1f2937\">Sunday</text>\n<rect class=\"bar\" data-cat=\"Thursday\" x=\"65.08\" y=\"114\" width=\"32\" height=\"30\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Friday\" x=\"138.6\" y=\"84\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Saturday\" x=\"212.12\" y=\"94\" width=\"32\" height=\"50\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sunday\" x=\"285.64\" y=\"124\" width=\"32\" height=\"20\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"44.32\" y1=\"144\" x2=\"338.4\" y2=\"144\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"44.32\" y1=\"144\" x2=\"44.32\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(800\\) visitors",
        "correct": true,
        "feedback": "Correct. Thursday ends half way between \\(100\\) and \\(200\\), which is \\(150\\); Friday is \\(300\\); Saturday ends half way between \\(200\\) and \\(300\\), which is \\(250\\); Sunday is \\(100\\); \\(150 + 300 + 250 + 100 = 800\\) visitors. (fw: in Chapter 12 several steps are combined in one problem.)"
      },
      {
        "text": "\\(8\\) visitors",
        "correct": false,
        "feedback": "Chose \\(8\\) visitors. Added the squares of the four bars, \\(1\\) and a half, \\(3\\), \\(2\\) and a half and \\(1\\), and forgot that one square is \\(100\\) visitors.",
        "misconceptionId": "G4-BARHEIGHT:d17-B"
      },
      {
        "text": "\\(700\\) visitors",
        "correct": false,
        "feedback": "Chose \\(700\\) visitors. Read both bars that end half way between two lines as the lower line, \\(100\\) and \\(200\\), and added \\(100 + 300 + 200 + 100\\).",
        "misconceptionId": "G4-BARHEIGHT:d17-C"
      },
      {
        "text": "\\(900\\) visitors",
        "correct": false,
        "feedback": "Chose \\(900\\) visitors. Read both bars that end half way between two lines as the higher line, \\(200\\) and \\(300\\), and added \\(200 + 300 + 300 + 100\\).",
        "misconceptionId": "G4-BARHEIGHT:d17-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d17-B",
        "description": "Chose \\(8\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the squares of the four bars, \\(1\\) and a half, \\(3\\), \\(2\\) and a half and \\(1\\), and forgot that one square is \\(100\\) visitors.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d17-C",
        "description": "Chose \\(700\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read both bars that end half way between two lines as the lower line, \\(100\\) and \\(200\\), and added \\(100 + 300 + 200 + 100\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d17-D",
        "description": "Chose \\(900\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read both bars that end half way between two lines as the higher line, \\(200\\) and \\(300\\), and added \\(200 + 300 + 300 + 100\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "The line graph shown gives the temperature in a hill town hour by hour from the morning. By how many degrees did the temperature rise from hour \\(2\\) to hour \\(4\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354 316\" width=\"354\" height=\"316\" role=\"img\" aria-label=\"A temperature graph drawn on a coordinate grid with t from 0 to 8 and T from 0 to 40; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 10), the point at t = 2, the point at t = 4, (6, 30), (8, 15); the T values at t = 2 and 4 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A temperature graph drawn on a coordinate grid with t from 0 to 8 and T from 0 to 40; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 10), the point at t = 2, the point at t = 4, (6, 30), (8, 15); the T values at t = 2 and 4 are to be read from the graph.</title>\n<text class=\"caption\" x=\"177.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">temperature graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"258\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"258\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"258\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"258\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"258\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"258\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"258\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"258\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"282\" x2=\"270\" y2=\"282\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,282 267,277 267,287\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"292\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"302\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (degrees)</text>\n<text class=\"xt\" x=\"62\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"297\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"297\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,226 90,170 146,86 202,114 258,198\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"226\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"86\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"114\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"198\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(55\\) degrees",
        "correct": false,
        "feedback": "Chose \\(55\\) degrees. Added the readings at hour \\(2\\) and hour \\(4\\), \\(20\\) and \\(35\\), when a rise is the difference between two readings. A sum tells nothing about how far the line went up.",
        "misconceptionId": "G4-LINEGRAPH:d18-A"
      },
      {
        "text": "\\(35\\) degrees",
        "correct": false,
        "feedback": "Chose \\(35\\) degrees. Gave the reading at hour \\(4\\) itself as the rise, so the starting reading at hour \\(2\\) was left out. The rise is only the part gained after hour \\(2\\).",
        "misconceptionId": "G4-INCOMPLETE:d18-B"
      },
      {
        "text": "\\(20\\) degrees",
        "correct": false,
        "feedback": "Chose \\(20\\) degrees. Gave the reading at hour \\(2\\) as the rise, so the later reading at hour \\(4\\) was not used. The rise needs both readings.",
        "misconceptionId": "G4-OTHER:d18-C"
      },
      {
        "text": "\\(15\\) degrees",
        "correct": true,
        "feedback": "Correct. The graph reads \\(20\\) degrees at hour \\(2\\) and \\(35\\) degrees at hour \\(4\\), and \\(35 − 20 = 15\\) degrees."
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d18-A",
        "description": "Chose \\(55\\) degrees",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Added the readings at hour \\(2\\) and hour \\(4\\), \\(20\\) and \\(35\\), when a rise is the difference between two readings.",
        "remediation": "A sum tells nothing about how far the line went up."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d18-B",
        "description": "Chose \\(35\\) degrees",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Gave the reading at hour \\(4\\) itself as the rise, so the starting reading at hour \\(2\\) was left out.",
        "remediation": "The rise is only the part gained after hour \\(2\\)."
      },
      {
        "misconceptionId": "G4-OTHER:d18-C",
        "description": "Chose \\(20\\) degrees",
        "rootCause": "Not Yet Grouped (Grade 4) — Gave the reading at hour \\(2\\) as the rise, so the later reading at hour \\(4\\) was not used.",
        "remediation": "The rise needs both readings."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "The canteen sales table in words shows juice \\(42\\) cups, tea \\(23\\) cups, milk \\(15\\) cups and coffee \\(11\\) cups. How many more cups of the drink sold most than the two drinks sold least together?",
    "options": [
      {
        "text": "\\(19\\) more cups",
        "correct": false,
        "feedback": "Chose \\(19\\) more cups. Compared juice with tea only, \\(42 − 23\\), so the two drinks sold least were never added.",
        "misconceptionId": "G4-STOPPED:d19-A"
      },
      {
        "text": "\\(16\\) more cups",
        "correct": true,
        "feedback": "Correct. Juice sold most, and the two least are milk and coffee, \\(15 + 11 = 26\\), so \\(42 − 26 = 16\\) more cups."
      },
      {
        "text": "\\(4\\) more cups",
        "correct": false,
        "feedback": "Chose \\(4\\) more cups. Added tea and milk, \\(23 + 15 = 38\\), as the two least and subtracted that from \\(42\\), so the wrong two drinks were used.",
        "misconceptionId": "G4-COMPARE:d19-C"
      },
      {
        "text": "\\(31\\) more cups",
        "correct": false,
        "feedback": "Chose \\(31\\) more cups. Compared juice with coffee only, \\(42 − 11\\), so the milk count was left out of the two least.",
        "misconceptionId": "G4-INCOMPLETE:d19-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d19-A",
        "description": "Chose \\(19\\) more cups",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Compared juice with tea only, \\(42 − 23\\), so the two drinks sold least were never added.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-COMPARE:d19-C",
        "description": "Chose \\(4\\) more cups",
        "rootCause": "Values Not Actually Compared — Added tea and milk, \\(23 + 15 = 38\\), as the two least and subtracted that from \\(42\\), so the wrong two drinks were used.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d19-D",
        "description": "Chose \\(31\\) more cups",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Compared juice with coffee only, \\(42 − 11\\), so the milk count was left out of the two least.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "Rohan wrote down the rupees in his savings box every two months: ₹ \\(40\\) at the start, ₹ \\(70\\) at month \\(2\\), ₹ \\(100\\) at month \\(4\\), ₹ \\(90\\) at month \\(6\\) and ₹ \\(135\\) at month \\(8\\). How many rupees did the box gain from the start to month \\(2\\) and from month \\(6\\) to month \\(8\\), altogether?",
    "options": [
      {
        "text": "₹ \\(45\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(45\\). Found only the gain from month \\(6\\) to month \\(8\\), \\(135 − 90 = 45\\), and left out the gain from the start to month \\(2\\).",
        "misconceptionId": "G4-INCOMPLETE:d20-A"
      },
      {
        "text": "₹ \\(85\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(85\\). Added the first reading of ₹ \\(40\\) to the last gain of ₹ \\(45\\) instead of adding the first gain of ₹ \\(30\\). A gain is a difference, not a reading.",
        "misconceptionId": "G4-OPSWAP:d20-B"
      },
      {
        "text": "₹ \\(75\\)",
        "correct": true,
        "feedback": "Correct. The first gain is \\(70 − 40\\) = ₹ \\(30\\) and the last gain is \\(135 − 90\\) = ₹ \\(45\\), so \\(30 + 45\\) = ₹ \\(75\\)."
      },
      {
        "text": "₹ \\(95\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(95\\). Took one gain from the start to month \\(8\\), \\(135 − 40 = 95\\), so the rise to month \\(4\\) and the fall to month \\(6\\) were counted inside it. Only two parts were asked for.",
        "misconceptionId": "G4-COUNT:d20-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d20-A",
        "description": "Chose ₹ \\(45\\)",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Found only the gain from month \\(6\\) to month \\(8\\), \\(135 − 90 = 45\\), and left out the gain from the start to month \\(2\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:d20-B",
        "description": "Chose ₹ \\(85\\)",
        "rootCause": "Wrong Operation Substituted — Added the first reading of ₹ \\(40\\) to the last gain of ₹ \\(45\\) instead of adding the first gain of ₹ \\(30\\).",
        "remediation": "A gain is a difference, not a reading."
      },
      {
        "misconceptionId": "G4-COUNT:d20-D",
        "description": "Chose ₹ \\(95\\)",
        "rootCause": "Counting Off-By-One — Took one gain from the start to month \\(8\\), \\(135 − 40 = 95\\), so the rise to month \\(4\\) and the fall to month \\(6\\) were counted inside it.",
        "remediation": "Only two parts were asked for."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "A kho kho team played four matches, and the pictogram shown gives the points scored in each match. How many more points did the team score in Match One and Match Two together than in Match Three and Match Four together?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 381 240\" width=\"381\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Points scored in four kho kho matches”, with rows for Match One, Match Two, Match Three and Match Four; key: one circle stands for 10 points; Match Two 4 circles (40 points), Match Three 3 circles (30 points); the rows for Match One and Match Four show their circles, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Points scored in four kho kho matches”, with rows for Match One, Match Two, Match Three and Match Four; key: one circle stands for 10 points; Match Two 4 circles (40 points), Match Three 3 circles (30 points); the rows for Match One and Match Four show their circles, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"381\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"190.05\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Points scored in four kho kho matches</text>\n<text class=\"cat-label\" x=\"125.38\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Match One\" fill=\"#1f2937\">Match One</text>\n<circle class=\"sym\" data-cat=\"Match One\" cx=\"151.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match One\" cx=\"181.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match One\" cx=\"211.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match One\" cx=\"241.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match One\" cx=\"271.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match One\" cx=\"301.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Match One\" d=\"M 331.38 50 A 12 12 0 0 0 331.38 74 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"36.72\" y1=\"80\" x2=\"343.38\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"125.38\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Match Two\" fill=\"#1f2937\">Match Two</text>\n<circle class=\"sym\" data-cat=\"Match Two\" cx=\"151.38\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match Two\" cx=\"181.38\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match Two\" cx=\"211.38\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match Two\" cx=\"241.38\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"36.72\" y1=\"116\" x2=\"343.38\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"125.38\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Match Three\" fill=\"#1f2937\">Match Three</text>\n<circle class=\"sym\" data-cat=\"Match Three\" cx=\"151.38\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match Three\" cx=\"181.38\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match Three\" cx=\"211.38\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"36.72\" y1=\"152\" x2=\"343.38\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"125.38\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Match Four\" fill=\"#1f2937\">Match Four</text>\n<circle class=\"sym\" data-cat=\"Match Four\" cx=\"151.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match Four\" cx=\"181.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match Four\" cx=\"211.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match Four\" cx=\"241.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Match Four\" cx=\"271.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"36.72\" y1=\"188\" x2=\"343.38\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"48.72\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"68.72\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 points</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(20\\) points",
        "correct": false,
        "feedback": "Chose \\(20\\) points. Left out the half circle in the Match One row, so that match was given \\(60\\) points and \\(100 − 80\\) was worked out.",
        "misconceptionId": "G4-KEY:d21-A"
      },
      {
        "text": "\\(25\\) points",
        "correct": true,
        "feedback": "Correct. Match One and Match Two give \\(65 + 40 = 105\\) points, Match Three and Match Four give \\(30 + 50 = 80\\) points, and \\(105 − 80 = 25\\) points."
      },
      {
        "text": "\\(30\\) points",
        "correct": false,
        "feedback": "Chose \\(30\\) points. Counted the half circle in the Match One row as a whole circle, so that match was given \\(70\\) points and \\(110 − 80\\) was worked out.",
        "misconceptionId": "G4-KEY:d21-C"
      },
      {
        "text": "\\(185\\) points",
        "correct": false,
        "feedback": "Chose \\(185\\) points. Added all four rows, \\(65 + 40 + 30 + 50\\), when the question asks how many more one pair of matches scored than the other pair.",
        "misconceptionId": "G4-WRONGQ:d21-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d21-A",
        "description": "Chose \\(20\\) points",
        "rootCause": "Pictogram Key Not Used — Left out the half circle in the Match One row, so that match was given \\(60\\) points and \\(100 − 80\\) was worked out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d21-C",
        "description": "Chose \\(30\\) points",
        "rootCause": "Pictogram Key Not Used — Counted the half circle in the Match One row as a whole circle, so that match was given \\(70\\) points and \\(110 − 80\\) was worked out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-WRONGQ:d21-D",
        "description": "Chose \\(185\\) points",
        "rootCause": "Wrong Value Reported — Added all four rows, \\(65 + 40 + 30 + 50\\), when the question asks how many more one pair of matches scored than the other pair.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "The bar chart shown gives the favourite sport of the children in a school. How many more votes did the mode get than the sport with the fewest votes?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 426 256\" width=\"426\" height=\"256\" role=\"img\" aria-label=\"A vertical bar chart titled “Favourite sport”, showing votes for cricket, kabaddi, football, chess and hockey; one square is 20 votes and the axis is numbered every 20 from 0 to 160; values: cricket 70, football 50, chess 30, hockey 90; the bar for kabaddi is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Favourite sport”, showing votes for cricket, kabaddi, football, chess and hockey; one square is 20 votes and the axis is numbered every 20 from 0 to 160; values: cricket 70, football 50, chess 30, hockey 90; the bar for kabaddi is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"426\" height=\"256\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"212.96\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Favourite sport</text>\n<line class=\"grid\" x1=\"44.32\" y1=\"224\" x2=\"411.92\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"204\" x2=\"411.92\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"184\" x2=\"411.92\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"164\" x2=\"411.92\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"144\" x2=\"411.92\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"124\" x2=\"411.92\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"104\" x2=\"411.92\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"84\" x2=\"411.92\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"64\" x2=\"411.92\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">votes</text>\n<text class=\"tick\" x=\"38.32\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"38.32\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"38.32\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"38.32\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"38.32\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">80</text>\n<text class=\"tick\" x=\"38.32\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"38.32\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">120</text>\n<text class=\"tick\" x=\"38.32\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">140</text>\n<text class=\"tick\" x=\"38.32\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">160</text>\n<text class=\"cat-label\" x=\"81.08\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"cricket\" fill=\"#1f2937\">cricket</text>\n<text class=\"cat-label\" x=\"154.6\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"kabaddi\" fill=\"#1f2937\">kabaddi</text>\n<text class=\"cat-label\" x=\"228.12\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"football\" fill=\"#1f2937\">football</text>\n<text class=\"cat-label\" x=\"301.64\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"chess\" fill=\"#1f2937\">chess</text>\n<text class=\"cat-label\" x=\"375.16\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"hockey\" fill=\"#1f2937\">hockey</text>\n<rect class=\"bar\" data-cat=\"cricket\" x=\"65.08\" y=\"154\" width=\"32\" height=\"70\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"kabaddi\" x=\"138.6\" y=\"94\" width=\"32\" height=\"130\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"football\" x=\"212.12\" y=\"174\" width=\"32\" height=\"50\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"chess\" x=\"285.64\" y=\"194\" width=\"32\" height=\"30\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"hockey\" x=\"359.16\" y=\"134\" width=\"32\" height=\"90\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"44.32\" y1=\"224\" x2=\"411.92\" y2=\"224\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"44.32\" y1=\"224\" x2=\"44.32\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(100\\) votes",
        "correct": true,
        "feedback": "Correct. The kabaddi bar is the tallest, \\(6\\) whole squares and a half square, so \\(6 × 20 = 120\\) and half of \\(20\\) is \\(10\\), which is \\(130\\) votes. The chess bar has the fewest, \\(30\\) votes, and \\(130 − 30 = 100\\) votes."
      },
      {
        "text": "\\(130\\) votes",
        "correct": false,
        "feedback": "Chose \\(130\\) votes. Gave the votes of the mode itself and did not take away the votes of the sport with the fewest. The question asks how many more.",
        "misconceptionId": "G4-MODE:d22-B"
      },
      {
        "text": "\\(40\\) votes",
        "correct": false,
        "feedback": "Chose \\(40\\) votes. Took the sport with the next most votes, hockey, away from the mode instead of the sport with the fewest. \\(130 − 90 = 40\\), and hockey does not have the fewest.",
        "misconceptionId": "G4-MODE:d22-C"
      },
      {
        "text": "\\(110\\) votes",
        "correct": false,
        "feedback": "Chose \\(110\\) votes. Counted the half square at the top of the kabaddi bar as a whole square, which makes \\(7 × 20 = 140\\) votes, and took \\(30\\) away. A half square is only \\(10\\) votes.",
        "misconceptionId": "G4-KEY:d22-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d22-B",
        "description": "Chose \\(130\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Gave the votes of the mode itself and did not take away the votes of the sport with the fewest.",
        "remediation": "The question asks how many more."
      },
      {
        "misconceptionId": "G4-MODE:d22-C",
        "description": "Chose \\(40\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Took the sport with the next most votes, hockey, away from the mode instead of the sport with the fewest.",
        "remediation": "\\(130 − 90 = 40\\), and hockey does not have the fewest."
      },
      {
        "misconceptionId": "G4-KEY:d22-D",
        "description": "Chose \\(110\\) votes",
        "rootCause": "Pictogram Key Not Used — Counted the half square at the top of the kabaddi bar as a whole square, which makes \\(7 × 20 = 140\\) votes, and took \\(30\\) away.",
        "remediation": "A half square is only \\(10\\) votes."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the rain that fell in three weeks. Dev says that the three weeks together had \\(24\\) millimetres of rain, but his answer is wrong. What mistake did Dev make?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 219 350\" width=\"219\" height=\"350\" role=\"img\" aria-label=\"A vertical bar chart titled “Weekly rain”, showing millimetres for Week One, Week Two and Week Three; one square is 2 millimetres and the axis is numbered every 2 from 0 to 24; the bars for Week One, Week Two and Week Three are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Weekly rain”, showing millimetres for Week One, Week Two and Week Three; one square is 2 millimetres and the axis is numbered every 2 from 0 to 24; the bars for Week One, Week Two and Week Three are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"219\" height=\"350\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"109.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Weekly rain</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"304\" x2=\"204.88\" y2=\"304\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"284\" x2=\"204.88\" y2=\"284\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"204.88\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"204.88\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"204.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"204.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"204.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"204.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"204.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"204.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"204.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"204.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"204.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">millimetres</text>\n<text class=\"tick\" x=\"30.88\" y=\"308\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"288\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week One\" fill=\"#1f2937\">Week</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week One\" fill=\"#1f2937\">One</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week Two\" fill=\"#1f2937\">Week</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week Two\" fill=\"#1f2937\">Two</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week Three\" fill=\"#1f2937\">Week</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"334\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Week Three\" fill=\"#1f2937\">Three</text>\n<rect class=\"bar\" data-cat=\"Week One\" x=\"48.88\" y=\"144\" width=\"32\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week Two\" x=\"104.88\" y=\"204\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Week Three\" x=\"160.88\" y=\"84\" width=\"32\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"304\" x2=\"204.88\" y2=\"304\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"304\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "Dev read every bar one square too short",
        "correct": false,
        "feedback": "Chose that Dev read every bar one square too short. Worked out that reading each bar one square short would give \\(7 + 4 + 10 = 21\\) squares, which is \\(42\\) millimetres, not the \\(24\\) millimetres Dev found.",
        "misconceptionId": "G4-BARHEIGHT:d23-A"
      },
      {
        "text": "Dev left out the shortest bar when he added",
        "correct": false,
        "feedback": "Chose that Dev left out the shortest bar. Worked out that leaving out the Week Two bar would give \\(16 + 22 = 38\\) millimetres, not the \\(24\\) millimetres Dev found.",
        "misconceptionId": "G4-BARHEIGHT:d23-B"
      },
      {
        "text": "Dev added up the squares of the three bars and did not use what one square stands for",
        "correct": true,
        "feedback": "Correct. The bars are \\(8\\), \\(5\\) and \\(11\\) squares, and \\(8 + 5 + 11 = 24\\), which is Dev's answer, so he added the squares and did not use that one square is \\(2\\) millimetres."
      },
      {
        "text": "Dev took the shortest bar from the tallest bar instead of adding the three bars",
        "correct": false,
        "feedback": "Chose that Dev took the shortest bar from the tallest bar. Worked out that \\(22 − 10 = 12\\) millimetres, not the \\(24\\) millimetres Dev found.",
        "misconceptionId": "G4-BARHEIGHT:d23-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d23-A",
        "description": "Chose Dev read every bar one square too short",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Worked out that reading each bar one square short would give \\(7 + 4 + 10 = 21\\) squares, which is \\(42\\) millimetres, not the \\(24\\) millimetres Dev found.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d23-B",
        "description": "Chose Dev left out the shortest bar when he added",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Worked out that leaving out the Week Two bar would give \\(16 + 22 = 38\\) millimetres, not the \\(24\\) millimetres Dev found.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d23-D",
        "description": "Chose Dev took the shortest bar from the tallest bar instead of adding the three bars",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Worked out that \\(22 − 10 = 12\\) millimetres, not the \\(24\\) millimetres Dev found.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A raffle box holds \\(24\\) pink tickets, \\(4\\) white tickets and \\(2\\) yellow tickets. Tara says: There are more pink tickets than any other colour, so picking a pink ticket is certain. Which sentence shows Tara's mistake?",
    "options": [
      {
        "text": "There is no mistake, because the colour with the most tickets is the one that must be picked",
        "correct": false,
        "feedback": "Chose There is no mistake. Took the colour with the most tickets to be the colour that must come out. Most tickets makes pink likely, but the white and yellow tickets can still be picked.",
        "misconceptionId": "G4-STEP:d24-A"
      },
      {
        "text": "The word should be unlikely, because pink is only \\(1\\) of the \\(3\\) colours in the box",
        "correct": false,
        "feedback": "Chose unlikely. Counted the colours, \\(1\\) pink out of \\(3\\) colours, instead of the tickets. The tickets matter, and \\(24\\) of the \\(30\\) tickets are pink.",
        "misconceptionId": "G4-WRONGOP:d24-B"
      },
      {
        "text": "The word should be impossible, because the box also holds tickets of other colours",
        "correct": false,
        "feedback": "Chose impossible. Argued that tickets of other colours spoil the pink pick completely. The \\(24\\) pink tickets are in the box, so a pink pick can happen and is far from impossible.",
        "misconceptionId": "G4-CHANCE:d24-C"
      },
      {
        "text": "\\(30\\) tickets are in the box and \\(6\\) of them are not pink, so a ticket of another colour can still come out and pink is likely, not certain",
        "correct": true,
        "feedback": "Correct. The box holds \\(24 + 4 + 2 = 30\\) tickets and \\(4 + 2 = 6\\) are not pink, so a ticket of another colour can still come out, and pink is likely, not certain."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STEP:d24-A",
        "description": "Chose There is no mistake, because the colour with the most tickets is the one that must be picked",
        "rootCause": "Error Location Misidentified — Took the colour with the most tickets to be the colour that must come out.",
        "remediation": "Most tickets makes pink likely, but the white and yellow tickets can still be picked."
      },
      {
        "misconceptionId": "G4-WRONGOP:d24-B",
        "description": "Chose The word should be unlikely, because pink is only \\(1\\) of the \\(3\\) colours in the box",
        "rootCause": "Wrong Operation Substituted — Counted the colours, \\(1\\) pink out of \\(3\\) colours, instead of the tickets.",
        "remediation": "The tickets matter, and \\(24\\) of the \\(30\\) tickets are pink."
      },
      {
        "misconceptionId": "G4-CHANCE:d24-C",
        "description": "Chose The word should be impossible, because the box also holds tickets of other colours",
        "rootCause": "Chance Judged Without Checking Every Outcome — Argued that tickets of other colours spoil the pink pick completely.",
        "remediation": "The \\(24\\) pink tickets are in the box, so a pink pick can happen and is far from impossible."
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
    "question": "A library lent \\(52\\) books in a week to the children of Class \\(4\\). The table in words shows story books \\(18\\), comics \\(11\\) and science books \\(9\\), and all the other books lent were poem books. How many more poem books than science books were lent?",
    "options": [
      {
        "text": "\\(3\\) more books",
        "correct": false,
        "feedback": "Chose \\(3\\) more books. Found the \\(14\\) poem books correctly but then subtracted the \\(11\\) comics, so the poem books were compared with the wrong row.",
        "misconceptionId": "G4-COMPARE:r1-A"
      },
      {
        "text": "\\(16\\) more books",
        "correct": false,
        "feedback": "Chose \\(16\\) more books. Took the story books and science books from \\(52\\) to get \\(25\\) poem books, left out the comics, and then subtracted \\(9\\).",
        "misconceptionId": "G4-INCOMPLETE:r1-B"
      },
      {
        "text": "\\(23\\) more books",
        "correct": false,
        "feedback": "Chose \\(23\\) more books. Found the \\(14\\) poem books and then added the \\(9\\) science books instead of subtracting them.",
        "misconceptionId": "G4-OPSWAP:r1-C"
      },
      {
        "text": "\\(5\\) more books",
        "correct": true,
        "feedback": "Correct. The three rows make \\(18 + 11 + 9 = 38\\), so \\(52 − 38 = 14\\) poem books, and \\(14 − 9 = 5\\) more books."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding a missing frequency from a total and comparing it with another category.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:r1-A",
        "description": "Chose \\(3\\) more books",
        "rootCause": "Values Not Actually Compared — Found the \\(14\\) poem books correctly but then subtracted the \\(11\\) comics, so the poem books were compared with the wrong row.",
        "remediation": "Work out each value before comparing; do not judge by how a number looks."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r1-B",
        "description": "Chose \\(16\\) more books",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the story books and science books from \\(52\\) to get \\(25\\) poem books, left out the comics, and then subtracted \\(9\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:r1-C",
        "description": "Chose \\(23\\) more books",
        "rootCause": "Wrong Operation Substituted — Found the \\(14\\) poem books and then added the \\(9\\) science books instead of subtracting them.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the temperature in a coastal town every two hours after sunrise. How many degrees warmer was the hottest time than the coolest time?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 652\" width=\"410\" height=\"652\" role=\"img\" aria-label=\"A sea breeze graph drawn on a coordinate grid with t from 0 to 10 and T from 0 to 40; one square across is 1 hour and one square up is 2 degrees; a graph is drawn in straight sections through the point at t = 0, (2, 26), (4, 38), (6, 32), (8, 20), (10, 18); the T value at t = 0 is to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A sea breeze graph drawn on a coordinate grid with t from 0 to 10 and T from 0 to 40; one square across is 1 hour and one square up is 2 degrees; a graph is drawn in straight sections through the point at t = 0, (2, 26), (4, 38), (6, 32), (8, 20), (10, 18); the T value at t = 0 is to be read from the graph.</title>\n<text class=\"caption\" x=\"205.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">sea breeze graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"314\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"314\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"314\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"314\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"314\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"314\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"314\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"314\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"314\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"314\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"326\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,618 323,613 323,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (degrees)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,394 90,254 146,86 202,170 258,338 314,366\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"394\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"254\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"86\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"338\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"366\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(2\\) degrees",
        "correct": false,
        "feedback": "Chose \\(2\\) degrees. Took the first corner from the last corner, \\(18 − 16 = 2\\), as if the two ends of the line were the coolest and the hottest times. The hottest corner is in the middle of the line.",
        "misconceptionId": "G4-LINEGRAPH:r2-A"
      },
      {
        "text": "\\(22\\) degrees",
        "correct": true,
        "feedback": "Correct. The hottest corner is \\(38\\) degrees and the coolest corner is \\(16\\) degrees, so \\(38 − 16 = 22\\) degrees."
      },
      {
        "text": "\\(20\\) degrees",
        "correct": false,
        "feedback": "Chose \\(20\\) degrees. Took the corner at \\(10\\) hours as the coolest, which is \\(18\\) degrees and one square higher than the real lowest corner, and found \\(38 − 18 = 20\\).",
        "misconceptionId": "G4-LINEGRAPH:r2-C"
      },
      {
        "text": "\\(38\\) degrees",
        "correct": false,
        "feedback": "Chose \\(38\\) degrees. Gave the hottest reading and did not take the coolest reading away from it. The difference is \\(38 − 16 = 22\\) degrees.",
        "misconceptionId": "G4-STOPPED:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many more litres a tank held at its fullest than at its emptiest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:r2-A",
        "description": "Chose \\(2\\) degrees",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the first corner from the last corner, \\(18 − 16 = 2\\), as if the two ends of the line were the coolest and the hottest times.",
        "remediation": "The hottest corner is in the middle of the line."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r2-C",
        "description": "Chose \\(20\\) degrees",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the corner at \\(10\\) hours as the coolest, which is \\(18\\) degrees and one square higher than the real lowest corner, and found \\(38 − 18 = 20\\).",
        "remediation": "Read each corner across to the side axis; a level part means no change, a rising part an increase."
      },
      {
        "misconceptionId": "G4-STOPPED:r2-D",
        "description": "Chose \\(38\\) degrees",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Gave the hottest reading and did not take the coolest reading away from it.",
        "remediation": "The difference is \\(38 − 16 = 22\\) degrees."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "The pictogram shown gives the rainy days in four towns of Telangana in one month. The total of the rainy days of the four towns is to be shown by circles, with one circle standing for \\(10\\) days. How many circles stand for all the rainy days together?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 401 240\" width=\"401\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Rainy days in four towns”, with rows for Adilabad, Medak, Nalgonda and Khammam; key: one circle stands for 2 days; Adilabad 6 circles (12 days), Nalgonda 5 circles (10 days), Khammam 9 circles (18 days); the row for Medak shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Rainy days in four towns”, with rows for Adilabad, Medak, Nalgonda and Khammam; key: one circle stands for 2 days; Adilabad 6 circles (12 days), Nalgonda 5 circles (10 days), Khammam 9 circles (18 days); the row for Medak shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"401\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"200.24\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Rainy days in four towns</text>\n<text class=\"cat-label\" x=\"78.48\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Adilabad\" fill=\"#1f2937\">Adilabad</text>\n<circle class=\"sym\" data-cat=\"Adilabad\" cx=\"104.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Adilabad\" cx=\"134.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Adilabad\" cx=\"164.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Adilabad\" cx=\"194.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Adilabad\" cx=\"224.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Adilabad\" cx=\"254.48\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"386.48\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"78.48\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Medak\" fill=\"#1f2937\">Medak</text>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"104.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"134.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"164.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"194.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"224.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"254.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"284.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"314.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"344.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Medak\" cx=\"374.48\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"386.48\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"78.48\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Nalgonda\" fill=\"#1f2937\">Nalgonda</text>\n<circle class=\"sym\" data-cat=\"Nalgonda\" cx=\"104.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Nalgonda\" cx=\"134.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Nalgonda\" cx=\"164.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Nalgonda\" cx=\"194.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Nalgonda\" cx=\"224.48\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"386.48\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"78.48\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Khammam\" fill=\"#1f2937\">Khammam</text>\n<circle class=\"sym\" data-cat=\"Khammam\" cx=\"104.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Khammam\" cx=\"134.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Khammam\" cx=\"164.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Khammam\" cx=\"194.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Khammam\" cx=\"224.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Khammam\" cx=\"254.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Khammam\" cx=\"284.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Khammam\" cx=\"314.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Khammam\" cx=\"344.48\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"386.48\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 2 days</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) circles",
        "correct": false,
        "feedback": "Chose \\(5\\) circles. Read the Nalgonda row, \\(10\\) days, in place of the Medak row, so the total came to \\(50\\) days and \\(50 ÷ 10 = 5\\).",
        "misconceptionId": "G4-KEY:r3-A"
      },
      {
        "text": "\\(4\\) circles",
        "correct": false,
        "feedback": "Chose \\(4\\) circles. Left the Medak row out of the total, so only \\(40\\) days were counted, and \\(40 ÷ 10 = 4\\).",
        "misconceptionId": "G4-INCOMPLETE:r3-B"
      },
      {
        "text": "\\(6\\) circles",
        "correct": true,
        "feedback": "Correct. The rows have \\(6\\), \\(10\\), \\(5\\) and \\(9\\) circles of \\(2\\) days, which is \\(60\\) days in all; \\(60 ÷ 10 = 6\\) circles."
      },
      {
        "text": "\\(60\\) circles",
        "correct": false,
        "feedback": "Chose \\(60\\) circles. Found the \\(60\\) rainy days in all and gave that total as the number of circles, without dividing by the \\(10\\) days that one new circle stands for.",
        "misconceptionId": "G4-KEY:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the total of a pictogram and then giving it with a new key.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:r3-A",
        "description": "Chose \\(5\\) circles",
        "rootCause": "Pictogram Key Not Used — Read the Nalgonda row, \\(10\\) days, in place of the Medak row, so the total came to \\(50\\) days and \\(50 ÷ 10 = 5\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r3-B",
        "description": "Chose \\(4\\) circles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left the Medak row out of the total, so only \\(40\\) days were counted, and \\(40 ÷ 10 = 4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-KEY:r3-D",
        "description": "Chose \\(60\\) circles",
        "rootCause": "Pictogram Key Not Used — Found the \\(60\\) rainy days in all and gave that total as the number of circles, without dividing by the \\(10\\) days that one new circle stands for.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A teacher records the marks of \\(30\\) children in a spelling test out of \\(10\\). The results were \\(7\\) marks \\(9\\) children, \\(8\\) marks \\(14\\) children and \\(9\\) marks \\(7\\) children. Tara says that \\(8\\) marks is the mode, so more than half of the class got \\(8\\) marks. Is Tara right, and why?",
    "options": [
      {
        "text": "No, because \\(8\\) marks is the mode, but \\(14\\) children is less than half of the \\(30\\) children",
        "correct": true,
        "feedback": "Correct. The mode is \\(8\\) marks with \\(14\\) children, half of \\(30\\) is \\(15\\), and \\(14\\) is less than \\(15\\), so fewer than half of the class got \\(8\\) marks."
      },
      {
        "text": "Yes, because the mode is the mark that most children got, and so more than half of them",
        "correct": false,
        "feedback": "Chose \"Yes, because the mode is the mark that most children got, and so more than half of them\". Read the mode as a majority of the class. The mode only needs more children than any other mark.",
        "misconceptionId": "G4-MODE:r4-B"
      },
      {
        "text": "No, because the mode is \\(14\\), the number of children who got it, and not \\(8\\) marks",
        "correct": false,
        "feedback": "Chose \"No, because the mode is \\(14\\), the number of children who got it, and not \\(8\\) marks\". Gave the number of children as the mode. The mode is the mark, and \\(14\\) only tells how many children got it.",
        "misconceptionId": "G4-MODE:r4-C"
      },
      {
        "text": "No, because the mode is \\(9\\) marks, the biggest mark in the table",
        "correct": false,
        "feedback": "Chose \"No, because the mode is \\(9\\) marks, the biggest mark in the table\". Took the biggest mark as the mode. Only \\(7\\) children got \\(9\\) marks, which is fewer than the \\(14\\) children who got \\(8\\) marks.",
        "misconceptionId": "G4-MODE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing whether the mode of a table is more than half of all the data.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:r4-B",
        "description": "Chose Yes, because the mode is the mark that most children got, and so more than half of them",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is the mark that most children got, and so more than half of them\".",
        "remediation": "Read the mode as a majority of the class. The mode only needs more children than any other mark."
      },
      {
        "misconceptionId": "G4-MODE:r4-C",
        "description": "Chose No, because the mode is \\(14\\), the number of children who got it, and not \\(8\\) marks",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is \\(14\\), the number of children who got it, and not \\(8\\) marks\".",
        "remediation": "Gave the number of children as the mode. The mode is the mark, and \\(14\\) only tells how many children got it."
      },
      {
        "misconceptionId": "G4-MODE:r4-D",
        "description": "Chose No, because the mode is \\(9\\) marks, the biggest mark in the table",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is \\(9\\) marks, the biggest mark in the table\".",
        "remediation": "Took the biggest mark as the mode. Only \\(7\\) children got \\(9\\) marks, which is fewer than the \\(14\\) children who got \\(8\\) marks."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the votes four children got for school captain. How many votes more did the child with the longest bar get than the child with the shortest bar?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 249 246\" width=\"249\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Votes for captain”, showing votes for Ishaan, Sneha, Ananya and Zoya; one square is 10 votes and the axis is numbered every 10 from 0 to 80; values: Sneha 40, Zoya 50; the bars for Ishaan and Ananya are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Votes for captain”, showing votes for Ishaan, Sneha, Ananya and Zoya; one square is 10 votes and the axis is numbered every 10 from 0 to 80; values: Sneha 40, Zoya 50; the bars for Ishaan and Ananya are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"249\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"124.04\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Votes for captain</text>\n<line class=\"grid\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"86.64\" y1=\"44\" x2=\"86.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"106.64\" y1=\"44\" x2=\"106.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"126.64\" y1=\"44\" x2=\"126.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"146.64\" y1=\"44\" x2=\"146.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"166.64\" y1=\"44\" x2=\"166.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"186.64\" y1=\"44\" x2=\"186.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"206.64\" y1=\"44\" x2=\"206.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"226.64\" y1=\"44\" x2=\"226.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"66.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"86.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"106.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"126.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"146.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"166.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"186.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"206.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">70</text>\n<text class=\"tick\" x=\"226.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">80</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Ishaan\" fill=\"#1f2937\">Ishaan</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Sneha\" fill=\"#1f2937\">Sneha</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Ananya\" fill=\"#1f2937\">Ananya</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Zoya\" fill=\"#1f2937\">Zoya</text>\n<rect class=\"bar\" data-cat=\"Ishaan\" x=\"66.64\" y=\"51\" width=\"130\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sneha\" x=\"66.64\" y=\"89\" width=\"80\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Ananya\" x=\"66.64\" y=\"127\" width=\"50\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Zoya\" x=\"66.64\" y=\"165\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"66.64\" y1=\"196\" x2=\"226.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"146.64\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">votes</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(40\\) votes",
        "correct": true,
        "feedback": "Correct. The longest bar ends half way between \\(60\\) and \\(70\\), which is \\(65\\); the shortest ends half way between \\(20\\) and \\(30\\), which is \\(25\\); \\(65 − 25 = 40\\) votes."
      },
      {
        "text": "\\(15\\) votes",
        "correct": false,
        "feedback": "Chose \\(15\\) votes. Took the Zoya bar of \\(50\\) votes from the longest bar and so found the gap to the second longest bar, not the shortest bar.",
        "misconceptionId": "G4-BARHEIGHT:r5-B"
      },
      {
        "text": "\\(90\\) votes",
        "correct": false,
        "feedback": "Chose \\(90\\) votes. Added the longest bar and the shortest bar instead of finding how much more one has than the other.",
        "misconceptionId": "G4-BARHEIGHT:r5-C"
      },
      {
        "text": "\\(45\\) votes",
        "correct": false,
        "feedback": "Chose \\(45\\) votes. Read the longest bar, which ends half way between two lines, as the higher line, \\(70\\), and worked out \\(70 − 25\\).",
        "misconceptionId": "G4-BARHEIGHT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many more the tallest bar has than the shortest bar when the bars end half way between two lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:r5-B",
        "description": "Chose \\(15\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Took the Zoya bar of \\(50\\) votes from the longest bar and so found the gap to the second longest bar, not the shortest bar.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r5-C",
        "description": "Chose \\(90\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the longest bar and the shortest bar instead of finding how much more one has than the other.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r5-D",
        "description": "Chose \\(45\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the longest bar, which ends half way between two lines, as the higher line, \\(70\\), and worked out \\(70 − 25\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "The pictogram shown gives the slips in a hat. Meera takes out one slip without looking. How likely is it that she takes a pink slip, and why?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 204\" width=\"200\" height=\"204\" role=\"img\" aria-label=\"A pictogram titled “Slips in a hat”, with rows for blue, green and pink; key: one circle stands for 10 slips; blue 4 circles (40 slips), green 3 circles (30 slips); the row for pink shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Slips in a hat”, with rows for blue, green and pink; key: one circle stands for 10 slips; blue 4 circles (40 slips), green 3 circles (30 slips); the row for pink shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"200\" height=\"204\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"100\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Slips in a hat</text>\n<text class=\"cat-label\" x=\"56.15\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"blue\" fill=\"#1f2937\">blue</text>\n<circle class=\"sym\" data-cat=\"blue\" cx=\"82.15\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"blue\" cx=\"112.15\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"blue\" cx=\"142.15\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"blue\" cx=\"172.15\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"15.85\" y1=\"80\" x2=\"184.15\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"56.15\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"green\" fill=\"#1f2937\">green</text>\n<circle class=\"sym\" data-cat=\"green\" cx=\"82.15\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"green\" cx=\"112.15\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"green\" cx=\"142.15\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"15.85\" y1=\"116\" x2=\"184.15\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"56.15\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"pink\" fill=\"#1f2937\">pink</text>\n<circle class=\"sym\" data-cat=\"pink\" cx=\"82.15\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"15.85\" y1=\"152\" x2=\"184.15\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"27.85\" cy=\"176\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"47.85\" y=\"180.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 slips</text>\n</svg></div>",
    "options": [
      {
        "text": "Impossible, because the pink row is the shortest row of the pictogram",
        "correct": false,
        "feedback": "Chose Impossible. Took the shortest row to be an empty row. The pink row still has a symbol, and each symbol stands for slips that are in the hat.",
        "misconceptionId": "G4-CHANCE:r6-A"
      },
      {
        "text": "Unlikely, because the pink row has far fewer symbols than the blue and green rows together",
        "correct": true,
        "feedback": "Correct. The pink row has \\(1\\) symbol and the blue and green rows have \\(4\\) and \\(3\\) symbols, so pink slips are far fewer and a pink pick is unlikely."
      },
      {
        "text": "Likely, because pink is one of the colours named in the pictogram",
        "correct": false,
        "feedback": "Chose Likely. Saw pink named in the pictogram and took a colour that is on the chart to be a colour that will probably come out. Only the number of symbols in the row tells how likely a colour is.",
        "misconceptionId": "G4-BARHEIGHT:r6-C"
      },
      {
        "text": "Certain, because pink is the last colour named in the pictogram",
        "correct": false,
        "feedback": "Chose Certain. Used the place of pink at the end of the list as a reason for it to be the pick. The order in which colours are named has nothing to do with how many slips there are.",
        "misconceptionId": "G4-CHANCE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a chart of what is in a container and then giving the chance word.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:r6-A",
        "description": "Chose Impossible, because the pink row is the shortest row of the pictogram",
        "rootCause": "Chance Judged Without Checking Every Outcome — Took the shortest row to be an empty row.",
        "remediation": "The pink row still has a symbol, and each symbol stands for slips that are in the hat."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r6-C",
        "description": "Chose Likely, because pink is one of the colours named in the pictogram",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Saw pink named in the pictogram and took a colour that is on the chart to be a colour that will probably come out.",
        "remediation": "Only the number of symbols in the row tells how likely a colour is."
      },
      {
        "misconceptionId": "G4-CHANCE:r6-D",
        "description": "Chose Certain, because pink is the last colour named in the pictogram",
        "rootCause": "Chance Judged Without Checking Every Outcome — Used the place of pink at the end of the list as a reason for it to be the pick.",
        "remediation": "The order in which colours are named has nothing to do with how many slips there are."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "A class sports survey table in words shows kho-kho \\(38\\) children, cricket \\(21\\), kabaddi \\(14\\) and football \\(9\\). How many more children chose the sport chosen most than the two sports chosen least together?",
    "options": [
      {
        "text": "\\(17\\) more children",
        "correct": false,
        "feedback": "Chose \\(17\\) more children. Compared kho-kho with cricket only, \\(38 − 21\\), so the two sports chosen least were never added.",
        "misconceptionId": "G4-STOPPED:r7-A"
      },
      {
        "text": "\\(23\\) more children",
        "correct": false,
        "feedback": "Chose \\(23\\) more children. Added the two sports chosen least, \\(14 + 9\\), and gave that sum as the answer without taking it from \\(38\\).",
        "misconceptionId": "G4-INCOMPLETE:r7-B"
      },
      {
        "text": "\\(15\\) more children",
        "correct": true,
        "feedback": "Correct. Kho-kho is chosen most, and the two least are kabaddi and football, \\(14 + 9 = 23\\), so \\(38 − 23 = 15\\) more children."
      },
      {
        "text": "\\(33\\) more children",
        "correct": false,
        "feedback": "Chose \\(33\\) more children. Subtracted the kabaddi count from \\(38\\) and then added the football count, \\(38 − 14 + 9\\), instead of subtracting both.",
        "misconceptionId": "G4-OPSWAP:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many more the most chosen category has than the two least chosen together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r7-A",
        "description": "Chose \\(17\\) more children",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Compared kho-kho with cricket only, \\(38 − 21\\), so the two sports chosen least were never added.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r7-B",
        "description": "Chose \\(23\\) more children",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the two sports chosen least, \\(14 + 9\\), and gave that sum as the answer without taking it from \\(38\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-OPSWAP:r7-D",
        "description": "Chose \\(33\\) more children",
        "rootCause": "Wrong Operation Substituted — Subtracted the kabaddi count from \\(38\\) and then added the football count, \\(38 − 14 + 9\\), instead of subtracting both.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "Aarav looks at a line graph of the number of people inside a museum. The line is level, above the bottom line of the graph, between \\(3\\) hours and \\(5\\) hours after opening. He says that where the line is level, nobody is inside the museum. Is he right, and why?",
    "options": [
      {
        "text": "Yes, because the museum closes whenever the line is level",
        "correct": false,
        "feedback": "Chose Yes, because the museum closes. Gave a reason that is not in the data. The graph says nothing about closing, and a level part shows only that the number of people stayed the same.",
        "misconceptionId": "G4-LINEGRAPH:r8-A"
      },
      {
        "text": "No, because a level part shows that everyone inside left at the same moment",
        "correct": false,
        "feedback": "Chose No, because everyone inside left at the same moment. Read a level line as a sudden drop, but a drop would make the line fall. A level line shows the number did not change.",
        "misconceptionId": "G4-LINEGRAPH:r8-B"
      },
      {
        "text": "Yes, because a line that stops rising shows that the people have run out",
        "correct": false,
        "feedback": "Chose Yes, because the line stops rising. Took a line that stops going up as a quantity that has run out, but a line that has run out would come down to the axis, and a level line stays at one height.",
        "misconceptionId": "G4-LINEGRAPH:r8-C"
      },
      {
        "text": "No, because a level part shows the number of people stayed the same, and the line is at the height of that number",
        "correct": true,
        "feedback": "Correct. A level part shows that the number of people stayed the same, and the height of the line there is how many were inside, so people were inside."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading what a level part of a line graph shows.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:r8-A",
        "description": "Chose Yes, because the museum closes whenever the line is level",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Because the museum closes.",
        "remediation": "Gave a reason that is not in the data. The graph says nothing about closing, and a level part shows only that the number of people stayed the same."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r8-B",
        "description": "Chose No, because a level part shows that everyone inside left at the same moment",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Because everyone inside left at the same moment.",
        "remediation": "Read a level line as a sudden drop, but a drop would make the line fall. A level line shows the number did not change."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r8-C",
        "description": "Chose Yes, because a line that stops rising shows that the people have run out",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Because the line stops rising.",
        "remediation": "Took a line that stops going up as a quantity that has run out, but a line that has run out would come down to the axis, and a level line stays at one height."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "A class collected stickers in four terms, and the pictogram shown gives the stickers of each term. How many more stickers were collected in Term One and Term Two together than in Term Three and Term Four together?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 334 240\" width=\"334\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Stickers collected in four terms”, with rows for Term One, Term Two, Term Three and Term Four; key: one square stands for 20 stickers; Term Two 4 squares (80 stickers), Term Three 3 squares (60 stickers); the rows for Term One and Term Four show their squares, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Stickers collected in four terms”, with rows for Term One, Term Two, Term Three and Term Four; key: one square stands for 20 stickers; Term Two 4 squares (80 stickers), Term Three 3 squares (60 stickers); the rows for Term One and Term Four show their squares, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"334\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"166.8\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Stickers collected in four terms</text>\n<text class=\"cat-label\" x=\"113.1\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Term One\" fill=\"#1f2937\">Term One</text>\n<rect class=\"sym\" data-cat=\"Term One\" x=\"127.1\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term One\" x=\"157.1\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term One\" x=\"187.1\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term One\" x=\"217.1\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term One\" x=\"247.1\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Term One\" x=\"277.1\" y=\"50\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"32.5\" y1=\"80\" x2=\"301.1\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"113.1\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Term Two\" fill=\"#1f2937\">Term Two</text>\n<rect class=\"sym\" data-cat=\"Term Two\" x=\"127.1\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term Two\" x=\"157.1\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term Two\" x=\"187.1\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term Two\" x=\"217.1\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"32.5\" y1=\"116\" x2=\"301.1\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"113.1\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Term Three\" fill=\"#1f2937\">Term Three</text>\n<rect class=\"sym\" data-cat=\"Term Three\" x=\"127.1\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term Three\" x=\"157.1\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term Three\" x=\"187.1\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"32.5\" y1=\"152\" x2=\"301.1\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"113.1\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Term Four\" fill=\"#1f2937\">Term Four</text>\n<rect class=\"sym\" data-cat=\"Term Four\" x=\"127.1\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term Four\" x=\"157.1\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Term Four\" x=\"187.1\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"32.5\" y1=\"188\" x2=\"301.1\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"32.5\" y=\"200\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"64.5\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 20 stickers</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(70\\) stickers",
        "correct": true,
        "feedback": "Correct. Term One and Term Two give \\(110 + 80 = 190\\) stickers, Term Three and Term Four give \\(60 + 60 = 120\\) stickers, and \\(190 − 120 = 70\\) stickers."
      },
      {
        "text": "\\(30\\) stickers",
        "correct": false,
        "feedback": "Chose \\(30\\) stickers. Paired Term One with Term Three and Term Two with Term Four, so \\(170 − 140\\) was worked out instead of \\(190 − 120\\).",
        "misconceptionId": "G4-WRONGOP:r9-B"
      },
      {
        "text": "\\(80\\) stickers",
        "correct": false,
        "feedback": "Chose \\(80\\) stickers. Counted the half square in the Term One row as a whole square, so that term was given \\(120\\) stickers and \\(200 − 120\\) was worked out.",
        "misconceptionId": "G4-KEY:r9-C"
      },
      {
        "text": "\\(130\\) stickers",
        "correct": false,
        "feedback": "Chose \\(130\\) stickers. Took only the Term Three row, \\(60\\) stickers, away from the first pair and left the Term Four row out, so \\(190 − 60\\) was worked out.",
        "misconceptionId": "G4-INCOMPLETE:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the difference between two pairs of pictogram rows when one row ends in a half symbol.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r9-B",
        "description": "Chose \\(30\\) stickers",
        "rootCause": "Wrong Operation Substituted — Paired Term One with Term Three and Term Two with Term Four, so \\(170 − 140\\) was worked out instead of \\(190 − 120\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-KEY:r9-C",
        "description": "Chose \\(80\\) stickers",
        "rootCause": "Pictogram Key Not Used — Counted the half square in the Term One row as a whole square, so that term was given \\(120\\) stickers and \\(200 − 120\\) was worked out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r9-D",
        "description": "Chose \\(130\\) stickers",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took only the Term Three row, \\(60\\) stickers, away from the first pair and left the Term Four row out, so \\(190 − 60\\) was worked out.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "The pictogram shown gives the favourite festival of the children in a school. How many more children chose the mode than the festival with the fewest children?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 355 240\" width=\"355\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Favourite festival”, with rows for Diwali, Holi, Eid and Pongal; key: one circle stands for 10 children; Holi 4 circles (40 children), Eid 5 and a half circles (55 children); the rows for Diwali and Pongal show their circles, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Favourite festival”, with rows for Diwali, Holi, Eid and Pongal; key: one circle stands for 10 children; Holi 4 circles (40 children), Eid 5 and a half circles (55 children); the rows for Diwali and Pongal show their circles, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"355\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"177.18\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Favourite festival</text>\n<text class=\"cat-label\" x=\"62.36\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Diwali\" fill=\"#1f2937\">Diwali</text>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"88.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"118.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"148.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"178.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"208.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"238.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"268.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diwali\" cx=\"298.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Diwali\" d=\"M 328.36 50 A 12 12 0 0 0 328.36 74 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"340.36\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Holi\" fill=\"#1f2937\">Holi</text>\n<circle class=\"sym\" data-cat=\"Holi\" cx=\"88.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Holi\" cx=\"118.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Holi\" cx=\"148.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Holi\" cx=\"178.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"340.36\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Eid\" fill=\"#1f2937\">Eid</text>\n<circle class=\"sym\" data-cat=\"Eid\" cx=\"88.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eid\" cx=\"118.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eid\" cx=\"148.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eid\" cx=\"178.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eid\" cx=\"208.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Eid\" d=\"M 238.36 122 A 12 12 0 0 0 238.36 146 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"340.36\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Pongal\" fill=\"#1f2937\">Pongal</text>\n<circle class=\"sym\" data-cat=\"Pongal\" cx=\"88.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Pongal\" cx=\"118.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Pongal\" cx=\"148.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"340.36\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 children</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) children",
        "correct": false,
        "feedback": "Chose \\(5\\) children. Counted the whole symbols only, \\(8\\) for the mode and \\(3\\) for the fewest, and forgot that each symbol stands for \\(10\\) children. \\(8 − 3 = 5\\) ignores both the key and the half symbol.",
        "misconceptionId": "G4-MODE:r10-A"
      },
      {
        "text": "\\(50\\) children",
        "correct": false,
        "feedback": "Chose \\(50\\) children. Counted the half symbol of the mode as nothing, which gives \\(8 × 10 = 80\\), and took \\(30\\) away. A half symbol is another \\(5\\) children.",
        "misconceptionId": "G4-MODE:r10-B"
      },
      {
        "text": "\\(55\\) children",
        "correct": true,
        "feedback": "Correct. The Diwali row has \\(8\\) whole symbols and a half symbol, \\(85\\) children, the Pongal row has \\(3\\) symbols, \\(30\\) children, and \\(85 − 30 = 55\\) children."
      },
      {
        "text": "\\(115\\) children",
        "correct": false,
        "feedback": "Chose \\(115\\) children. Added the children of the mode and of the festival with the fewest instead of finding the difference. \\(85 + 30 = 115\\) tells how many together, not how many more.",
        "misconceptionId": "G4-MODE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many more the mode got than the row with the fewest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:r10-A",
        "description": "Chose \\(5\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Counted the whole symbols only, \\(8\\) for the mode and \\(3\\) for the fewest, and forgot that each symbol stands for \\(10\\) children.",
        "remediation": "\\(8 − 3 = 5\\) ignores both the key and the half symbol."
      },
      {
        "misconceptionId": "G4-MODE:r10-B",
        "description": "Chose \\(50\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Counted the half symbol of the mode as nothing, which gives \\(8 × 10 = 80\\), and took \\(30\\) away.",
        "remediation": "A half symbol is another \\(5\\) children."
      },
      {
        "misconceptionId": "G4-MODE:r10-D",
        "description": "Chose \\(115\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Added the children of the mode and of the festival with the fewest instead of finding the difference.",
        "remediation": "\\(85 + 30 = 115\\) tells how many together, not how many more."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the books returned to a library on four days. How many books were returned on the four days together?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 311 246\" width=\"311\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Library books”, showing books for Monday, Tuesday, Wednesday and Thursday; one square is 20 books and the axis is numbered every 20 from 0 to 140; values: Tuesday 120, Thursday 60; the bars for Monday and Wednesday are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Library books”, showing books for Monday, Tuesday, Wednesday and Thursday; one square is 20 books and the axis is numbered every 20 from 0 to 140; values: Tuesday 120, Thursday 60; the bars for Monday and Wednesday are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"311\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"155.06\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Library books</text>\n<line class=\"grid\" x1=\"88.96\" y1=\"44\" x2=\"88.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"116.96\" y1=\"44\" x2=\"116.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"144.96\" y1=\"44\" x2=\"144.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"172.96\" y1=\"44\" x2=\"172.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"200.96\" y1=\"44\" x2=\"200.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"228.96\" y1=\"44\" x2=\"228.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"256.96\" y1=\"44\" x2=\"256.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"284.96\" y1=\"44\" x2=\"284.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"88.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"116.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"144.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"172.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"200.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">80</text>\n<text class=\"tick\" x=\"228.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"256.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">120</text>\n<text class=\"tick\" x=\"284.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">140</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Tuesday\" fill=\"#1f2937\">Tuesday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Wednesday\" fill=\"#1f2937\">Wednesday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Thursday\" fill=\"#1f2937\">Thursday</text>\n<rect class=\"bar\" data-cat=\"Monday\" x=\"88.96\" y=\"51\" width=\"70\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tuesday\" x=\"88.96\" y=\"89\" width=\"168\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wednesday\" x=\"88.96\" y=\"127\" width=\"126\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thursday\" x=\"88.96\" y=\"165\" width=\"84\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"88.96\" y1=\"44\" x2=\"88.96\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"88.96\" y1=\"196\" x2=\"284.96\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"186.96\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">books</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(160\\) books",
        "correct": false,
        "feedback": "Chose \\(160\\) books. Added the \\(16\\) squares of the four bars and multiplied by \\(10\\), taking one square as \\(10\\) books. The axis shows that one square is \\(20\\) books.",
        "misconceptionId": "G4-BARHEIGHT:r11-A"
      },
      {
        "text": "\\(320\\) books",
        "correct": true,
        "feedback": "Correct. Monday ends half way between \\(40\\) and \\(60\\), which is \\(50\\); Tuesday is \\(120\\); Wednesday ends half way between \\(80\\) and \\(100\\), which is \\(90\\); Thursday is \\(60\\); \\(50 + 120 + 90 + 60 = 320\\) books."
      },
      {
        "text": "\\(260\\) books",
        "correct": false,
        "feedback": "Chose \\(260\\) books. Added the Monday, Tuesday and Wednesday bars only and left out the Thursday bar. All four bars belong in the total.",
        "misconceptionId": "G4-BARHEIGHT:r11-C"
      },
      {
        "text": "\\(16\\) books",
        "correct": false,
        "feedback": "Chose \\(16\\) books. Added the squares of the four bars, \\(2\\) and a half, \\(6\\), \\(4\\) and a half and \\(3\\), and forgot that one square is \\(20\\) books.",
        "misconceptionId": "G4-BARHEIGHT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the total of four bars when some of them end half way between two lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:r11-A",
        "description": "Chose \\(160\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the \\(16\\) squares of the four bars and multiplied by \\(10\\), taking one square as \\(10\\) books.",
        "remediation": "The axis shows that one square is \\(20\\) books."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r11-C",
        "description": "Chose \\(260\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the Monday, Tuesday and Wednesday bars only and left out the Thursday bar.",
        "remediation": "All four bars belong in the total."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r11-D",
        "description": "Chose \\(16\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the squares of the four bars, \\(2\\) and a half, \\(6\\), \\(4\\) and a half and \\(3\\), and forgot that one square is \\(20\\) books.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A spinner is split into equal parts and has \\(17\\) green parts, \\(2\\) orange parts and \\(1\\) purple part. Kavya says: Most of the parts are green, so the pointer stopping on green is certain. Which sentence shows Kavya's mistake?",
    "options": [
      {
        "text": "Nothing is wrong, because \\(17\\) parts is nearly all of the spinner and nearly all is the same as all",
        "correct": false,
        "feedback": "Chose Nothing is wrong. Counted nearly all the parts as all the parts. Three parts are still not green, and one stop on them makes green not certain.",
        "misconceptionId": "G4-COUNT:r12-A"
      },
      {
        "text": "The word should be unlikely, because some parts are not green and any other part spoils green",
        "correct": false,
        "feedback": "Chose unlikely. Treated the presence of any part that is not green as enough to ruin the green stop. Only \\(3\\) parts are not green against \\(17\\) that are, so green stays far ahead.",
        "misconceptionId": "G4-CHANCE:r12-B"
      },
      {
        "text": "The word should be impossible, because the pointer can stop on orange or purple",
        "correct": false,
        "feedback": "Chose impossible. Reasoned that a stop on orange or purple shuts out a stop on green. A spin gives one stop, and \\(17\\) parts of the spinner are green.",
        "misconceptionId": "G4-CHANCE:r12-C"
      },
      {
        "text": "\\(20\\) parts are on the spinner and \\(3\\) of them are not green, so the pointer can still stop on another colour and green is likely, not certain",
        "correct": true,
        "feedback": "Correct. The spinner has \\(17 + 2 + 1 = 20\\) parts and \\(2 + 1 = 3\\) are not green, so the pointer can still stop on another colour, and green is likely, not certain."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the mistake in a child's claim that the most common colour is certain.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COUNT:r12-A",
        "description": "Chose Nothing is wrong, because \\(17\\) parts is nearly all of the spinner and nearly all is the same as all",
        "rootCause": "Counting Off-By-One — Counted nearly all the parts as all the parts.",
        "remediation": "Three parts are still not green, and one stop on them makes green not certain."
      },
      {
        "misconceptionId": "G4-CHANCE:r12-B",
        "description": "Chose The word should be unlikely, because some parts are not green and any other part spoils green",
        "rootCause": "Chance Judged Without Checking Every Outcome — Treated the presence of any part that is not green as enough to ruin the green stop.",
        "remediation": "Only \\(3\\) parts are not green against \\(17\\) that are, so green stays far ahead."
      },
      {
        "misconceptionId": "G4-CHANCE:r12-C",
        "description": "Chose The word should be impossible, because the pointer can stop on orange or purple",
        "rootCause": "Chance Judged Without Checking Every Outcome — Reasoned that a stop on orange or purple shuts out a stop on green.",
        "remediation": "A spin gives one stop, and \\(17\\) parts of the spinner are green."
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
  title: "Handling Data — Synthesis",
  subtitle: "Grade 4 · Level 3 · Synthesis",
  description: "Collecting and organising data, pictograms, bar charts and scale, line graphs, the mode and conclusions, and the language of chance — warm-up, diagnostic, and spaced recheck for synthesis.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level joins ideas together: reading a chart and then comparing two values, finding the mode and then a total, and testing whether a conclusion follows from the data. Many questions join two ideas, so write your working before you choose. It is untimed. Many questions show a chart, a pictogram or a graph to read, and the rest are described in words. In a picture a number is not always written: read it from the scale or the key. Every number in these questions is a whole number.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
