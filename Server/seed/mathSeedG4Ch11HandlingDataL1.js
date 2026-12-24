// Handling Data — Grade 4, Level 1 (Core Fluency).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch11-level-1.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch11HandlingDataL1.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-11-handling-data";
const CHAPTER_NAME = "Handling Data";
const LEVEL = 1;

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
    "question": "Aarav wants to find out which fruit the children of his class like best. Which question should he ask each child?",
    "options": [
      {
        "text": "Ask each child whether they like mangoes",
        "correct": false,
        "feedback": "Chose the question about mangoes. Asked about one fruit only, so every answer is just yes or no and the answers cannot show which fruit is liked best.",
        "misconceptionId": "G4-SURVEY:w1-A"
      },
      {
        "text": "Ask each child how many fruits they ate yesterday",
        "correct": false,
        "feedback": "Chose the question about fruits eaten yesterday. Collected a number of fruits from each child, which tells how much fruit was eaten and not which fruit is liked best.",
        "misconceptionId": "G4-OTHER:w1-B"
      },
      {
        "text": "Ask each child which fruit they like best",
        "correct": true,
        "feedback": "Correct. Each child can name one fruit, so the answers can be tallied for every fruit and the fruit with the most tallies is the favourite."
      },
      {
        "text": "Ask each child how old they are",
        "correct": false,
        "feedback": "Chose the question about age. Collected the ages of the children, which have nothing to do with the fruit that a child likes best.",
        "misconceptionId": "G4-OTHER:w1-D"
      }
    ],
    "retryHint": "Pick the question that lets each child name one fruit, so that the answers can be counted for every fruit.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SURVEY:w1-A",
        "description": "Chose Ask each child whether they like mangoes",
        "rootCause": "Survey Steps Put in the Wrong Order (Data Collection Method) — Asked about one fruit only, so every answer is just yes or no and the answers cannot show which fruit is liked best.",
        "remediation": "Decide the question, ask everyone, record with a tally, then count and show the results."
      },
      {
        "misconceptionId": "G4-OTHER:w1-B",
        "description": "Chose Ask each child how many fruits they ate yesterday",
        "rootCause": "Not Yet Grouped (Grade 4) — Collected a number of fruits from each child, which tells how much fruit was eaten and not which fruit is liked best.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:w1-D",
        "description": "Chose Ask each child how old they are",
        "rootCause": "Not Yet Grouped (Grade 4) — Collected the ages of the children, which have nothing to do with the fruit that a child likes best.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "Tara keeps a line graph of the water left in her bucket. One square up on the graph is \\(2\\) litres, and the corner for the end of day \\(3\\) is \\(7\\) squares up. How many litres of water were left at the end of day \\(3\\)?",
    "options": [
      {
        "text": "\\(7\\) litres",
        "correct": false,
        "feedback": "Chose \\(7\\) litres. Counted the \\(7\\) squares up to the corner and gave that number, forgetting that one square up is \\(2\\) litres. Seven squares of \\(2\\) litres each are \\(7 × 2 = 14\\) litres.",
        "misconceptionId": "G4-LINEGRAPH:w2-A"
      },
      {
        "text": "\\(14\\) litres",
        "correct": true,
        "feedback": "Correct. The corner is \\(7\\) squares up and one square up is \\(2\\) litres, so \\(7 × 2 = 14\\) litres."
      },
      {
        "text": "\\(16\\) litres",
        "correct": false,
        "feedback": "Chose \\(16\\) litres. Counted \\(8\\) squares by going up to the next grid line, one square higher than the corner, and then multiplied by \\(2\\). The corner is only \\(7\\) squares up, so the water is \\(7 × 2 = 14\\) litres.",
        "misconceptionId": "G4-LINEGRAPH:w2-C"
      },
      {
        "text": "\\(9\\) litres",
        "correct": false,
        "feedback": "Chose \\(9\\) litres. Added the \\(7\\) squares and the \\(2\\) litres of one square instead of multiplying them. Every square is worth \\(2\\) litres, so \\(7\\) squares are \\(7 × 2 = 14\\) litres.",
        "misconceptionId": "G4-BARHEIGHT:w2-D"
      }
    ],
    "retryHint": "Each square up stands for the same number of litres, so count the squares and then find the litres in all of them together.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:w2-A",
        "description": "Chose \\(7\\) litres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Counted the \\(7\\) squares up to the corner and gave that number, forgetting that one square up is \\(2\\) litres.",
        "remediation": "Seven squares of \\(2\\) litres each are \\(7 × 2 = 14\\) litres."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:w2-C",
        "description": "Chose \\(16\\) litres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Counted \\(8\\) squares by going up to the next grid line, one square higher than the corner, and then multiplied by \\(2\\).",
        "remediation": "The corner is only \\(7\\) squares up, so the water is \\(7 × 2 = 14\\) litres."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w2-D",
        "description": "Chose \\(9\\) litres",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the \\(7\\) squares and the \\(2\\) litres of one square instead of multiplying them.",
        "remediation": "Every square is worth \\(2\\) litres, so \\(7\\) squares are \\(7 × 2 = 14\\) litres."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "The pictogram shown gives the bananas sold at a fruit stall on four days. How many bananas were sold on Wednesday?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 306 240\" width=\"306\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Bananas sold at a fruit stall”, with rows for Monday, Tuesday, Wednesday and Thursday; key: one circle stands for 10 bananas; Monday 3 circles (30 bananas), Tuesday 2 circles (20 bananas), Thursday 5 circles (50 bananas); the row for Wednesday shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Bananas sold at a fruit stall”, with rows for Monday, Tuesday, Wednesday and Thursday; key: one circle stands for 10 bananas; Monday 3 circles (30 bananas), Tuesday 2 circles (20 bananas), Thursday 5 circles (50 bananas); the row for Wednesday shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"306\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"152.85\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Bananas sold at a fruit stall</text>\n<text class=\"cat-label\" x=\"95.12\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<circle class=\"sym\" data-cat=\"Monday\" cx=\"121.12\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Monday\" cx=\"151.12\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Monday\" cx=\"181.12\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"22.58\" y1=\"80\" x2=\"283.12\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"95.12\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Tuesday\" fill=\"#1f2937\">Tuesday</text>\n<circle class=\"sym\" data-cat=\"Tuesday\" cx=\"121.12\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Tuesday\" cx=\"151.12\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"22.58\" y1=\"116\" x2=\"283.12\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"95.12\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Wednesday\" fill=\"#1f2937\">Wednesday</text>\n<circle class=\"sym\" data-cat=\"Wednesday\" cx=\"121.12\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Wednesday\" cx=\"151.12\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Wednesday\" cx=\"181.12\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Wednesday\" cx=\"211.12\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Wednesday\" cx=\"241.12\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Wednesday\" cx=\"271.12\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"22.58\" y1=\"152\" x2=\"283.12\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"95.12\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Thursday\" fill=\"#1f2937\">Thursday</text>\n<circle class=\"sym\" data-cat=\"Thursday\" cx=\"121.12\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Thursday\" cx=\"151.12\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Thursday\" cx=\"181.12\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Thursday\" cx=\"211.12\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Thursday\" cx=\"241.12\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"22.58\" y1=\"188\" x2=\"283.12\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"34.58\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"54.58\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 bananas</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(60\\) bananas",
        "correct": true,
        "feedback": "Correct. The Wednesday row has \\(6\\) circles and one circle stands for \\(10\\) bananas, so \\(6 × 10 = 60\\) bananas."
      },
      {
        "text": "\\(6\\) bananas",
        "correct": false,
        "feedback": "Chose \\(6\\) bananas. Counted the \\(6\\) circles in the Wednesday row and stopped there, so each circle was read as \\(1\\) banana and the key was never used.",
        "misconceptionId": "G4-KEY:w3-B"
      },
      {
        "text": "\\(50\\) bananas",
        "correct": false,
        "feedback": "Chose \\(50\\) bananas. Read the Thursday row, the row that comes after Wednesday, and gave its \\(5\\) circles × \\(10\\) as the answer.",
        "misconceptionId": "G4-KEY:w3-C"
      },
      {
        "text": "\\(16\\) bananas",
        "correct": false,
        "feedback": "Chose \\(16\\) bananas. Added the \\(10\\) from the key line to the \\(6\\) circles instead of multiplying \\(6\\) by \\(10\\).",
        "misconceptionId": "G4-KEY:w3-D"
      }
    ],
    "retryHint": "Count the circles in the row first, then use the key line to find what each circle stands for.",
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:w3-B",
        "description": "Chose \\(6\\) bananas",
        "rootCause": "Pictogram Key Not Used — Counted the \\(6\\) circles in the Wednesday row and stopped there, so each circle was read as \\(1\\) banana and the key was never used.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w3-C",
        "description": "Chose \\(50\\) bananas",
        "rootCause": "Pictogram Key Not Used — Read the Thursday row, the row that comes after Wednesday, and gave its \\(5\\) circles × \\(10\\) as the answer.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w3-D",
        "description": "Chose \\(16\\) bananas",
        "rootCause": "Pictogram Key Not Used — Added the \\(10\\) from the key line to the \\(6\\) circles instead of multiplying \\(6\\) by \\(10\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "Aarav asks \\(8\\) children in his class for their shoe size. The sizes he writes down are \\(3\\), \\(5\\), \\(4\\), \\(5\\), \\(6\\), \\(5\\), \\(4\\), \\(5\\). The mode is the value that appears most often in a list. Which is the mode of these shoe sizes?",
    "options": [
      {
        "text": "The mode is shoe size \\(6\\), worn by \\(1\\) child",
        "correct": false,
        "feedback": "Chose \"The mode is shoe size \\(6\\), worn by \\(1\\) child\". Picked the biggest size in the list instead of the size written most often. Size \\(6\\) appears once and size \\(5\\) appears four times.",
        "misconceptionId": "G4-MODE:w4-A"
      },
      {
        "text": "The mode is shoe size \\(4\\), worn by \\(2\\) children",
        "correct": false,
        "feedback": "Chose \"The mode is shoe size \\(4\\), worn by \\(2\\) children\". Gave \\(4\\), the number of times size \\(5\\) appears, as if it were a shoe size. The mode is the size itself, and \\(4\\) only says how many children wear it.",
        "misconceptionId": "G4-MODE:w4-B"
      },
      {
        "text": "The mode is shoe size \\(3\\), worn by \\(1\\) child",
        "correct": false,
        "feedback": "Chose \"The mode is shoe size \\(3\\), worn by \\(1\\) child\". Took the first size written down as the mode without counting the others. The first value is only the mode if it appears most often.",
        "misconceptionId": "G4-MODE:w4-C"
      },
      {
        "text": "The mode is shoe size \\(5\\), worn by \\(4\\) children",
        "correct": true,
        "feedback": "Correct. Counting each size gives \\(3\\) once, \\(4\\) twice, \\(5\\) four times and \\(6\\) once, so size \\(5\\) appears most often and is the mode."
      }
    ],
    "retryHint": "Count how many times each size is written, then name the size with the biggest count.",
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:w4-A",
        "description": "Chose The mode is shoe size \\(6\\), worn by \\(1\\) child",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Worn by \\(1\\) child\".",
        "remediation": "Picked the biggest size in the list instead of the size written most often. Size \\(6\\) appears once and size \\(5\\) appears four times."
      },
      {
        "misconceptionId": "G4-MODE:w4-B",
        "description": "Chose The mode is shoe size \\(4\\), worn by \\(2\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Worn by \\(2\\) children\".",
        "remediation": "Gave \\(4\\), the number of times size \\(5\\) appears, as if it were a shoe size. The mode is the size itself, and \\(4\\) only says how many children wear it."
      },
      {
        "misconceptionId": "G4-MODE:w4-C",
        "description": "Chose The mode is shoe size \\(3\\), worn by \\(1\\) child",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Worn by \\(1\\) child\".",
        "remediation": "Took the first size written down as the mode without counting the others. The first value is only the mode if it appears most often."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the goals scored by four school teams in a league. How many goals did Eagles score?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 286 296\" width=\"286\" height=\"296\" role=\"img\" aria-label=\"A vertical bar chart titled “Goals in the league”, showing goals for Lions, Eagles, Sharks and Wolves; one square is 1 goal and the axis is numbered every 1 from 0 to 10; values: Lions 6, Sharks 4, Wolves 7; the bar for Eagles is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Goals in the league”, showing goals for Lions, Eagles, Sharks and Wolves; one square is 1 goal and the axis is numbered every 1 from 0 to 10; values: Lions 6, Sharks 4, Wolves 7; the bar for Eagles is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"286\" height=\"296\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"142.72\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Goals in the league</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"271.44\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"271.44\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"271.44\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"271.44\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"271.44\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"271.44\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"271.44\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"271.44\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"271.44\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"271.44\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"271.44\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">goals</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">1</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">3</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">7</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">9</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"cat-label\" x=\"66.2\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Lions\" fill=\"#1f2937\">Lions</text>\n<text class=\"cat-label\" x=\"124.84\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Eagles\" fill=\"#1f2937\">Eagles</text>\n<text class=\"cat-label\" x=\"183.48\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Sharks\" fill=\"#1f2937\">Sharks</text>\n<text class=\"cat-label\" x=\"242.12\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Wolves\" fill=\"#1f2937\">Wolves</text>\n<rect class=\"bar\" data-cat=\"Lions\" x=\"50.2\" y=\"144\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Eagles\" x=\"108.84\" y=\"84\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sharks\" x=\"167.48\" y=\"184\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wolves\" x=\"226.12\" y=\"124\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"264\" x2=\"271.44\" y2=\"264\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"264\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) goals",
        "correct": false,
        "feedback": "Chose \\(6\\) goals. Read the bar for Lions, which stands next to the Eagles bar, instead of the bar the question asks about. The Lions bar is a different team.",
        "misconceptionId": "G4-BARHEIGHT:w5-A"
      },
      {
        "text": "\\(9\\) goals",
        "correct": true,
        "feedback": "Correct. The Eagles bar ends on the line marked \\(9\\), and one square is \\(1\\) goal, so Eagles scored \\(9\\) goals."
      },
      {
        "text": "\\(10\\) goals",
        "correct": false,
        "feedback": "Chose \\(10\\) goals. Followed the Eagles bar up and read the grid line one square higher than its top. The bar stops one line lower.",
        "misconceptionId": "G4-BARHEIGHT:w5-C"
      },
      {
        "text": "\\(8\\) goals",
        "correct": false,
        "feedback": "Chose \\(8\\) goals. Followed the Eagles bar up and read the grid line one square lower than its top. The bar reaches one line further.",
        "misconceptionId": "G4-BARHEIGHT:w5-D"
      }
    ],
    "retryHint": "Find the top of the Eagles bar, then follow it straight across to the number on the axis.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:w5-A",
        "description": "Chose \\(6\\) goals",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the bar for Lions, which stands next to the Eagles bar, instead of the bar the question asks about.",
        "remediation": "The Lions bar is a different team."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w5-C",
        "description": "Chose \\(10\\) goals",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Followed the Eagles bar up and read the grid line one square higher than its top.",
        "remediation": "The bar stops one line lower."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w5-D",
        "description": "Chose \\(8\\) goals",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Followed the Eagles bar up and read the grid line one square lower than its top.",
        "remediation": "The bar reaches one line further."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "Aarav is going to bed in Hyderabad tonight. How likely is it that the sun will rise tomorrow morning?",
    "options": [
      {
        "text": "The sun rising tomorrow morning is likely",
        "correct": false,
        "feedback": "Chose likely. Used the word for something that usually happens, because clouds sometimes hide the sky in the morning. Clouds only hide the sun, and it still rises every day, so the word is certain.",
        "misconceptionId": "G4-CHANCE:w6-A"
      },
      {
        "text": "The sun rising tomorrow morning is unlikely",
        "correct": false,
        "feedback": "Chose unlikely. Pictured a dark rainy morning and took the hidden sun for a sun that did not rise. A rainy morning still has a sunrise behind the clouds.",
        "misconceptionId": "G4-CHANCE:w6-B"
      },
      {
        "text": "The sun rising tomorrow morning is certain",
        "correct": true,
        "feedback": "Correct. The sun rises every single day without a day when it fails, so it will always happen and the word is certain."
      },
      {
        "text": "The sun rising tomorrow morning is impossible",
        "correct": false,
        "feedback": "Chose impossible. Thought a sun that cannot be seen at night is a sun that cannot come back. The sun comes back every morning, so it is far from impossible.",
        "misconceptionId": "G4-CHANCE:w6-D"
      }
    ],
    "retryHint": "Ask yourself whether this happens every single time, with no day when it fails.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:w6-A",
        "description": "Chose The sun rising tomorrow morning is likely",
        "rootCause": "Chance Judged Without Checking Every Outcome — Used the word for something that usually happens, because clouds sometimes hide the sky in the morning.",
        "remediation": "Clouds only hide the sun, and it still rises every day, so the word is certain."
      },
      {
        "misconceptionId": "G4-CHANCE:w6-B",
        "description": "Chose The sun rising tomorrow morning is unlikely",
        "rootCause": "Chance Judged Without Checking Every Outcome — Pictured a dark rainy morning and took the hidden sun for a sun that did not rise.",
        "remediation": "A rainy morning still has a sunrise behind the clouds."
      },
      {
        "misconceptionId": "G4-CHANCE:w6-D",
        "description": "Chose The sun rising tomorrow morning is impossible",
        "rootCause": "Chance Judged Without Checking Every Outcome — Thought a sun that cannot be seen at night is a sun that cannot come back.",
        "remediation": "The sun comes back every morning, so it is far from impossible."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Rohan keeps a tally of the buses that pass the school gate. His tally shows \\(4\\) groups of five marks and then \\(2\\) more marks. How many buses have passed the gate?",
    "options": [
      {
        "text": "\\(6\\) buses",
        "correct": false,
        "feedback": "Chose \\(6\\) buses. Counted each group of five marks as a single mark and added the \\(2\\) loose marks, so \\(4 + 2\\) gave \\(6\\). Each group stands for five buses.",
        "misconceptionId": "G4-TALLY:w7-A"
      },
      {
        "text": "\\(42\\) buses",
        "correct": false,
        "feedback": "Chose \\(42\\) buses. Wrote the \\(4\\) groups and the \\(2\\) loose marks side by side as the number \\(42\\) instead of working out \\(4 × 5\\) and adding \\(2\\).",
        "misconceptionId": "G4-TALLY:w7-B"
      },
      {
        "text": "\\(18\\) buses",
        "correct": false,
        "feedback": "Chose \\(18\\) buses. Counted each group as \\(4\\) marks, so \\(4 × 4 = 16\\), and then added the \\(2\\) loose marks. A group of five has five marks, not four.",
        "misconceptionId": "G4-TALLY:w7-C"
      },
      {
        "text": "\\(22\\) buses",
        "correct": true,
        "feedback": "Correct. Each group of five marks counts as \\(5\\), so \\(4 × 5 = 20\\), and \\(20 + 2 = 22\\) buses."
      }
    ],
    "retryHint": "Work out how many marks the groups hold first, and then add the loose marks.",
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:w7-A",
        "description": "Chose \\(6\\) buses",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted each group of five marks as a single mark and added the \\(2\\) loose marks, so \\(4 + 2\\) gave \\(6\\).",
        "remediation": "Each group stands for five buses."
      },
      {
        "misconceptionId": "G4-TALLY:w7-B",
        "description": "Chose \\(42\\) buses",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Wrote the \\(4\\) groups and the \\(2\\) loose marks side by side as the number \\(42\\) instead of working out \\(4 × 5\\) and adding \\(2\\).",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:w7-C",
        "description": "Chose \\(18\\) buses",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted each group as \\(4\\) marks, so \\(4 × 4 = 16\\), and then added the \\(2\\) loose marks.",
        "remediation": "A group of five has five marks, not four."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "Kabir wrote down the temperature in a coastal town: \\(26\\) degrees at six in the morning, \\(29\\) degrees at nine in the morning, \\(32\\) degrees at noon and \\(30\\) degrees at three in the afternoon. If these readings are joined on a line graph, at what time is the line highest?",
    "options": [
      {
        "text": "The temperature was highest at noon",
        "correct": true,
        "feedback": "Correct. The four readings are \\(26\\), \\(29\\), \\(32\\) and \\(30\\) degrees, and \\(32\\) degrees is the greatest, so the line is highest at noon."
      },
      {
        "text": "The temperature was highest at nine in the morning",
        "correct": false,
        "feedback": "Chose nine in the morning. Stopped at \\(29\\) degrees because it is bigger than the reading before it and did not compare it with the next reading. Noon has \\(32\\) degrees, which is bigger.",
        "misconceptionId": "G4-STOPPED:w8-B"
      },
      {
        "text": "The temperature was highest at six in the morning",
        "correct": false,
        "feedback": "Chose six in the morning. Took the first time in the list as the highest without comparing the four readings. The reading at that time is \\(26\\) degrees, which is the smallest, not the largest.",
        "misconceptionId": "G4-INCOMPLETE:w8-C"
      },
      {
        "text": "The temperature was highest at three in the afternoon",
        "correct": false,
        "feedback": "Chose three in the afternoon. Took the last time in the list as the highest because the line ends there. The reading at that time is \\(30\\) degrees, which is less than \\(32\\) degrees at noon.",
        "misconceptionId": "G4-LINEGRAPH:w8-D"
      }
    ],
    "retryHint": "Find the greatest of the four readings first, and then find the time that goes with it.",
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:w8-B",
        "description": "Chose The temperature was highest at nine in the morning",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Stopped at \\(29\\) degrees because it is bigger than the reading before it and did not compare it with the next reading.",
        "remediation": "Noon has \\(32\\) degrees, which is bigger."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:w8-C",
        "description": "Chose The temperature was highest at six in the morning",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the first time in the list as the highest without comparing the four readings.",
        "remediation": "The reading at that time is \\(26\\) degrees, which is the smallest, not the largest."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:w8-D",
        "description": "Chose The temperature was highest at three in the afternoon",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the last time in the list as the highest because the line ends there.",
        "remediation": "The reading at that time is \\(30\\) degrees, which is less than \\(32\\) degrees at noon."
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
    "question": "Tara tallies the sparrows that visit her garden in a week. Her tally shows \\(6\\) groups of five marks and then \\(4\\) more marks. How many sparrows has she tallied?",
    "options": [
      {
        "text": "\\(64\\) sparrows",
        "correct": false,
        "feedback": "Chose \\(64\\) sparrows. Put the digit \\(6\\) for the groups next to the digit \\(4\\) for the loose marks and read the number \\(64\\). The groups must be counted in fives first.",
        "misconceptionId": "G4-TALLY:d1-A"
      },
      {
        "text": "\\(34\\) sparrows",
        "correct": true,
        "feedback": "Correct. Each group is \\(5\\), so \\(6 × 5 = 30\\), and \\(30 + 4 = 34\\) sparrows."
      },
      {
        "text": "\\(10\\) sparrows",
        "correct": false,
        "feedback": "Chose \\(10\\) sparrows. Added the \\(6\\) groups and the \\(4\\) loose marks as if every group were one sparrow, which makes \\(6 + 4\\). A group holds five sparrows.",
        "misconceptionId": "G4-TALLY:d1-C"
      },
      {
        "text": "\\(30\\) sparrows",
        "correct": false,
        "feedback": "Chose \\(30\\) sparrows. Multiplied the \\(6\\) groups by \\(5\\) and then stopped, so the \\(4\\) loose marks at the end were not counted.",
        "misconceptionId": "G4-TALLY:d1-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:d1-A",
        "description": "Chose \\(64\\) sparrows",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Put the digit \\(6\\) for the groups next to the digit \\(4\\) for the loose marks and read the number \\(64\\).",
        "remediation": "The groups must be counted in fives first."
      },
      {
        "misconceptionId": "G4-TALLY:d1-C",
        "description": "Chose \\(10\\) sparrows",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Added the \\(6\\) groups and the \\(4\\) loose marks as if every group were one sparrow, which makes \\(6 + 4\\).",
        "remediation": "A group holds five sparrows."
      },
      {
        "misconceptionId": "G4-TALLY:d1-D",
        "description": "Chose \\(30\\) sparrows",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Multiplied the \\(6\\) groups by \\(5\\) and then stopped, so the \\(4\\) loose marks at the end were not counted.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the number of people inside a museum at different times after it opened. How many people were inside the museum \\(2\\) hours after it opened?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354 428\" width=\"354\" height=\"428\" role=\"img\" aria-label=\"A museum graph drawn on a coordinate grid with t from 0 to 8 and N from 0 to 60; one square across is 1 hour and one square up is 5 visitors; a graph is drawn in straight sections through (0, 10), the point at t = 2, (4, 45), (6, 30), (8, 15); the N value at t = 2 is to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A museum graph drawn on a coordinate grid with t from 0 to 8 and N from 0 to 60; one square across is 1 hour and one square up is 5 visitors; a graph is drawn in straight sections through (0, 10), the point at t = 2, (4, 45), (6, 30), (8, 15); the N value at t = 2 is to be read from the graph.</title>\n<text class=\"caption\" x=\"177.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">museum graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"258\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"258\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"258\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"258\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"258\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"258\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"258\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"258\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"258\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"258\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"258\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"394\" x2=\"270\" y2=\"394\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,394 267,389 267,399\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"404\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"414\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">N (visitors)</text>\n<text class=\"xt\" x=\"62\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"409\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">55</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"origin\" x=\"29\" y=\"409\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,338 90,254 146,142 202,226 258,310\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"338\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"254\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"226\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"310\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) people",
        "correct": false,
        "feedback": "Chose \\(5\\) people. Counted the \\(5\\) squares up to the corner and gave that number, forgetting that one square up is \\(5\\) people. Five squares of \\(5\\) people each are \\(5 × 5 = 25\\) people.",
        "misconceptionId": "G4-LINEGRAPH:d2-A"
      },
      {
        "text": "\\(30\\) people",
        "correct": false,
        "feedback": "Chose \\(30\\) people. Read the line one grid line higher than the corner, at \\(6\\) squares, and counted \\(6 × 5\\). The corner at \\(2\\) hours is only \\(5\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:d2-B"
      },
      {
        "text": "\\(45\\) people",
        "correct": false,
        "feedback": "Chose \\(45\\) people. Read the corner at \\(4\\) hours, which is the next corner along the line, instead of the corner at \\(2\\) hours. That corner is \\(9\\) squares up, and \\(9 × 5 = 45\\).",
        "misconceptionId": "G4-LINEGRAPH:d2-C"
      },
      {
        "text": "\\(25\\) people",
        "correct": true,
        "feedback": "Correct. The corner at \\(2\\) hours is \\(5\\) squares up and one square up is \\(5\\) people, so \\(5 × 5 = 25\\) people."
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d2-A",
        "description": "Chose \\(5\\) people",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Counted the \\(5\\) squares up to the corner and gave that number, forgetting that one square up is \\(5\\) people.",
        "remediation": "Five squares of \\(5\\) people each are \\(5 × 5 = 25\\) people."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d2-B",
        "description": "Chose \\(30\\) people",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the line one grid line higher than the corner, at \\(6\\) squares, and counted \\(6 × 5\\).",
        "remediation": "The corner at \\(2\\) hours is only \\(5\\) squares up."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d2-C",
        "description": "Chose \\(45\\) people",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the corner at \\(4\\) hours, which is the next corner along the line, instead of the corner at \\(2\\) hours.",
        "remediation": "That corner is \\(9\\) squares up, and \\(9 × 5 = 45\\)."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "The pictogram shown gives the books borrowed from a school library in one term. How many comic books were borrowed?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 371 240\" width=\"371\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Books borrowed from a school library”, with rows for Story, Science, Comics and Poems; key: one square stands for 20 books; Story 5 squares (100 books), Science 3 squares (60 books), Poems 6 squares (120 books); the row for Comics shows its squares, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Books borrowed from a school library”, with rows for Story, Science, Comics and Poems; key: one square stands for 20 books; Story 5 squares (100 books), Science 3 squares (60 books), Poems 6 squares (120 books); the row for Comics shows its squares, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"371\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"185.4\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Books borrowed from a school library</text>\n<text class=\"cat-label\" x=\"104.61\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Story\" fill=\"#1f2937\">Story</text>\n<rect class=\"sym\" data-cat=\"Story\" x=\"118.61\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"148.61\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"178.61\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"208.61\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"238.61\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"48.19\" y1=\"80\" x2=\"322.61\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"104.61\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Science\" fill=\"#1f2937\">Science</text>\n<rect class=\"sym\" data-cat=\"Science\" x=\"118.61\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Science\" x=\"148.61\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Science\" x=\"178.61\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"48.19\" y1=\"116\" x2=\"322.61\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"104.61\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Comics\" fill=\"#1f2937\">Comics</text>\n<rect class=\"sym\" data-cat=\"Comics\" x=\"118.61\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Comics\" x=\"148.61\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Comics\" x=\"178.61\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Comics\" x=\"208.61\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Comics\" x=\"238.61\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Comics\" x=\"268.61\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Comics\" x=\"298.61\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"48.19\" y1=\"152\" x2=\"322.61\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"104.61\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Poems\" fill=\"#1f2937\">Poems</text>\n<rect class=\"sym\" data-cat=\"Poems\" x=\"118.61\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Poems\" x=\"148.61\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Poems\" x=\"178.61\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Poems\" x=\"208.61\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Poems\" x=\"238.61\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Poems\" x=\"268.61\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"48.19\" y1=\"188\" x2=\"322.61\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"48.19\" y=\"200\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"80.19\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 20 books</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(7\\) books",
        "correct": false,
        "feedback": "Chose \\(7\\) books. Counted the \\(7\\) squares in the Comics row and stopped there, so each square was read as \\(1\\) book and the key was left out.",
        "misconceptionId": "G4-KEY:d3-A"
      },
      {
        "text": "\\(120\\) books",
        "correct": false,
        "feedback": "Chose \\(120\\) books. Read the Poems row, the row that comes after Comics, and gave its \\(6\\) squares × \\(20\\) as the answer.",
        "misconceptionId": "G4-BARHEIGHT:d3-B"
      },
      {
        "text": "\\(140\\) books",
        "correct": true,
        "feedback": "Correct. The Comics row has \\(7\\) squares and one square stands for \\(20\\) books, so \\(7 × 20 = 140\\) books."
      },
      {
        "text": "\\(27\\) books",
        "correct": false,
        "feedback": "Chose \\(27\\) books. Added the \\(20\\) from the key line to the \\(7\\) squares instead of multiplying \\(7\\) by \\(20\\).",
        "misconceptionId": "G4-KEY:d3-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d3-A",
        "description": "Chose \\(7\\) books",
        "rootCause": "Pictogram Key Not Used — Counted the \\(7\\) squares in the Comics row and stopped there, so each square was read as \\(1\\) book and the key was left out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d3-B",
        "description": "Chose \\(120\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Poems row, the row that comes after Comics, and gave its \\(6\\) squares × \\(20\\) as the answer.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-KEY:d3-D",
        "description": "Chose \\(27\\) books",
        "rootCause": "Pictogram Key Not Used — Added the \\(20\\) from the key line to the \\(7\\) squares instead of multiplying \\(7\\) by \\(20\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "Sana's class votes for a colour for the class flag. The votes are green \\(11\\), blue \\(14\\) and red \\(9\\). The mode is the colour with the most votes. Which colour is the mode, and how many votes did it get?",
    "options": [
      {
        "text": "The mode is blue, with \\(14\\) votes",
        "correct": true,
        "feedback": "Correct. Comparing \\(11\\), \\(14\\) and \\(9\\) shows that \\(14\\) is the most, so blue is the mode with \\(14\\) votes."
      },
      {
        "text": "The mode is green, with \\(11\\) votes",
        "correct": false,
        "feedback": "Chose \"The mode is green, with \\(11\\) votes\". Named the colour that comes first in the list without comparing the votes. Green has \\(11\\) votes, and blue has more.",
        "misconceptionId": "G4-MODE:d4-B"
      },
      {
        "text": "The mode is red, with \\(9\\) votes",
        "correct": false,
        "feedback": "Chose \"The mode is red, with \\(9\\) votes\". Took the smallest number of votes as the mode instead of the biggest. The mode is the colour with the most votes, not the fewest.",
        "misconceptionId": "G4-MODE:d4-C"
      },
      {
        "text": "The mode is blue, with \\(34\\) votes",
        "correct": false,
        "feedback": "Chose \"The mode is blue, with \\(34\\) votes\". Found the right colour but gave the total of all the votes, \\(11 + 14 + 9 = 34\\), as its votes. Blue got only its own \\(14\\) votes.",
        "misconceptionId": "G4-MODE:d4-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d4-B",
        "description": "Chose The mode is green, with \\(11\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(11\\) votes\".",
        "remediation": "Named the colour that comes first in the list without comparing the votes. Green has \\(11\\) votes, and blue has more."
      },
      {
        "misconceptionId": "G4-MODE:d4-C",
        "description": "Chose The mode is red, with \\(9\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(9\\) votes\".",
        "remediation": "Took the smallest number of votes as the mode instead of the biggest. The mode is the colour with the most votes, not the fewest."
      },
      {
        "misconceptionId": "G4-MODE:d4-D",
        "description": "Chose The mode is blue, with \\(34\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(34\\) votes\".",
        "remediation": "Found the right colour but gave the total of all the votes, \\(11 + 14 + 9 = 34\\), as its votes. Blue got only its own \\(14\\) votes."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the glasses of water sold at a school stall on four days. How many glasses were sold on Sunday?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 387 246\" width=\"387\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Glasses of water”, showing glasses for Friday, Saturday, Sunday and Monday; one square is 20 glasses and the axis is numbered every 20 from 0 to 200; values: Friday 120, Saturday 60, Monday 100; the bar for Sunday is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Glasses of water”, showing glasses for Friday, Saturday, Sunday and Monday; one square is 20 glasses and the axis is numbered every 20 from 0 to 200; values: Friday 120, Saturday 60, Monday 100; the bar for Sunday is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"387\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"193.34\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Glasses of water</text>\n<line class=\"grid\" x1=\"81.52\" y1=\"44\" x2=\"81.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"109.52\" y1=\"44\" x2=\"109.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"137.52\" y1=\"44\" x2=\"137.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"165.52\" y1=\"44\" x2=\"165.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"193.52\" y1=\"44\" x2=\"193.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"221.52\" y1=\"44\" x2=\"221.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"249.52\" y1=\"44\" x2=\"249.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"277.52\" y1=\"44\" x2=\"277.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"305.52\" y1=\"44\" x2=\"305.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"333.52\" y1=\"44\" x2=\"333.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"361.52\" y1=\"44\" x2=\"361.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"81.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"109.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"137.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"165.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"193.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">80</text>\n<text class=\"tick\" x=\"221.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"249.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">120</text>\n<text class=\"tick\" x=\"277.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">140</text>\n<text class=\"tick\" x=\"305.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">160</text>\n<text class=\"tick\" x=\"333.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">180</text>\n<text class=\"tick\" x=\"361.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">200</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Friday\" fill=\"#1f2937\">Friday</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Saturday\" fill=\"#1f2937\">Saturday</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Sunday\" fill=\"#1f2937\">Sunday</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<rect class=\"bar\" data-cat=\"Friday\" x=\"81.52\" y=\"51\" width=\"168\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Saturday\" x=\"81.52\" y=\"89\" width=\"84\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sunday\" x=\"81.52\" y=\"127\" width=\"252\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Monday\" x=\"81.52\" y=\"165\" width=\"140\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"81.52\" y1=\"44\" x2=\"81.52\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"81.52\" y1=\"196\" x2=\"361.52\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"221.52\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">glasses</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(200\\) glasses",
        "correct": false,
        "feedback": "Chose \\(200\\) glasses. Read the grid line one square past the end of the Sunday bar, so the bar was read one square too long.",
        "misconceptionId": "G4-BARHEIGHT:d5-A"
      },
      {
        "text": "\\(160\\) glasses",
        "correct": false,
        "feedback": "Chose \\(160\\) glasses. Read the grid line one square short of the end of the Sunday bar, so the bar was read one square too short.",
        "misconceptionId": "G4-BARHEIGHT:d5-B"
      },
      {
        "text": "\\(9\\) glasses",
        "correct": false,
        "feedback": "Chose \\(9\\) glasses. Counted the \\(9\\) squares along the Sunday bar and gave that count as the glasses, forgetting that one square is \\(20\\) glasses.",
        "misconceptionId": "G4-BARHEIGHT:d5-C"
      },
      {
        "text": "\\(180\\) glasses",
        "correct": true,
        "feedback": "Correct. The Sunday bar is \\(9\\) squares long and one square is \\(20\\) glasses, so \\(9 × 20 = 180\\) glasses."
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d5-A",
        "description": "Chose \\(200\\) glasses",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the grid line one square past the end of the Sunday bar, so the bar was read one square too long.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d5-B",
        "description": "Chose \\(160\\) glasses",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the grid line one square short of the end of the Sunday bar, so the bar was read one square too short.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d5-C",
        "description": "Chose \\(9\\) glasses",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Counted the \\(9\\) squares along the Sunday bar and gave that count as the glasses, forgetting that one square is \\(20\\) glasses.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "Diya's bag holds only blue marbles. She takes one marble out of the bag without looking. How likely is it that the marble is green?",
    "options": [
      {
        "text": "Picking a green marble from a bag of only blue marbles is unlikely",
        "correct": false,
        "feedback": "Chose unlikely. Treated a colour that is missing from the bag as a colour that is only rare. A colour with no marbles at all can never be picked, so unlikely does not fit.",
        "misconceptionId": "G4-INCOMPLETE:d6-A"
      },
      {
        "text": "Picking a green marble from a bag of only blue marbles is impossible",
        "correct": true,
        "feedback": "Correct. The bag holds only blue marbles, so a green marble can never come out and the word is impossible."
      },
      {
        "text": "Picking a green marble from a bag of only blue marbles is likely",
        "correct": false,
        "feedback": "Chose likely. Reasoned that a bag holds many marbles, so any colour could come out of it. Only the colours that are really in the bag can come out.",
        "misconceptionId": "G4-CHANCE:d6-C"
      },
      {
        "text": "Picking a green marble from a bag of only blue marbles is certain",
        "correct": false,
        "feedback": "Chose certain. Took a bag full of one colour to be a sure pick, but named the wrong colour. The sure pick is blue, and green is the colour that cannot come.",
        "misconceptionId": "G4-CHANCE:d6-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d6-A",
        "description": "Chose Picking a green marble from a bag of only blue marbles is unlikely",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated a colour that is missing from the bag as a colour that is only rare.",
        "remediation": "A colour with no marbles at all can never be picked, so unlikely does not fit."
      },
      {
        "misconceptionId": "G4-CHANCE:d6-C",
        "description": "Chose Picking a green marble from a bag of only blue marbles is likely",
        "rootCause": "Chance Judged Without Checking Every Outcome — Reasoned that a bag holds many marbles, so any colour could come out of it.",
        "remediation": "Only the colours that are really in the bag can come out."
      },
      {
        "misconceptionId": "G4-CHANCE:d6-D",
        "description": "Chose Picking a green marble from a bag of only blue marbles is certain",
        "rootCause": "Chance Judged Without Checking Every Outcome — Took a bag full of one colour to be a sure pick, but named the wrong colour.",
        "remediation": "The sure pick is blue, and green is the colour that cannot come."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Kavya is the class librarian and wants to know which kind of book the children of Class \\(4\\) borrow most. Which question should she ask each child?",
    "options": [
      {
        "text": "Ask each child which kind of book they borrow most",
        "correct": true,
        "feedback": "Correct. Each child names one kind of book, so the answers can be tallied for each kind and the kind with the most tallies is borrowed most."
      },
      {
        "text": "Ask each child how many books they have at home",
        "correct": false,
        "feedback": "Chose the question about books at home. Collected the number of books in each home, which is not the kind of book borrowed from the library.",
        "misconceptionId": "G4-BORROW:d7-B"
      },
      {
        "text": "Ask each child at what time they leave school",
        "correct": false,
        "feedback": "Chose the question about leaving time. Collected a time of day from each child, which tells nothing about the books that the children borrow.",
        "misconceptionId": "G4-BORROW:d7-C"
      },
      {
        "text": "Ask each child whether they like story books",
        "correct": false,
        "feedback": "Chose the question about story books. Asked about one kind of book only, so each answer is yes or no and cannot show which kind is borrowed most.",
        "misconceptionId": "G4-SURVEY:d7-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BORROW:d7-B",
        "description": "Chose Ask each child how many books they have at home",
        "rootCause": "Borrowing Error in Subtraction — Collected the number of books in each home, which is not the kind of book borrowed from the library.",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G4-BORROW:d7-C",
        "description": "Chose Ask each child at what time they leave school",
        "rootCause": "Borrowing Error in Subtraction — Collected a time of day from each child, which tells nothing about the books that the children borrow.",
        "remediation": "When the top digit is smaller, borrow one from the next column and reduce that column by one; across a zero, the zero becomes 9."
      },
      {
        "misconceptionId": "G4-SURVEY:d7-D",
        "description": "Chose Ask each child whether they like story books",
        "rootCause": "Survey Steps Put in the Wrong Order (Data Collection Method) — Asked about one kind of book only, so each answer is yes or no and cannot show which kind is borrowed most.",
        "remediation": "Decide the question, ask everyone, record with a tally, then count and show the results."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the temperature at a hill station every two hours after sunrise. At what time was the temperature highest?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 372\" width=\"410\" height=\"372\" role=\"img\" aria-label=\"A hill station graph drawn on a coordinate grid with t from 0 to 10 and T from 0 to 50; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 15), (2, 25), the point at t = 4, (6, 30), the point at t = 8, (10, 20); the T values at t = 4 and 8 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A hill station graph drawn on a coordinate grid with t from 0 to 10 and T from 0 to 50; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 15), (2, 25), the point at t = 4, (6, 30), the point at t = 8, (10, 20); the T values at t = 4 and 8 are to be read from the graph.</title>\n<text class=\"caption\" x=\"205.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">hill station graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"338\" x2=\"326\" y2=\"338\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,338 323,333 323,343\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"348\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"358\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (degrees)</text>\n<text class=\"xt\" x=\"62\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"origin\" x=\"29\" y=\"353\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,254 90,198 146,114 202,170 258,142 314,226\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"254\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"198\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"114\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"226\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "The temperature was highest ten hours after sunrise",
        "correct": false,
        "feedback": "Chose ten hours after sunrise. Took the last corner on the line as the highest because the line ends there. That corner is \\(4\\) squares up, far lower than the top corner, which is \\(8\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:d8-A"
      },
      {
        "text": "The temperature was highest eight hours after sunrise",
        "correct": false,
        "feedback": "Chose eight hours after sunrise. Compared the two tall corners by eye and took the later one without counting squares. The corner at eight hours is \\(7\\) squares up, one square less than the corner at four hours.",
        "misconceptionId": "G4-LINEGRAPH:d8-B"
      },
      {
        "text": "The temperature was highest four hours after sunrise",
        "correct": true,
        "feedback": "Correct. Counting squares, the corner at four hours is \\(8\\) squares up, more than any other corner, and the next tallest, at eight hours, is \\(7\\) squares up."
      },
      {
        "text": "The temperature was highest six hours after sunrise",
        "correct": false,
        "feedback": "Chose six hours after sunrise. Read the corner just after the top one, which is \\(6\\) squares up, instead of the top corner itself. The highest corner is \\(8\\) squares up, at four hours.",
        "misconceptionId": "G4-LINEGRAPH:d8-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d8-A",
        "description": "Chose The temperature was highest ten hours after sunrise",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the last corner on the line as the highest because the line ends there.",
        "remediation": "That corner is \\(4\\) squares up, far lower than the top corner, which is \\(8\\) squares up."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d8-B",
        "description": "Chose The temperature was highest eight hours after sunrise",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Compared the two tall corners by eye and took the later one without counting squares.",
        "remediation": "The corner at eight hours is \\(7\\) squares up, one square less than the corner at four hours."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d8-D",
        "description": "Chose The temperature was highest six hours after sunrise",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Read the corner just after the top one, which is \\(6\\) squares up, instead of the top corner itself.",
        "remediation": "The highest corner is \\(8\\) squares up, at four hours."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "The pictogram shown gives the game that each child in a school club plays. Which game is played by the most children?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 363 240\" width=\"363\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Games played in a school club”, with rows for Cricket, Kabaddi, Kho kho and Hockey; key: one circle stands for 5 children; Cricket 5 circles (25 children), Kho kho 6 circles (30 children), Hockey 7 circles (35 children); the row for Kabaddi shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Games played in a school club”, with rows for Cricket, Kabaddi, Kho kho and Hockey; key: one circle stands for 5 children; Cricket 5 circles (25 children), Kho kho 6 circles (30 children), Hockey 7 circles (35 children); the row for Kabaddi shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"363\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"181.21\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Games played in a school club</text>\n<text class=\"cat-label\" x=\"70.42\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Cricket\" fill=\"#1f2937\">Cricket</text>\n<circle class=\"sym\" data-cat=\"Cricket\" cx=\"96.42\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cricket\" cx=\"126.42\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cricket\" cx=\"156.42\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cricket\" cx=\"186.42\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Cricket\" cx=\"216.42\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"348.42\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"70.42\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Kabaddi\" fill=\"#1f2937\">Kabaddi</text>\n<circle class=\"sym\" data-cat=\"Kabaddi\" cx=\"96.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabaddi\" cx=\"126.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabaddi\" cx=\"156.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabaddi\" cx=\"186.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabaddi\" cx=\"216.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabaddi\" cx=\"246.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabaddi\" cx=\"276.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabaddi\" cx=\"306.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabaddi\" cx=\"336.42\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"348.42\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"70.42\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Kho kho\" fill=\"#1f2937\">Kho kho</text>\n<circle class=\"sym\" data-cat=\"Kho kho\" cx=\"96.42\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kho kho\" cx=\"126.42\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kho kho\" cx=\"156.42\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kho kho\" cx=\"186.42\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kho kho\" cx=\"216.42\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kho kho\" cx=\"246.42\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"348.42\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"70.42\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Hockey\" fill=\"#1f2937\">Hockey</text>\n<circle class=\"sym\" data-cat=\"Hockey\" cx=\"96.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Hockey\" cx=\"126.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Hockey\" cx=\"156.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Hockey\" cx=\"186.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Hockey\" cx=\"216.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Hockey\" cx=\"246.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Hockey\" cx=\"276.42\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"348.42\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 5 children</text>\n</svg></div>",
    "options": [
      {
        "text": "Cricket has the most symbols",
        "correct": false,
        "feedback": "Chose Cricket. Took the first row on the list as the longest and never counted the symbols in the other rows.",
        "misconceptionId": "G4-KEY:d9-A"
      },
      {
        "text": "Kho kho has the most symbols",
        "correct": false,
        "feedback": "Chose Kho kho. Read the game names instead of the rows and picked the longest name, which is not the longest row.",
        "misconceptionId": "G4-WRONGOP:d9-B"
      },
      {
        "text": "Kabaddi has the most symbols",
        "correct": true,
        "feedback": "Correct. The Kabaddi row has \\(9\\) circles, more than any other row, and every row uses the same key, so Kabaddi is played by the most children."
      },
      {
        "text": "Hockey has the most symbols",
        "correct": false,
        "feedback": "Chose Hockey. Compared only the last two rows, Kho kho and Hockey, and picked the longer of those two without looking at the rest.",
        "misconceptionId": "G4-CHANCE:d9-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d9-A",
        "description": "Chose Cricket has the most symbols",
        "rootCause": "Pictogram Key Not Used — Took the first row on the list as the longest and never counted the symbols in the other rows.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-WRONGOP:d9-B",
        "description": "Chose Kho kho has the most symbols",
        "rootCause": "Wrong Operation Substituted — Read the game names instead of the rows and picked the longest name, which is not the longest row.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-CHANCE:d9-D",
        "description": "Chose Hockey has the most symbols",
        "rootCause": "Chance Judged Without Checking Every Outcome — Compared only the last two rows, Kho kho and Hockey, and picked the longer of those two without looking at the rest.",
        "remediation": "Compare how many of each kind there are: more of a kind means more likely; none means impossible; all of one kind means certain."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A teacher writes the spelling test marks of \\(7\\) children: \\(9\\), \\(7\\), \\(7\\), \\(8\\), \\(7\\), \\(9\\), \\(10\\). Meera says that the mode is the biggest mark in the list. Is Meera right, and why?",
    "options": [
      {
        "text": "Yes, because the mode is the biggest value in the list, and \\(10\\) is the biggest mark",
        "correct": false,
        "feedback": "Chose \"Yes, because the mode is the biggest value in the list, and \\(10\\) is the biggest mark\". Took the largest number in the list for the mode. The mode depends on how often a mark appears, and \\(10\\) appears only once.",
        "misconceptionId": "G4-MODE:d10-A"
      },
      {
        "text": "No, because the mode is the first mark in the list, which is \\(9\\)",
        "correct": false,
        "feedback": "Chose \"No, because the mode is the first mark in the list, which is \\(9\\)\". Saw that the claim was wrong but replaced it with the first number written. The first mark, \\(9\\), appears only twice, and \\(7\\) appears three times.",
        "misconceptionId": "G4-MODE:d10-B"
      },
      {
        "text": "Yes, because the mode is the mark at the end of the list, and \\(10\\) is written last",
        "correct": false,
        "feedback": "Chose \"Yes, because the mode is the mark at the end of the list, and \\(10\\) is written last\". Used the last number written as the mode. The place of a mark in the list does not decide the mode.",
        "misconceptionId": "G4-MODE:d10-C"
      },
      {
        "text": "No, because the mode is the mark that appears most often, which is \\(7\\) and not \\(10\\)",
        "correct": true,
        "feedback": "Correct. The mark \\(7\\) appears three times, the mark \\(9\\) twice and each other mark once, so the mode is \\(7\\) and not the biggest mark, \\(10\\)."
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d10-A",
        "description": "Chose Yes, because the mode is the biggest value in the list, and \\(10\\) is the biggest mark",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is the biggest value in the list, and \\(10\\) is the biggest mark\".",
        "remediation": "Took the largest number in the list for the mode. The mode depends on how often a mark appears, and \\(10\\) appears only once."
      },
      {
        "misconceptionId": "G4-MODE:d10-B",
        "description": "Chose No, because the mode is the first mark in the list, which is \\(9\\)",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is the first mark in the list, which is \\(9\\)\".",
        "remediation": "Saw that the claim was wrong but replaced it with the first number written. The first mark, \\(9\\), appears only twice, and \\(7\\) appears three times."
      },
      {
        "misconceptionId": "G4-MODE:d10-C",
        "description": "Chose Yes, because the mode is the mark at the end of the list, and \\(10\\) is written last",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is the mark at the end of the list, and \\(10\\) is written last\".",
        "remediation": "Used the last number written as the mode. The place of a mark in the list does not decide the mode."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the votes four children got for class captain. Which child got the most votes?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275 296\" width=\"275\" height=\"296\" role=\"img\" aria-label=\"A vertical bar chart titled “Class captain votes”, showing votes for Aarav, Diya, Kabir and Meera; one square is 5 votes and the axis is numbered every 5 from 0 to 50; values: Aarav 30, Meera 25; the bars for Diya and Kabir are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Class captain votes”, showing votes for Aarav, Diya, Kabir and Meera; one square is 5 votes and the axis is numbered every 5 from 0 to 50; values: Aarav 30, Meera 25; the bars for Diya and Kabir are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"275\" height=\"296\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"137.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Class captain votes</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"260.88\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"260.88\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"260.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"260.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"260.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"260.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"260.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"260.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"260.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"260.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"260.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">votes</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Aarav\" fill=\"#1f2937\">Aarav</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Diya\" fill=\"#1f2937\">Diya</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Kabir\" fill=\"#1f2937\">Kabir</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"280\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Meera\" fill=\"#1f2937\">Meera</text>\n<rect class=\"bar\" data-cat=\"Aarav\" x=\"48.88\" y=\"144\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Diya\" x=\"104.88\" y=\"84\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kabir\" x=\"160.88\" y=\"104\" width=\"32\" height=\"160\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Meera\" x=\"216.88\" y=\"164\" width=\"32\" height=\"100\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"264\" x2=\"260.88\" y2=\"264\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"264\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "The bar for Kabir is the tallest",
        "correct": false,
        "feedback": "Chose the bar for Kabir. Compared the tops of the two highest bars by eye and picked the second one. The Diya bar ends one square higher than the Kabir bar.",
        "misconceptionId": "G4-BARHEIGHT:d11-A"
      },
      {
        "text": "The bar for Diya is the tallest",
        "correct": true,
        "feedback": "Correct. The tallest bar is the one that reaches the highest line, and the Diya bar reaches the highest line on the axis, so Diya got the most votes."
      },
      {
        "text": "The bar for Aarav is the tallest",
        "correct": false,
        "feedback": "Chose the bar for Aarav. Picked the first name in the list without comparing the heights of the bars. The Aarav bar is lower than two of the others.",
        "misconceptionId": "G4-BARHEIGHT:d11-C"
      },
      {
        "text": "The bar for Meera is the tallest",
        "correct": false,
        "feedback": "Chose the bar for Meera. Picked the shortest bar, as if a short bar meant many votes. The most votes belong to the tallest bar.",
        "misconceptionId": "G4-BARHEIGHT:d11-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d11-A",
        "description": "Chose The bar for Kabir is the tallest",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Compared the tops of the two highest bars by eye and picked the second one.",
        "remediation": "The Diya bar ends one square higher than the Kabir bar."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d11-C",
        "description": "Chose The bar for Aarav is the tallest",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Picked the first name in the list without comparing the heights of the bars.",
        "remediation": "The Aarav bar is lower than two of the others."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d11-D",
        "description": "Chose The bar for Meera is the tallest",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Picked the shortest bar, as if a short bar meant many votes.",
        "remediation": "The most votes belong to the tallest bar."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "Zoya's school bus has not had a flat tyre in \\(5\\) years. Zoya says that a flat tyre tomorrow is impossible. Is Zoya right, and why?",
    "options": [
      {
        "text": "No, because a flat tyre could still happen, so it is unlikely and not impossible",
        "correct": true,
        "feedback": "Correct. The bus has had no flat tyre for \\(5\\) years, but a flat tyre could still happen on any day, so the event is unlikely and not impossible."
      },
      {
        "text": "Yes, because a careful driver stops every flat tyre before it starts",
        "correct": false,
        "feedback": "Chose Yes, because a careful driver stops every flat tyre. Believed that care from the driver switches off every chance of a flat tyre. A careful driver makes one rare, but a nail on the road can still cause it.",
        "misconceptionId": "G4-INCOMPLETE:d12-B"
      },
      {
        "text": "Yes, because the bus has had no flat tyre in \\(5\\) years, so one cannot happen",
        "correct": false,
        "feedback": "Chose Yes, because the bus has had no flat tyre in \\(5\\) years. Used the past record as proof for tomorrow, as if a thing that has not happened yet can never happen. A long run without a flat tyre only makes one unlikely.",
        "misconceptionId": "G4-CHANCE:d12-C"
      },
      {
        "text": "No, because tyres wear out, so a flat tyre tomorrow is certain",
        "correct": false,
        "feedback": "Chose No, because tyres wear out. Turned the words it could happen into it will happen tomorrow and called the event certain. A flat tyre on one chosen day is still unlikely, so certain is not the word.",
        "misconceptionId": "G4-CHANCE:d12-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d12-B",
        "description": "Chose Yes, because a careful driver stops every flat tyre before it starts",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Because a careful driver stops every flat tyre.",
        "remediation": "Believed that care from the driver switches off every chance of a flat tyre. A careful driver makes one rare, but a nail on the road can still cause it."
      },
      {
        "misconceptionId": "G4-CHANCE:d12-C",
        "description": "Chose Yes, because the bus has had no flat tyre in \\(5\\) years, so one cannot happen",
        "rootCause": "Chance Judged Without Checking Every Outcome — Because the bus has had no flat tyre in \\(5\\) years.",
        "remediation": "Used the past record as proof for tomorrow, as if a thing that has not happened yet can never happen. A long run without a flat tyre only makes one unlikely."
      },
      {
        "misconceptionId": "G4-CHANCE:d12-D",
        "description": "Chose No, because tyres wear out, so a flat tyre tomorrow is certain",
        "rootCause": "Chance Judged Without Checking Every Outcome — Because tyres wear out.",
        "remediation": "Turned the words it could happen into it will happen tomorrow and called the event certain. A flat tyre on one chosen day is still unlikely, so certain is not the word."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Sneha writes the plates sold at the school canteen in one day as a table in words: samosas \\(16\\), idlis \\(27\\) and dosas \\(14\\). How many plates were sold in all?",
    "options": [
      {
        "text": "\\(43\\) plates",
        "correct": false,
        "feedback": "Chose \\(43\\) plates. Added samosas \\(16\\) and idlis \\(27\\) only, so the \\(14\\) plates of dosas in the last row were left out of the total.",
        "misconceptionId": "G4-INCOMPLETE:d13-A"
      },
      {
        "text": "\\(47\\) plates",
        "correct": false,
        "feedback": "Chose \\(47\\) plates. Added the ones to get \\(17\\), wrote \\(7\\) and did not carry the ten, so the tens column gave \\(4\\) instead of \\(5\\).",
        "misconceptionId": "G4-WRONGOP:d13-B"
      },
      {
        "text": "\\(41\\) plates",
        "correct": false,
        "feedback": "Chose \\(41\\) plates. Added idlis \\(27\\) and dosas \\(14\\) only, so the \\(16\\) plates of samosas in the first row were left out of the total.",
        "misconceptionId": "G4-INCOMPLETE:d13-C"
      },
      {
        "text": "\\(57\\) plates",
        "correct": true,
        "feedback": "Correct. Add the three frequencies: \\(16 + 27 = 43\\), and \\(43 + 14 = 57\\) plates."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d13-A",
        "description": "Chose \\(43\\) plates",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added samosas \\(16\\) and idlis \\(27\\) only, so the \\(14\\) plates of dosas in the last row were left out of the total.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:d13-B",
        "description": "Chose \\(47\\) plates",
        "rootCause": "Wrong Operation Substituted — Added the ones to get \\(17\\), wrote \\(7\\) and did not carry the ten, so the tens column gave \\(4\\) instead of \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d13-C",
        "description": "Chose \\(41\\) plates",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added idlis \\(27\\) and dosas \\(14\\) only, so the \\(16\\) plates of samosas in the first row were left out of the total.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "Sneha wrote down the water left in a tank at the end of each day: \\(60\\) litres on day one, \\(45\\) litres on day two, \\(30\\) litres on day three, \\(55\\) litres on day four and \\(40\\) litres on day five. The tank was filled up again during day four. If the readings are joined on a line graph, at what time is the line lowest?",
    "options": [
      {
        "text": "The water left was lowest at the end of day one",
        "correct": false,
        "feedback": "Chose the end of day one. Took the first time in the list as the lowest without comparing the readings. The reading on day one is \\(60\\) litres, which is the largest, not the smallest.",
        "misconceptionId": "G4-INCOMPLETE:d14-A"
      },
      {
        "text": "The water left was lowest at the end of day three",
        "correct": true,
        "feedback": "Correct. The five readings are \\(60\\), \\(45\\), \\(30\\), \\(55\\) and \\(40\\) litres, and \\(30\\) litres is the smallest, which is the reading at the end of day three."
      },
      {
        "text": "The water left was lowest at the end of day four",
        "correct": false,
        "feedback": "Chose the end of day four. Picked the day of the refill and did not read its value. Filling the tank lifts the line to \\(55\\) litres, which is a high reading, not the lowest.",
        "misconceptionId": "G4-LINEGRAPH:d14-C"
      },
      {
        "text": "The water left was lowest at the end of day five",
        "correct": false,
        "feedback": "Chose the end of day five. Took the last time in the list as the lowest, thinking that water in a tank only goes down. The refill lifted the water, and \\(40\\) litres at day five is still more than \\(30\\) litres at day three.",
        "misconceptionId": "G4-INCOMPLETE:d14-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d14-A",
        "description": "Chose The water left was lowest at the end of day one",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the first time in the list as the lowest without comparing the readings.",
        "remediation": "The reading on day one is \\(60\\) litres, which is the largest, not the smallest."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d14-C",
        "description": "Chose The water left was lowest at the end of day four",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Picked the day of the refill and did not read its value.",
        "remediation": "Filling the tank lifts the line to \\(55\\) litres, which is a high reading, not the lowest."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d14-D",
        "description": "Chose The water left was lowest at the end of day five",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the last time in the list as the lowest, thinking that water in a tank only goes down.",
        "remediation": "The refill lifted the water, and \\(40\\) litres at day five is still more than \\(30\\) litres at day three."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "Four children kept count of the stickers they collected in one week, and the pictogram shown gives their counts. How many stickers did Kavya collect?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 347 240\" width=\"347\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Stickers collected in a week”, with rows for Aarav, Diya, Kavya and Rohan; key: one square stands for 2 stickers; Aarav 6 squares (12 stickers), Diya 4 squares (8 stickers), Rohan 5 squares (10 stickers); the row for Kavya shows its squares, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Stickers collected in a week”, with rows for Aarav, Diya, Kavya and Rohan; key: one square stands for 2 stickers; Aarav 6 squares (12 stickers), Diya 4 squares (8 stickers), Rohan 5 squares (10 stickers); the row for Kavya shows its squares, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"347\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"173.15\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Stickers collected in a week</text>\n<text class=\"cat-label\" x=\"54.3\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Aarav\" fill=\"#1f2937\">Aarav</text>\n<rect class=\"sym\" data-cat=\"Aarav\" x=\"68.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Aarav\" x=\"98.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Aarav\" x=\"128.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Aarav\" x=\"158.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Aarav\" x=\"188.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Aarav\" x=\"218.3\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"332.3\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"54.3\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Diya\" fill=\"#1f2937\">Diya</text>\n<rect class=\"sym\" data-cat=\"Diya\" x=\"68.3\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Diya\" x=\"98.3\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Diya\" x=\"128.3\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Diya\" x=\"158.3\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"332.3\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"54.3\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Kavya\" fill=\"#1f2937\">Kavya</text>\n<rect class=\"sym\" data-cat=\"Kavya\" x=\"68.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kavya\" x=\"98.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kavya\" x=\"128.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kavya\" x=\"158.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kavya\" x=\"188.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kavya\" x=\"218.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kavya\" x=\"248.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kavya\" x=\"278.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Kavya\" x=\"308.3\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"332.3\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"54.3\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Rohan\" fill=\"#1f2937\">Rohan</text>\n<rect class=\"sym\" data-cat=\"Rohan\" x=\"68.3\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Rohan\" x=\"98.3\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Rohan\" x=\"128.3\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Rohan\" x=\"158.3\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Rohan\" x=\"188.3\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"332.3\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"14\" y=\"200\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 2 stickers</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(18\\) stickers",
        "correct": true,
        "feedback": "Correct. The Kavya row has \\(9\\) squares and one square stands for \\(2\\) stickers, so \\(9 × 2 = 18\\) stickers."
      },
      {
        "text": "\\(9\\) stickers",
        "correct": false,
        "feedback": "Chose \\(9\\) stickers. Counted the \\(9\\) squares in the Kavya row and stopped there, so each square was read as \\(1\\) sticker and the key was left out.",
        "misconceptionId": "G4-KEY:d15-B"
      },
      {
        "text": "\\(10\\) stickers",
        "correct": false,
        "feedback": "Chose \\(10\\) stickers. Read the Rohan row, the row that comes after Kavya, and gave its \\(5\\) squares × \\(2\\) as the answer.",
        "misconceptionId": "G4-BARHEIGHT:d15-C"
      },
      {
        "text": "\\(11\\) stickers",
        "correct": false,
        "feedback": "Chose \\(11\\) stickers. Put the \\(2\\) of the key line on top of the \\(9\\) squares, \\(9 + 2\\), rather than multiplying \\(9\\) by \\(2\\).",
        "misconceptionId": "G4-KEY:d15-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d15-B",
        "description": "Chose \\(9\\) stickers",
        "rootCause": "Pictogram Key Not Used — Counted the \\(9\\) squares in the Kavya row and stopped there, so each square was read as \\(1\\) sticker and the key was left out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d15-C",
        "description": "Chose \\(10\\) stickers",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Rohan row, the row that comes after Kavya, and gave its \\(5\\) squares × \\(2\\) as the answer.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-KEY:d15-D",
        "description": "Chose \\(11\\) stickers",
        "rootCause": "Pictogram Key Not Used — Put the \\(2\\) of the key line on top of the \\(9\\) squares, \\(9 + 2\\), rather than multiplying \\(9\\) by \\(2\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A class of \\(30\\) children chooses a favourite festival. The table shows Diwali \\(14\\), Holi \\(9\\) and Eid \\(7\\). Which conclusion do these data support?",
    "options": [
      {
        "text": "Diwali is the favourite festival of all children in India",
        "correct": false,
        "feedback": "Chose \"Diwali is the favourite festival of all children in India\". Stretched the result of one class to every child in India. The table only tells about these \\(30\\) children.",
        "misconceptionId": "G4-INCOMPLETE:d16-A"
      },
      {
        "text": "Fewer children chose Holi than Eid",
        "correct": false,
        "feedback": "Chose \"Fewer children chose Holi than Eid\". Compared the \\(9\\) for Holi with the \\(7\\) for Eid the wrong way round. Holi has \\(9\\) votes and Eid has \\(7\\) votes, so Holi has more.",
        "misconceptionId": "G4-COMPARE:d16-B"
      },
      {
        "text": "More children chose Diwali than Holi",
        "correct": true,
        "feedback": "Correct. Diwali has \\(14\\) votes and Holi has \\(9\\) votes, and \\(14\\) is more than \\(9\\), so more children chose Diwali than Holi."
      },
      {
        "text": "Exactly half of the class chose Diwali",
        "correct": false,
        "feedback": "Chose \"Exactly half of the class chose Diwali\". Treated \\(14\\) as the half of \\(30\\) without working it out. Half of \\(30\\) is \\(15\\), and \\(14\\) is one less.",
        "misconceptionId": "G4-INCOMPLETE:d16-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d16-A",
        "description": "Chose Diwali is the favourite festival of all children in India",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Stretched the result of one class to every child in India.",
        "remediation": "The table only tells about these \\(30\\) children."
      },
      {
        "misconceptionId": "G4-COMPARE:d16-B",
        "description": "Chose Fewer children chose Holi than Eid",
        "rootCause": "Values Not Actually Compared — Compared the \\(9\\) for Holi with the \\(7\\) for Eid the wrong way round.",
        "remediation": "Holi has \\(9\\) votes and Eid has \\(7\\) votes, so Holi has more."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d16-D",
        "description": "Chose Exactly half of the class chose Diwali",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Treated \\(14\\) as the half of \\(30\\) without working it out.",
        "remediation": "Half of \\(30\\) is \\(15\\), and \\(14\\) is one less."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the books on four shelves of a school library. How many books are on the History shelf?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 323 236\" width=\"323\" height=\"236\" role=\"img\" aria-label=\"A vertical bar chart titled “Library shelf books”, showing books for Stories, Science, History and Sports; one square is 100 books and the axis is numbered every 100 from 0 to 700; values: Stories 300, Science 100, Sports 200; the bar for History is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Library shelf books”, showing books for Stories, Science, History and Sports; one square is 100 books and the axis is numbered every 100 from 0 to 700; values: Stories 300, Science 100, Sports 200; the bar for History is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"323\" height=\"236\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"161.32\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Library shelf books</text>\n<line class=\"grid\" x1=\"44.32\" y1=\"204\" x2=\"308.64\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"184\" x2=\"308.64\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"164\" x2=\"308.64\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"144\" x2=\"308.64\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"124\" x2=\"308.64\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"104\" x2=\"308.64\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"84\" x2=\"308.64\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"64\" x2=\"308.64\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">books</text>\n<text class=\"tick\" x=\"38.32\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"38.32\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"38.32\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">200</text>\n<text class=\"tick\" x=\"38.32\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">300</text>\n<text class=\"tick\" x=\"38.32\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">400</text>\n<text class=\"tick\" x=\"38.32\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">500</text>\n<text class=\"tick\" x=\"38.32\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">600</text>\n<text class=\"tick\" x=\"38.32\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">700</text>\n<text class=\"cat-label\" x=\"77.36\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Stories\" fill=\"#1f2937\">Stories</text>\n<text class=\"cat-label\" x=\"143.44\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Science\" fill=\"#1f2937\">Science</text>\n<text class=\"cat-label\" x=\"209.52\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"History\" fill=\"#1f2937\">History</text>\n<text class=\"cat-label\" x=\"275.6\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Sports\" fill=\"#1f2937\">Sports</text>\n<rect class=\"bar\" data-cat=\"Stories\" x=\"61.36\" y=\"144\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Science\" x=\"127.44\" y=\"184\" width=\"32\" height=\"20\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"History\" x=\"193.52\" y=\"84\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sports\" x=\"259.6\" y=\"164\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"44.32\" y1=\"204\" x2=\"308.64\" y2=\"204\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"44.32\" y1=\"204\" x2=\"44.32\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) books",
        "correct": false,
        "feedback": "Chose \\(6\\) books. Counted the \\(6\\) squares up the History bar and gave that count as the books, forgetting that one square is \\(100\\) books.",
        "misconceptionId": "G4-BARHEIGHT:d17-A"
      },
      {
        "text": "\\(500\\) books",
        "correct": false,
        "feedback": "Chose \\(500\\) books. Read the grid line one square short of the top of the History bar, so the bar was read one square too short.",
        "misconceptionId": "G4-BARHEIGHT:d17-B"
      },
      {
        "text": "\\(700\\) books",
        "correct": false,
        "feedback": "Chose \\(700\\) books. Read the grid line one square past the top of the History bar, so the bar was read one square too tall.",
        "misconceptionId": "G4-BARHEIGHT:d17-C"
      },
      {
        "text": "\\(600\\) books",
        "correct": true,
        "feedback": "Correct. The History bar is \\(6\\) squares tall and one square is \\(100\\) books, so \\(6\\) hundreds is \\(600\\) books."
      }
    ],
    "backward": "Place value in whole numbers, from Chapter 1.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d17-A",
        "description": "Chose \\(6\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Counted the \\(6\\) squares up the History bar and gave that count as the books, forgetting that one square is \\(100\\) books.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d17-B",
        "description": "Chose \\(500\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the grid line one square short of the top of the History bar, so the bar was read one square too short.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d17-C",
        "description": "Chose \\(700\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the grid line one square past the top of the History bar, so the bar was read one square too tall.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "In a class raffle, every ticket in the box has the word WIN written on it. Kabir takes out one ticket without looking. How likely is it that the ticket says WIN?",
    "options": [
      {
        "text": "Picking a ticket that says WIN from a box where every ticket says WIN is unlikely",
        "correct": false,
        "feedback": "Chose unlikely. Read taking a ticket without looking as a pick that rarely gives a win, so the luck was judged poor. The box holds only winning tickets, so luck makes no difference.",
        "misconceptionId": "G4-CHANCE:d18-A"
      },
      {
        "text": "Picking a ticket that says WIN from a box where every ticket says WIN is likely",
        "correct": false,
        "feedback": "Chose likely. Used the word for a pick that usually works, as if one ticket without WIN might still be in the box. The box holds only winning tickets, so the pick always works.",
        "misconceptionId": "G4-CHANCE:d18-B"
      },
      {
        "text": "Picking a ticket that says WIN from a box where every ticket says WIN is certain",
        "correct": true,
        "feedback": "Correct. Every ticket in the box says WIN, so the pick cannot fail and the word is certain."
      },
      {
        "text": "Picking a ticket that says WIN from a box where every ticket says WIN is impossible",
        "correct": false,
        "feedback": "Chose impossible. Mixed up the word WIN on the tickets with a prize that is very hard to win. Every ticket wins, so a winning ticket is always the one picked.",
        "misconceptionId": "G4-CHANCE:d18-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:d18-A",
        "description": "Chose Picking a ticket that says WIN from a box where every ticket says WIN is unlikely",
        "rootCause": "Chance Judged Without Checking Every Outcome — Read taking a ticket without looking as a pick that rarely gives a win, so the luck was judged poor.",
        "remediation": "The box holds only winning tickets, so luck makes no difference."
      },
      {
        "misconceptionId": "G4-CHANCE:d18-B",
        "description": "Chose Picking a ticket that says WIN from a box where every ticket says WIN is likely",
        "rootCause": "Chance Judged Without Checking Every Outcome — Used the word for a pick that usually works, as if one ticket without WIN might still be in the box.",
        "remediation": "The box holds only winning tickets, so the pick always works."
      },
      {
        "misconceptionId": "G4-CHANCE:d18-D",
        "description": "Chose Picking a ticket that says WIN from a box where every ticket says WIN is impossible",
        "rootCause": "Chance Judged Without Checking Every Outcome — Mixed up the word WIN on the tickets with a prize that is very hard to win.",
        "remediation": "Every ticket wins, so a winning ticket is always the one picked."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Meera wants to find out which festival the children of her class like best. Whom should she ask?",
    "options": [
      {
        "text": "Ask only her three best friends",
        "correct": false,
        "feedback": "Chose her three best friends. Asked three children who may share her taste, so their answers cannot stand for the whole class.",
        "misconceptionId": "G4-OTHER:d19-A"
      },
      {
        "text": "Ask every child in the class, one answer from each child",
        "correct": true,
        "feedback": "Correct. Every child of the class gives one answer, so the tally covers the whole class and shows the festival that most children like."
      },
      {
        "text": "Ask only the children who sit in the front row",
        "correct": false,
        "feedback": "Chose the front row. Asked the children in one part of the room only, and the rest of the class had no say in the answers.",
        "misconceptionId": "G4-INCOMPLETE:d19-C"
      },
      {
        "text": "Ask only the girls of the class",
        "correct": false,
        "feedback": "Chose only the girls. Left the boys of the class out, so the tally cannot show which festival the whole class likes best.",
        "misconceptionId": "G4-TALLY:d19-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d19-A",
        "description": "Chose Ask only her three best friends",
        "rootCause": "Not Yet Grouped (Grade 4) — Asked three children who may share her taste, so their answers cannot stand for the whole class.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d19-C",
        "description": "Chose Ask only the children who sit in the front row",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Asked the children in one part of the room only, and the rest of the class had no say in the answers.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-TALLY:d19-D",
        "description": "Chose Ask only the girls of the class",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Left the boys of the class out, so the tally cannot show which festival the whole class likes best.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the temperature in a desert town every two hours after sunrise. Over which part did the temperature stay the same?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 372\" width=\"410\" height=\"372\" role=\"img\" aria-label=\"A desert town graph drawn on a coordinate grid with t from 0 to 10 and T from 0 to 50; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 20), (2, 30), the point at t = 4, the point at t = 6, (8, 25), (10, 15); the T values at t = 4 and 6 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A desert town graph drawn on a coordinate grid with t from 0 to 10 and T from 0 to 50; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 20), (2, 30), the point at t = 4, the point at t = 6, (8, 25), (10, 15); the T values at t = 4 and 6 are to be read from the graph.</title>\n<text class=\"caption\" x=\"205.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">desert town graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"338\" x2=\"326\" y2=\"338\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,338 323,333 323,343\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"348\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"358\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (degrees)</text>\n<text class=\"xt\" x=\"62\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"origin\" x=\"29\" y=\"353\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,226 90,170 146,142 202,142 258,198 314,254\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"226\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"198\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"254\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "The temperature stayed the same from four hours to six hours after sunrise",
        "correct": true,
        "feedback": "Correct. The corners at four hours and six hours are both \\(7\\) squares up, so the line is level between them and the temperature stayed the same."
      },
      {
        "text": "The temperature stayed the same from the start to two hours after sunrise",
        "correct": false,
        "feedback": "Chose the start to two hours. Looked at the first part only and called it level without checking the line. It climbs \\(2\\) squares there, from \\(4\\) squares up to \\(6\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:d20-B"
      },
      {
        "text": "The temperature stayed the same from two hours to four hours after sunrise",
        "correct": false,
        "feedback": "Chose two hours to four hours. Called a small rise level because it is only one square. The line still goes up from \\(6\\) squares to \\(7\\) squares there, and level means no change at all.",
        "misconceptionId": "G4-LINEGRAPH:d20-C"
      },
      {
        "text": "The temperature stayed the same from six hours to eight hours after sunrise",
        "correct": false,
        "feedback": "Chose six hours to eight hours. Carried on from the level pair and read the next part as level too. The line falls there, from \\(7\\) squares up to \\(5\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:d20-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d20-B",
        "description": "Chose The temperature stayed the same from the start to two hours after sunrise",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Looked at the first part only and called it level without checking the line.",
        "remediation": "It climbs \\(2\\) squares there, from \\(4\\) squares up to \\(6\\) squares up."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d20-C",
        "description": "Chose The temperature stayed the same from two hours to four hours after sunrise",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Called a small rise level because it is only one square.",
        "remediation": "The line still goes up from \\(6\\) squares to \\(7\\) squares there, and level means no change at all."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d20-D",
        "description": "Chose The temperature stayed the same from six hours to eight hours after sunrise",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Carried on from the level pair and read the next part as level too.",
        "remediation": "The line falls there, from \\(7\\) squares up to \\(5\\) squares up."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "In a pictogram one circle stands for \\(5\\) children who come to school by bus. The bus row has to show \\(35\\) children. How many circles does the bus row need?",
    "options": [
      {
        "text": "\\(35\\) circles",
        "correct": false,
        "feedback": "Chose \\(35\\) circles. Gave one circle for each child and never used the fact that one circle stands for \\(5\\) children.",
        "misconceptionId": "G4-KEY:d21-A"
      },
      {
        "text": "\\(6\\) circles",
        "correct": false,
        "feedback": "Chose \\(6\\) circles. Counted in fives up to \\(30\\) and stopped, so the last \\(5\\) children were left without a circle.",
        "misconceptionId": "G4-KEY:d21-B"
      },
      {
        "text": "\\(7\\) circles",
        "correct": true,
        "feedback": "Correct. One circle stands for \\(5\\) children, so the number of circles is \\(35 ÷ 5 = 7\\), because \\(7 × 5 = 35\\)."
      },
      {
        "text": "\\(175\\) circles",
        "correct": false,
        "feedback": "Chose \\(175\\) circles. Multiplied \\(35\\) by \\(5\\) instead of dividing \\(35\\) by \\(5\\), so the row came out far too long.",
        "misconceptionId": "G4-OPSWAP:d21-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d21-A",
        "description": "Chose \\(35\\) circles",
        "rootCause": "Pictogram Key Not Used — Gave one circle for each child and never used the fact that one circle stands for \\(5\\) children.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d21-B",
        "description": "Chose \\(6\\) circles",
        "rootCause": "Pictogram Key Not Used — Counted in fives up to \\(30\\) and stopped, so the last \\(5\\) children were left without a circle.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-OPSWAP:d21-D",
        "description": "Chose \\(175\\) circles",
        "rootCause": "Wrong Operation Substituted — Multiplied \\(35\\) by \\(5\\) instead of dividing \\(35\\) by \\(5\\), so the row came out far too long.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "Kavya writes down the day of the week on which each of \\(11\\) children visited the library: Monday, Saturday, Wednesday, Saturday, Friday, Saturday, Wednesday, Sunday, Saturday, Wednesday, Monday. Which day is the mode, and how many children visited on it?",
    "options": [
      {
        "text": "The mode is Monday, with \\(2\\) children",
        "correct": false,
        "feedback": "Chose \"The mode is Monday, with \\(2\\) children\". Named the day written first in the list and counted only its own two visits. Monday appears twice and Saturday appears more often.",
        "misconceptionId": "G4-MODE:d22-A"
      },
      {
        "text": "The mode is Saturday, with \\(11\\) children",
        "correct": false,
        "feedback": "Chose \"The mode is Saturday, with \\(11\\) children\". Found the right day but gave the number of children asked, \\(11\\), as its count. Only \\(4\\) of the \\(11\\) children visited on Saturday.",
        "misconceptionId": "G4-MODE:d22-B"
      },
      {
        "text": "The mode is Sunday, with \\(1\\) child",
        "correct": false,
        "feedback": "Chose \"The mode is Sunday, with \\(1\\) child\". Named the day written last in the list as the mode. The last day appears only once, so it cannot be the mode.",
        "misconceptionId": "G4-MODE:d22-C"
      },
      {
        "text": "The mode is Saturday, with \\(4\\) children",
        "correct": true,
        "feedback": "Correct. Counting gives Saturday \\(4\\), Wednesday \\(3\\), Monday \\(2\\), Friday \\(1\\) and Sunday \\(1\\), so Saturday appears most often and is the mode with \\(4\\) children."
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d22-A",
        "description": "Chose The mode is Monday, with \\(2\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(2\\) children\".",
        "remediation": "Named the day written first in the list and counted only its own two visits. Monday appears twice and Saturday appears more often."
      },
      {
        "misconceptionId": "G4-MODE:d22-B",
        "description": "Chose The mode is Saturday, with \\(11\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(11\\) children\".",
        "remediation": "Found the right day but gave the number of children asked, \\(11\\), as its count. Only \\(4\\) of the \\(11\\) children visited on Saturday."
      },
      {
        "misconceptionId": "G4-MODE:d22-C",
        "description": "Chose The mode is Sunday, with \\(1\\) child",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(1\\) child\".",
        "remediation": "Named the day written last in the list as the mode. The last day appears only once, so it cannot be the mode."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the runs scored by four batters in a match. Which batter scored the fewest runs?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 229 246\" width=\"229\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Runs in the match”, showing runs for Rohan, Tara, Vihaan and Zoya; one square is 10 runs and the axis is numbered every 10 from 0 to 70; values: Rohan 60, Zoya 50; the bars for Tara and Vihaan are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Runs in the match”, showing runs for Rohan, Tara, Vihaan and Zoya; one square is 10 runs and the axis is numbered every 10 from 0 to 70; values: Rohan 60, Zoya 50; the bars for Tara and Vihaan are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"229\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"114.04\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs in the match</text>\n<line class=\"grid\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"86.64\" y1=\"44\" x2=\"86.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"106.64\" y1=\"44\" x2=\"106.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"126.64\" y1=\"44\" x2=\"126.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"146.64\" y1=\"44\" x2=\"146.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"166.64\" y1=\"44\" x2=\"166.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"186.64\" y1=\"44\" x2=\"186.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"206.64\" y1=\"44\" x2=\"206.64\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"66.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"86.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"106.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"126.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"146.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"166.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"186.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"206.64\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">70</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Rohan\" fill=\"#1f2937\">Rohan</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Tara\" fill=\"#1f2937\">Tara</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Vihaan\" fill=\"#1f2937\">Vihaan</text>\n<text class=\"cat-label\" x=\"58.64\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Zoya\" fill=\"#1f2937\">Zoya</text>\n<rect class=\"bar\" data-cat=\"Rohan\" x=\"66.64\" y=\"51\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tara\" x=\"66.64\" y=\"89\" width=\"40\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Vihaan\" x=\"66.64\" y=\"127\" width=\"60\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Zoya\" x=\"66.64\" y=\"165\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"66.64\" y1=\"44\" x2=\"66.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"66.64\" y1=\"196\" x2=\"206.64\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"136.64\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n</svg></div>",
    "options": [
      {
        "text": "The bar for Tara is the shortest",
        "correct": true,
        "feedback": "Correct. The shortest bar is the one that ends on the lowest line, and the Tara bar ends on the lowest line, so Tara scored the fewest runs."
      },
      {
        "text": "The bar for Rohan is the shortest",
        "correct": false,
        "feedback": "Chose the bar for Rohan. Looked for the longest bar instead of the shortest one, so the batter with the most runs was named. The fewest runs belong to the shortest bar.",
        "misconceptionId": "G4-BARHEIGHT:d23-B"
      },
      {
        "text": "The bar for Vihaan is the shortest",
        "correct": false,
        "feedback": "Chose the bar for Vihaan. Compared the two shortest bars by eye and picked the longer of them. The Tara bar ends one square before the Vihaan bar.",
        "misconceptionId": "G4-BARHEIGHT:d23-C"
      },
      {
        "text": "The bar for Zoya is the shortest",
        "correct": false,
        "feedback": "Chose the bar for Zoya. Picked the last name in the list without comparing the lengths of the bars. The Zoya bar is the second longest.",
        "misconceptionId": "G4-BARHEIGHT:d23-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d23-B",
        "description": "Chose The bar for Rohan is the shortest",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Looked for the longest bar instead of the shortest one, so the batter with the most runs was named.",
        "remediation": "The fewest runs belong to the shortest bar."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d23-C",
        "description": "Chose The bar for Vihaan is the shortest",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Compared the two shortest bars by eye and picked the longer of them.",
        "remediation": "The Tara bar ends one square before the Vihaan bar."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d23-D",
        "description": "Chose The bar for Zoya is the shortest",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Picked the last name in the list without comparing the lengths of the bars.",
        "remediation": "The Zoya bar is the second longest."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A class hat holds one slip for each of the \\(36\\) children in Vihaan's class, and each slip has one child's name on it. The teacher takes out one slip without looking. Vihaan says: Picking a name of a child in my class is likely. What is wrong with what Vihaan says?",
    "options": [
      {
        "text": "Nothing is wrong, because a slip picked without looking could have any name on it",
        "correct": false,
        "feedback": "Chose Nothing is wrong. Took a pick made without looking to be a pick that could give anything at all. The hat holds only names from the class, so every pick is a name from the class.",
        "misconceptionId": "G4-CHANCE:d24-A"
      },
      {
        "text": "Every slip has a name from the class, so the pick cannot fail and the word should be certain",
        "correct": true,
        "feedback": "Correct. All \\(36\\) slips carry the names of children in the class, so the pick cannot fail and the right word is certain."
      },
      {
        "text": "The word should be unlikely, because only one slip is taken out of \\(36\\)",
        "correct": false,
        "feedback": "Chose unlikely. Compared the single slip that is taken out with the \\(36\\) slips in the hat and called one slip a small chance. All \\(36\\) slips are class names, so the one slip taken out must be one of them.",
        "misconceptionId": "G4-CHANCE:d24-C"
      },
      {
        "text": "The word should be impossible, because nobody can know which name will come out",
        "correct": false,
        "feedback": "Chose impossible. Turned not knowing which name will come out into a name that cannot be found. Whichever slip comes out, it has a class name on it, so the event is far from impossible.",
        "misconceptionId": "G4-CHANCE:d24-D"
      }
    ],
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:d24-A",
        "description": "Chose Nothing is wrong, because a slip picked without looking could have any name on it",
        "rootCause": "Chance Judged Without Checking Every Outcome — Took a pick made without looking to be a pick that could give anything at all.",
        "remediation": "The hat holds only names from the class, so every pick is a name from the class."
      },
      {
        "misconceptionId": "G4-CHANCE:d24-C",
        "description": "Chose The word should be unlikely, because only one slip is taken out of \\(36\\)",
        "rootCause": "Chance Judged Without Checking Every Outcome — Compared the single slip that is taken out with the \\(36\\) slips in the hat and called one slip a small chance.",
        "remediation": "All \\(36\\) slips are class names, so the one slip taken out must be one of them."
      },
      {
        "misconceptionId": "G4-CHANCE:d24-D",
        "description": "Chose The word should be impossible, because nobody can know which name will come out",
        "rootCause": "Chance Judged Without Checking Every Outcome — Turned not knowing which name will come out into a name that cannot be found.",
        "remediation": "Whichever slip comes out, it has a class name on it, so the event is far from impossible."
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
    "question": "Ishaan keeps a tally of the goals that his school team scores in the season. The tally shows \\(7\\) groups of five marks and then \\(3\\) more marks. How many goals has the team scored?",
    "options": [
      {
        "text": "\\(8\\) goals",
        "correct": false,
        "feedback": "Chose \\(8\\) goals. Counted one group of five marks as \\(5\\) and added the \\(3\\) loose marks, so the other \\(6\\) groups were never counted.",
        "misconceptionId": "G4-TALLY:r1-A"
      },
      {
        "text": "\\(40\\) goals",
        "correct": false,
        "feedback": "Chose \\(40\\) goals. Treated the \\(3\\) loose marks as one more full group, so \\(8\\) groups of five gave \\(40\\) and the loose marks were counted as five.",
        "misconceptionId": "G4-TALLY:r1-B"
      },
      {
        "text": "\\(73\\) goals",
        "correct": false,
        "feedback": "Chose \\(73\\) goals. Joined the digit \\(7\\) of the groups to the digit \\(3\\) of the loose marks and read the number \\(73\\) as the tally.",
        "misconceptionId": "G4-TALLY:r1-C"
      },
      {
        "text": "\\(38\\) goals",
        "correct": true,
        "feedback": "Correct. Each group is \\(5\\), so \\(7 × 5 = 35\\), and \\(35 + 3 = 38\\) goals."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading a tally of groups of five marks and some more marks.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:r1-A",
        "description": "Chose \\(8\\) goals",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Counted one group of five marks as \\(5\\) and added the \\(3\\) loose marks, so the other \\(6\\) groups were never counted.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:r1-B",
        "description": "Chose \\(40\\) goals",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Treated the \\(3\\) loose marks as one more full group, so \\(8\\) groups of five gave \\(40\\) and the loose marks were counted as five.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:r1-C",
        "description": "Chose \\(73\\) goals",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Joined the digit \\(7\\) of the groups to the digit \\(3\\) of the loose marks and read the number \\(73\\) as the tally.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the money in Zoya's savings box at the end of every second month. When did the box hold the most money?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 364 652\" width=\"364\" height=\"652\" role=\"img\" aria-label=\"A savings box graph drawn on a coordinate grid with m from 0 to 8 and R from 0 to 40; one square across is 1 month and one square up is 2 rupees; a graph is drawn in straight sections through the point at m = 0, (2, 12), (4, 20), the point at m = 6, (8, 24); the R values at m = 0 and 6 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A savings box graph drawn on a coordinate grid with m from 0 to 8 and R from 0 to 40; one square across is 1 month and one square up is 2 rupees; a graph is drawn in straight sections through the point at m = 0, (2, 12), (4, 20), the point at m = 6, (8, 24); the R values at m = 0 and 6 are to be read from the graph.</title>\n<text class=\"caption\" x=\"182.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">savings box graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"258\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"258\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"258\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"258\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"258\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"258\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"258\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"258\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"258\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"258\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"258\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"258\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"258\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"258\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"258\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"258\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"258\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"258\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"258\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"270\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,618 267,613 267,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">m (month)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">R (rupees)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,142 90,450 146,338 202,86 258,282\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"450\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"338\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"86\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"282\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "The savings box held the most money at the start",
        "correct": false,
        "feedback": "Chose the start. Took the first corner, which is \\(17\\) squares up and nearly as tall as the top one, without counting squares. The top corner is \\(19\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:r2-A"
      },
      {
        "text": "The savings box held the most money at the end of month six",
        "correct": true,
        "feedback": "Correct. The corner at month six is \\(19\\) squares up, more than any other corner, and the next tallest is the start at \\(17\\) squares up."
      },
      {
        "text": "The savings box held the most money at the end of month two",
        "correct": false,
        "feedback": "Chose the end of month two. Picked the lowest corner, \\(6\\) squares up, because the word most was taken for the word least. The highest corner is \\(19\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:r2-C"
      },
      {
        "text": "The savings box held the most money at the end of month eight",
        "correct": false,
        "feedback": "Chose the end of month eight. Took the last corner as the highest because the line ends there. That corner is only \\(12\\) squares up, lower than the corner at month six.",
        "misconceptionId": "G4-LINEGRAPH:r2-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the time at which a line graph is highest.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:r2-A",
        "description": "Chose The savings box held the most money at the start",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the first corner, which is \\(17\\) squares up and nearly as tall as the top one, without counting squares.",
        "remediation": "The top corner is \\(19\\) squares up."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r2-C",
        "description": "Chose The savings box held the most money at the end of month two",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Picked the lowest corner, \\(6\\) squares up, because the word most was taken for the word least.",
        "remediation": "The highest corner is \\(19\\) squares up."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r2-D",
        "description": "Chose The savings box held the most money at the end of month eight",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the last corner as the highest because the line ends there.",
        "remediation": "That corner is only \\(12\\) squares up, lower than the corner at month six."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "The pictogram shown gives the rainy days in four months at a hill station. How many rainy days were there in July?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 297 240\" width=\"297\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Rainy days at a hill station”, with rows for June, July, August and September; key: one circle stands for 5 days; June 2 circles (10 days), August 4 circles (20 days), September 3 circles (15 days); the row for July shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Rainy days at a hill station”, with rows for June, July, August and September; key: one circle stands for 5 days; June 2 circles (10 days), August 4 circles (20 days), September 3 circles (15 days); the row for July shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"297\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"148.2\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Rainy days at a hill station</text>\n<text class=\"cat-label\" x=\"105.47\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"June\" fill=\"#1f2937\">June</text>\n<circle class=\"sym\" data-cat=\"June\" cx=\"131.47\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"June\" cx=\"161.47\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"32.93\" y1=\"80\" x2=\"263.47\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"105.47\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"July\" fill=\"#1f2937\">July</text>\n<circle class=\"sym\" data-cat=\"July\" cx=\"131.47\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"July\" cx=\"161.47\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"July\" cx=\"191.47\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"July\" cx=\"221.47\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"July\" cx=\"251.47\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"32.93\" y1=\"116\" x2=\"263.47\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"105.47\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"August\" fill=\"#1f2937\">August</text>\n<circle class=\"sym\" data-cat=\"August\" cx=\"131.47\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"August\" cx=\"161.47\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"August\" cx=\"191.47\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"August\" cx=\"221.47\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"32.93\" y1=\"152\" x2=\"263.47\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"105.47\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"September\" fill=\"#1f2937\">September</text>\n<circle class=\"sym\" data-cat=\"September\" cx=\"131.47\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"September\" cx=\"161.47\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"September\" cx=\"191.47\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"32.93\" y1=\"188\" x2=\"263.47\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"44.93\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"64.93\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 5 days</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(25\\) rainy days",
        "correct": true,
        "feedback": "Correct. The July row has \\(5\\) circles and one circle stands for \\(5\\) days, so \\(5 × 5 = 25\\) rainy days."
      },
      {
        "text": "\\(5\\) rainy days",
        "correct": false,
        "feedback": "Chose \\(5\\) rainy days. Counted the \\(5\\) circles in the July row and stopped there, so each circle was read as \\(1\\) day and the key was left out.",
        "misconceptionId": "G4-KEY:r3-B"
      },
      {
        "text": "\\(20\\) rainy days",
        "correct": false,
        "feedback": "Chose \\(20\\) rainy days. Counted the circles one at a time, missed the first circle at the left end of the row, and so counted \\(4\\) circles × \\(5\\).",
        "misconceptionId": "G4-KEY:r3-C"
      },
      {
        "text": "\\(30\\) rainy days",
        "correct": false,
        "feedback": "Chose \\(30\\) rainy days. Counted the circles one at a time, counted the last circle twice, and so counted \\(6\\) circles × \\(5\\).",
        "misconceptionId": "G4-KEY:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading one row of a pictogram by multiplying its symbols by the key.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:r3-B",
        "description": "Chose \\(5\\) rainy days",
        "rootCause": "Pictogram Key Not Used — Counted the \\(5\\) circles in the July row and stopped there, so each circle was read as \\(1\\) day and the key was left out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:r3-C",
        "description": "Chose \\(20\\) rainy days",
        "rootCause": "Pictogram Key Not Used — Counted the circles one at a time, missed the first circle at the left end of the row, and so counted \\(4\\) circles × \\(5\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:r3-D",
        "description": "Chose \\(30\\) rainy days",
        "rootCause": "Pictogram Key Not Used — Counted the circles one at a time, counted the last circle twice, and so counted \\(6\\) circles × \\(5\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "Kabir writes down the number of brothers and sisters of \\(8\\) children: \\(1\\), \\(2\\), \\(3\\), \\(2\\), \\(0\\), \\(2\\), \\(1\\), \\(2\\). He says that the mode is the biggest number in the list. Is Kabir right, and why?",
    "options": [
      {
        "text": "Yes, because the mode is the biggest number in the list, and \\(3\\) is the biggest",
        "correct": false,
        "feedback": "Chose \"Yes, because the mode is the biggest number in the list, and \\(3\\) is the biggest\". Picked the largest value as the mode. The number \\(3\\) appears once, and \\(2\\) appears four times.",
        "misconceptionId": "G4-MODE:r4-A"
      },
      {
        "text": "No, because the mode is the number of children asked, which is \\(8\\)",
        "correct": false,
        "feedback": "Chose \"No, because the mode is the number of children asked, which is \\(8\\)\". Counted the numbers written in the list and gave that count as the mode. The mode is a value from the list, not how many values there are.",
        "misconceptionId": "G4-MODE:r4-B"
      },
      {
        "text": "No, because the mode is the number that appears most often, which is \\(2\\) and not \\(3\\)",
        "correct": true,
        "feedback": "Correct. The number \\(2\\) appears four times, \\(1\\) twice, \\(3\\) once and \\(0\\) once, so the mode is \\(2\\) and not the biggest number, \\(3\\)."
      },
      {
        "text": "No, because the mode is the smallest number in the list, which is \\(0\\)",
        "correct": false,
        "feedback": "Chose \"No, because the mode is the smallest number in the list, which is \\(0\\)\". Swapped the biggest number for the smallest one. The number \\(0\\) appears only once, so it is not the mode either.",
        "misconceptionId": "G4-MODE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for testing a claim that the mode is the biggest value in a list.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:r4-A",
        "description": "Chose Yes, because the mode is the biggest number in the list, and \\(3\\) is the biggest",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is the biggest number in the list, and \\(3\\) is the biggest\".",
        "remediation": "Picked the largest value as the mode. The number \\(3\\) appears once, and \\(2\\) appears four times."
      },
      {
        "misconceptionId": "G4-MODE:r4-B",
        "description": "Chose No, because the mode is the number of children asked, which is \\(8\\)",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is the number of children asked, which is \\(8\\)\".",
        "remediation": "Counted the numbers written in the list and gave that count as the mode. The mode is a value from the list, not how many values there are."
      },
      {
        "misconceptionId": "G4-MODE:r4-D",
        "description": "Chose No, because the mode is the smallest number in the list, which is \\(0\\)",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Because the mode is the smallest number in the list, which is \\(0\\)\".",
        "remediation": "Swapped the biggest number for the smallest one. The number \\(0\\) appears only once, so it is not the mode either."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the trees planted by four school houses on a planting day. How many trees did Green House plant?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 293 270\" width=\"293\" height=\"270\" role=\"img\" aria-label=\"A vertical bar chart titled “Trees planted”, showing trees for Red House, Blue House, Green House and Yellow House; one square is 20 trees and the axis is numbered every 20 from 0 to 160; values: Red House 80, Blue House 40, Yellow House 60; the bar for Green House is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Trees planted”, showing trees for Red House, Blue House, Green House and Yellow House; one square is 20 trees and the axis is numbered every 20 from 0 to 160; values: Red House 80, Blue House 40, Yellow House 60; the bar for Green House is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"293\" height=\"270\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"146.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Trees planted</text>\n<line class=\"grid\" x1=\"44.32\" y1=\"224\" x2=\"278.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"204\" x2=\"278.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"184\" x2=\"278.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"164\" x2=\"278.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"144\" x2=\"278.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"124\" x2=\"278.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"104\" x2=\"278.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"84\" x2=\"278.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"64\" x2=\"278.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">trees</text>\n<text class=\"tick\" x=\"38.32\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"38.32\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"38.32\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"38.32\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"38.32\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">80</text>\n<text class=\"tick\" x=\"38.32\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"38.32\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">120</text>\n<text class=\"tick\" x=\"38.32\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">140</text>\n<text class=\"tick\" x=\"38.32\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">160</text>\n<text class=\"cat-label\" x=\"73.64\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Red House\" fill=\"#1f2937\">Red</text>\n<text class=\"cat-label\" x=\"73.64\" y=\"254\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Red House\" fill=\"#1f2937\">House</text>\n<text class=\"cat-label\" x=\"132.28\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Blue House\" fill=\"#1f2937\">Blue</text>\n<text class=\"cat-label\" x=\"132.28\" y=\"254\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Blue House\" fill=\"#1f2937\">House</text>\n<text class=\"cat-label\" x=\"190.92\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Green House\" fill=\"#1f2937\">Green</text>\n<text class=\"cat-label\" x=\"190.92\" y=\"254\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Green House\" fill=\"#1f2937\">House</text>\n<text class=\"cat-label\" x=\"249.56\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Yellow House\" fill=\"#1f2937\">Yellow</text>\n<text class=\"cat-label\" x=\"249.56\" y=\"254\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Yellow House\" fill=\"#1f2937\">House</text>\n<rect class=\"bar\" data-cat=\"Red House\" x=\"57.64\" y=\"144\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Blue House\" x=\"116.28\" y=\"184\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Green House\" x=\"174.92\" y=\"84\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Yellow House\" x=\"233.56\" y=\"164\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"44.32\" y1=\"224\" x2=\"278.88\" y2=\"224\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"44.32\" y1=\"224\" x2=\"44.32\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(120\\) trees",
        "correct": false,
        "feedback": "Chose \\(120\\) trees. Read the grid line one square short of the top of the Green House bar, so the bar was read one square too short.",
        "misconceptionId": "G4-BARHEIGHT:r5-A"
      },
      {
        "text": "\\(140\\) trees",
        "correct": true,
        "feedback": "Correct. The Green House bar is \\(7\\) squares tall and one square is \\(20\\) trees, so \\(7 × 20 = 140\\) trees."
      },
      {
        "text": "\\(70\\) trees",
        "correct": false,
        "feedback": "Chose \\(70\\) trees. Multiplied the \\(7\\) squares of the bar by \\(10\\), taking one square as \\(10\\) trees. The numbers on the axis show that one square is \\(20\\) trees.",
        "misconceptionId": "G4-BARHEIGHT:r5-C"
      },
      {
        "text": "\\(60\\) trees",
        "correct": false,
        "feedback": "Chose \\(60\\) trees. Read the Yellow House bar, which stands next to the Green House bar, instead of the bar the question asks about.",
        "misconceptionId": "G4-BARHEIGHT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the length of a bar against a scale in twenties.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:r5-A",
        "description": "Chose \\(120\\) trees",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the grid line one square short of the top of the Green House bar, so the bar was read one square too short.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r5-C",
        "description": "Chose \\(70\\) trees",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Multiplied the \\(7\\) squares of the bar by \\(10\\), taking one square as \\(10\\) trees.",
        "remediation": "The numbers on the axis show that one square is \\(20\\) trees."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r5-D",
        "description": "Chose \\(60\\) trees",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Yellow House bar, which stands next to the Green House bar, instead of the bar the question asks about.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A spinner has a big blue part and one thin red part. Rohan has spun it \\(20\\) times and the pointer has never stopped on the red part. Rohan says that stopping on red on the next spin is impossible. Is Rohan right, and why?",
    "options": [
      {
        "text": "Yes, because the pointer has not stopped on red in \\(20\\) spins, so it cannot stop there",
        "correct": false,
        "feedback": "Chose Yes, because the pointer has not stopped on red in \\(20\\) spins. Counted twenty spins without red as a rule that red will never come on the twenty first. A run of misses leaves a thin part rare, and a rare event can still happen.",
        "misconceptionId": "G4-STOPPED:r6-A"
      },
      {
        "text": "No, because red is one of the colours of the spinner, so a red stop is likely",
        "correct": false,
        "feedback": "Chose likely. Saw that red is named among the colours of the spinner and used that to call a red stop a good bet. The red part is thin next to the big blue part, so the pointer rarely lands there.",
        "misconceptionId": "G4-CHANCE:r6-B"
      },
      {
        "text": "No, because the pointer must stop on some colour, so a stop on red is certain",
        "correct": false,
        "feedback": "Chose certain. Took the pointer must stop on some colour as a reason for it to stop on red. The pointer stops somewhere, but only a small part of the spinner is red.",
        "misconceptionId": "G4-CHANCE:r6-C"
      },
      {
        "text": "No, because the pointer can still stop on the thin red part, so a red stop is unlikely and not impossible",
        "correct": true,
        "feedback": "Correct. The red part is still on the spinner, so the pointer can land on it, but it is thin, so a red stop is unlikely and not impossible."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for judging that a rare event which has not happened yet is unlikely and not impossible.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r6-A",
        "description": "Chose Yes, because the pointer has not stopped on red in \\(20\\) spins, so it cannot stop there",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Because the pointer has not stopped on red in \\(20\\) spins.",
        "remediation": "Counted twenty spins without red as a rule that red will never come on the twenty first. A run of misses leaves a thin part rare, and a rare event can still happen."
      },
      {
        "misconceptionId": "G4-CHANCE:r6-B",
        "description": "Chose No, because red is one of the colours of the spinner, so a red stop is likely",
        "rootCause": "Chance Judged Without Checking Every Outcome — Saw that red is named among the colours of the spinner and used that to call a red stop a good bet.",
        "remediation": "The red part is thin next to the big blue part, so the pointer rarely lands there."
      },
      {
        "misconceptionId": "G4-CHANCE:r6-C",
        "description": "Chose No, because the pointer must stop on some colour, so a stop on red is certain",
        "rootCause": "Chance Judged Without Checking Every Outcome — Took the pointer must stop on some colour as a reason for it to stop on red.",
        "remediation": "The pointer stops somewhere, but only a small part of the spinner is red."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "The sports teacher writes the sports chosen by a class as a table in words: cricket \\(24\\), kabaddi \\(19\\) and kho-kho \\(14\\). How many children chose a sport in all?",
    "options": [
      {
        "text": "\\(43\\) children",
        "correct": false,
        "feedback": "Chose \\(43\\) children. Added cricket \\(24\\) and kabaddi \\(19\\) and stopped, so the \\(14\\) children of the kho-kho row were not in the total.",
        "misconceptionId": "G4-STOPPED:r7-A"
      },
      {
        "text": "\\(67\\) children",
        "correct": false,
        "feedback": "Chose \\(67\\) children. Carried the ten from the ones column into the tens column twice, so the tens gave \\(6\\) instead of \\(5\\) and the total ran ten too high.",
        "misconceptionId": "G4-WRONGOP:r7-B"
      },
      {
        "text": "\\(57\\) children",
        "correct": true,
        "feedback": "Correct. Add the three frequencies: \\(24 + 19 = 43\\), and \\(43 + 14 = 57\\) children."
      },
      {
        "text": "\\(72\\) children",
        "correct": false,
        "feedback": "Chose \\(72\\) children. Took the biggest count \\(24\\) for each of the three sports and multiplied, so \\(3 × 24\\) replaced the real counts.",
        "misconceptionId": "G4-OTHER:r7-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding the frequencies of a three-category table to find the total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:r7-A",
        "description": "Chose \\(43\\) children",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added cricket \\(24\\) and kabaddi \\(19\\) and stopped, so the \\(14\\) children of the kho-kho row were not in the total.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:r7-B",
        "description": "Chose \\(67\\) children",
        "rootCause": "Wrong Operation Substituted — Carried the ten from the ones column into the tens column twice, so the tens gave \\(6\\) instead of \\(5\\) and the total ran ten too high.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-OTHER:r7-D",
        "description": "Chose \\(72\\) children",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the biggest count \\(24\\) for each of the three sports and multiplied, so \\(3 × 24\\) replaced the real counts.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the height of a bean plant every two weeks. Over which part did the plant stay the same height?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354 540\" width=\"354\" height=\"540\" role=\"img\" aria-label=\"A bean plant graph drawn on a coordinate grid with w from 0 to 8 and H from 0 to 16; a graph is drawn in straight sections through (0, 3), the point at w = 2, the point at w = 4, (6, 11), (8, 14); the H values at w = 2 and 4 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A bean plant graph drawn on a coordinate grid with w from 0 to 8 and H from 0 to 16; a graph is drawn in straight sections through (0, 3), the point at w = 2, the point at w = 4, (6, 11), (8, 14); the H values at w = 2 and 4 are to be read from the graph.</title>\n<text class=\"caption\" x=\"177.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">bean plant graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"258\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"258\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"258\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"258\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"258\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"258\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"258\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"258\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"258\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"258\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"258\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"258\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"258\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"258\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"258\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"506\" x2=\"270\" y2=\"506\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,506 267,501 267,511\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"516\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"526\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">w (week)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">H (centimetre)</text>\n<text class=\"xt\" x=\"62\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"521\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">13</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"origin\" x=\"29\" y=\"521\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,422 90,310 146,310 202,198 258,114\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"422\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"310\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"310\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"198\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"114\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "The plant stayed the same height from two weeks to four weeks",
        "correct": true,
        "feedback": "Correct. The corners at two weeks and four weeks are both \\(7\\) squares up, so the line is level between them and the height stayed the same."
      },
      {
        "text": "The plant stayed the same height from six weeks to eight weeks",
        "correct": false,
        "feedback": "Chose six weeks to eight weeks. Took the last part as level because plants slow down at the end, without checking the line. It still climbs \\(3\\) squares there, from \\(11\\) squares up to \\(14\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:r8-B"
      },
      {
        "text": "The plant stayed the same height from the start to two weeks",
        "correct": false,
        "feedback": "Chose the start to two weeks. Called the first part level because it begins at the up axis, but the line climbs \\(4\\) squares there, from \\(3\\) squares up to \\(7\\) squares up.",
        "misconceptionId": "G4-LINEGRAPH:r8-C"
      },
      {
        "text": "The plant stayed the same height from two weeks to six weeks",
        "correct": false,
        "feedback": "Chose two weeks to six weeks. Joined the level part and the climb after it into one stretch and called all of it level. From four weeks to six weeks the line climbs \\(4\\) squares, from \\(7\\) to \\(11\\).",
        "misconceptionId": "G4-LINEGRAPH:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the part where a line graph stays level.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:r8-B",
        "description": "Chose The plant stayed the same height from six weeks to eight weeks",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the last part as level because plants slow down at the end, without checking the line.",
        "remediation": "It still climbs \\(3\\) squares there, from \\(11\\) squares up to \\(14\\) squares up."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r8-C",
        "description": "Chose The plant stayed the same height from the start to two weeks",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Called the first part level because it begins at the up axis, but the line climbs \\(4\\) squares there, from \\(3\\) squares up to \\(7\\) squares up.",
        "remediation": "Read each corner across to the side axis; a level part means no change, a rising part an increase."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r8-D",
        "description": "Chose The plant stayed the same height from two weeks to six weeks",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Joined the level part and the climb after it into one stretch and called all of it level.",
        "remediation": "From four weeks to six weeks the line climbs \\(4\\) squares, from \\(7\\) to \\(11\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "Four shops sold coconuts in one day, and the pictogram shown gives what each shop sold. How many coconuts did Shop South sell?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 387 240\" width=\"387\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Coconuts sold in a day”, with rows for Shop North, Shop South, Shop East and Shop West; key: one circle stands for 10 coconuts; Shop North 6 circles (60 coconuts), Shop East 7 circles (70 coconuts), Shop West 4 circles (40 coconuts); the row for Shop South shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Coconuts sold in a day”, with rows for Shop North, Shop South, Shop East and Shop West; key: one circle stands for 10 coconuts; Shop North 6 circles (60 coconuts), Shop East 7 circles (70 coconuts), Shop West 4 circles (40 coconuts); the row for Shop South shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"387\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"193.3\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Coconuts sold in a day</text>\n<text class=\"cat-label\" x=\"94.6\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Shop North\" fill=\"#1f2937\">Shop North</text>\n<circle class=\"sym\" data-cat=\"Shop North\" cx=\"120.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop North\" cx=\"150.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop North\" cx=\"180.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop North\" cx=\"210.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop North\" cx=\"240.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop North\" cx=\"270.6\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"372.6\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"94.6\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Shop South\" fill=\"#1f2937\">Shop South</text>\n<circle class=\"sym\" data-cat=\"Shop South\" cx=\"120.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop South\" cx=\"150.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop South\" cx=\"180.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop South\" cx=\"210.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop South\" cx=\"240.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop South\" cx=\"270.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop South\" cx=\"300.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop South\" cx=\"330.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop South\" cx=\"360.6\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"372.6\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"94.6\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Shop East\" fill=\"#1f2937\">Shop East</text>\n<circle class=\"sym\" data-cat=\"Shop East\" cx=\"120.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop East\" cx=\"150.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop East\" cx=\"180.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop East\" cx=\"210.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop East\" cx=\"240.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop East\" cx=\"270.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop East\" cx=\"300.6\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"372.6\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"94.6\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Shop West\" fill=\"#1f2937\">Shop West</text>\n<circle class=\"sym\" data-cat=\"Shop West\" cx=\"120.6\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop West\" cx=\"150.6\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop West\" cx=\"180.6\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Shop West\" cx=\"210.6\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"372.6\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 coconuts</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(9\\) coconuts",
        "correct": false,
        "feedback": "Chose \\(9\\) coconuts. Counted the \\(9\\) circles in the Shop South row and stopped there, so each circle was read as \\(1\\) coconut and the key was left out.",
        "misconceptionId": "G4-KEY:r9-A"
      },
      {
        "text": "\\(80\\) coconuts",
        "correct": false,
        "feedback": "Chose \\(80\\) coconuts. Counted the circles one at a time, lost one on the way, and so multiplied \\(8\\) circles by \\(10\\).",
        "misconceptionId": "G4-KEY:r9-B"
      },
      {
        "text": "\\(90\\) coconuts",
        "correct": true,
        "feedback": "Correct. The Shop South row has \\(9\\) circles and one circle stands for \\(10\\) coconuts, so \\(9 × 10 = 90\\) coconuts."
      },
      {
        "text": "\\(100\\) coconuts",
        "correct": false,
        "feedback": "Chose \\(100\\) coconuts. Counted the circles one at a time, went on to a tenth circle that is not there, and so multiplied \\(10\\) by \\(10\\).",
        "misconceptionId": "G4-KEY:r9-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading one row of a pictogram by multiplying its symbols by the key.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:r9-A",
        "description": "Chose \\(9\\) coconuts",
        "rootCause": "Pictogram Key Not Used — Counted the \\(9\\) circles in the Shop South row and stopped there, so each circle was read as \\(1\\) coconut and the key was left out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:r9-B",
        "description": "Chose \\(80\\) coconuts",
        "rootCause": "Pictogram Key Not Used — Counted the circles one at a time, lost one on the way, and so multiplied \\(8\\) circles by \\(10\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:r9-D",
        "description": "Chose \\(100\\) coconuts",
        "rootCause": "Pictogram Key Not Used — Counted the circles one at a time, went on to a tenth circle that is not there, and so multiplied \\(10\\) by \\(10\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "Rohan writes down the runs he scored in \\(11\\) cricket matches: \\(7\\), \\(9\\), \\(6\\), \\(9\\), \\(8\\), \\(9\\), \\(6\\), \\(10\\), \\(9\\), \\(7\\), \\(6\\). What is the mode of his scores, and in how many matches did he score it?",
    "options": [
      {
        "text": "The mode is \\(7\\) runs, scored in \\(2\\) matches",
        "correct": false,
        "feedback": "Chose \"The mode is \\(7\\) runs, scored in \\(2\\) matches\". Named the score written first in the list and counted its matches. Seven appears twice, and \\(9\\) appears more times.",
        "misconceptionId": "G4-MODE:r10-A"
      },
      {
        "text": "The mode is \\(9\\) runs, scored in \\(4\\) matches",
        "correct": true,
        "feedback": "Correct. Counting gives \\(9\\) four times, \\(6\\) three times, \\(7\\) twice, and \\(8\\) and \\(10\\) once each, so \\(9\\) appears most often and is the mode, scored in \\(4\\) matches."
      },
      {
        "text": "The mode is \\(10\\) runs, scored in \\(1\\) match",
        "correct": false,
        "feedback": "Chose \"The mode is \\(10\\) runs, scored in \\(1\\) match\". Picked the biggest score in the list as the mode. The score \\(10\\) appears only once.",
        "misconceptionId": "G4-MODE:r10-C"
      },
      {
        "text": "The mode is \\(6\\) runs, scored in \\(3\\) matches",
        "correct": false,
        "feedback": "Chose \"The mode is \\(6\\) runs, scored in \\(3\\) matches\". Picked the smallest score in the list as the mode. The score \\(6\\) appears three times, which is fewer than the four times of \\(9\\).",
        "misconceptionId": "G4-MODE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the mode of a list and counting how often it appears.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:r10-A",
        "description": "Chose The mode is \\(7\\) runs, scored in \\(2\\) matches",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Scored in \\(2\\) matches\".",
        "remediation": "Named the score written first in the list and counted its matches. Seven appears twice, and \\(9\\) appears more times."
      },
      {
        "misconceptionId": "G4-MODE:r10-C",
        "description": "Chose The mode is \\(10\\) runs, scored in \\(1\\) match",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Scored in \\(1\\) match\".",
        "remediation": "Picked the biggest score in the list as the mode. The score \\(10\\) appears only once."
      },
      {
        "misconceptionId": "G4-MODE:r10-D",
        "description": "Chose The mode is \\(6\\) runs, scored in \\(3\\) matches",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Scored in \\(3\\) matches\".",
        "remediation": "Picked the smallest score in the list as the mode. The score \\(6\\) appears three times, which is fewer than the four times of \\(9\\)."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the visitors to a museum on four days. How many visitors came on Thursday?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 339 246\" width=\"339\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Museum visitors”, showing visitors for Monday, Tuesday, Wednesday and Thursday; one square is 100 visitors and the axis is numbered every 100 from 0 to 800; values: Monday 200, Tuesday 100, Wednesday 400; the bar for Thursday is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Museum visitors”, showing visitors for Monday, Tuesday, Wednesday and Thursday; one square is 100 visitors and the axis is numbered every 100 from 0 to 800; values: Monday 200, Tuesday 100, Wednesday 400; the bar for Thursday is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"339\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"169.06\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Museum visitors</text>\n<line class=\"grid\" x1=\"88.96\" y1=\"44\" x2=\"88.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"116.96\" y1=\"44\" x2=\"116.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"144.96\" y1=\"44\" x2=\"144.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"172.96\" y1=\"44\" x2=\"172.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"200.96\" y1=\"44\" x2=\"200.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"228.96\" y1=\"44\" x2=\"228.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"256.96\" y1=\"44\" x2=\"256.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"284.96\" y1=\"44\" x2=\"284.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"312.96\" y1=\"44\" x2=\"312.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"88.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"116.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"144.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">200</text>\n<text class=\"tick\" x=\"172.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">300</text>\n<text class=\"tick\" x=\"200.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">400</text>\n<text class=\"tick\" x=\"228.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">500</text>\n<text class=\"tick\" x=\"256.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">600</text>\n<text class=\"tick\" x=\"284.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">700</text>\n<text class=\"tick\" x=\"312.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">800</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Tuesday\" fill=\"#1f2937\">Tuesday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Wednesday\" fill=\"#1f2937\">Wednesday</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Thursday\" fill=\"#1f2937\">Thursday</text>\n<rect class=\"bar\" data-cat=\"Monday\" x=\"88.96\" y=\"51\" width=\"56\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tuesday\" x=\"88.96\" y=\"89\" width=\"28\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wednesday\" x=\"88.96\" y=\"127\" width=\"112\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Thursday\" x=\"88.96\" y=\"165\" width=\"196\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"88.96\" y1=\"44\" x2=\"88.96\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"88.96\" y1=\"196\" x2=\"312.96\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"200.96\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">visitors</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(70\\) visitors",
        "correct": false,
        "feedback": "Chose \\(70\\) visitors. Multiplied the \\(7\\) squares of the Thursday bar by \\(10\\), taking one square as \\(10\\) visitors. The axis shows that one square is \\(100\\) visitors.",
        "misconceptionId": "G4-BARHEIGHT:r11-A"
      },
      {
        "text": "\\(600\\) visitors",
        "correct": false,
        "feedback": "Chose \\(600\\) visitors. Read the grid line one square short of the end of the Thursday bar, so the bar was read one square too short.",
        "misconceptionId": "G4-BARHEIGHT:r11-B"
      },
      {
        "text": "\\(400\\) visitors",
        "correct": false,
        "feedback": "Chose \\(400\\) visitors. Read the Wednesday bar, which stands next to the Thursday bar, instead of the bar the question asks about.",
        "misconceptionId": "G4-BARHEIGHT:r11-C"
      },
      {
        "text": "\\(700\\) visitors",
        "correct": true,
        "feedback": "Correct. The Thursday bar is \\(7\\) squares long and one square is \\(100\\) visitors, so \\(7\\) hundreds is \\(700\\) visitors."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for reading the length of a bar against a scale in hundreds.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:r11-A",
        "description": "Chose \\(70\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Multiplied the \\(7\\) squares of the Thursday bar by \\(10\\), taking one square as \\(10\\) visitors.",
        "remediation": "The axis shows that one square is \\(100\\) visitors."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r11-B",
        "description": "Chose \\(600\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the grid line one square short of the end of the Thursday bar, so the bar was read one square too short.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r11-C",
        "description": "Chose \\(400\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Wednesday bar, which stands next to the Thursday bar, instead of the bar the question asks about.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A box holds \\(15\\) sticks of yellow chalk and nothing else. Sneha takes out one stick without looking and says: Picking a yellow stick is likely. What is wrong with what Sneha says?",
    "options": [
      {
        "text": "Every stick is yellow, so the pick cannot fail and the word should be certain",
        "correct": true,
        "feedback": "Correct. All \\(15\\) sticks are yellow, so the pick cannot fail and the word should be certain."
      },
      {
        "text": "The word should be unlikely, because yellow is only one colour in the box",
        "correct": false,
        "feedback": "Chose unlikely. Counted the one colour in the box as a very small number of colours, and took that as a small chance of a yellow stick. The count of colours does not matter, because all \\(15\\) sticks are yellow.",
        "misconceptionId": "G4-CHANCE:r12-B"
      },
      {
        "text": "Nothing is wrong, because certain is a word for the sun and the sky, and likely is the strongest word for a box",
        "correct": false,
        "feedback": "Chose Nothing is wrong. Believed that certain is kept for facts of nature, so the strongest word for a chalk box has to be likely. Certain fits any event that cannot fail, and a box of yellow chalk cannot give another colour.",
        "misconceptionId": "G4-CHANCE:r12-C"
      },
      {
        "text": "The word should be impossible, because every stick is the same colour and there is nothing to choose",
        "correct": false,
        "feedback": "Chose impossible. Argued that a choice needs different colours, so with one colour nothing is picked. A stick still comes out of the box, and it is always yellow.",
        "misconceptionId": "G4-CHANCE:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for correcting a child who called a sure event only likely.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:r12-B",
        "description": "Chose The word should be unlikely, because yellow is only one colour in the box",
        "rootCause": "Chance Judged Without Checking Every Outcome — Counted the one colour in the box as a very small number of colours, and took that as a small chance of a yellow stick.",
        "remediation": "The count of colours does not matter, because all \\(15\\) sticks are yellow."
      },
      {
        "misconceptionId": "G4-CHANCE:r12-C",
        "description": "Chose Nothing is wrong, because certain is a word for the sun and the sky, and likely is the strongest word for a box",
        "rootCause": "Chance Judged Without Checking Every Outcome — Believed that certain is kept for facts of nature, so the strongest word for a chalk box has to be likely.",
        "remediation": "Certain fits any event that cannot fail, and a box of yellow chalk cannot give another colour."
      },
      {
        "misconceptionId": "G4-CHANCE:r12-D",
        "description": "Chose The word should be impossible, because every stick is the same colour and there is nothing to choose",
        "rootCause": "Chance Judged Without Checking Every Outcome — Argued that a choice needs different colours, so with one colour nothing is picked.",
        "remediation": "A stick still comes out of the box, and it is always yellow."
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
  title: "Handling Data — Core Fluency",
  subtitle: "Grade 4 · Level 1 · Core Fluency",
  description: "Collecting and organising data, pictograms, bar charts and scale, line graphs, the mode and conclusions, and the language of chance — warm-up, diagnostic, and spaced recheck for core fluency.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> Next comes the diagnostic. It is not a test and it is not timed, so there is no prize for speed. It checks how secure you already are with: collecting and organising data, pictograms, bar charts and scale, line graphs, the mode and conclusions from data, and the language of chance with mixed problems. Write your working on paper before you choose. Many questions show a chart, a pictogram or a graph to read, and the rest are described in words. In a picture a number is not always written: read it from the scale or the key. Every number in these questions is a whole number.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
