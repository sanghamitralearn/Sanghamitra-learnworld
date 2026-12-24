// Handling Data — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch11-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch11HandlingDataL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-11-handling-data";
const CHAPTER_NAME = "Handling Data";
const LEVEL = 2;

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
    "question": "Dev has \\(27\\) diyas to count at the Diwali stall and wants to show the number as a tally. How is the tally of \\(27\\) told in groups of five marks and more marks?",
    "options": [
      {
        "text": "\\(5\\) groups of five marks",
        "correct": false,
        "feedback": "Chose \\(5\\) groups. Divided \\(27\\) by \\(5\\) and kept only the \\(5\\) full groups, so the \\(2\\) marks left over after the groups were not shown.",
        "misconceptionId": "G4-INCOMPLETE:w1-A"
      },
      {
        "text": "\\(6\\) groups of five marks and then \\(3\\) more marks",
        "correct": false,
        "feedback": "Chose \\(6\\) groups and \\(3\\) more marks. Divided \\(27\\) by \\(4\\) instead of \\(5\\), which counts a group as four marks and gives \\(6\\) groups with \\(3\\) left.",
        "misconceptionId": "G4-WRONGOP:w1-B"
      },
      {
        "text": "\\(5\\) groups of five marks and then \\(2\\) more marks",
        "correct": true,
        "feedback": "Correct. \\(5\\) groups of five hold \\(25\\) marks, and \\(27 − 25 = 2\\), so the tally is \\(5\\) groups and then \\(2\\) more marks."
      },
      {
        "text": "\\(7\\) groups of five marks and then \\(2\\) more marks",
        "correct": false,
        "feedback": "Chose \\(7\\) groups and \\(2\\) more marks. Took the ones digit \\(7\\) of \\(27\\) as the number of groups and the tens digit \\(2\\) as the loose marks.",
        "misconceptionId": "G4-TALLY:w1-D"
      }
    ],
    "retryHint": "Find the biggest number of fives that fit into \\(27\\), and then see how many marks are left.",
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:w1-A",
        "description": "Chose \\(5\\) groups of five marks",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Divided \\(27\\) by \\(5\\) and kept only the \\(5\\) full groups, so the \\(2\\) marks left over after the groups were not shown.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-WRONGOP:w1-B",
        "description": "Chose \\(6\\) groups of five marks and then \\(3\\) more marks",
        "rootCause": "Wrong Operation Substituted — Divided \\(27\\) by \\(4\\) instead of \\(5\\), which counts a group as four marks and gives \\(6\\) groups with \\(3\\) left.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-TALLY:w1-D",
        "description": "Chose \\(7\\) groups of five marks and then \\(2\\) more marks",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Took the ones digit \\(7\\) of \\(27\\) as the number of groups and the tens digit \\(2\\) as the loose marks.",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "Rohan's line graph shows the temperature in a desert town at \\(10\\) o'clock and at \\(12\\) o'clock, and the two corners are joined by a line. Is the point on the line at \\(11\\) o'clock a real reading of the temperature, and why?",
    "options": [
      {
        "text": "Yes, because the temperature has a value at every moment, so the point on the line shows the temperature at \\(11\\) o'clock",
        "correct": true,
        "feedback": "Correct. Temperature exists at every moment, so a point on the joined line between \\(10\\) o'clock and \\(12\\) o'clock gives a real temperature."
      },
      {
        "text": "Yes, because every point on a line graph is a reading that someone wrote down",
        "correct": false,
        "feedback": "Chose Yes, because someone wrote it down. Treated every point on the line as a written reading, although only the corners at \\(10\\) o'clock and \\(12\\) o'clock were measured. The point at \\(11\\) o'clock is meaningful because temperature exists all the time.",
        "misconceptionId": "G4-LINEGRAPH:w2-B"
      },
      {
        "text": "No, because only the corners that were plotted can be read",
        "correct": false,
        "feedback": "Chose No, because only the plotted corners can be read. Counted the corners as real and left out the joined line between them. Temperature has a value at every moment, so the line between the corners shows it.",
        "misconceptionId": "G4-LINEGRAPH:w2-C"
      },
      {
        "text": "No, because the temperature at \\(10\\) o'clock and at \\(12\\) o'clock must be the same",
        "correct": false,
        "feedback": "Chose No, because the two readings must be the same. Assumed the line joins two equal readings and so has nothing in between to read. The readings can differ, and the temperature changes steadily from one to the other.",
        "misconceptionId": "G4-LINEGRAPH:w2-D"
      }
    ],
    "retryHint": "Ask yourself whether the temperature has a value at every moment of the day or only at the times it was written down.",
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:w2-B",
        "description": "Chose Yes, because every point on a line graph is a reading that someone wrote down",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Because someone wrote it down.",
        "remediation": "Treated every point on the line as a written reading, although only the corners at \\(10\\) o'clock and \\(12\\) o'clock were measured. The point at \\(11\\) o'clock is meaningful because temperature exists all the time."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:w2-C",
        "description": "Chose No, because only the corners that were plotted can be read",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Because only the plotted corners can be read.",
        "remediation": "Counted the corners as real and left out the joined line between them. Temperature has a value at every moment, so the line between the corners shows it."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:w2-D",
        "description": "Chose No, because the temperature at \\(10\\) o'clock and at \\(12\\) o'clock must be the same",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Because the two readings must be the same.",
        "remediation": "Assumed the line joins two equal readings and so has nothing in between to read. The readings can differ, and the temperature changes steadily from one to the other."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "The pictogram shown gives how the children of one class travel to school. How many children walk to school?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 353 240\" width=\"353\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “How the children of a class travel”, with rows for Walk, Cycle, Bus and Car; key: one square stands for 10 children; Cycle 2 squares (20 children), Bus 4 squares (40 children), Car 1 and a half squares (15 children); the row for Walk shows its squares, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “How the children of a class travel”, with rows for Walk, Cycle, Bus and Car; key: one square stands for 10 children; Cycle 2 squares (20 children), Bus 4 squares (40 children), Car 1 and a half squares (15 children); the row for Walk shows its squares, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"353\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"176.1\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">How the children of a class travel</text>\n<text class=\"cat-label\" x=\"132.25\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Walk\" fill=\"#1f2937\">Walk</text>\n<rect class=\"sym\" data-cat=\"Walk\" x=\"146.25\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Walk\" x=\"176.25\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Walk\" x=\"206.25\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Walk\" x=\"236.25\" y=\"50\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"91.95\" y1=\"80\" x2=\"260.25\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"132.25\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Cycle\" fill=\"#1f2937\">Cycle</text>\n<rect class=\"sym\" data-cat=\"Cycle\" x=\"146.25\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Cycle\" x=\"176.25\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"91.95\" y1=\"116\" x2=\"260.25\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"132.25\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Bus\" fill=\"#1f2937\">Bus</text>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"146.25\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"176.25\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"206.25\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Bus\" x=\"236.25\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"91.95\" y1=\"152\" x2=\"260.25\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"132.25\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Car\" fill=\"#1f2937\">Car</text>\n<rect class=\"sym\" data-cat=\"Car\" x=\"146.25\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Car\" x=\"176.25\" y=\"158\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"91.95\" y1=\"188\" x2=\"260.25\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"91.95\" y=\"200\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"123.95\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 children</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(30\\) children",
        "correct": false,
        "feedback": "Chose \\(30\\) children. Counted the \\(3\\) whole squares in the Walk row and left out the half square, so only \\(3 × 10\\) was found.",
        "misconceptionId": "G4-KEY:w3-A"
      },
      {
        "text": "\\(4\\) children",
        "correct": false,
        "feedback": "Chose \\(4\\) children. Counted the half square as one more square, giving \\(4\\) squares, and never used the key line.",
        "misconceptionId": "G4-KEY:w3-B"
      },
      {
        "text": "\\(40\\) children",
        "correct": false,
        "feedback": "Chose \\(40\\) children. Counted the half square as a whole square, so \\(4\\) squares were multiplied by \\(10\\).",
        "misconceptionId": "G4-KEY:w3-C"
      },
      {
        "text": "\\(35\\) children",
        "correct": true,
        "feedback": "Correct. The Walk row has \\(3\\) squares and a half square, a half square stands for \\(5\\) children, so \\(3 × 10 + 5 = 35\\) children."
      }
    ],
    "retryHint": "A half symbol stands for half of what a whole symbol stands for, so first find that half.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:w3-A",
        "description": "Chose \\(30\\) children",
        "rootCause": "Pictogram Key Not Used — Counted the \\(3\\) whole squares in the Walk row and left out the half square, so only \\(3 × 10\\) was found.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w3-B",
        "description": "Chose \\(4\\) children",
        "rootCause": "Pictogram Key Not Used — Counted the half square as one more square, giving \\(4\\) squares, and never used the key line.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w3-C",
        "description": "Chose \\(40\\) children",
        "rootCause": "Pictogram Key Not Used — Counted the half square as a whole square, so \\(4\\) squares were multiplied by \\(10\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "In a spelling test out of \\(10\\), a table shows how many children got each mark: \\(6\\) marks \\(12\\) children, \\(7\\) marks \\(8\\) children, \\(8\\) marks \\(21\\) children and \\(9\\) marks \\(14\\) children. How many children got the mark that is the mode?",
    "options": [
      {
        "text": "\\(12\\) children",
        "correct": false,
        "feedback": "Chose \\(12\\) children. Read the number of children in the first row of the table as the mode count. The first row has \\(12\\) children, and the row for \\(8\\) marks has more.",
        "misconceptionId": "G4-MODE:w4-A"
      },
      {
        "text": "\\(21\\) children",
        "correct": true,
        "feedback": "Correct. The biggest number of children is \\(21\\), in the row for \\(8\\) marks, so the mode is \\(8\\) marks and \\(21\\) children got it."
      },
      {
        "text": "\\(14\\) children",
        "correct": false,
        "feedback": "Chose \\(14\\) children. Read the number in the last row of the table as the mode count. The last row has \\(14\\) children, and the row for \\(8\\) marks has more.",
        "misconceptionId": "G4-MODE:w4-C"
      },
      {
        "text": "\\(55\\) children",
        "correct": false,
        "feedback": "Chose \\(55\\) children. Added all four rows, \\(12 + 8 + 21 + 14\\), and gave the total. That is the number of children in the test, not the number who got the mode.",
        "misconceptionId": "G4-MODE:w4-D"
      }
    ],
    "retryHint": "Find the row with the biggest number of children, then read how many children are in that row.",
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:w4-A",
        "description": "Chose \\(12\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Read the number of children in the first row of the table as the mode count.",
        "remediation": "The first row has \\(12\\) children, and the row for \\(8\\) marks has more."
      },
      {
        "misconceptionId": "G4-MODE:w4-C",
        "description": "Chose \\(14\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Read the number in the last row of the table as the mode count.",
        "remediation": "The last row has \\(14\\) children, and the row for \\(8\\) marks has more."
      },
      {
        "misconceptionId": "G4-MODE:w4-D",
        "description": "Chose \\(55\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Added all four rows, \\(12 + 8 + 21 + 14\\), and gave the total.",
        "remediation": "That is the number of children in the test, not the number who got the mode."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the rain at a hill station in four months. How much rain fell in July?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 535 246\" width=\"535\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Monthly rain”, showing millimetres for June, July, August and September; one square is 10 millimetres and the axis is numbered every 10 from 0 to 150; values: June 80, August 120, September 60; the bar for July is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Monthly rain”, showing millimetres for June, July, August and September; one square is 10 millimetres and the axis is numbered every 10 from 0 to 150; values: June 80, August 120, September 60; the bar for July is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"535\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"267.06\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Monthly rain</text>\n<line class=\"grid\" x1=\"88.96\" y1=\"44\" x2=\"88.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"116.96\" y1=\"44\" x2=\"116.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"144.96\" y1=\"44\" x2=\"144.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"172.96\" y1=\"44\" x2=\"172.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"200.96\" y1=\"44\" x2=\"200.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"228.96\" y1=\"44\" x2=\"228.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"256.96\" y1=\"44\" x2=\"256.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"284.96\" y1=\"44\" x2=\"284.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"312.96\" y1=\"44\" x2=\"312.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"340.96\" y1=\"44\" x2=\"340.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"368.96\" y1=\"44\" x2=\"368.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"396.96\" y1=\"44\" x2=\"396.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"424.96\" y1=\"44\" x2=\"424.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"452.96\" y1=\"44\" x2=\"452.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"480.96\" y1=\"44\" x2=\"480.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"508.96\" y1=\"44\" x2=\"508.96\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"88.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"116.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"144.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"172.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"200.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"228.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"256.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"284.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">70</text>\n<text class=\"tick\" x=\"312.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">80</text>\n<text class=\"tick\" x=\"340.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">90</text>\n<text class=\"tick\" x=\"368.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"396.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">110</text>\n<text class=\"tick\" x=\"424.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">120</text>\n<text class=\"tick\" x=\"452.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">130</text>\n<text class=\"tick\" x=\"480.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">140</text>\n<text class=\"tick\" x=\"508.96\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">150</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"June\" fill=\"#1f2937\">June</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"July\" fill=\"#1f2937\">July</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"August\" fill=\"#1f2937\">August</text>\n<text class=\"cat-label\" x=\"80.96\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"September\" fill=\"#1f2937\">September</text>\n<rect class=\"bar\" data-cat=\"June\" x=\"88.96\" y=\"51\" width=\"224\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"July\" x=\"88.96\" y=\"89\" width=\"406\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"August\" x=\"88.96\" y=\"127\" width=\"336\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"September\" x=\"88.96\" y=\"165\" width=\"168\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"88.96\" y1=\"44\" x2=\"88.96\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"88.96\" y1=\"196\" x2=\"508.96\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"298.96\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">millimetres</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(140\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(140\\) millimetres. Read the July bar, which ends half way between two lines, as the lower of the two lines. The bar goes past that line.",
        "misconceptionId": "G4-BARHEIGHT:w5-A"
      },
      {
        "text": "\\(150\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(150\\) millimetres. Read the July bar, which ends half way between two lines, as the higher of the two lines. The bar stops before that line.",
        "misconceptionId": "G4-BARHEIGHT:w5-B"
      },
      {
        "text": "\\(14\\) millimetres",
        "correct": false,
        "feedback": "Chose \\(14\\) millimetres. Counted the \\(14\\) whole squares along the July bar and gave that count, forgetting that one square is \\(10\\) millimetres and that a half square is left over.",
        "misconceptionId": "G4-KEY:w5-C"
      },
      {
        "text": "\\(145\\) millimetres",
        "correct": true,
        "feedback": "Correct. The July bar ends half way between the lines for \\(140\\) and \\(150\\), and half way between them is \\(145\\) millimetres."
      }
    ],
    "retryHint": "Find the two grid lines the bar ends between, then read the number half way between them.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:w5-A",
        "description": "Chose \\(140\\) millimetres",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the July bar, which ends half way between two lines, as the lower of the two lines.",
        "remediation": "The bar goes past that line."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:w5-B",
        "description": "Chose \\(150\\) millimetres",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the July bar, which ends half way between two lines, as the higher of the two lines.",
        "remediation": "The bar stops before that line."
      },
      {
        "misconceptionId": "G4-KEY:w5-C",
        "description": "Chose \\(14\\) millimetres",
        "rootCause": "Pictogram Key Not Used — Counted the \\(14\\) whole squares along the July bar and gave that count, forgetting that one square is \\(10\\) millimetres and that a half square is left over.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A box of chalk holds \\(14\\) white sticks and \\(6\\) yellow sticks and no other colour. Arjun takes out one stick without looking. How likely is it that the stick is pink?",
    "options": [
      {
        "text": "Picking a pink stick from the box is likely, because the box holds \\(20\\) sticks",
        "correct": false,
        "feedback": "Chose likely, because the box holds \\(20\\) sticks. Added \\(14\\) and \\(6\\) to get \\(20\\) sticks and decided that so many sticks must include some pink. Only the colours that are really in the box can be picked.",
        "misconceptionId": "G4-CHANCE:w6-A"
      },
      {
        "text": "Picking a pink stick from the box is unlikely, because pink is a smaller group than white",
        "correct": false,
        "feedback": "Chose unlikely. Counted pink as a small group next to the \\(14\\) white sticks, though the box has no pink group at all. A colour with no sticks is not a small group, it is no group.",
        "misconceptionId": "G4-COUNT:w6-B"
      },
      {
        "text": "Picking a pink stick from the box is impossible, because the box holds no pink stick",
        "correct": true,
        "feedback": "Correct. The box holds \\(14\\) white and \\(6\\) yellow sticks and no pink stick, so a pink stick can never come out and the word is impossible."
      },
      {
        "text": "Picking a pink stick from the box is certain, because chalk comes in every colour",
        "correct": false,
        "feedback": "Chose certain. Used what the learner knew about chalk in general, that it comes in every colour, in place of what this box holds. This box holds only white and yellow.",
        "misconceptionId": "G4-CHANCE:w6-D"
      }
    ],
    "retryHint": "List the colours that the box really holds, then check whether pink is among them.",
    "backward": "",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:w6-A",
        "description": "Chose Picking a pink stick from the box is likely, because the box holds \\(20\\) sticks",
        "rootCause": "Chance Judged Without Checking Every Outcome — Because the box holds \\(20\\) sticks.",
        "remediation": "Added \\(14\\) and \\(6\\) to get \\(20\\) sticks and decided that so many sticks must include some pink. Only the colours that are really in the box can be picked."
      },
      {
        "misconceptionId": "G4-COUNT:w6-B",
        "description": "Chose Picking a pink stick from the box is unlikely, because pink is a smaller group than white",
        "rootCause": "Counting Off-By-One — Counted pink as a small group next to the \\(14\\) white sticks, though the box has no pink group at all.",
        "remediation": "A colour with no sticks is not a small group, it is no group."
      },
      {
        "misconceptionId": "G4-CHANCE:w6-D",
        "description": "Chose Picking a pink stick from the box is certain, because chalk comes in every colour",
        "rootCause": "Chance Judged Without Checking Every Outcome — Used what the learner knew about chalk in general, that it comes in every colour, in place of what this box holds.",
        "remediation": "This box holds only white and yellow."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "In one pictogram a circle stands for \\(10\\) books, and the Hindi row has \\(6\\) circles. A second pictogram shows the same books with one circle standing for \\(20\\) books. How many circles does the Hindi row have in the second pictogram?",
    "options": [
      {
        "text": "\\(3\\) circles",
        "correct": true,
        "feedback": "Correct. The row stands for \\(6 × 10 = 60\\) books, and \\(60 ÷ 20 = 3\\) circles, which is half as many circles as before."
      },
      {
        "text": "\\(12\\) circles",
        "correct": false,
        "feedback": "Chose \\(12\\) circles. Doubled the \\(6\\) circles because the key was doubled, but a bigger key needs fewer circles, not more.",
        "misconceptionId": "G4-KEY:w7-B"
      },
      {
        "text": "\\(6\\) circles",
        "correct": false,
        "feedback": "Chose \\(6\\) circles. Kept the \\(6\\) circles from the first pictogram and ignored that one circle now stands for \\(20\\) books.",
        "misconceptionId": "G4-KEY:w7-C"
      },
      {
        "text": "\\(26\\) circles",
        "correct": false,
        "feedback": "Chose \\(26\\) circles. Added the new key of \\(20\\) to the \\(6\\) circles instead of working out how many circles of \\(20\\) books make the row.",
        "misconceptionId": "G4-KEY:w7-D"
      }
    ],
    "retryHint": "Find the number of books the row stands for first, then see how many circles of the new size make it.",
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:w7-B",
        "description": "Chose \\(12\\) circles",
        "rootCause": "Pictogram Key Not Used — Doubled the \\(6\\) circles because the key was doubled, but a bigger key needs fewer circles, not more.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w7-C",
        "description": "Chose \\(6\\) circles",
        "rootCause": "Pictogram Key Not Used — Kept the \\(6\\) circles from the first pictogram and ignored that one circle now stands for \\(20\\) books.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:w7-D",
        "description": "Chose \\(26\\) circles",
        "rootCause": "Pictogram Key Not Used — Added the new key of \\(20\\) to the \\(6\\) circles instead of working out how many circles of \\(20\\) books make the row.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A table shows the favourite colour of \\(40\\) children: red \\(12\\), blue \\(17\\), green \\(6\\) and yellow \\(5\\). Which conclusion goes too far for these data?",
    "options": [
      {
        "text": "More children chose blue than red",
        "correct": false,
        "feedback": "Chose \"More children chose blue than red\". Compared the \\(12\\) for red and the \\(17\\) for blue the wrong way round. Blue has \\(17\\) votes and red has \\(12\\), so the table does show this.",
        "misconceptionId": "G4-COMPARE:w8-A"
      },
      {
        "text": "Every child in India likes blue best",
        "correct": true,
        "feedback": "Correct. The table shows only the choices of these \\(40\\) children, so it cannot show what every child in India likes."
      },
      {
        "text": "Blue is the mode in this class",
        "correct": false,
        "feedback": "Chose \"Blue is the mode in this class\". Believed the mode needs more than half of the votes, and \\(17\\) is less than \\(20\\). The mode only needs the most votes, and blue has the most.",
        "misconceptionId": "G4-MODE:w8-C"
      },
      {
        "text": "Yellow got the fewest votes",
        "correct": false,
        "feedback": "Chose \"Yellow got the fewest votes\". Took any statement about the smallest number as a claim about everyone. Yellow has \\(5\\) votes, which is the fewest in this table, so the table does show it.",
        "misconceptionId": "G4-OTHER:w8-D"
      }
    ],
    "retryHint": "Check whether the table gives enough information to say each sentence about the \\(40\\) children.",
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:w8-A",
        "description": "Chose More children chose blue than red",
        "rootCause": "Values Not Actually Compared — Compared the \\(12\\) for red and the \\(17\\) for blue the wrong way round.",
        "remediation": "Blue has \\(17\\) votes and red has \\(12\\), so the table does show this."
      },
      {
        "misconceptionId": "G4-MODE:w8-C",
        "description": "Chose Blue is the mode in this class",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Believed the mode needs more than half of the votes, and \\(17\\) is less than \\(20\\).",
        "remediation": "The mode only needs the most votes, and blue has the most."
      },
      {
        "misconceptionId": "G4-OTHER:w8-D",
        "description": "Chose Yellow got the fewest votes",
        "rootCause": "Not Yet Grouped (Grade 4) — Took any statement about the smallest number as a claim about everyone.",
        "remediation": "Yellow has \\(5\\) votes, which is the fewest in this table, so the table does show it."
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
    "question": "Ananya counts the birds that visit her garden in a week and shows them as a table in words: sparrows \\(14\\), crows \\(9\\), parrots \\(11\\) and pigeons \\(8\\). How many birds visited the garden in all?",
    "options": [
      {
        "text": "\\(33\\) birds",
        "correct": false,
        "feedback": "Chose \\(33\\) birds. Added sparrows, parrots and pigeons, so the \\(9\\) crows in the second row were left out of the total.",
        "misconceptionId": "G4-INCOMPLETE:d1-A"
      },
      {
        "text": "\\(34\\) birds",
        "correct": false,
        "feedback": "Chose \\(34\\) birds. Added sparrows, crows and parrots and stopped there, so the \\(8\\) pigeons in the last row were left out.",
        "misconceptionId": "G4-STOPPED:d1-B"
      },
      {
        "text": "\\(42\\) birds",
        "correct": true,
        "feedback": "Correct. Add the four frequencies: \\(14 + 9 = 23\\), \\(23 + 11 = 34\\), and \\(34 + 8 = 42\\) birds."
      },
      {
        "text": "\\(32\\) birds",
        "correct": false,
        "feedback": "Chose \\(32\\) birds. Added the ones column to get \\(22\\) and carried only one ten instead of two, so the tens column gave \\(3\\) instead of \\(4\\).",
        "misconceptionId": "G4-INCOMPLETE:d1-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d1-A",
        "description": "Chose \\(33\\) birds",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added sparrows, parrots and pigeons, so the \\(9\\) crows in the second row were left out of the total.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-STOPPED:d1-B",
        "description": "Chose \\(34\\) birds",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added sparrows, crows and parrots and stopped there, so the \\(8\\) pigeons in the last row were left out.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d1-D",
        "description": "Chose \\(32\\) birds",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added the ones column to get \\(22\\) and carried only one ten instead of two, so the tens column gave \\(3\\) instead of \\(4\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the water left in Ananya's family tank at the end of each day. The tank was not filled again. How many litres of water were used between the end of day \\(1\\) and the end of day \\(4\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 261 344\" width=\"261\" height=\"344\" role=\"img\" aria-label=\"A family tank graph drawn on a coordinate grid with d from 0 to 5 and W from 0 to 90; one square across is 1 day and one square up is 10 litres; a graph is drawn in straight sections through (0, 80), the point at d = 1, (2, 50), (3, 50), the point at d = 4, (5, 20); the W values at d = 1 and 4 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A family tank graph drawn on a coordinate grid with d from 0 to 5 and W from 0 to 90; one square across is 1 day and one square up is 10 litres; a graph is drawn in straight sections through (0, 80), the point at d = 1, (2, 50), (3, 50), the point at d = 4, (5, 20); the W values at d = 1 and 4 are to be read from the graph.</title>\n<text class=\"caption\" x=\"130.5\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">family tank graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"174\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"174\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"174\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"174\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"174\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"174\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"174\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"174\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"174\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"310\" x2=\"186\" y2=\"310\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"192,310 183,305 183,315\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"320\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"190\" y=\"330\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">d (day)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">W (litres)</text>\n<text class=\"xt\" x=\"62\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"325\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">70</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">90</text>\n<text class=\"origin\" x=\"29\" y=\"325\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,86 62,114 90,170 118,170 146,226 174,254\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"86\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"62\" cy=\"114\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"118\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"226\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"174\" cy=\"254\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) litres",
        "correct": false,
        "feedback": "Chose \\(4\\) litres. Counted the squares at the two corners, \\(7\\) squares and \\(3\\) squares, and took \\(7 − 3 = 4\\), forgetting that one square up is \\(10\\) litres. Four squares of \\(10\\) litres each are \\(40\\) litres.",
        "misconceptionId": "G4-LINEGRAPH:d2-A"
      },
      {
        "text": "\\(40\\) litres",
        "correct": true,
        "feedback": "Correct. At the end of day \\(1\\) there were \\(70\\) litres and at the end of day \\(4\\) there were \\(30\\) litres, so \\(70 − 30 = 40\\) litres."
      },
      {
        "text": "\\(100\\) litres",
        "correct": false,
        "feedback": "Chose \\(100\\) litres. Added the water left at the end of day \\(1\\) and at the end of day \\(4\\), \\(70 + 30\\), instead of finding how much was used. The water used is the difference, \\(70 − 30 = 40\\) litres.",
        "misconceptionId": "G4-WRONGOP:d2-C"
      },
      {
        "text": "\\(30\\) litres",
        "correct": false,
        "feedback": "Chose \\(30\\) litres. Gave the water left at the end of day \\(4\\) and did not take it away from the water left at the end of day \\(1\\). The water used is \\(70 − 30 = 40\\) litres.",
        "misconceptionId": "G4-STOPPED:d2-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d2-A",
        "description": "Chose \\(4\\) litres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Counted the squares at the two corners, \\(7\\) squares and \\(3\\) squares, and took \\(7 − 3 = 4\\), forgetting that one square up is \\(10\\) litres.",
        "remediation": "Four squares of \\(10\\) litres each are \\(40\\) litres."
      },
      {
        "misconceptionId": "G4-WRONGOP:d2-C",
        "description": "Chose \\(100\\) litres",
        "rootCause": "Wrong Operation Substituted — Added the water left at the end of day \\(1\\) and at the end of day \\(4\\), \\(70 + 30\\), instead of finding how much was used.",
        "remediation": "The water used is the difference, \\(70 − 30 = 40\\) litres."
      },
      {
        "misconceptionId": "G4-STOPPED:d2-D",
        "description": "Chose \\(30\\) litres",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Gave the water left at the end of day \\(4\\) and did not take it away from the water left at the end of day \\(1\\).",
        "remediation": "The water used is \\(70 − 30 = 40\\) litres."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "The pictogram shown gives the points scored by four teams in a kabaddi league. How many more points did the Lions score than the Eagles?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 355 240\" width=\"355\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Points scored in a kabaddi league”, with rows for Tigers, Lions, Eagles and Sharks; key: one circle stands for 5 points; Tigers 7 circles (35 points), Sharks 8 circles (40 points); the rows for Lions and Eagles show their circles, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Points scored in a kabaddi league”, with rows for Tigers, Lions, Eagles and Sharks; key: one circle stands for 5 points; Tigers 7 circles (35 points), Sharks 8 circles (40 points); the rows for Lions and Eagles show their circles, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"355\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"177.18\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Points scored in a kabaddi league</text>\n<text class=\"cat-label\" x=\"62.36\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Tigers\" fill=\"#1f2937\">Tigers</text>\n<circle class=\"sym\" data-cat=\"Tigers\" cx=\"88.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Tigers\" cx=\"118.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Tigers\" cx=\"148.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Tigers\" cx=\"178.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Tigers\" cx=\"208.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Tigers\" cx=\"238.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Tigers\" cx=\"268.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"340.36\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Lions\" fill=\"#1f2937\">Lions</text>\n<circle class=\"sym\" data-cat=\"Lions\" cx=\"88.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lions\" cx=\"118.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lions\" cx=\"148.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lions\" cx=\"178.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lions\" cx=\"208.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lions\" cx=\"238.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lions\" cx=\"268.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lions\" cx=\"298.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Lions\" cx=\"328.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"340.36\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Eagles\" fill=\"#1f2937\">Eagles</text>\n<circle class=\"sym\" data-cat=\"Eagles\" cx=\"88.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eagles\" cx=\"118.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eagles\" cx=\"148.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eagles\" cx=\"178.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eagles\" cx=\"208.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Eagles\" cx=\"238.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"340.36\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Sharks\" fill=\"#1f2937\">Sharks</text>\n<circle class=\"sym\" data-cat=\"Sharks\" cx=\"88.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sharks\" cx=\"118.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sharks\" cx=\"148.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sharks\" cx=\"178.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sharks\" cx=\"208.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sharks\" cx=\"238.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sharks\" cx=\"268.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sharks\" cx=\"298.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"340.36\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 5 points</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) points",
        "correct": false,
        "feedback": "Chose \\(3\\) points. Took \\(6\\) circles away from \\(9\\) circles and gave that difference without using the key.",
        "misconceptionId": "G4-KEY:d3-A"
      },
      {
        "text": "\\(10\\) points",
        "correct": false,
        "feedback": "Chose \\(10\\) points. Took the Tigers row, \\(35\\) points, away from the Lions row instead of the Eagles row, so \\(45 − 35\\) was worked out.",
        "misconceptionId": "G4-WRONGOP:d3-B"
      },
      {
        "text": "\\(75\\) points",
        "correct": false,
        "feedback": "Chose \\(75\\) points. Added the two rows, \\(45 + 30\\), when the question asks how many more one team scored than the other.",
        "misconceptionId": "G4-WRONGQ:d3-C"
      },
      {
        "text": "\\(15\\) points",
        "correct": true,
        "feedback": "Correct. The Lions row has \\(9\\) circles, \\(45\\) points, and the Eagles row has \\(6\\) circles, \\(30\\) points, so \\(45 − 30 = 15\\) points."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d3-A",
        "description": "Chose \\(3\\) points",
        "rootCause": "Pictogram Key Not Used — Took \\(6\\) circles away from \\(9\\) circles and gave that difference without using the key.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-WRONGOP:d3-B",
        "description": "Chose \\(10\\) points",
        "rootCause": "Wrong Operation Substituted — Took the Tigers row, \\(35\\) points, away from the Lions row instead of the Eagles row, so \\(45 − 35\\) was worked out.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-WRONGQ:d3-C",
        "description": "Chose \\(75\\) points",
        "rootCause": "Wrong Value Reported — Added the two rows, \\(45 + 30\\), when the question asks how many more one team scored than the other.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "The bar chart shown gives the favourite sport of the children in a school. Which sport is the mode, and how many votes did it get?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 223 246\" width=\"223\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Favourite sport”, showing votes for kabaddi, cricket, football and chess; one square is 10 votes and the axis is numbered every 10 from 0 to 60; values: cricket 35, football 25, chess 15; the bar for kabaddi is drawn to its height, for its value to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Favourite sport”, showing votes for kabaddi, cricket, football and chess; one square is 10 votes and the axis is numbered every 10 from 0 to 60; values: cricket 35, football 25, chess 15; the bar for kabaddi is drawn to its height, for its value to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"223\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"111.48\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Favourite sport</text>\n<line class=\"grid\" x1=\"81.52\" y1=\"44\" x2=\"81.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"101.52\" y1=\"44\" x2=\"101.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"121.52\" y1=\"44\" x2=\"121.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"141.52\" y1=\"44\" x2=\"141.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"161.52\" y1=\"44\" x2=\"161.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"181.52\" y1=\"44\" x2=\"181.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"201.52\" y1=\"44\" x2=\"201.52\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"81.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"101.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"121.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"141.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"161.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"181.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"201.52\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"kabaddi\" fill=\"#1f2937\">kabaddi</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"cricket\" fill=\"#1f2937\">cricket</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"football\" fill=\"#1f2937\">football</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"chess\" fill=\"#1f2937\">chess</text>\n<rect class=\"bar\" data-cat=\"kabaddi\" x=\"81.52\" y=\"51\" width=\"90\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"cricket\" x=\"81.52\" y=\"89\" width=\"70\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"football\" x=\"81.52\" y=\"127\" width=\"50\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"chess\" x=\"81.52\" y=\"165\" width=\"30\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"81.52\" y1=\"44\" x2=\"81.52\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"81.52\" y1=\"196\" x2=\"201.52\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"141.52\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">votes</text>\n</svg></div>",
    "options": [
      {
        "text": "The mode is kabaddi, with \\(45\\) votes",
        "correct": true,
        "feedback": "Correct. The kabaddi bar is the longest, \\(4\\) whole squares and a half square, and \\(4 × 10 = 40\\) and half of \\(10\\) is \\(5\\), so it got \\(45\\) votes."
      },
      {
        "text": "The mode is kabaddi, with \\(40\\) votes",
        "correct": false,
        "feedback": "Chose \"The mode is kabaddi, with \\(40\\) votes\". Counted \\(4\\) whole squares of \\(10\\) and ignored the half square at the end of the bar. A half square is \\(5\\) more votes.",
        "misconceptionId": "G4-MODE:d4-B"
      },
      {
        "text": "The mode is cricket, with \\(35\\) votes",
        "correct": false,
        "feedback": "Chose \"The mode is cricket, with \\(35\\) votes\". Took the tallest bar whose number is written in the description and never looked at the longest bar. The kabaddi bar is longer than the cricket bar.",
        "misconceptionId": "G4-MODE:d4-C"
      },
      {
        "text": "The mode is kabaddi, with \\(50\\) votes",
        "correct": false,
        "feedback": "Chose \"The mode is kabaddi, with \\(50\\) votes\". Counted the half square at the end of the bar as a whole square, \\(5 × 10 = 50\\). A half square is only \\(5\\) votes.",
        "misconceptionId": "G4-MODE:d4-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d4-B",
        "description": "Chose The mode is kabaddi, with \\(40\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(40\\) votes\".",
        "remediation": "Counted \\(4\\) whole squares of \\(10\\) and ignored the half square at the end of the bar. A half square is \\(5\\) more votes."
      },
      {
        "misconceptionId": "G4-MODE:d4-C",
        "description": "Chose The mode is cricket, with \\(35\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(35\\) votes\".",
        "remediation": "Took the tallest bar whose number is written in the description and never looked at the longest bar. The kabaddi bar is longer than the cricket bar."
      },
      {
        "misconceptionId": "G4-MODE:d4-D",
        "description": "Chose The mode is kabaddi, with \\(50\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(50\\) votes\".",
        "remediation": "Counted the half square at the end of the bar as a whole square, \\(5 × 10 = 50\\). A half square is only \\(5\\) votes."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the goals scored by four teams in a cup. How many more goals did Hawks score than Bulls?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 275 336\" width=\"275\" height=\"336\" role=\"img\" aria-label=\"A vertical bar chart titled “Goals in the cup”, showing goals for Hawks, Bulls, Stars and Kites; one square is 2 goals and the axis is numbered every 2 from 0 to 24; values: Stars 22, Kites 8; the bars for Hawks and Bulls are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Goals in the cup”, showing goals for Hawks, Bulls, Stars and Kites; one square is 2 goals and the axis is numbered every 2 from 0 to 24; values: Stars 22, Kites 8; the bars for Hawks and Bulls are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"275\" height=\"336\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"137.44\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Goals in the cup</text>\n<line class=\"grid\" x1=\"36.88\" y1=\"304\" x2=\"260.88\" y2=\"304\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"284\" x2=\"260.88\" y2=\"284\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"264\" x2=\"260.88\" y2=\"264\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"244\" x2=\"260.88\" y2=\"244\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"224\" x2=\"260.88\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"204\" x2=\"260.88\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"184\" x2=\"260.88\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"164\" x2=\"260.88\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"144\" x2=\"260.88\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"124\" x2=\"260.88\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"104\" x2=\"260.88\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"84\" x2=\"260.88\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"36.88\" y1=\"64\" x2=\"260.88\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">goals</text>\n<text class=\"tick\" x=\"30.88\" y=\"308\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"30.88\" y=\"288\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">2</text>\n<text class=\"tick\" x=\"30.88\" y=\"268\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">4</text>\n<text class=\"tick\" x=\"30.88\" y=\"248\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">6</text>\n<text class=\"tick\" x=\"30.88\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">8</text>\n<text class=\"tick\" x=\"30.88\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"30.88\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">12</text>\n<text class=\"tick\" x=\"30.88\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">14</text>\n<text class=\"tick\" x=\"30.88\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">16</text>\n<text class=\"tick\" x=\"30.88\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">18</text>\n<text class=\"tick\" x=\"30.88\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"30.88\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">22</text>\n<text class=\"tick\" x=\"30.88\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">24</text>\n<text class=\"cat-label\" x=\"64.88\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Hawks\" fill=\"#1f2937\">Hawks</text>\n<text class=\"cat-label\" x=\"120.88\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Bulls\" fill=\"#1f2937\">Bulls</text>\n<text class=\"cat-label\" x=\"176.88\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Stars\" fill=\"#1f2937\">Stars</text>\n<text class=\"cat-label\" x=\"232.88\" y=\"320\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Kites\" fill=\"#1f2937\">Kites</text>\n<rect class=\"bar\" data-cat=\"Hawks\" x=\"48.88\" y=\"124\" width=\"32\" height=\"180\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Bulls\" x=\"104.88\" y=\"184\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Stars\" x=\"160.88\" y=\"84\" width=\"32\" height=\"220\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kites\" x=\"216.88\" y=\"224\" width=\"32\" height=\"80\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"36.88\" y1=\"304\" x2=\"260.88\" y2=\"304\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"36.88\" y1=\"304\" x2=\"36.88\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(3\\) goals",
        "correct": false,
        "feedback": "Chose \\(3\\) goals. Took the \\(6\\) squares of the Bulls bar from the \\(9\\) squares of the Hawks bar and forgot that one square is \\(2\\) goals.",
        "misconceptionId": "G4-BARHEIGHT:d5-A"
      },
      {
        "text": "\\(30\\) goals",
        "correct": false,
        "feedback": "Chose \\(30\\) goals. Added the goals of the Hawks bar and the Bulls bar instead of finding how much more one bar has than the other.",
        "misconceptionId": "G4-BARHEIGHT:d5-B"
      },
      {
        "text": "\\(6\\) goals",
        "correct": true,
        "feedback": "Correct. Hawks have \\(9\\) squares, which is \\(18\\) goals, and Bulls have \\(6\\) squares, which is \\(12\\) goals, so \\(18 − 12 = 6\\) goals."
      },
      {
        "text": "\\(10\\) goals",
        "correct": false,
        "feedback": "Chose \\(10\\) goals. Used the Kites bar of \\(8\\) goals in place of the Bulls bar and worked out \\(18 − 8\\).",
        "misconceptionId": "G4-BARHEIGHT:d5-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d5-A",
        "description": "Chose \\(3\\) goals",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Took the \\(6\\) squares of the Bulls bar from the \\(9\\) squares of the Hawks bar and forgot that one square is \\(2\\) goals.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d5-B",
        "description": "Chose \\(30\\) goals",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the goals of the Hawks bar and the Bulls bar instead of finding how much more one bar has than the other.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d5-D",
        "description": "Chose \\(10\\) goals",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Used the Kites bar of \\(8\\) goals in place of the Bulls bar and worked out \\(18 − 8\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "Meera lists three events for tomorrow. Event P: the sun sets this evening. Event Q: it rains on a July day in Hyderabad. Event R: hail falls on the school playground. Which list puts the events in order from the least likely to the most likely?",
    "options": [
      {
        "text": "The sunset, then rain on a July day, then hail on the playground",
        "correct": false,
        "feedback": "Chose the sunset first. Wrote the list from the most likely to the least likely, which is the wrong way round. The question asks for the least likely first.",
        "misconceptionId": "G4-CHANCE:d6-A"
      },
      {
        "text": "Hail on the playground, then the sunset, then rain on a July day",
        "correct": false,
        "feedback": "Chose hail, then the sunset. Placed the sunset before the rain because the sunset sounds more ordinary, so the last two events were swapped. The sunset happens every evening, so it must come last.",
        "misconceptionId": "G4-OTHER:d6-B"
      },
      {
        "text": "Rain on a July day, then hail on the playground, then the sunset",
        "correct": false,
        "feedback": "Chose rain on a July day first. Judged a hail storm to be more likely than a July rain, so the first two events were swapped. July is a wet month in Hyderabad and hail is rare.",
        "misconceptionId": "G4-CHANCE:d6-C"
      },
      {
        "text": "Hail on the playground, then rain on a July day, then the sunset",
        "correct": true,
        "feedback": "Correct. Hail is unlikely, rain on a July day is likely and the sunset is certain, so the order from least to most likely is hail, rain, sunset."
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:d6-A",
        "description": "Chose The sunset, then rain on a July day, then hail on the playground",
        "rootCause": "Chance Judged Without Checking Every Outcome — Wrote the list from the most likely to the least likely, which is the wrong way round.",
        "remediation": "The question asks for the least likely first."
      },
      {
        "misconceptionId": "G4-OTHER:d6-B",
        "description": "Chose Hail on the playground, then the sunset, then rain on a July day",
        "rootCause": "Not Yet Grouped (Grade 4) — Then the sunset.",
        "remediation": "Placed the sunset before the rain because the sunset sounds more ordinary, so the last two events were swapped. The sunset happens every evening, so it must come last."
      },
      {
        "misconceptionId": "G4-CHANCE:d6-C",
        "description": "Chose Rain on a July day, then hail on the playground, then the sunset",
        "rootCause": "Chance Judged Without Checking Every Outcome — Judged a hail storm to be more likely than a July rain, so the first two events were swapped.",
        "remediation": "July is a wet month in Hyderabad and hail is rare."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Diya reads the canteen sales as a table in words: samosas \\(52\\), idlis \\(24\\), dosas \\(17\\) and vadas \\(8\\). How many more samosas than idlis and dosas together were sold?",
    "options": [
      {
        "text": "\\(11\\) more samosas",
        "correct": true,
        "feedback": "Correct. Idlis and dosas together are \\(24 + 17 = 41\\), and \\(52 − 41 = 11\\) more samosas."
      },
      {
        "text": "\\(3\\) more samosas",
        "correct": false,
        "feedback": "Chose \\(3\\) more samosas. Added all three other rows, \\(24 + 17 + 8 = 49\\), and subtracted that from \\(52\\), although vadas were not part of the question.",
        "misconceptionId": "G4-OTHER:d7-B"
      },
      {
        "text": "\\(28\\) more samosas",
        "correct": false,
        "feedback": "Chose \\(28\\) more samosas. Subtracted the idlis only, \\(52 − 24\\), and left the dosas out of the comparison.",
        "misconceptionId": "G4-INCOMPLETE:d7-C"
      },
      {
        "text": "\\(35\\) more samosas",
        "correct": false,
        "feedback": "Chose \\(35\\) more samosas. Subtracted the dosas only, \\(52 − 17\\), and left the idlis out of the comparison.",
        "misconceptionId": "G4-INCOMPLETE:d7-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d7-B",
        "description": "Chose \\(3\\) more samosas",
        "rootCause": "Not Yet Grouped (Grade 4) — Added all three other rows, \\(24 + 17 + 8 = 49\\), and subtracted that from \\(52\\), although vadas were not part of the question.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d7-C",
        "description": "Chose \\(28\\) more samosas",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the idlis only, \\(52 − 24\\), and left the dosas out of the comparison.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d7-D",
        "description": "Chose \\(35\\) more samosas",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Subtracted the dosas only, \\(52 − 17\\), and left the idlis out of the comparison.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the number of people inside a market at different times after it opened. How many people were inside the market \\(4\\) hours after it opened?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354 232\" width=\"354\" height=\"232\" role=\"img\" aria-label=\"A market crowd graph drawn on a coordinate grid with t from 0 to 8 and N from 0 to 100; one square across is 1 hour and one square up is 20 visitors; a graph is drawn in straight sections through (0, 20), (2, 40), the point at t = 4, (6, 60), (8, 20); the N value at t = 4 is to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A market crowd graph drawn on a coordinate grid with t from 0 to 8 and N from 0 to 100; one square across is 1 hour and one square up is 20 visitors; a graph is drawn in straight sections through (0, 20), (2, 40), the point at t = 4, (6, 60), (8, 20); the N value at t = 4 is to be read from the graph.</title>\n<text class=\"caption\" x=\"177.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">market crowd graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"258\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"258\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"258\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"258\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"258\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"198\" x2=\"270\" y2=\"198\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,198 267,193 267,203\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"208\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"218\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">N (visitors)</text>\n<text class=\"xt\" x=\"62\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"origin\" x=\"29\" y=\"213\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,170 90,142 146,86 202,114 258,170\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"86\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"114\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) people",
        "correct": false,
        "feedback": "Chose \\(4\\) people. Counted the \\(4\\) squares up to the corner and gave that number, forgetting that one square up is \\(20\\) people. Four squares of \\(20\\) people each are \\(4 × 20 = 80\\) people.",
        "misconceptionId": "G4-LINEGRAPH:d8-A"
      },
      {
        "text": "\\(80\\) people",
        "correct": true,
        "feedback": "Correct. The corner at \\(4\\) hours is \\(4\\) squares up and one square up is \\(20\\) people, so \\(4 × 20 = 80\\) people."
      },
      {
        "text": "\\(60\\) people",
        "correct": false,
        "feedback": "Chose \\(60\\) people. Took the corner two hours later, at \\(6\\) hours, in place of the corner at \\(4\\) hours. It stands \\(3\\) squares up, and \\(3 × 20 = 60\\).",
        "misconceptionId": "G4-LINEGRAPH:d8-C"
      },
      {
        "text": "\\(100\\) people",
        "correct": false,
        "feedback": "Chose \\(100\\) people. Went up to the grid line above the corner, at \\(5\\) squares, and counted \\(5 × 20\\). The corner at \\(4\\) hours stops at \\(4\\) squares.",
        "misconceptionId": "G4-LINEGRAPH:d8-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d8-A",
        "description": "Chose \\(4\\) people",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Counted the \\(4\\) squares up to the corner and gave that number, forgetting that one square up is \\(20\\) people.",
        "remediation": "Four squares of \\(20\\) people each are \\(4 × 20 = 80\\) people."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d8-C",
        "description": "Chose \\(60\\) people",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the corner two hours later, at \\(6\\) hours, in place of the corner at \\(4\\) hours.",
        "remediation": "It stands \\(3\\) squares up, and \\(3 × 20 = 60\\)."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d8-D",
        "description": "Chose \\(100\\) people",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Went up to the grid line above the corner, at \\(5\\) squares, and counted \\(5 × 20\\).",
        "remediation": "The corner at \\(4\\) hours stops at \\(4\\) squares."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "Four farmers picked coconuts in one day, and the pictogram shown gives what each picked. How many more coconuts did Meera pick than Arjun?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 325 240\" width=\"325\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Coconuts picked by four farmers”, with rows for Meera, Arjun, Tara and Vihaan; key: one square stands for 20 coconuts; Tara 3 squares (60 coconuts), Vihaan 7 squares (140 coconuts); the rows for Meera and Arjun show their squares, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Coconuts picked by four farmers”, with rows for Meera, Arjun, Tara and Vihaan; key: one square stands for 20 coconuts; Tara 3 squares (60 coconuts), Vihaan 7 squares (140 coconuts); the rows for Meera and Arjun show their squares, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"325\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"162.15\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Coconuts picked by four farmers</text>\n<text class=\"cat-label\" x=\"77.33\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Meera\" fill=\"#1f2937\">Meera</text>\n<rect class=\"sym\" data-cat=\"Meera\" x=\"91.33\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Meera\" x=\"121.33\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Meera\" x=\"151.33\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Meera\" x=\"181.33\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Meera\" x=\"211.33\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Meera\" x=\"241.33\" y=\"50\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"28.97\" y1=\"80\" x2=\"295.33\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"77.33\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Arjun\" fill=\"#1f2937\">Arjun</text>\n<rect class=\"sym\" data-cat=\"Arjun\" x=\"91.33\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Arjun\" x=\"121.33\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Arjun\" x=\"151.33\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Arjun\" x=\"181.33\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"28.97\" y1=\"116\" x2=\"295.33\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"77.33\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Tara\" fill=\"#1f2937\">Tara</text>\n<rect class=\"sym\" data-cat=\"Tara\" x=\"91.33\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Tara\" x=\"121.33\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Tara\" x=\"151.33\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"28.97\" y1=\"152\" x2=\"295.33\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"77.33\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Vihaan\" fill=\"#1f2937\">Vihaan</text>\n<rect class=\"sym\" data-cat=\"Vihaan\" x=\"91.33\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Vihaan\" x=\"121.33\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Vihaan\" x=\"151.33\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Vihaan\" x=\"181.33\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Vihaan\" x=\"211.33\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Vihaan\" x=\"241.33\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Vihaan\" x=\"271.33\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"28.97\" y1=\"188\" x2=\"295.33\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"28.97\" y=\"200\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"60.97\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 20 coconuts</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(30\\) coconuts",
        "correct": true,
        "feedback": "Correct. Meera has \\(5\\) squares and a half square, \\(110\\) coconuts; Arjun has \\(4\\) squares, \\(80\\) coconuts; \\(110 − 80 = 30\\) coconuts."
      },
      {
        "text": "\\(20\\) coconuts",
        "correct": false,
        "feedback": "Chose \\(20\\) coconuts. Left out the half square in the Meera row, so Meera was given \\(5 × 20 = 100\\) coconuts and \\(100 − 80\\) was worked out.",
        "misconceptionId": "G4-KEY:d9-B"
      },
      {
        "text": "\\(40\\) coconuts",
        "correct": false,
        "feedback": "Chose \\(40\\) coconuts. Counted the half square in the Meera row as a whole square, so Meera was given \\(120\\) coconuts and \\(120 − 80\\) was worked out.",
        "misconceptionId": "G4-KEY:d9-C"
      },
      {
        "text": "\\(190\\) coconuts",
        "correct": false,
        "feedback": "Chose \\(190\\) coconuts. Added the Meera and Arjun rows, \\(110 + 80\\), when the question asks how many more one farmer picked than the other.",
        "misconceptionId": "G4-WRONGQ:d9-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d9-B",
        "description": "Chose \\(20\\) coconuts",
        "rootCause": "Pictogram Key Not Used — Left out the half square in the Meera row, so Meera was given \\(5 × 20 = 100\\) coconuts and \\(100 − 80\\) was worked out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d9-C",
        "description": "Chose \\(40\\) coconuts",
        "rootCause": "Pictogram Key Not Used — Counted the half square in the Meera row as a whole square, so Meera was given \\(120\\) coconuts and \\(120 − 80\\) was worked out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-WRONGQ:d9-D",
        "description": "Chose \\(190\\) coconuts",
        "rootCause": "Wrong Value Reported — Added the Meera and Arjun rows, \\(110 + 80\\), when the question asks how many more one farmer picked than the other.",
        "remediation": "Underline what the question asks for and check the final answer matches it."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A school asks children to choose a favourite festival. The table shows Diwali \\(26\\), Holi \\(31\\), Eid \\(18\\) and Pongal \\(22\\). How many more votes did the mode get than the festival with the fewest votes?",
    "options": [
      {
        "text": "\\(5\\) votes",
        "correct": false,
        "feedback": "Chose \\(5\\) votes. Took the votes of Diwali, the first row, away from the mode instead of the votes of the festival with the fewest. \\(31 − 26 = 5\\), and Diwali does not have the fewest.",
        "misconceptionId": "G4-MODE:d10-A"
      },
      {
        "text": "\\(13\\) votes",
        "correct": true,
        "feedback": "Correct. The mode is Holi with \\(31\\) votes and the fewest votes is Eid with \\(18\\), and \\(31 − 18 = 13\\) votes."
      },
      {
        "text": "\\(9\\) votes",
        "correct": false,
        "feedback": "Chose \\(9\\) votes. Took the votes of Pongal, the row after Eid, away from the mode. \\(31 − 22 = 9\\), and Pongal does not have the fewest votes.",
        "misconceptionId": "G4-MODE:d10-C"
      },
      {
        "text": "\\(49\\) votes",
        "correct": false,
        "feedback": "Chose \\(49\\) votes. Added the votes of the mode and the festival with the fewest instead of finding the difference. \\(31 + 18 = 49\\) tells how many together, not how many more.",
        "misconceptionId": "G4-MODE:d10-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:d10-A",
        "description": "Chose \\(5\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Took the votes of Diwali, the first row, away from the mode instead of the votes of the festival with the fewest.",
        "remediation": "\\(31 − 26 = 5\\), and Diwali does not have the fewest."
      },
      {
        "misconceptionId": "G4-MODE:d10-C",
        "description": "Chose \\(9\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Took the votes of Pongal, the row after Eid, away from the mode.",
        "remediation": "\\(31 − 22 = 9\\), and Pongal does not have the fewest votes."
      },
      {
        "misconceptionId": "G4-MODE:d10-D",
        "description": "Chose \\(49\\) votes",
        "rootCause": "Mode Confused With the Largest Value or a Majority — Added the votes of the mode and the festival with the fewest instead of finding the difference.",
        "remediation": "\\(31 + 18 = 49\\) tells how many together, not how many more."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the visitors to a school fair on four days. How many more visitors came on Sunday than on Saturday?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 353 256\" width=\"353\" height=\"256\" role=\"img\" aria-label=\"A vertical bar chart titled “Fair visitors”, showing visitors for Friday, Saturday, Sunday and Monday; one square is 100 visitors and the axis is numbered every 100 from 0 to 800; values: Friday 200, Monday 300; the bars for Saturday and Sunday are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Fair visitors”, showing visitors for Friday, Saturday, Sunday and Monday; one square is 100 visitors and the axis is numbered every 100 from 0 to 800; values: Friday 200, Monday 300; the bars for Saturday and Sunday are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"353\" height=\"256\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"176.2\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Fair visitors</text>\n<line class=\"grid\" x1=\"44.32\" y1=\"224\" x2=\"338.4\" y2=\"224\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"204\" x2=\"338.4\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"184\" x2=\"338.4\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"164\" x2=\"338.4\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"144\" x2=\"338.4\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"124\" x2=\"338.4\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"104\" x2=\"338.4\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"84\" x2=\"338.4\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"64\" x2=\"338.4\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">visitors</text>\n<text class=\"tick\" x=\"38.32\" y=\"228\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"38.32\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"38.32\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">200</text>\n<text class=\"tick\" x=\"38.32\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">300</text>\n<text class=\"tick\" x=\"38.32\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">400</text>\n<text class=\"tick\" x=\"38.32\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">500</text>\n<text class=\"tick\" x=\"38.32\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">600</text>\n<text class=\"tick\" x=\"38.32\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">700</text>\n<text class=\"tick\" x=\"38.32\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">800</text>\n<text class=\"cat-label\" x=\"81.08\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Friday\" fill=\"#1f2937\">Friday</text>\n<text class=\"cat-label\" x=\"154.6\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Saturday\" fill=\"#1f2937\">Saturday</text>\n<text class=\"cat-label\" x=\"228.12\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Sunday\" fill=\"#1f2937\">Sunday</text>\n<text class=\"cat-label\" x=\"301.64\" y=\"240\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<rect class=\"bar\" data-cat=\"Friday\" x=\"65.08\" y=\"184\" width=\"32\" height=\"40\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Saturday\" x=\"138.6\" y=\"134\" width=\"32\" height=\"90\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Sunday\" x=\"212.12\" y=\"84\" width=\"32\" height=\"140\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Monday\" x=\"285.64\" y=\"164\" width=\"32\" height=\"60\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"44.32\" y1=\"224\" x2=\"338.4\" y2=\"224\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"44.32\" y1=\"224\" x2=\"44.32\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(300\\) visitors",
        "correct": false,
        "feedback": "Chose \\(300\\) visitors. Read the Saturday bar, which ends half way between two lines, as the lower line, \\(400\\), and worked out \\(700 − 400\\).",
        "misconceptionId": "G4-BARHEIGHT:d11-A"
      },
      {
        "text": "\\(400\\) visitors",
        "correct": false,
        "feedback": "Chose \\(400\\) visitors. Used the Monday bar of \\(300\\) visitors in place of the Saturday bar and worked out \\(700 − 300\\).",
        "misconceptionId": "G4-BARHEIGHT:d11-B"
      },
      {
        "text": "\\(200\\) visitors",
        "correct": false,
        "feedback": "Chose \\(200\\) visitors. Read the Saturday bar, which ends half way between two lines, as the higher line, \\(500\\), and worked out \\(700 − 500\\).",
        "misconceptionId": "G4-BARHEIGHT:d11-C"
      },
      {
        "text": "\\(250\\) visitors",
        "correct": true,
        "feedback": "Correct. Sunday is \\(700\\) visitors; Saturday ends half way between \\(400\\) and \\(500\\), which is \\(450\\); \\(700 − 450 = 250\\) visitors."
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d11-A",
        "description": "Chose \\(300\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Saturday bar, which ends half way between two lines, as the lower line, \\(400\\), and worked out \\(700 − 400\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d11-B",
        "description": "Chose \\(400\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Used the Monday bar of \\(300\\) visitors in place of the Saturday bar and worked out \\(700 − 300\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d11-C",
        "description": "Chose \\(200\\) visitors",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Saturday bar, which ends half way between two lines, as the higher line, \\(500\\), and worked out \\(700 − 500\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A hat holds \\(15\\) green slips and \\(3\\) yellow slips. Kabir takes out one slip without looking. How likely is it that the slip is yellow, and why?",
    "options": [
      {
        "text": "Likely, because the hat has yellow slips in it",
        "correct": false,
        "feedback": "Chose Likely. Saw that yellow slips are in the hat and called a yellow pick likely without comparing them with the green slips. There are \\(15\\) green slips and only \\(3\\) yellow slips.",
        "misconceptionId": "G4-CHANCE:d12-A"
      },
      {
        "text": "Impossible, because there are more green slips than yellow slips",
        "correct": false,
        "feedback": "Chose Impossible. Read more green slips as no yellow slips at all, so the \\(3\\) yellow slips were ignored. The yellow slips are really in the hat, so a yellow pick can still happen.",
        "misconceptionId": "G4-INCOMPLETE:d12-B"
      },
      {
        "text": "Unlikely, because there are far fewer yellow slips than green slips",
        "correct": true,
        "feedback": "Correct. The hat holds \\(15\\) green slips and \\(3\\) yellow slips, so yellow slips are far fewer and a yellow pick is unlikely."
      },
      {
        "text": "Certain, because the \\(3\\) yellow slips are enough to be sure of a yellow pick",
        "correct": false,
        "feedback": "Chose Certain. Took the \\(3\\) yellow slips as enough to make a yellow pick sure. One pick comes from all \\(18\\) slips, and \\(15\\) of them are green.",
        "misconceptionId": "G4-CHANCE:d12-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:d12-A",
        "description": "Chose Likely, because the hat has yellow slips in it",
        "rootCause": "Chance Judged Without Checking Every Outcome — Saw that yellow slips are in the hat and called a yellow pick likely without comparing them with the green slips.",
        "remediation": "There are \\(15\\) green slips and only \\(3\\) yellow slips."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d12-B",
        "description": "Chose Impossible, because there are more green slips than yellow slips",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Read more green slips as no yellow slips at all, so the \\(3\\) yellow slips were ignored.",
        "remediation": "The yellow slips are really in the hat, so a yellow pick can still happen."
      },
      {
        "misconceptionId": "G4-CHANCE:d12-D",
        "description": "Chose Certain, because the \\(3\\) yellow slips are enough to be sure of a yellow pick",
        "rootCause": "Chance Judged Without Checking Every Outcome — Took the \\(3\\) yellow slips as enough to make a yellow pick sure.",
        "remediation": "One pick comes from all \\(18\\) slips, and \\(15\\) of them are green."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Kabir's school team scored \\(43\\) goals in the season, and he wants to show the goals as a tally. How is the tally of \\(43\\) told in groups of five marks and more marks?",
    "options": [
      {
        "text": "\\(8\\) groups of five marks",
        "correct": false,
        "feedback": "Chose \\(8\\) groups. Worked out that \\(8\\) groups of five make \\(40\\) and then dropped the \\(3\\) goals left over, so the tally shows only \\(40\\).",
        "misconceptionId": "G4-TALLY:d13-A"
      },
      {
        "text": "\\(4\\) groups of five marks and then \\(3\\) more marks",
        "correct": false,
        "feedback": "Chose \\(4\\) groups and \\(3\\) more marks. Took the digits of \\(43\\) as the groups and the loose marks, which gives a tally of only \\(23\\).",
        "misconceptionId": "G4-TALLY:d13-B"
      },
      {
        "text": "\\(9\\) groups of five marks and then \\(3\\) more marks",
        "correct": false,
        "feedback": "Chose \\(9\\) groups and \\(3\\) more marks. Rounded the number of groups up to \\(9\\) and still kept the \\(3\\) loose marks, so the tally shows \\(48\\).",
        "misconceptionId": "G4-TALLY:d13-C"
      },
      {
        "text": "\\(8\\) groups of five marks and then \\(3\\) more marks",
        "correct": true,
        "feedback": "Correct. \\(8\\) groups of five hold \\(40\\) marks, and \\(43 − 40 = 3\\), so the tally is \\(8\\) groups and then \\(3\\) more marks."
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-TALLY:d13-A",
        "description": "Chose \\(8\\) groups of five marks",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Worked out that \\(8\\) groups of five make \\(40\\) and then dropped the \\(3\\) goals left over, so the tally shows only \\(40\\).",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:d13-B",
        "description": "Chose \\(4\\) groups of five marks and then \\(3\\) more marks",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Took the digits of \\(43\\) as the groups and the loose marks, which gives a tally of only \\(23\\).",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      },
      {
        "misconceptionId": "G4-TALLY:d13-C",
        "description": "Chose \\(9\\) groups of five marks and then \\(3\\) more marks",
        "rootCause": "Tally Marks Miscounted (Groups of Five) — Rounded the number of groups up to \\(9\\) and still kept the \\(3\\) loose marks, so the tally shows \\(48\\).",
        "remediation": "Each gate (four marks crossed by a fifth) is 5; count the gates in fives, then add the loose marks."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the height of Dev's plant every two weeks. How many centimetres did the plant grow between week \\(2\\) and week \\(8\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 652\" width=\"410\" height=\"652\" role=\"img\" aria-label=\"A growing plant graph drawn on a coordinate grid with w from 0 to 10 and H from 0 to 40; one square across is 1 week and one square up is 2 centimetres; a graph is drawn in straight sections through (0, 4), the point at w = 2, (4, 14), (6, 24), the point at w = 8, (10, 34); the H values at w = 2 and 8 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A growing plant graph drawn on a coordinate grid with w from 0 to 10 and H from 0 to 40; one square across is 1 week and one square up is 2 centimetres; a graph is drawn in straight sections through (0, 4), the point at w = 2, (4, 14), (6, 24), the point at w = 8, (10, 34); the H values at w = 2 and 8 are to be read from the graph.</title>\n<text class=\"caption\" x=\"205.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">growing plant graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"58\" x2=\"286\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"58\" x2=\"314\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"618\" x2=\"314\" y2=\"618\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"590\" x2=\"314\" y2=\"590\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"562\" x2=\"314\" y2=\"562\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"534\" x2=\"314\" y2=\"534\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"506\" x2=\"314\" y2=\"506\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"478\" x2=\"314\" y2=\"478\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"450\" x2=\"314\" y2=\"450\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"422\" x2=\"314\" y2=\"422\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"394\" x2=\"314\" y2=\"394\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"366\" x2=\"314\" y2=\"366\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"314\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"314\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"314\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"314\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"314\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"314\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"314\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"314\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"314\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"314\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"314\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"618\" x2=\"326\" y2=\"618\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,618 323,613 323,623\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"628\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"638\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">w (week)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">H (centimetres)</text>\n<text class=\"xt\" x=\"62\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"633\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"594\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"566\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"538\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"510\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"482\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"454\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"426\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">14</text>\n<text class=\"yt\" x=\"29\" y=\"398\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">16</text>\n<text class=\"yt\" x=\"29\" y=\"370\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">18</text>\n<text class=\"yt\" x=\"29\" y=\"342\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">22</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">24</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">26</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">28</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">32</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">34</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">36</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">38</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"origin\" x=\"29\" y=\"633\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,562 90,506 146,422 202,282 258,198 314,142\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"562\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"506\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"422\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"282\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"198\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"314\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(11\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(11\\) centimetres. Took the squares at the two corners, \\(15\\) squares at week \\(8\\) and \\(4\\) squares at week \\(2\\), and found \\(15 − 4 = 11\\), forgetting that one square up is \\(2\\) centimetres. Eleven squares are \\(22\\) centimetres.",
        "misconceptionId": "G4-LINEGRAPH:d14-A"
      },
      {
        "text": "\\(26\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(26\\) centimetres. Started from the corner at week \\(0\\) instead of week \\(2\\), so took \\(30 − 4 = 26\\) and counted the first two weeks of growth as well.",
        "misconceptionId": "G4-LINEGRAPH:d14-B"
      },
      {
        "text": "\\(22\\) centimetres",
        "correct": true,
        "feedback": "Correct. At week \\(2\\) the plant was \\(8\\) centimetres tall and at week \\(8\\) it was \\(30\\) centimetres tall, so \\(30 − 8 = 22\\) centimetres."
      },
      {
        "text": "\\(38\\) centimetres",
        "correct": false,
        "feedback": "Chose \\(38\\) centimetres. Added the heights at week \\(2\\) and week \\(8\\), \\(8 + 30\\), instead of finding how much the plant grew. The growth is the difference, \\(30 − 8 = 22\\) centimetres.",
        "misconceptionId": "G4-WRONGOP:d14-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:d14-A",
        "description": "Chose \\(11\\) centimetres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Took the squares at the two corners, \\(15\\) squares at week \\(8\\) and \\(4\\) squares at week \\(2\\), and found \\(15 − 4 = 11\\), forgetting that one square up is \\(2\\) centimetres.",
        "remediation": "Eleven squares are \\(22\\) centimetres."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:d14-B",
        "description": "Chose \\(26\\) centimetres",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Started from the corner at week \\(0\\) instead of week \\(2\\), so took \\(30 − 4 = 26\\) and counted the first two weeks of growth as well.",
        "remediation": "Read each corner across to the side axis; a level part means no change, a rising part an increase."
      },
      {
        "misconceptionId": "G4-WRONGOP:d14-D",
        "description": "Chose \\(38\\) centimetres",
        "rootCause": "Wrong Operation Substituted — Added the heights at week \\(2\\) and week \\(8\\), \\(8 + 30\\), instead of finding how much the plant grew.",
        "remediation": "The growth is the difference, \\(30 − 8 = 22\\) centimetres."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "One month of rain was counted in four towns of Telangana, and the pictogram shown gives the rainy days of each town. How many rainy days did Warangal have?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 357 240\" width=\"357\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Rainy days in four towns”, with rows for Warangal, Karimnagar, Nizamabad and Siddipet; key: one square stands for 2 days; Karimnagar 8 squares (16 days), Nizamabad 4 and a half squares (9 days), Siddipet 7 squares (14 days); the row for Warangal shows its squares, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Rainy days in four towns”, with rows for Warangal, Karimnagar, Nizamabad and Siddipet; key: one square stands for 2 days; Karimnagar 8 squares (16 days), Nizamabad 4 and a half squares (9 days), Siddipet 7 squares (14 days); the row for Warangal shows its squares, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"357\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"178.3\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Rainy days in four towns</text>\n<text class=\"cat-label\" x=\"94.6\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Warangal\" fill=\"#1f2937\">Warangal</text>\n<rect class=\"sym\" data-cat=\"Warangal\" x=\"108.6\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Warangal\" x=\"138.6\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Warangal\" x=\"168.6\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Warangal\" x=\"198.6\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Warangal\" x=\"228.6\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Warangal\" x=\"258.6\" y=\"50\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"342.6\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"94.6\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Karimnagar\" fill=\"#1f2937\">Karimnagar</text>\n<rect class=\"sym\" data-cat=\"Karimnagar\" x=\"108.6\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Karimnagar\" x=\"138.6\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Karimnagar\" x=\"168.6\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Karimnagar\" x=\"198.6\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Karimnagar\" x=\"228.6\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Karimnagar\" x=\"258.6\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Karimnagar\" x=\"288.6\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Karimnagar\" x=\"318.6\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"342.6\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"94.6\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Nizamabad\" fill=\"#1f2937\">Nizamabad</text>\n<rect class=\"sym\" data-cat=\"Nizamabad\" x=\"108.6\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Nizamabad\" x=\"138.6\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Nizamabad\" x=\"168.6\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Nizamabad\" x=\"198.6\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Nizamabad\" x=\"228.6\" y=\"122\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"342.6\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"94.6\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Siddipet\" fill=\"#1f2937\">Siddipet</text>\n<rect class=\"sym\" data-cat=\"Siddipet\" x=\"108.6\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Siddipet\" x=\"138.6\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Siddipet\" x=\"168.6\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Siddipet\" x=\"198.6\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Siddipet\" x=\"228.6\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Siddipet\" x=\"258.6\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Siddipet\" x=\"288.6\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"342.6\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"14\" y=\"200\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 2 days</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(11\\) rainy days",
        "correct": true,
        "feedback": "Correct. The Warangal row has \\(5\\) squares and a half square, a half square stands for \\(1\\) day, so \\(5 × 2 + 1 = 11\\) rainy days."
      },
      {
        "text": "\\(10\\) rainy days",
        "correct": false,
        "feedback": "Chose \\(10\\) rainy days. Counted the \\(5\\) whole squares in the Warangal row and left out the half square, so only \\(5 × 2\\) was found.",
        "misconceptionId": "G4-KEY:d15-B"
      },
      {
        "text": "\\(12\\) rainy days",
        "correct": false,
        "feedback": "Chose \\(12\\) rainy days. Gave the half square a whole square of its own, making \\(6\\) squares, and multiplied \\(6\\) by \\(2\\).",
        "misconceptionId": "G4-KEY:d15-C"
      },
      {
        "text": "\\(6\\) rainy days",
        "correct": false,
        "feedback": "Chose \\(6\\) rainy days. Added one more square for the half square, \\(6\\) in all, and stopped without multiplying by the key.",
        "misconceptionId": "G4-KEY:d15-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d15-B",
        "description": "Chose \\(10\\) rainy days",
        "rootCause": "Pictogram Key Not Used — Counted the \\(5\\) whole squares in the Warangal row and left out the half square, so only \\(5 × 2\\) was found.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d15-C",
        "description": "Chose \\(12\\) rainy days",
        "rootCause": "Pictogram Key Not Used — Gave the half square a whole square of its own, making \\(6\\) squares, and multiplied \\(6\\) by \\(2\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d15-D",
        "description": "Chose \\(6\\) rainy days",
        "rootCause": "Pictogram Key Not Used — Added one more square for the half square, \\(6\\) in all, and stopped without multiplying by the key.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "Ishaan's Class A makes a table of the number of brothers and sisters each child has, and the mode is one brother or sister. Ishaan wants to find out whether Class B has the same mode. What should he do next?",
    "options": [
      {
        "text": "Ask the Class A children the same question again",
        "correct": false,
        "feedback": "Chose \"Ask the Class A children the same question again\". Collected the same data a second time from the group he already has. This would tell him nothing new about Class B.",
        "misconceptionId": "G4-DOUBLE:d16-A"
      },
      {
        "text": "Ask every child of Class B how many brothers and sisters they have",
        "correct": true,
        "feedback": "Correct. The question about brothers and sisters, asked of every child in Class B, gives the data he needs to find the mode of Class B."
      },
      {
        "text": "Ask five children of Class B how many brothers and sisters they have",
        "correct": false,
        "feedback": "Chose \"Ask five children of Class B how many brothers and sisters they have\". Asked only a few children and treated them as the whole class. Five answers may not show what is most common in all of Class B.",
        "misconceptionId": "G4-INCOMPLETE:d16-C"
      },
      {
        "text": "Ask every child of Class B how many pencils they have",
        "correct": false,
        "feedback": "Chose \"Ask every child of Class B how many pencils they have\". Asked the whole class but changed the question to something else. Pencils cannot tell him about brothers and sisters.",
        "misconceptionId": "G4-OTHER:d16-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-DOUBLE:d16-A",
        "description": "Chose Ask the Class A children the same question again",
        "rootCause": "Number Counted Twice or Left Out — Collected the same data a second time from the group he already has.",
        "remediation": "This would tell him nothing new about Class B."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:d16-C",
        "description": "Chose Ask five children of Class B how many brothers and sisters they have",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Asked only a few children and treated them as the whole class.",
        "remediation": "Five answers may not show what is most common in all of Class B."
      },
      {
        "misconceptionId": "G4-OTHER:d16-D",
        "description": "Chose Ask every child of Class B how many pencils they have",
        "rootCause": "Not Yet Grouped (Grade 4) — Asked the whole class but changed the question to something else.",
        "remediation": "Pencils cannot tell him about brothers and sisters."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the votes for three games in a class survey. How many votes were counted for the three games together?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 343 208\" width=\"343\" height=\"208\" role=\"img\" aria-label=\"A horizontal bar chart titled “Favourite game”, showing votes for Cricket, Kabaddi and Football; one square is 5 votes and the axis is numbered every 5 from 0 to 60; the bars for Cricket, Kabaddi and Football are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Favourite game”, showing votes for Cricket, Kabaddi and Football; one square is 5 votes and the axis is numbered every 5 from 0 to 60; the bars for Cricket, Kabaddi and Football are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"343\" height=\"208\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"171.48\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Favourite game</text>\n<line class=\"grid\" x1=\"81.52\" y1=\"44\" x2=\"81.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"101.52\" y1=\"44\" x2=\"101.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"121.52\" y1=\"44\" x2=\"121.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"141.52\" y1=\"44\" x2=\"141.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"161.52\" y1=\"44\" x2=\"161.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"181.52\" y1=\"44\" x2=\"181.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"201.52\" y1=\"44\" x2=\"201.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"221.52\" y1=\"44\" x2=\"221.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"241.52\" y1=\"44\" x2=\"241.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"261.52\" y1=\"44\" x2=\"261.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"281.52\" y1=\"44\" x2=\"281.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"301.52\" y1=\"44\" x2=\"301.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"321.52\" y1=\"44\" x2=\"321.52\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"81.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"101.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">5</text>\n<text class=\"tick\" x=\"121.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"141.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">15</text>\n<text class=\"tick\" x=\"161.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"181.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">25</text>\n<text class=\"tick\" x=\"201.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"221.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">35</text>\n<text class=\"tick\" x=\"241.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"261.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">45</text>\n<text class=\"tick\" x=\"281.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"301.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">55</text>\n<text class=\"tick\" x=\"321.52\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Cricket\" fill=\"#1f2937\">Cricket</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Kabaddi\" fill=\"#1f2937\">Kabaddi</text>\n<text class=\"cat-label\" x=\"73.52\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Football\" fill=\"#1f2937\">Football</text>\n<rect class=\"bar\" data-cat=\"Cricket\" x=\"81.52\" y=\"51\" width=\"120\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kabaddi\" x=\"81.52\" y=\"89\" width=\"220\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Football\" x=\"81.52\" y=\"127\" width=\"100\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"81.52\" y1=\"44\" x2=\"81.52\" y2=\"158\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"81.52\" y1=\"158\" x2=\"321.52\" y2=\"158\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"201.52\" y=\"192\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">votes</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(115\\) votes",
        "correct": false,
        "feedback": "Chose \\(115\\) votes. Read the Football bar one square too tall, as \\(30\\) votes, and added \\(30 + 55 + 30\\).",
        "misconceptionId": "G4-BARHEIGHT:d17-A"
      },
      {
        "text": "\\(22\\) votes",
        "correct": false,
        "feedback": "Chose \\(22\\) votes. Added the squares of the three bars, \\(6 + 11 + 5\\), and forgot that one square is \\(5\\) votes.",
        "misconceptionId": "G4-BARHEIGHT:d17-B"
      },
      {
        "text": "\\(85\\) votes",
        "correct": false,
        "feedback": "Chose \\(85\\) votes. Added the Cricket and Kabaddi bars only and left out the Football bar. All three bars belong in the total.",
        "misconceptionId": "G4-BARHEIGHT:d17-C"
      },
      {
        "text": "\\(110\\) votes",
        "correct": true,
        "feedback": "Correct. The bars read \\(30\\), \\(55\\) and \\(25\\) votes, and \\(30 + 55 + 25 = 110\\) votes."
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d17-A",
        "description": "Chose \\(115\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read the Football bar one square too tall, as \\(30\\) votes, and added \\(30 + 55 + 30\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d17-B",
        "description": "Chose \\(22\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the squares of the three bars, \\(6 + 11 + 5\\), and forgot that one square is \\(5\\) votes.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d17-C",
        "description": "Chose \\(85\\) votes",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the Cricket and Kabaddi bars only and left out the Football bar.",
        "remediation": "All three bars belong in the total."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A raffle box holds \\(7\\) red tickets, \\(3\\) blue tickets and \\(2\\) green tickets. Sneha wants picking a red ticket to be certain. What should she do?",
    "options": [
      {
        "text": "Put \\(10\\) more red tickets into the box",
        "correct": false,
        "feedback": "Chose to put \\(10\\) more red tickets in. Added red tickets so that red outnumbers the others, which makes red more likely. The blue and green tickets are still in the box, so a ticket that is not red can still come out.",
        "misconceptionId": "G4-CHANCE:d18-A"
      },
      {
        "text": "Take out all \\(5\\) tickets that are not red",
        "correct": true,
        "feedback": "Correct. The tickets that are not red are \\(3\\) blue and \\(2\\) green, which is \\(5\\) tickets, and with those \\(5\\) gone only red tickets are left, so a red pick is certain."
      },
      {
        "text": "Take out every red ticket from the box",
        "correct": false,
        "feedback": "Chose to take out every red ticket. Took out the red tickets and made red impossible, so certain was mixed up with impossible. With no red ticket in the box a red pick can never happen.",
        "misconceptionId": "G4-CHANCE:d18-C"
      },
      {
        "text": "Take out the blue tickets only",
        "correct": false,
        "feedback": "Chose to take out the blue tickets. Removed one of the two other colours and stopped, so the \\(2\\) green tickets stay in the box. A green ticket can still come out, so red is not yet certain.",
        "misconceptionId": "G4-STOPPED:d18-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:d18-A",
        "description": "Chose Put \\(10\\) more red tickets into the box",
        "rootCause": "Chance Judged Without Checking Every Outcome — Added red tickets so that red outnumbers the others, which makes red more likely.",
        "remediation": "The blue and green tickets are still in the box, so a ticket that is not red can still come out."
      },
      {
        "misconceptionId": "G4-CHANCE:d18-C",
        "description": "Chose Take out every red ticket from the box",
        "rootCause": "Chance Judged Without Checking Every Outcome — Took out the red tickets and made red impossible, so certain was mixed up with impossible.",
        "remediation": "With no red ticket in the box a red pick can never happen."
      },
      {
        "misconceptionId": "G4-STOPPED:d18-D",
        "description": "Chose Take out the blue tickets only",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Removed one of the two other colours and stopped, so the \\(2\\) green tickets stay in the box.",
        "remediation": "A green ticket can still come out, so red is not yet certain."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Arjun writes the books returned to the library on five days as a table in words: Monday \\(9\\), Tuesday \\(14\\), Wednesday \\(12\\), Thursday \\(8\\) and Friday \\(13\\). How many books were returned in all?",
    "options": [
      {
        "text": "\\(56\\) books",
        "correct": true,
        "feedback": "Correct. Add the five frequencies: \\(9 + 14 = 23\\), \\(23 + 12 = 35\\), \\(35 + 8 = 43\\), and \\(43 + 13 = 56\\) books."
      },
      {
        "text": "\\(43\\) books",
        "correct": false,
        "feedback": "Chose \\(43\\) books. Added Monday to Thursday and stopped, so the \\(13\\) books of Friday in the last row were left out.",
        "misconceptionId": "G4-STOPPED:d19-B"
      },
      {
        "text": "\\(46\\) books",
        "correct": false,
        "feedback": "Chose \\(46\\) books. Added the ones column to get \\(26\\) and carried one ten instead of two, so the tens column gave \\(4\\) instead of \\(5\\).",
        "misconceptionId": "G4-WRONGOP:d19-C"
      },
      {
        "text": "\\(36\\) books",
        "correct": false,
        "feedback": "Chose \\(36\\) books. Added the ones column to get \\(26\\), wrote \\(6\\) and did not carry the \\(2\\) tens, so the tens column gave \\(3\\).",
        "misconceptionId": "G4-CARRY:d19-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-STOPPED:d19-B",
        "description": "Chose \\(43\\) books",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added Monday to Thursday and stopped, so the \\(13\\) books of Friday in the last row were left out.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-WRONGOP:d19-C",
        "description": "Chose \\(46\\) books",
        "rootCause": "Wrong Operation Substituted — Added the ones column to get \\(26\\) and carried one ten instead of two, so the tens column gave \\(4\\) instead of \\(5\\).",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-CARRY:d19-D",
        "description": "Chose \\(36\\) books",
        "rootCause": "Carry Missed or Doubled When Adding — Added the ones column to get \\(26\\), wrote \\(6\\) and did not carry the \\(2\\) tens, so the tens column gave \\(3\\).",
        "remediation": "When a column makes 10 or more, write the ones and carry one ten into the next column, exactly once."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "Ishaan counts the rupees he puts into his savings box on each of five separate days and wants to show the five amounts so that they can be compared. Which display should he use, and why?",
    "options": [
      {
        "text": "A line graph, because the points can be joined to show the rupees put in between two days",
        "correct": false,
        "feedback": "Chose a line graph to show rupees between two days. Joined the five amounts with a line, but nothing is put in at a point between two days, so a point on the joined line has no meaning.",
        "misconceptionId": "G4-OTHER:d20-A"
      },
      {
        "text": "A line graph, because the days follow one after another in time",
        "correct": false,
        "feedback": "Chose a line graph because days come one after another. Took the order of the days as the reason for a line. A line graph is for a quantity that exists at every moment, and each day's amount is a separate count.",
        "misconceptionId": "G4-OTHER:d20-B"
      },
      {
        "text": "A bar chart, because each day is separate and a point between two days has no meaning",
        "correct": true,
        "feedback": "Correct. The five days are separate and the rupees put in on one day are a separate count, so a point between two days has no meaning and a bar chart with one bar for each day is the right display."
      },
      {
        "text": "A bar chart, because there are only five days to show",
        "correct": false,
        "feedback": "Chose a bar chart because there are only five days. Based the choice on how many days there are. A bar chart is chosen because each day is a separate category, and not because there are few of them.",
        "misconceptionId": "G4-BARHEIGHT:d20-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d20-A",
        "description": "Chose A line graph, because the points can be joined to show the rupees put in between two days",
        "rootCause": "Not Yet Grouped (Grade 4) — Joined the five amounts with a line, but nothing is put in at a point between two days, so a point on the joined line has no meaning.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:d20-B",
        "description": "Chose A line graph, because the days follow one after another in time",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the order of the days as the reason for a line.",
        "remediation": "A line graph is for a quantity that exists at every moment, and each day's amount is a separate count."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d20-D",
        "description": "Chose A bar chart, because there are only five days to show",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Based the choice on how many days there are.",
        "remediation": "A bar chart is chosen because each day is a separate category, and not because there are few of them."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "Four friends collected stickers for a year, and the pictogram shown gives what each friend collected. How many stickers did the four friends collect in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 297 240\" width=\"297\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Stickers collected in a year”, with rows for Sneha, Ishaan, Zoya and Kabir; key: one circle stands for 10 stickers; Ishaan 3 circles (30 stickers), Kabir 6 circles (60 stickers); the rows for Sneha and Zoya show their circles, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Stickers collected in a year”, with rows for Sneha, Ishaan, Zoya and Kabir; key: one circle stands for 10 stickers; Ishaan 3 circles (30 stickers), Kabir 6 circles (60 stickers); the rows for Sneha and Zoya show their circles, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"297\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"148.2\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Stickers collected in a year</text>\n<text class=\"cat-label\" x=\"78.38\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Sneha\" fill=\"#1f2937\">Sneha</text>\n<circle class=\"sym\" data-cat=\"Sneha\" cx=\"104.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sneha\" cx=\"134.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sneha\" cx=\"164.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Sneha\" cx=\"194.38\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Sneha\" d=\"M 224.38 50 A 12 12 0 0 0 224.38 74 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"30.02\" y1=\"80\" x2=\"266.38\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"78.38\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Ishaan\" fill=\"#1f2937\">Ishaan</text>\n<circle class=\"sym\" data-cat=\"Ishaan\" cx=\"104.38\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ishaan\" cx=\"134.38\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Ishaan\" cx=\"164.38\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"30.02\" y1=\"116\" x2=\"266.38\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"78.38\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Zoya\" fill=\"#1f2937\">Zoya</text>\n<circle class=\"sym\" data-cat=\"Zoya\" cx=\"104.38\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Zoya\" cx=\"134.38\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Zoya\" d=\"M 164.38 122 A 12 12 0 0 0 164.38 146 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"30.02\" y1=\"152\" x2=\"266.38\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"78.38\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Kabir\" fill=\"#1f2937\">Kabir</text>\n<circle class=\"sym\" data-cat=\"Kabir\" cx=\"104.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabir\" cx=\"134.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabir\" cx=\"164.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabir\" cx=\"194.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabir\" cx=\"224.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabir\" cx=\"254.38\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"30.02\" y1=\"188\" x2=\"266.38\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"42.02\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"62.02\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 stickers</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(16\\) stickers",
        "correct": false,
        "feedback": "Chose \\(16\\) stickers. Added up the symbols of the four rows, with two half circles making one whole, and never used the key.",
        "misconceptionId": "G4-KEY:d21-A"
      },
      {
        "text": "\\(150\\) stickers",
        "correct": false,
        "feedback": "Chose \\(150\\) stickers. Left out both half circles, so only \\(15\\) whole circles were multiplied by \\(10\\).",
        "misconceptionId": "G4-KEY:d21-B"
      },
      {
        "text": "\\(170\\) stickers",
        "correct": false,
        "feedback": "Chose \\(170\\) stickers. Counted each of the two half circles as a whole circle, so \\(17\\) circles were multiplied by \\(10\\).",
        "misconceptionId": "G4-KEY:d21-C"
      },
      {
        "text": "\\(160\\) stickers",
        "correct": true,
        "feedback": "Correct. The rows stand for \\(45\\), \\(30\\), \\(25\\) and \\(60\\) stickers, and \\(45 + 30 + 25 + 60 = 160\\) stickers."
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:d21-A",
        "description": "Chose \\(16\\) stickers",
        "rootCause": "Pictogram Key Not Used — Added up the symbols of the four rows, with two half circles making one whole, and never used the key.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d21-B",
        "description": "Chose \\(150\\) stickers",
        "rootCause": "Pictogram Key Not Used — Left out both half circles, so only \\(15\\) whole circles were multiplied by \\(10\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:d21-C",
        "description": "Chose \\(170\\) stickers",
        "rootCause": "Pictogram Key Not Used — Counted each of the two half circles as a whole circle, so \\(17\\) circles were multiplied by \\(10\\).",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "Zoya notes how many minutes late the school bus was on five days: Monday \\(5\\), Tuesday \\(0\\), Wednesday \\(10\\), Thursday \\(5\\) and Friday \\(5\\). Which conclusion goes too far for these data?",
    "options": [
      {
        "text": "The mode is \\(5\\) minutes late",
        "correct": false,
        "feedback": "Chose \"The mode is \\(5\\) minutes late\". Counted only Monday and Thursday as \\(5\\) minutes and missed Friday. The value \\(5\\) appears three times, so the data do show that the mode is \\(5\\) minutes.",
        "misconceptionId": "G4-INCOMPLETE:d22-A"
      },
      {
        "text": "The bus was on time on Tuesday",
        "correct": false,
        "feedback": "Chose \"The bus was on time on Tuesday\". Read \\(0\\) minutes late as a missing value instead of an on time bus. A bus that is \\(0\\) minutes late is on time, so the data show it.",
        "misconceptionId": "G4-WRONGOP:d22-B"
      },
      {
        "text": "The bus will be \\(5\\) minutes late on every school day next year",
        "correct": true,
        "feedback": "Correct. The table covers only five days, so it cannot show what the bus will do on every school day next year."
      },
      {
        "text": "The bus was latest on Wednesday",
        "correct": false,
        "feedback": "Chose \"The bus was latest on Wednesday\". Read \\(10\\) minutes as less late than \\(5\\) minutes. Ten is more than \\(5\\), so Wednesday was the latest and the data do show it.",
        "misconceptionId": "G4-OTHER:d22-D"
      }
    ],
    "backward": "Tables and simple charts, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d22-A",
        "description": "Chose The mode is \\(5\\) minutes late",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Counted only Monday and Thursday as \\(5\\) minutes and missed Friday.",
        "remediation": "The value \\(5\\) appears three times, so the data do show that the mode is \\(5\\) minutes."
      },
      {
        "misconceptionId": "G4-WRONGOP:d22-B",
        "description": "Chose The bus was on time on Tuesday",
        "rootCause": "Wrong Operation Substituted — Read \\(0\\) minutes late as a missing value instead of an on time bus.",
        "remediation": "A bus that is \\(0\\) minutes late is on time, so the data show it."
      },
      {
        "misconceptionId": "G4-OTHER:d22-D",
        "description": "Chose The bus was latest on Wednesday",
        "rootCause": "Not Yet Grouped (Grade 4) — Read \\(10\\) minutes as less late than \\(5\\) minutes.",
        "remediation": "Ten is more than \\(5\\), so Wednesday was the latest and the data do show it."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the books borrowed from a library on three days. How many books were borrowed on the three days in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 302 236\" width=\"302\" height=\"236\" role=\"img\" aria-label=\"A vertical bar chart titled “Books borrowed”, showing books for Monday, Tuesday and Wednesday; one square is 20 books and the axis is numbered every 20 from 0 to 140; the bars for Monday, Tuesday and Wednesday are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A vertical bar chart titled “Books borrowed”, showing books for Monday, Tuesday and Wednesday; one square is 20 books and the axis is numbered every 20 from 0 to 140; the bars for Monday, Tuesday and Wednesday are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"302\" height=\"236\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"150.6\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Books borrowed</text>\n<line class=\"grid\" x1=\"44.32\" y1=\"204\" x2=\"287.2\" y2=\"204\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"184\" x2=\"287.2\" y2=\"184\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"164\" x2=\"287.2\" y2=\"164\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"144\" x2=\"287.2\" y2=\"144\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"124\" x2=\"287.2\" y2=\"124\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"104\" x2=\"287.2\" y2=\"104\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"84\" x2=\"287.2\" y2=\"84\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"44.32\" y1=\"64\" x2=\"287.2\" y2=\"64\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"axis-name\" x=\"14\" y=\"52\" font-size=\"12\" text-anchor=\"start\" font-style=\"italic\" fill=\"#1f2937\">books</text>\n<text class=\"tick\" x=\"38.32\" y=\"208\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"38.32\" y=\"188\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"38.32\" y=\"168\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"38.32\" y=\"148\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"38.32\" y=\"128\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">80</text>\n<text class=\"tick\" x=\"38.32\" y=\"108\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">100</text>\n<text class=\"tick\" x=\"38.32\" y=\"88\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">120</text>\n<text class=\"tick\" x=\"38.32\" y=\"68\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">140</text>\n<text class=\"cat-label\" x=\"84.8\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Monday\" fill=\"#1f2937\">Monday</text>\n<text class=\"cat-label\" x=\"165.76\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Tuesday\" fill=\"#1f2937\">Tuesday</text>\n<text class=\"cat-label\" x=\"246.72\" y=\"220\" font-size=\"12\" text-anchor=\"middle\" data-cat=\"Wednesday\" fill=\"#1f2937\">Wednesday</text>\n<rect class=\"bar\" data-cat=\"Monday\" x=\"68.8\" y=\"134\" width=\"32\" height=\"70\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Tuesday\" x=\"149.76\" y=\"84\" width=\"32\" height=\"120\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Wednesday\" x=\"230.72\" y=\"154\" width=\"32\" height=\"50\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"44.32\" y1=\"204\" x2=\"287.2\" y2=\"204\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"44.32\" y1=\"204\" x2=\"44.32\" y2=\"64\" stroke=\"#111827\" stroke-width=\"2\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(240\\) books",
        "correct": true,
        "feedback": "Correct. Monday ends half way between \\(60\\) and \\(80\\), which is \\(70\\); Tuesday is \\(120\\); Wednesday ends half way between \\(40\\) and \\(60\\), which is \\(50\\); \\(70 + 120 + 50 = 240\\) books."
      },
      {
        "text": "\\(12\\) books",
        "correct": false,
        "feedback": "Chose \\(12\\) books. Added the squares of the three bars, \\(3\\) and a half, \\(6\\) and \\(2\\) and a half, and forgot that one square is \\(20\\) books.",
        "misconceptionId": "G4-BARHEIGHT:d23-B"
      },
      {
        "text": "\\(220\\) books",
        "correct": false,
        "feedback": "Chose \\(220\\) books. Read both bars that end half way between two lines as the lower line, \\(60\\) and \\(40\\), and added \\(60 + 120 + 40\\).",
        "misconceptionId": "G4-BARHEIGHT:d23-C"
      },
      {
        "text": "\\(260\\) books",
        "correct": false,
        "feedback": "Chose \\(260\\) books. Read both bars that end half way between two lines as the higher line, \\(80\\) and \\(60\\), and added \\(80 + 120 + 60\\).",
        "misconceptionId": "G4-BARHEIGHT:d23-D"
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:d23-B",
        "description": "Chose \\(12\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the squares of the three bars, \\(3\\) and a half, \\(6\\) and \\(2\\) and a half, and forgot that one square is \\(20\\) books.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d23-C",
        "description": "Chose \\(220\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read both bars that end half way between two lines as the lower line, \\(60\\) and \\(40\\), and added \\(60 + 120 + 40\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:d23-D",
        "description": "Chose \\(260\\) books",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Read both bars that end half way between two lines as the higher line, \\(80\\) and \\(60\\), and added \\(80 + 120 + 60\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A spinner is split into equal parts and has \\(4\\) red parts, \\(3\\) blue parts and \\(3\\) green parts. Zoya wants the pointer stopping on green to be impossible. What should she do?",
    "options": [
      {
        "text": "Take away \\(1\\) of the green parts",
        "correct": false,
        "feedback": "Chose to take away \\(1\\) green part. Cut the green parts from \\(3\\) to \\(2\\) and thought a smaller number of them is the same as none. Two green parts are still on the spinner, so the pointer can stop on green.",
        "misconceptionId": "G4-COMPARE:d24-A"
      },
      {
        "text": "Change all \\(3\\) green parts to another colour",
        "correct": true,
        "feedback": "Correct. With all \\(3\\) green parts changed to another colour there is no green part left, so the pointer can never stop on green and the event is impossible."
      },
      {
        "text": "Change every red part to green",
        "correct": false,
        "feedback": "Chose to change every red part to green. Changed in the wrong direction, so green gets \\(7\\) parts instead of none. That makes green the most likely colour and is far from impossible.",
        "misconceptionId": "G4-WRONGOP:d24-C"
      },
      {
        "text": "Add \\(3\\) more green parts",
        "correct": false,
        "feedback": "Chose to add \\(3\\) more green parts. Gave green more parts, which makes a green stop more likely. Impossible needs no green part at all.",
        "misconceptionId": "G4-CHANCE:d24-D"
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COMPARE:d24-A",
        "description": "Chose Take away \\(1\\) of the green parts",
        "rootCause": "Values Not Actually Compared — Cut the green parts from \\(3\\) to \\(2\\) and thought a smaller number of them is the same as none.",
        "remediation": "Two green parts are still on the spinner, so the pointer can stop on green."
      },
      {
        "misconceptionId": "G4-WRONGOP:d24-C",
        "description": "Chose Change every red part to green",
        "rootCause": "Wrong Operation Substituted — Changed in the wrong direction, so green gets \\(7\\) parts instead of none.",
        "remediation": "That makes green the most likely colour and is far from impossible."
      },
      {
        "misconceptionId": "G4-CHANCE:d24-D",
        "description": "Chose Add \\(3\\) more green parts",
        "rootCause": "Chance Judged Without Checking Every Outcome — Gave green more parts, which makes a green stop more likely.",
        "remediation": "Impossible needs no green part at all."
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
    "question": "Zoya records the favourite fruit of the \\(45\\) children of her class as a table in words: mango \\(25\\), banana \\(9\\), apple \\(7\\) and guava \\(4\\). How many more children chose mango than banana and apple together?",
    "options": [
      {
        "text": "\\(5\\) more children",
        "correct": false,
        "feedback": "Chose \\(5\\) more children. Added banana, apple and guava, \\(9 + 7 + 4 = 20\\), and subtracted that from \\(25\\), although guava was not part of the question.",
        "misconceptionId": "G4-OTHER:r1-A"
      },
      {
        "text": "\\(9\\) more children",
        "correct": true,
        "feedback": "Correct. Banana and apple together are \\(9 + 7 = 16\\), and \\(25 − 16 = 9\\) more children."
      },
      {
        "text": "\\(16\\) more children",
        "correct": false,
        "feedback": "Chose \\(16\\) more children. Added banana and apple and gave that sum as the answer, so the subtraction from the mango count was not made.",
        "misconceptionId": "G4-OTHER:r1-C"
      },
      {
        "text": "\\(23\\) more children",
        "correct": false,
        "feedback": "Chose \\(23\\) more children. Subtracted the banana count from \\(25\\) and then added the apple count, \\(25 − 9 + 7\\), instead of subtracting both.",
        "misconceptionId": "G4-OPSWAP:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many more one category has than two other categories together.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r1-A",
        "description": "Chose \\(5\\) more children",
        "rootCause": "Not Yet Grouped (Grade 4) — Added banana, apple and guava, \\(9 + 7 + 4 = 20\\), and subtracted that from \\(25\\), although guava was not part of the question.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OTHER:r1-C",
        "description": "Chose \\(16\\) more children",
        "rootCause": "Not Yet Grouped (Grade 4) — Added banana and apple and gave that sum as the answer, so the subtraction from the mango count was not made.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-OPSWAP:r1-D",
        "description": "Chose \\(23\\) more children",
        "rootCause": "Wrong Operation Substituted — Subtracted the banana count from \\(25\\) and then added the apple count, \\(25 − 9 + 7\\), instead of subtracting both.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the temperature in a coastal town every two hours after noon. How many degrees did the temperature fall between \\(4\\) hours and \\(8\\) hours after noon?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 354 372\" width=\"354\" height=\"372\" role=\"img\" aria-label=\"A coastal town graph drawn on a coordinate grid with t from 0 to 8 and T from 0 to 50; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 15), (2, 30), (4, 45), (6, 40), the point at t = 8; the T value at t = 8 is to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coastal town graph drawn on a coordinate grid with t from 0 to 8 and T from 0 to 50; one square across is 1 hour and one square up is 5 degrees; a graph is drawn in straight sections through (0, 15), (2, 30), (4, 45), (6, 40), the point at t = 8; the T value at t = 8 is to be read from the graph.</title>\n<text class=\"caption\" x=\"177.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">coastal town graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"338\" x2=\"258\" y2=\"338\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"310\" x2=\"258\" y2=\"310\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"282\" x2=\"258\" y2=\"282\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"254\" x2=\"258\" y2=\"254\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"226\" x2=\"258\" y2=\"226\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"258\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"258\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"258\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"258\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"258\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"338\" x2=\"270\" y2=\"338\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,338 267,333 267,343\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"348\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"358\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">t (hour)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">T (degrees)</text>\n<text class=\"xt\" x=\"62\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"353\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"314\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"286\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"258\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">15</text>\n<text class=\"yt\" x=\"29\" y=\"230\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"202\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">25</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">30</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">35</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">45</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">50</text>\n<text class=\"origin\" x=\"29\" y=\"353\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,254 90,170 146,86 202,114 258,198\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"254\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"86\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"114\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"198\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(5\\) degrees",
        "correct": false,
        "feedback": "Chose \\(5\\) degrees. Ended the fall at the corner for \\(6\\) hours instead of \\(8\\) hours, so took \\(45 − 40 = 5\\) and left out the last two hours of falling.",
        "misconceptionId": "G4-LINEGRAPH:r2-A"
      },
      {
        "text": "\\(25\\) degrees",
        "correct": false,
        "feedback": "Chose \\(25\\) degrees. Gave the temperature at \\(8\\) hours and did not take it away from the temperature at \\(4\\) hours. The fall is \\(45 − 25 = 20\\) degrees.",
        "misconceptionId": "G4-STOPPED:r2-B"
      },
      {
        "text": "\\(30\\) degrees",
        "correct": false,
        "feedback": "Chose \\(30\\) degrees. Ended the fall at the corner for \\(0\\) hours, which is \\(15\\) degrees, and took \\(45 − 15 = 30\\). That goes back to the start of the line and not forward to \\(8\\) hours.",
        "misconceptionId": "G4-LINEGRAPH:r2-C"
      },
      {
        "text": "\\(20\\) degrees",
        "correct": true,
        "feedback": "Correct. At \\(4\\) hours the temperature was \\(45\\) degrees and at \\(8\\) hours it was \\(25\\) degrees, so \\(45 − 25 = 20\\) degrees."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how much water was used between two days from two readings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-LINEGRAPH:r2-A",
        "description": "Chose \\(5\\) degrees",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Ended the fall at the corner for \\(6\\) hours instead of \\(8\\) hours, so took \\(45 − 40 = 5\\) and left out the last two hours of falling.",
        "remediation": "Read each corner across to the side axis; a level part means no change, a rising part an increase."
      },
      {
        "misconceptionId": "G4-STOPPED:r2-B",
        "description": "Chose \\(25\\) degrees",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Gave the temperature at \\(8\\) hours and did not take it away from the temperature at \\(4\\) hours.",
        "remediation": "The fall is \\(45 − 25 = 20\\) degrees."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r2-C",
        "description": "Chose \\(30\\) degrees",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Ended the fall at the corner for \\(0\\) hours, which is \\(15\\) degrees, and took \\(45 − 15 = 30\\).",
        "remediation": "That goes back to the start of the line and not forward to \\(8\\) hours."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "A classroom library keeps its books on four shelves, and the pictogram shown gives the books on each shelf. How many more books are on the Story shelf than on the Nature shelf?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 355 240\" width=\"355\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Books on four shelves”, with rows for Story, Maths, Craft and Nature; key: one square stands for 10 books; Maths 6 squares (60 books), Craft 7 squares (70 books); the rows for Story and Nature show their squares, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Books on four shelves”, with rows for Story, Maths, Craft and Nature; key: one square stands for 10 books; Maths 6 squares (60 books), Craft 7 squares (70 books); the rows for Story and Nature show their squares, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"355\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"177.18\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Books on four shelves</text>\n<text class=\"cat-label\" x=\"62.36\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Story\" fill=\"#1f2937\">Story</text>\n<rect class=\"sym\" data-cat=\"Story\" x=\"76.36\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"106.36\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"136.36\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"166.36\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"196.36\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"226.36\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"256.36\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Story\" x=\"286.36\" y=\"50\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym-half\" data-cat=\"Story\" x=\"316.36\" y=\"50\" width=\"12\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"340.36\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Maths\" fill=\"#1f2937\">Maths</text>\n<rect class=\"sym\" data-cat=\"Maths\" x=\"76.36\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Maths\" x=\"106.36\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Maths\" x=\"136.36\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Maths\" x=\"166.36\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Maths\" x=\"196.36\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Maths\" x=\"226.36\" y=\"86\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"340.36\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Craft\" fill=\"#1f2937\">Craft</text>\n<rect class=\"sym\" data-cat=\"Craft\" x=\"76.36\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Craft\" x=\"106.36\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Craft\" x=\"136.36\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Craft\" x=\"166.36\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Craft\" x=\"196.36\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Craft\" x=\"226.36\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Craft\" x=\"256.36\" y=\"122\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"340.36\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Nature\" fill=\"#1f2937\">Nature</text>\n<rect class=\"sym\" data-cat=\"Nature\" x=\"76.36\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Nature\" x=\"106.36\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Nature\" x=\"136.36\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Nature\" x=\"166.36\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<rect class=\"sym\" data-cat=\"Nature\" x=\"196.36\" y=\"158\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"340.36\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<rect class=\"key-sym\" x=\"14\" y=\"200\" width=\"24\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 books</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(25\\) books",
        "correct": false,
        "feedback": "Chose \\(25\\) books. Took the Maths shelf, \\(60\\) books, away from the Story shelf instead of the Nature shelf, so \\(85 − 60\\) was worked out.",
        "misconceptionId": "G4-WRONGOP:r3-A"
      },
      {
        "text": "\\(30\\) books",
        "correct": false,
        "feedback": "Chose \\(30\\) books. Left out the half square in the Story row, so the row was given \\(80\\) books and \\(80 − 50\\) was worked out.",
        "misconceptionId": "G4-KEY:r3-B"
      },
      {
        "text": "\\(35\\) books",
        "correct": true,
        "feedback": "Correct. The Story shelf has \\(8\\) squares and a half square, \\(85\\) books; the Nature shelf has \\(5\\) squares, \\(50\\) books; \\(85 − 50 = 35\\) books."
      },
      {
        "text": "\\(4\\) books",
        "correct": false,
        "feedback": "Chose \\(4\\) books. Counted the half square as a whole square, giving \\(9\\) squares, and took \\(5\\) squares away from them without using the key.",
        "misconceptionId": "G4-KEY:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many more one pictogram row has than another when one row ends in a half symbol.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-WRONGOP:r3-A",
        "description": "Chose \\(25\\) books",
        "rootCause": "Wrong Operation Substituted — Took the Maths shelf, \\(60\\) books, away from the Story shelf instead of the Nature shelf, so \\(85 − 60\\) was worked out.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-KEY:r3-B",
        "description": "Chose \\(30\\) books",
        "rootCause": "Pictogram Key Not Used — Left out the half square in the Story row, so the row was given \\(80\\) books and \\(80 − 50\\) was worked out.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-KEY:r3-D",
        "description": "Chose \\(4\\) books",
        "rootCause": "Pictogram Key Not Used — Counted the half square as a whole square, giving \\(9\\) squares, and took \\(5\\) squares away from them without using the key.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "The pictogram shown gives the favourite fruit of the children in a class. Which fruit is the mode, and how many children chose it?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 295 240\" width=\"295\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Favourite fruit”, with rows for Mango, Guava, Banana and Papaya; key: one circle stands for 10 children; Mango 4 circles (40 children), Guava 3 circles (30 children), Banana 5 and a half circles (55 children); the row for Papaya shows its circles, for its value to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Favourite fruit”, with rows for Mango, Guava, Banana and Papaya; key: one circle stands for 10 children; Mango 4 circles (40 children), Guava 3 circles (30 children), Banana 5 and a half circles (55 children); the row for Papaya shows its circles, for its value to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"295\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"147.18\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Favourite fruit</text>\n<text class=\"cat-label\" x=\"62.36\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Mango\" fill=\"#1f2937\">Mango</text>\n<circle class=\"sym\" data-cat=\"Mango\" cx=\"88.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Mango\" cx=\"118.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Mango\" cx=\"148.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Mango\" cx=\"178.36\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"80\" x2=\"280.36\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Guava\" fill=\"#1f2937\">Guava</text>\n<circle class=\"sym\" data-cat=\"Guava\" cx=\"88.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Guava\" cx=\"118.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Guava\" cx=\"148.36\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"116\" x2=\"280.36\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Banana\" fill=\"#1f2937\">Banana</text>\n<circle class=\"sym\" data-cat=\"Banana\" cx=\"88.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Banana\" cx=\"118.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Banana\" cx=\"148.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Banana\" cx=\"178.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Banana\" cx=\"208.36\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Banana\" d=\"M 238.36 122 A 12 12 0 0 0 238.36 146 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"152\" x2=\"280.36\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"62.36\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Papaya\" fill=\"#1f2937\">Papaya</text>\n<circle class=\"sym\" data-cat=\"Papaya\" cx=\"88.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Papaya\" cx=\"118.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Papaya\" cx=\"148.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Papaya\" cx=\"178.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Papaya\" cx=\"208.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Papaya\" cx=\"238.36\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Papaya\" d=\"M 268.36 158 A 12 12 0 0 0 268.36 182 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"14\" y1=\"188\" x2=\"280.36\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"26\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"46\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 10 children</text>\n</svg></div>",
    "options": [
      {
        "text": "The mode is papaya, with \\(65\\) children",
        "correct": true,
        "feedback": "Correct. The papaya row is the longest, with \\(6\\) whole symbols and a half symbol, so \\(6 × 10 = 60\\) and half of \\(10\\) is \\(5\\), which gives \\(65\\) children."
      },
      {
        "text": "The mode is papaya, with \\(6\\) children",
        "correct": false,
        "feedback": "Chose \"The mode is papaya, with \\(6\\) children\". Counted the \\(6\\) whole symbols in the papaya row and forgot that each symbol stands for \\(10\\) children. The half symbol is a further \\(5\\).",
        "misconceptionId": "G4-MODE:r4-B"
      },
      {
        "text": "The mode is mango, with \\(40\\) children",
        "correct": false,
        "feedback": "Chose \"The mode is mango, with \\(40\\) children\". Took the first row of the pictogram as the mode instead of the row with the most symbols. The papaya row is longer than the mango row.",
        "misconceptionId": "G4-MODE:r4-C"
      },
      {
        "text": "The mode is banana, with \\(55\\) children",
        "correct": false,
        "feedback": "Chose \"The mode is banana, with \\(55\\) children\". Took the longest row whose number is written in the description and never looked at the hidden row. The papaya row has more symbols than the banana row.",
        "misconceptionId": "G4-MODE:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the mode from a chart whose longest row is hidden.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-MODE:r4-B",
        "description": "Chose The mode is papaya, with \\(6\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(6\\) children\".",
        "remediation": "Counted the \\(6\\) whole symbols in the papaya row and forgot that each symbol stands for \\(10\\) children. The half symbol is a further \\(5\\)."
      },
      {
        "misconceptionId": "G4-MODE:r4-C",
        "description": "Chose The mode is mango, with \\(40\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(40\\) children\".",
        "remediation": "Took the first row of the pictogram as the mode instead of the row with the most symbols. The papaya row is longer than the mango row."
      },
      {
        "misconceptionId": "G4-MODE:r4-D",
        "description": "Chose The mode is banana, with \\(55\\) children",
        "rootCause": "Mode Confused With the Largest Value or a Majority — With \\(55\\) children\".",
        "remediation": "Took the longest row whose number is written in the description and never looked at the hidden row. The papaya row has more symbols than the banana row."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the runs scored by four batters in a match. How many more runs did Arjun score than Dev?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 365 246\" width=\"365\" height=\"246\" role=\"img\" aria-label=\"A horizontal bar chart titled “Runs by batters”, showing runs for Arjun, Dev, Meera and Kabir; one square is 10 runs and the axis is numbered every 10 from 0 to 100; values: Meera 70, Kabir 50; the bars for Arjun and Dev are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Runs by batters”, showing runs for Arjun, Dev, Meera and Kabir; one square is 10 runs and the axis is numbered every 10 from 0 to 100; values: Meera 70, Kabir 50; the bars for Arjun and Dev are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"365\" height=\"246\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"182.18\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs by batters</text>\n<line class=\"grid\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"87.2\" y1=\"44\" x2=\"87.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"115.2\" y1=\"44\" x2=\"115.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"143.2\" y1=\"44\" x2=\"143.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"171.2\" y1=\"44\" x2=\"171.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"199.2\" y1=\"44\" x2=\"199.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"227.2\" y1=\"44\" x2=\"227.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"255.2\" y1=\"44\" x2=\"255.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"283.2\" y1=\"44\" x2=\"283.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"311.2\" y1=\"44\" x2=\"311.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"339.2\" y1=\"44\" x2=\"339.2\" y2=\"196\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"59.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"87.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"115.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"143.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"171.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"199.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"227.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"tick\" x=\"255.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">70</text>\n<text class=\"tick\" x=\"283.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">80</text>\n<text class=\"tick\" x=\"311.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">90</text>\n<text class=\"tick\" x=\"339.2\" y=\"212\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">100</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Arjun\" fill=\"#1f2937\">Arjun</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Dev\" fill=\"#1f2937\">Dev</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Meera\" fill=\"#1f2937\">Meera</text>\n<text class=\"cat-label\" x=\"51.2\" y=\"181\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Kabir\" fill=\"#1f2937\">Kabir</text>\n<rect class=\"bar\" data-cat=\"Arjun\" x=\"59.2\" y=\"51\" width=\"238\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Dev\" x=\"59.2\" y=\"89\" width=\"126\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Meera\" x=\"59.2\" y=\"127\" width=\"196\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Kabir\" x=\"59.2\" y=\"165\" width=\"140\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"59.2\" y1=\"44\" x2=\"59.2\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"59.2\" y1=\"196\" x2=\"339.2\" y2=\"196\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"199.2\" y=\"230\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">runs</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(4\\) runs",
        "correct": false,
        "feedback": "Chose \\(4\\) runs. Took the \\(4\\) and a half squares of the Dev bar from the \\(8\\) and a half squares of the Arjun bar and forgot that one square is \\(10\\) runs.",
        "misconceptionId": "G4-KEY:r5-A"
      },
      {
        "text": "\\(40\\) runs",
        "correct": true,
        "feedback": "Correct. Arjun ends half way between \\(80\\) and \\(90\\), which is \\(85\\); Dev ends half way between \\(40\\) and \\(50\\), which is \\(45\\); \\(85 − 45 = 40\\) runs."
      },
      {
        "text": "\\(130\\) runs",
        "correct": false,
        "feedback": "Chose \\(130\\) runs. Added the runs of the Arjun bar and the Dev bar instead of finding how much more one bar has than the other.",
        "misconceptionId": "G4-BARHEIGHT:r5-C"
      },
      {
        "text": "\\(35\\) runs",
        "correct": false,
        "feedback": "Chose \\(35\\) runs. Used the Kabir bar of \\(50\\) runs in place of the Dev bar and worked out \\(85 − 50\\).",
        "misconceptionId": "G4-BARHEIGHT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how many more one bar has than another when the bars end half way between two lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-KEY:r5-A",
        "description": "Chose \\(4\\) runs",
        "rootCause": "Pictogram Key Not Used — Took the \\(4\\) and a half squares of the Dev bar from the \\(8\\) and a half squares of the Arjun bar and forgot that one square is \\(10\\) runs.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r5-C",
        "description": "Chose \\(130\\) runs",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the runs of the Arjun bar and the Dev bar instead of finding how much more one bar has than the other.",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r5-D",
        "description": "Chose \\(35\\) runs",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Used the Kabir bar of \\(50\\) runs in place of the Dev bar and worked out \\(85 − 50\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A bag holds \\(3\\) blue marbles, no green marbles and \\(12\\) red marbles. Tara takes out one marble without looking. Which list puts these picks in order from the least likely to the most likely?",
    "options": [
      {
        "text": "A green marble, then a blue marble, then a red marble",
        "correct": true,
        "feedback": "Correct. There is no green marble, so a green pick is impossible, \\(3\\) blue marbles make a blue pick unlikely and \\(12\\) red marbles make a red pick likely, so the order is green, blue, red."
      },
      {
        "text": "A red marble, then a blue marble, then a green marble",
        "correct": false,
        "feedback": "Chose a red marble first. Listed the picks from the most likely to the least likely, so the order is upside down. The least likely pick has to come first.",
        "misconceptionId": "G4-CHANCE:r6-B"
      },
      {
        "text": "A green marble, then a red marble, then a blue marble",
        "correct": false,
        "feedback": "Chose green, then red, then blue. Compared \\(3\\) with \\(12\\) by looking at the first digit only, so \\(3\\) looked bigger than the \\(1\\) of \\(12\\) and blue was put last. Twelve marbles are far more than \\(3\\) marbles.",
        "misconceptionId": "G4-INCOMPLETE:r6-C"
      },
      {
        "text": "A blue marble, then a green marble, then a red marble",
        "correct": false,
        "feedback": "Chose blue, then green, then red. Wrote the colours in the same order as the stem names them, blue, green and red. The order of the words in the stem says nothing about how likely each pick is.",
        "misconceptionId": "G4-CHANCE:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for ordering three events from the least likely to the most likely.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-CHANCE:r6-B",
        "description": "Chose A red marble, then a blue marble, then a green marble",
        "rootCause": "Chance Judged Without Checking Every Outcome — Listed the picks from the most likely to the least likely, so the order is upside down.",
        "remediation": "The least likely pick has to come first."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r6-C",
        "description": "Chose A green marble, then a red marble, then a blue marble",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Then red, then blue.",
        "remediation": "Compared \\(3\\) with \\(12\\) by looking at the first digit only, so \\(3\\) looked bigger than the \\(1\\) of \\(12\\) and blue was put last. Twelve marbles are far more than \\(3\\) marbles."
      },
      {
        "misconceptionId": "G4-CHANCE:r6-D",
        "description": "Chose A blue marble, then a green marble, then a red marble",
        "rootCause": "Chance Judged Without Checking Every Outcome — Then green, then red.",
        "remediation": "Wrote the colours in the same order as the stem names them, blue, green and red. The order of the words in the stem says nothing about how likely each pick is."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Collecting and organising data",
    "question": "Vihaan counts the vehicles that pass the school gate in a morning and writes a table in words: cars \\(15\\), buses \\(6\\), autos \\(13\\), bikes \\(11\\) and trucks \\(7\\). How many vehicles passed the gate in all?",
    "options": [
      {
        "text": "\\(46\\) vehicles",
        "correct": false,
        "feedback": "Chose \\(46\\) vehicles. Added cars, autos, bikes and trucks, so the \\(6\\) buses in the second row were left out of the total.",
        "misconceptionId": "G4-INCOMPLETE:r7-A"
      },
      {
        "text": "\\(59\\) vehicles",
        "correct": false,
        "feedback": "Chose \\(59\\) vehicles. Added the trucks row twice, so \\(45 + 7 + 7\\) gave \\(59\\) and the total was \\(7\\) too big.",
        "misconceptionId": "G4-DOUBLE:r7-B"
      },
      {
        "text": "\\(75\\) vehicles",
        "correct": false,
        "feedback": "Chose \\(75\\) vehicles. Took the biggest count \\(15\\) for each of the five rows and multiplied, so \\(5 × 15\\) replaced the real counts.",
        "misconceptionId": "G4-OTHER:r7-C"
      },
      {
        "text": "\\(52\\) vehicles",
        "correct": true,
        "feedback": "Correct. Add the five frequencies: \\(15 + 6 = 21\\), \\(21 + 13 = 34\\), \\(34 + 11 = 45\\), and \\(45 + 7 = 52\\) vehicles."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding the frequencies of a five-category table to find the total.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r7-A",
        "description": "Chose \\(46\\) vehicles",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Added cars, autos, bikes and trucks, so the \\(6\\) buses in the second row were left out of the total.",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-DOUBLE:r7-B",
        "description": "Chose \\(59\\) vehicles",
        "rootCause": "Number Counted Twice or Left Out — Added the trucks row twice, so \\(45 + 7 + 7\\) gave \\(59\\) and the total was \\(7\\) too big.",
        "remediation": "Tick each number as you use it, so every number is used exactly once."
      },
      {
        "misconceptionId": "G4-OTHER:r7-C",
        "description": "Chose \\(75\\) vehicles",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the biggest count \\(15\\) for each of the five rows and multiplied, so \\(5 × 15\\) replaced the real counts.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Line graphs",
    "question": "The line graph shown gives the money in Diya's savings box at the end of every second month. How many more rupees were in the box at the end of month \\(8\\) than at the end of month \\(2\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 364 232\" width=\"364\" height=\"232\" role=\"img\" aria-label=\"A money box graph drawn on a coordinate grid with m from 0 to 8 and R from 0 to 100; one square across is 1 month and one square up is 20 rupees; a graph is drawn in straight sections through (0, 40), the point at m = 2, (4, 60), (6, 60), the point at m = 8; the R values at m = 2 and 8 are to be read from the graph.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A money box graph drawn on a coordinate grid with m from 0 to 8 and R from 0 to 100; one square across is 1 month and one square up is 20 rupees; a graph is drawn in straight sections through (0, 40), the point at m = 2, (4, 60), (6, 60), the point at m = 8; the R values at m = 2 and 8 are to be read from the graph.</title>\n<text class=\"caption\" x=\"182.0\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-style=\"italic\" fill=\"#6b7280\">money box graph</text>\n<line class=\"gx\" x1=\"34\" y1=\"58\" x2=\"34\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"58\" x2=\"62\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"58\" x2=\"90\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"58\" x2=\"118\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"58\" x2=\"146\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"58\" x2=\"174\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"58\" x2=\"202\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"58\" x2=\"230\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"58\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"198\" x2=\"258\" y2=\"198\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"170\" x2=\"258\" y2=\"170\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"142\" x2=\"258\" y2=\"142\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"114\" x2=\"258\" y2=\"114\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"86\" x2=\"258\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"58\" x2=\"258\" y2=\"58\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"198\" x2=\"270\" y2=\"198\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,198 267,193 267,203\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"208\" x2=\"34\" y2=\"46\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,40 29,49 39,49\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"218\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">m (month)</text>\n<text class=\"axis-name\" x=\"44\" y=\"46\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">R (rupees)</text>\n<text class=\"xt\" x=\"62\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"174\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">20</text>\n<text class=\"yt\" x=\"29\" y=\"146\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">40</text>\n<text class=\"yt\" x=\"29\" y=\"118\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">60</text>\n<text class=\"yt\" x=\"29\" y=\"90\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">80</text>\n<text class=\"yt\" x=\"29\" y=\"62\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">100</text>\n<text class=\"origin\" x=\"29\" y=\"213\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<polyline class=\"graph\" points=\"34,142 90,170 146,114 202,114 258,58\" fill=\"none\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<circle class=\"gvert\" cx=\"34\" cy=\"142\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"90\" cy=\"170\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"146\" cy=\"114\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"202\" cy=\"114\" r=\"3\" fill=\"#1f4fa3\"/>\n<circle class=\"gvert\" cx=\"258\" cy=\"58\" r=\"3\" fill=\"#1f4fa3\"/>\n</svg></div>",
    "options": [
      {
        "text": "₹ \\(4\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(4\\). Counted \\(5\\) squares at month \\(8\\) and \\(1\\) square at month \\(2\\) and took \\(5 − 1 = 4\\), forgetting that one square up is ₹ \\(20\\). Four squares of ₹ \\(20\\) each are ₹ \\(80\\).",
        "misconceptionId": "G4-BARHEIGHT:r8-A"
      },
      {
        "text": "₹ \\(40\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(40\\). Ended at the corner for month \\(6\\) instead of month \\(8\\), so took \\(60 − 20 = 40\\) and left out the last two months.",
        "misconceptionId": "G4-LINEGRAPH:r8-B"
      },
      {
        "text": "₹ \\(80\\)",
        "correct": true,
        "feedback": "Correct. At month \\(2\\) there was ₹ \\(20\\) and at month \\(8\\) there was ₹ \\(100\\), so \\(100 − 20\\) = ₹ \\(80\\)."
      },
      {
        "text": "₹ \\(100\\)",
        "correct": false,
        "feedback": "Chose ₹ \\(100\\). Gave the money at the end of month \\(8\\) and did not take away the ₹ \\(20\\) from month \\(2\\). The extra money is \\(100 − 20\\) = ₹ \\(80\\).",
        "misconceptionId": "G4-STOPPED:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding how much a plant grew between two weeks from two readings.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:r8-A",
        "description": "Chose ₹ \\(4\\)",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Counted \\(5\\) squares at month \\(8\\) and \\(1\\) square at month \\(2\\) and took \\(5 − 1 = 4\\), forgetting that one square up is ₹ \\(20\\).",
        "remediation": "Four squares of ₹ \\(20\\) each are ₹ \\(80\\)."
      },
      {
        "misconceptionId": "G4-LINEGRAPH:r8-B",
        "description": "Chose ₹ \\(40\\)",
        "rootCause": "Line Graph Read Wrongly (Level Parts and Corners) — Ended at the corner for month \\(6\\) instead of month \\(8\\), so took \\(60 − 20 = 40\\) and left out the last two months.",
        "remediation": "Read each corner across to the side axis; a level part means no change, a rising part an increase."
      },
      {
        "misconceptionId": "G4-STOPPED:r8-D",
        "description": "Chose ₹ \\(100\\)",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Gave the money at the end of month \\(8\\) and did not take away the ₹ \\(20\\) from month \\(2\\).",
        "remediation": "The extra money is \\(100 − 20\\) = ₹ \\(80\\)."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Pictograms",
    "question": "Four batters played in a cricket match, and the pictogram shown gives the runs each batter scored. How many runs did the four batters score in all?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 288 240\" width=\"288\" height=\"240\" role=\"img\" aria-label=\"A pictogram titled “Runs scored by four batters”, with rows for Dev, Rohan, Kabir and Diya; key: one circle stands for 20 runs; Rohan 2 circles (40 runs), Diya 2 circles (40 runs); the rows for Dev and Kabir show their circles, for their values to be read with the key.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A pictogram titled “Runs scored by four batters”, with rows for Dev, Rohan, Kabir and Diya; key: one circle stands for 20 runs; Rohan 2 circles (40 runs), Diya 2 circles (40 runs); the rows for Dev and Kabir show their circles, for their values to be read with the key.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"288\" height=\"240\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"143.55\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Runs scored by four batters</text>\n<text class=\"cat-label\" x=\"84.7\" y=\"66.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Dev\" fill=\"#1f2937\">Dev</text>\n<circle class=\"sym\" data-cat=\"Dev\" cx=\"110.7\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Dev\" cx=\"140.7\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Dev\" cx=\"170.7\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Dev\" cx=\"200.7\" cy=\"62\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Dev\" d=\"M 230.7 50 A 12 12 0 0 0 230.7 74 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"44.4\" y1=\"80\" x2=\"242.7\" y2=\"80\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"84.7\" y=\"102.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Rohan\" fill=\"#1f2937\">Rohan</text>\n<circle class=\"sym\" data-cat=\"Rohan\" cx=\"110.7\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Rohan\" cx=\"140.7\" cy=\"98\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"44.4\" y1=\"116\" x2=\"242.7\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"84.7\" y=\"138.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Kabir\" fill=\"#1f2937\">Kabir</text>\n<circle class=\"sym\" data-cat=\"Kabir\" cx=\"110.7\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabir\" cx=\"140.7\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Kabir\" cx=\"170.7\" cy=\"134\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<path class=\"sym-half\" data-cat=\"Kabir\" d=\"M 200.7 122 A 12 12 0 0 0 200.7 146 Z\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"44.4\" y1=\"152\" x2=\"242.7\" y2=\"152\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"cat-label\" x=\"84.7\" y=\"174.5\" font-size=\"13\" text-anchor=\"end\" data-cat=\"Diya\" fill=\"#1f2937\">Diya</text>\n<circle class=\"sym\" data-cat=\"Diya\" cx=\"110.7\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<circle class=\"sym\" data-cat=\"Diya\" cx=\"140.7\" cy=\"170\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<line class=\"rowline\" x1=\"44.4\" y1=\"188\" x2=\"242.7\" y2=\"188\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<circle class=\"key-sym\" cx=\"56.4\" cy=\"212\" r=\"12\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1.2\"/>\n<text class=\"key\" x=\"76.4\" y=\"216.5\" font-size=\"13\" text-anchor=\"start\" font-weight=\"bold\" fill=\"#1f2937\">= 20 runs</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(200\\) runs",
        "correct": false,
        "feedback": "Chose \\(200\\) runs. Added the first three rows, \\(90 + 40 + 70\\), and left the last row out of the total.",
        "misconceptionId": "G4-OTHER:r9-A"
      },
      {
        "text": "\\(130\\) runs",
        "correct": false,
        "feedback": "Chose \\(130\\) runs. Added only the first two rows, \\(90 + 40\\), and stopped before the other two.",
        "misconceptionId": "G4-STOPPED:r9-B"
      },
      {
        "text": "\\(260\\) runs",
        "correct": false,
        "feedback": "Chose \\(260\\) runs. Counted each of the two half circles as a whole circle, so the rows were taken as \\(100\\), \\(40\\), \\(80\\) and \\(40\\) runs.",
        "misconceptionId": "G4-KEY:r9-C"
      },
      {
        "text": "\\(240\\) runs",
        "correct": true,
        "feedback": "Correct. The rows stand for \\(90\\), \\(40\\), \\(70\\) and \\(40\\) runs, and \\(90 + 40 + 70 + 40 = 240\\) runs."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding every row of a pictogram when some rows end in a half symbol.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r9-A",
        "description": "Chose \\(200\\) runs",
        "rootCause": "Not Yet Grouped (Grade 4) — Added the first three rows, \\(90 + 40 + 70\\), and left the last row out of the total.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-STOPPED:r9-B",
        "description": "Chose \\(130\\) runs",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Added only the first two rows, \\(90 + 40\\), and stopped before the other two.",
        "remediation": "Before answering, reread what the question asks for and check that your last number is that, not a halfway result."
      },
      {
        "misconceptionId": "G4-KEY:r9-C",
        "description": "Chose \\(260\\) runs",
        "rootCause": "Pictogram Key Not Used — Counted each of the two half circles as a whole circle, so the rows were taken as \\(100\\), \\(40\\), \\(80\\) and \\(40\\) runs.",
        "remediation": "Multiply the number of symbols by what one symbol stands for in the key; a half symbol is half of that."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "The mode and conclusions",
    "question": "A shopkeeper records the shoe sizes of the \\(40\\) children in Class A, and the mode is size \\(4\\). She wants to know which size to order for all the Class \\(4\\) children in the school. What should she do next?",
    "options": [
      {
        "text": "Ask the teachers what shoe size they wear",
        "correct": false,
        "feedback": "Chose \"Ask the teachers what shoe size they wear\". Asked a different group of people from the children she wants to know about. The teachers' sizes cannot tell her which size the children need.",
        "misconceptionId": "G4-OTHER:r10-A"
      },
      {
        "text": "Ask the children in Class A their shoe size again",
        "correct": false,
        "feedback": "Chose \"Ask the children in Class A their shoe size again\". Collected the same data a second time from the group she already has. That gives her nothing new about the other Class \\(4\\) children.",
        "misconceptionId": "G4-DOUBLE:r10-B"
      },
      {
        "text": "Ask every Class \\(4\\) child in the school for their shoe size",
        "correct": true,
        "feedback": "Correct. Asking every Class \\(4\\) child in the school for their shoe size gives the data for the whole group, so she can find the mode for all of them."
      },
      {
        "text": "Ask only the boys of Class \\(4\\) in the school for their shoe size",
        "correct": false,
        "feedback": "Chose \"Ask only the boys of Class \\(4\\) in the school for their shoe size\". Left out the girls and treated the boys as the whole group. The mode of the boys may differ from the mode of all the children.",
        "misconceptionId": "G4-INCOMPLETE:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing which group to ask to find the mode of a bigger group.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:r10-A",
        "description": "Chose Ask the teachers what shoe size they wear",
        "rootCause": "Not Yet Grouped (Grade 4) — Asked a different group of people from the children she wants to know about.",
        "remediation": "The teachers' sizes cannot tell her which size the children need."
      },
      {
        "misconceptionId": "G4-DOUBLE:r10-B",
        "description": "Chose Ask the children in Class A their shoe size again",
        "rootCause": "Number Counted Twice or Left Out — Collected the same data a second time from the group she already has.",
        "remediation": "That gives her nothing new about the other Class \\(4\\) children."
      },
      {
        "misconceptionId": "G4-INCOMPLETE:r10-D",
        "description": "Chose Ask only the boys of Class \\(4\\) in the school for their shoe size",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Left out the girls and treated the boys as the whole group.",
        "remediation": "The mode of the boys may differ from the mode of all the children."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Bar charts and scale",
    "question": "The bar chart shown gives the pupils in three classes of a school. How many pupils are in the three classes together?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 216 208\" width=\"216\" height=\"208\" role=\"img\" aria-label=\"A horizontal bar chart titled “Pupils in classes”, showing pupils for Lotus, Rose and Jasmine; one square is 10 pupils and the axis is numbered every 10 from 0 to 60; the bars for Lotus, Rose and Jasmine are drawn to their heights, for their values to be read from the chart.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A horizontal bar chart titled “Pupils in classes”, showing pupils for Lotus, Rose and Jasmine; one square is 10 pupils and the axis is numbered every 10 from 0 to 60; the bars for Lotus, Rose and Jasmine are drawn to their heights, for their values to be read from the chart.</title>\n<rect class=\"bg\" x=\"0\" y=\"0\" width=\"216\" height=\"208\" fill=\"#ffffff\"/>\n<text class=\"title\" x=\"107.76\" y=\"29\" font-size=\"15\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#1f2937\">Pupils in classes</text>\n<line class=\"grid\" x1=\"74.08\" y1=\"44\" x2=\"74.08\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"94.08\" y1=\"44\" x2=\"94.08\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"114.08\" y1=\"44\" x2=\"114.08\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"134.08\" y1=\"44\" x2=\"134.08\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"154.08\" y1=\"44\" x2=\"154.08\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"174.08\" y1=\"44\" x2=\"174.08\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"grid\" x1=\"194.08\" y1=\"44\" x2=\"194.08\" y2=\"158\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<text class=\"tick\" x=\"74.08\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">0</text>\n<text class=\"tick\" x=\"94.08\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">10</text>\n<text class=\"tick\" x=\"114.08\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">20</text>\n<text class=\"tick\" x=\"134.08\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">30</text>\n<text class=\"tick\" x=\"154.08\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">40</text>\n<text class=\"tick\" x=\"174.08\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">50</text>\n<text class=\"tick\" x=\"194.08\" y=\"174\" font-size=\"12\" text-anchor=\"middle\" fill=\"#1f2937\">60</text>\n<text class=\"cat-label\" x=\"66.08\" y=\"67\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Lotus\" fill=\"#1f2937\">Lotus</text>\n<text class=\"cat-label\" x=\"66.08\" y=\"105\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Rose\" fill=\"#1f2937\">Rose</text>\n<text class=\"cat-label\" x=\"66.08\" y=\"143\" font-size=\"12\" text-anchor=\"end\" data-cat=\"Jasmine\" fill=\"#1f2937\">Jasmine</text>\n<rect class=\"bar\" data-cat=\"Lotus\" x=\"74.08\" y=\"51\" width=\"70\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Rose\" x=\"74.08\" y=\"89\" width=\"90\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<rect class=\"bar\" data-cat=\"Jasmine\" x=\"74.08\" y=\"127\" width=\"80\" height=\"24\" fill=\"#5a82b3\" stroke=\"#1f2937\" stroke-width=\"1\"/>\n<line class=\"base\" x1=\"74.08\" y1=\"44\" x2=\"74.08\" y2=\"158\" stroke=\"#111827\" stroke-width=\"2\"/>\n<line class=\"vaxis\" x1=\"74.08\" y1=\"158\" x2=\"194.08\" y2=\"158\" stroke=\"#111827\" stroke-width=\"2\"/>\n<text class=\"axis-name\" x=\"134.08\" y=\"192\" font-size=\"12\" text-anchor=\"middle\" font-style=\"italic\" fill=\"#1f2937\">pupils</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(80\\) pupils",
        "correct": false,
        "feedback": "Chose \\(80\\) pupils. Added the Lotus and Rose bars only and left out the Jasmine bar. All three classes belong in the total.",
        "misconceptionId": "G4-BARHEIGHT:r11-A"
      },
      {
        "text": "\\(120\\) pupils",
        "correct": true,
        "feedback": "Correct. Lotus ends half way between \\(30\\) and \\(40\\), which is \\(35\\); Rose ends half way between \\(40\\) and \\(50\\), which is \\(45\\); Jasmine is \\(40\\); \\(35 + 45 + 40 = 120\\) pupils."
      },
      {
        "text": "\\(110\\) pupils",
        "correct": false,
        "feedback": "Chose \\(110\\) pupils. Gave the Rose bar the same length as the Lotus bar, \\(35\\), and added \\(35 + 35 + 40\\).",
        "misconceptionId": "G4-BARHEIGHT:r11-C"
      },
      {
        "text": "\\(125\\) pupils",
        "correct": false,
        "feedback": "Chose \\(125\\) pupils. Gave the Jasmine bar the same length as the Rose bar, \\(45\\), and added \\(35 + 45 + 45\\).",
        "misconceptionId": "G4-BARHEIGHT:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for adding the bars of a chart when some of them end half way between two lines.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-BARHEIGHT:r11-A",
        "description": "Chose \\(80\\) pupils",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Added the Lotus and Rose bars only and left out the Jasmine bar.",
        "remediation": "All three classes belong in the total."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r11-C",
        "description": "Chose \\(110\\) pupils",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Gave the Rose bar the same length as the Lotus bar, \\(35\\), and added \\(35 + 35 + 40\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      },
      {
        "misconceptionId": "G4-BARHEIGHT:r11-D",
        "description": "Chose \\(125\\) pupils",
        "rootCause": "Bar Height Read Without the Value of One Grid Line — Gave the Jasmine bar the same length as the Rose bar, \\(45\\), and added \\(35 + 45 + 45\\).",
        "remediation": "Work out what one square on the side axis stands for, then read the top of the bar across to the axis."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Chance language and synthesis",
    "question": "A box on the school bus holds \\(9\\) caps, \\(4\\) bottles and \\(3\\) books. Dev wants picking a cap to be certain. What should he do?",
    "options": [
      {
        "text": "Take out all \\(7\\) things that are not caps",
        "correct": true,
        "feedback": "Correct. The things that are not caps are \\(4\\) bottles and \\(3\\) books, which is \\(7\\) things, and with those \\(7\\) gone only caps are left, so a cap pick is certain."
      },
      {
        "text": "Take out any \\(7\\) things from the box",
        "correct": false,
        "feedback": "Chose to take out any \\(7\\) things. Took the count of things that are not caps but removed any things at all, so caps may go and other things may stay. Only the bottles and the books have to go.",
        "misconceptionId": "G4-INCOMPLETE:r12-B"
      },
      {
        "text": "Take out \\(2\\) things, one bottle and one book",
        "correct": false,
        "feedback": "Chose to take out \\(2\\) things. Took one thing from each kind that is not a cap, so the \\(2\\) kinds were counted as \\(2\\) things. Three books and \\(3\\) bottles would still be in the box.",
        "misconceptionId": "G4-COUNT:r12-C"
      },
      {
        "text": "Take out all the bottles",
        "correct": false,
        "feedback": "Chose to take out all the bottles. Cleared one kind of thing from the box and stopped there. The \\(3\\) books are still in the box, so a book can still come out and a cap is not yet certain.",
        "misconceptionId": "G4-STOPPED:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for making an event certain by taking out everything that is not the wanted kind.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r12-B",
        "description": "Chose Take out any \\(7\\) things from the box",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Took the count of things that are not caps but removed any things at all, so caps may go and other things may stay.",
        "remediation": "Only the bottles and the books have to go."
      },
      {
        "misconceptionId": "G4-COUNT:r12-C",
        "description": "Chose Take out \\(2\\) things, one bottle and one book",
        "rootCause": "Counting Off-By-One — Took one thing from each kind that is not a cap, so the \\(2\\) kinds were counted as \\(2\\) things.",
        "remediation": "Three books and \\(3\\) bottles would still be in the box."
      },
      {
        "misconceptionId": "G4-STOPPED:r12-D",
        "description": "Chose Take out all the bottles",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Cleared one kind of thing from the box and stopped there.",
        "remediation": "The \\(3\\) books are still in the box, so a book can still come out and a cap is not yet certain."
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
  title: "Handling Data — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Collecting and organising data, pictograms, bar charts and scale, line graphs, the mode and conclusions, and the language of chance — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with questions that take two steps instead of one, such as a difference between two bars, a total from a table, or the mode of a set of results. It is untimed. Write your working on paper before you choose. Many questions show a chart, a pictogram or a graph to read, and the rest are described in words. In a picture a number is not always written: read it from the scale or the key. Every number in these questions is a whole number.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
