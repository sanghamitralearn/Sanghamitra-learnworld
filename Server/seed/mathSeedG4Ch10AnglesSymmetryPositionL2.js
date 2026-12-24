// Angles, Symmetry and Position — Grade 4, Level 2 (Advanced Core).
// Warm-up, diagnostic and spaced recheck items, converted from
// g4ch10-level-2.json (v4 text bank) by seed/tools/convertG4Json.js.
// Run with: node seed/mathSeedG4Ch10AnglesSymmetryPositionL2.js
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const MathChapter = require('../model/MathChapter');
const MathQuestion = require('../model/MathQuestion');

const GRADE = "grade-4";
const GRADE_LABEL = "Grade 4";
const CHAPTER_SLUG = "ch-10-angles-symmetry-position";
const CHAPTER_NAME = "Angles, Symmetry and Position";
const LEVEL = 2;

const CLUSTER_NAMES = {
  "C1": "Angle types and estimating",
  "C2": "Measuring angles and angles on a line",
  "C3": "Line symmetry",
  "C4": "Rotational symmetry and regular polygons",
  "C5": "Coordinates",
  "C6": "Reflection and translation"
};

const warmupItems = [
  {
    "itemId": "w1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Diya pushes her window wide open, and the picture shows the angle between the window and the wall. That angle is bigger than a right angle of \\(90\\) degrees, and it is nearly as big as a half turn of \\(180\\) degrees. Which of these is the best estimate of the angle shown?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 270.402 160.3\" width=\"270.402\" height=\"160.3\" role=\"img\" aria-label=\"2 rays from one point, drawn in order round the point; no angle is marked.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 rays from one point, drawn in order round the point; no angle is marked.</title>\n<line class=\"ray\" x1=\"129.802\" y1=\"100.3\" x2=\"210.402\" y2=\"100.3\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"129.802\" y1=\"100.3\" x2=\"60\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(45\\) degrees",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Read \"nearly as big as a half turn\" as nearly half of a right angle and halved the \\(90\\) degrees. Half of a right angle is far below the angle in the picture.",
        "misconceptionId": "G4-ROTSYM:w1-A"
      },
      {
        "text": "\\(95\\) degrees",
        "correct": false,
        "feedback": "Chose \\(95\\) degrees. Used the first clue on its own and stopped just past the right angle of \\(90\\) degrees. The angle also has to be nearly as big as \\(180\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:w1-B"
      },
      {
        "text": "\\(150\\) degrees",
        "correct": true,
        "feedback": "Correct. The angle is well past \\(90\\) degrees and close to \\(180\\) degrees, and \\(150\\) degrees is the only estimate that is both."
      },
      {
        "text": "\\(125\\) degrees",
        "correct": false,
        "feedback": "Chose \\(125\\) degrees. Settled on a size that is comfortably over a right angle but stopped well below the half turn. \\(125\\) degrees is \\(55\\) degrees away from \\(180\\) degrees, so it is not nearly as big as a half turn.",
        "misconceptionId": "G4-ROTSYM:w1-D"
      }
    ],
    "retryHint": "Hold the angle against a half turn first and then against a right angle, and keep the estimate that fits both clues.",
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:w1-A",
        "description": "Chose \\(45\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Read \"nearly as big as a half turn\" as nearly half of a right angle and halved the \\(90\\) degrees.",
        "remediation": "Half of a right angle is far below the angle in the picture."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:w1-B",
        "description": "Chose \\(95\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Used the first clue on its own and stopped just past the right angle of \\(90\\) degrees.",
        "remediation": "The angle also has to be nearly as big as \\(180\\) degrees."
      },
      {
        "misconceptionId": "G4-ROTSYM:w1-D",
        "description": "Chose \\(125\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Settled on a size that is comfortably over a right angle but stopped well below the half turn.",
        "remediation": "\\(125\\) degrees is \\(55\\) degrees away from \\(180\\) degrees, so it is not nearly as big as a half turn."
      }
    ]
  },
  {
    "itemId": "w2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "A ceiling fan has three equal blades spaced evenly, so it fits onto its own outline in \\(3\\) positions in one full turn, counting the position it starts in. A full turn is \\(360\\) degrees. What is the smallest turn that fits the fan onto its own outline?",
    "options": [
      {
        "text": "\\(120\\) degrees",
        "correct": true,
        "feedback": "Correct. A full turn of \\(360\\) degrees shared by the \\(3\\) positions gives \\(120\\) degrees, and that is the smallest turn that fits the fan onto its own outline."
      },
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Added the starting position to the three positions to make four and shared \\(360\\) degrees by \\(4\\), but the starting position is already one of the \\(3\\) counted.",
        "misconceptionId": "G4-ROTSYM:w2-B"
      },
      {
        "text": "\\(60\\) degrees",
        "correct": false,
        "feedback": "Chose \\(60\\) degrees. Shared \\(180\\) degrees by the fan's \\(3\\) positions instead of sharing the full turn of \\(360\\) degrees, so every answer came out half the size it should be.",
        "misconceptionId": "G4-ANGLELINE:w2-C"
      },
      {
        "text": "\\(180\\) degrees",
        "correct": false,
        "feedback": "Chose \\(180\\) degrees. Shared \\(360\\) degrees by \\(2\\), taking a half turn to be the smallest turn that fits any shape onto its own outline.",
        "misconceptionId": "G4-ROTSYM:w2-D"
      }
    ],
    "retryHint": "Share the full turn of \\(360\\) degrees by the number of positions in which the fan fits onto its own outline.",
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:w2-B",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Added the starting position to the three positions to make four and shared \\(360\\) degrees by \\(4\\), but the starting position is already one of the \\(3\\) counted.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ANGLELINE:w2-C",
        "description": "Chose \\(60\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared \\(180\\) degrees by the fan's \\(3\\) positions instead of sharing the full turn of \\(360\\) degrees, so every answer came out half the size it should be.",
        "remediation": "Angles together on a straight line add up to 180 degrees: take the angles you know away from 180."
      },
      {
        "misconceptionId": "G4-ROTSYM:w2-D",
        "description": "Chose \\(180\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Shared \\(360\\) degrees by \\(2\\), taking a half turn to be the smallest turn that fits any shape onto its own outline.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "w3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Rohan measures how far a door has been pushed open. His protractor shows two scales, an outer one running \\(0\\) to \\(180\\) from the left and an inner one running \\(0\\) to \\(180\\) from the right. The wall's edge lies along the \\(0\\) mark of the outer scale. The door's edge lies \\(2\\) small steps past the \\(40\\) mark on the outer scale, and the small steps count one degree each. Rohan writes the angle down as \\(45\\) degrees, to the nearest \\(5\\) degrees. What should he have written?",
    "options": [
      {
        "text": "\\(45\\) degrees",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Kept Rohan's own answer, which moved up to the next mark whatever the small steps said, as though a reading between marks always goes up. \\(40\\) and \\(2\\) more make \\(42\\), and \\(42\\) is nearer to \\(40\\) than to \\(45\\).",
        "misconceptionId": "G4-PROTRACTOR:w3-A"
      },
      {
        "text": "\\(140\\) degrees",
        "correct": false,
        "feedback": "Chose \\(140\\) degrees. Read the inner scale at the door's edge and rounded that, giving \\(180\\) take away \\(42\\) and then the nearest \\(5\\). The zero in use is on the outer scale, so the reading starts from \\(40\\).",
        "misconceptionId": "G4-ANGLELINE:w3-B"
      },
      {
        "text": "\\(50\\) degrees",
        "correct": false,
        "feedback": "Chose \\(50\\) degrees. Rounded on to the next multiple of ten past the mark, taking \\(42\\) up to \\(50\\). The nearest multiple of \\(5\\) to \\(42\\) is \\(40\\), not \\(50\\).",
        "misconceptionId": "G4-ANGLESIZE:w3-C"
      },
      {
        "text": "\\(40\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(40\\) and \\(2\\) more make \\(42\\), which is \\(2\\) away from \\(40\\) but \\(3\\) away from \\(45\\), so to the nearest \\(5\\) degrees the angle is \\(40\\) degrees."
      }
    ],
    "retryHint": "Add the small steps to the mark to get Rohan's reading, then ask which multiple of \\(5\\) that reading is closest to; \\(1\\) or \\(2\\) steps past a mark stay at the mark.",
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PROTRACTOR:w3-A",
        "description": "Chose \\(45\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Kept Rohan's own answer, which moved up to the next mark whatever the small steps said, as though a reading between marks always goes up.",
        "remediation": "\\(40\\) and \\(2\\) more make \\(42\\), and \\(42\\) is nearer to \\(40\\) than to \\(45\\)."
      },
      {
        "misconceptionId": "G4-ANGLELINE:w3-B",
        "description": "Chose \\(140\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Read the inner scale at the door's edge and rounded that, giving \\(180\\) take away \\(42\\) and then the nearest \\(5\\).",
        "remediation": "The zero in use is on the outer scale, so the reading starts from \\(40\\)."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:w3-C",
        "description": "Chose \\(50\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Rounded on to the next multiple of ten past the mark, taking \\(42\\) up to \\(50\\).",
        "remediation": "The nearest multiple of \\(5\\) to \\(42\\) is \\(40\\), not \\(50\\)."
      }
    ]
  },
  {
    "itemId": "w4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a park map on a grid, with the gate corner at the bottom left. The bench is at point B and the bin is at point N. The first number says how far across and the second how far up. Which statement about the bench and the bin is true?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 363 320\" width=\"363\" height=\"320\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 9 and up from 0 to 9; point B is plotted at a grid point, for its coordinates to be read from the picture; point N is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 9 and up from 0 to 9; point B is plotted at a grid point, for its coordinates to be read from the picture; point N is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"286\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"286\" x2=\"298\" y2=\"286\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,286 295,281 295,291\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"296\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"306\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"301\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"origin\" x=\"29\" y=\"301\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"230\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"192\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-N\" cx=\"146\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"82\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">N</text>\n</svg></div>",
    "options": [
      {
        "text": "The bench is higher up the grid than the bin.",
        "correct": false,
        "feedback": "Chose the higher bench. Read the first number of each place as how far up, which turns the bench's \\(7\\) into a height and lifts it above the bin, when the first number says how far across and the bench is only \\(4\\) up.",
        "misconceptionId": "G4-COORD:w4-A"
      },
      {
        "text": "The bench is further across the grid than the bin.",
        "correct": true,
        "feedback": "Correct. The bench is \\(7\\) steps across and the bin is \\(4\\) steps across, so the bench is the one further across; going up it is the other way round, \\(4\\) for the bench and \\(7\\) for the bin."
      },
      {
        "text": "The bench and the bin stand in the same row.",
        "correct": false,
        "feedback": "Chose the same row. Set the bench's across number \\(7\\) beside the bin's up number \\(7\\) and called the match a row, but places in one row share the number that says how far up, and these are \\(4\\) up and \\(7\\) up.",
        "misconceptionId": "G4-COORD:w4-C"
      },
      {
        "text": "The bench and the bin stand in the same column.",
        "correct": false,
        "feedback": "Chose the same column. Set the bench's up number \\(4\\) beside the bin's across number \\(4\\) and called the match a column, but places in one column share the number that says how far across, and these are \\(7\\) across and \\(4\\) across.",
        "misconceptionId": "G4-COORD:w4-D"
      }
    ],
    "retryHint": "Read the bench's two numbers off the picture and then the bin's two numbers, write them one under the other, and compare the across numbers first.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:w4-A",
        "description": "Chose The bench is higher up the grid than the bin.",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Read the first number of each place as how far up, which turns the bench's \\(7\\) into a height and lifts it above the bin, when the first number says how far across and the bench is only \\(4\\) up.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:w4-C",
        "description": "Chose The bench and the bin stand in the same row.",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Set the bench's across number \\(7\\) beside the bin's up number \\(7\\) and called the match a row, but places in one row share the number that says how far up, and these are \\(4\\) up and \\(7\\) up.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:w4-D",
        "description": "Chose The bench and the bin stand in the same column.",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Set the bench's up number \\(4\\) beside the bin's across number \\(4\\) and called the match a column, but places in one column share the number that says how far across, and these are \\(7\\) across and \\(4\\) across.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "w5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Rohan folds a square sheet of coloured paper in half once, so there are two layers. He cuts one small triangle out of the middle of the folded paper, away from every fold. Then he opens the paper flat again. How many holes are in it?",
    "options": [
      {
        "text": "The paper has \\(1\\) hole when opened.",
        "correct": false,
        "feedback": "Chose \\(1\\) hole. Counted the cuts rather than the layers, but one cut through two layers takes a piece out of each layer.",
        "misconceptionId": "G4-SYMLINE:w5-A"
      },
      {
        "text": "The paper has \\(4\\) holes when opened.",
        "correct": false,
        "feedback": "Chose \\(4\\) holes. Worked with four layers, as though the paper had been folded in half twice, when Rohan folded it in half only once.",
        "misconceptionId": "G4-SYMLINE:w5-B"
      },
      {
        "text": "The paper has \\(3\\) holes when opened.",
        "correct": false,
        "feedback": "Chose \\(3\\) holes. Added the single cut to the two layers instead of giving each layer one hole of its own.",
        "misconceptionId": "G4-SYMLINE:w5-C"
      },
      {
        "text": "The paper has \\(2\\) holes when opened.",
        "correct": true,
        "feedback": "Correct. One fold makes two layers and the cut goes through both of them, so the opened paper shows \\(2\\) holes."
      }
    ],
    "retryHint": "Count how many layers the cut has to pass through, then give each layer one hole.",
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:w5-A",
        "description": "Chose The paper has \\(1\\) hole when opened.",
        "rootCause": "Lines of Symmetry Miscounted — Counted the cuts rather than the layers, but one cut through two layers takes a piece out of each layer.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:w5-B",
        "description": "Chose The paper has \\(4\\) holes when opened.",
        "rootCause": "Lines of Symmetry Miscounted — Worked with four layers, as though the paper had been folded in half twice, when Rohan folded it in half only once.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:w5-C",
        "description": "Chose The paper has \\(3\\) holes when opened.",
        "rootCause": "Lines of Symmetry Miscounted — Added the single cut to the two layers instead of giving each layer one hole of its own.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "w6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "The flat surface of a still lake lies along the horizontal mirror line shown in the picture, the grid line \\(5\\) steps up, on a grid that runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(10\\) up. The top of a tree on the bank is at the point T. The first number says how far across and the second how far up. Which pair names the place of the treetop's reflection in the water?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 348\" width=\"391\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 10; point T at (4, 8); a broken straight line labelled mirror line passes through (0, 5) and (10, 5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 10; point T at (4, 8); a broken straight line labelled mirror line passes through (0, 5) and (10, 5).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"326\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,314 323,309 323,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"308\" y=\"168\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-T\" cx=\"146\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(1\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(8\\)). Took the \\(3\\) steps off the across number and kept the up number at \\(8\\), but a horizontal mirror line changes how far up a point is and leaves how far across it is untouched.",
        "misconceptionId": "G4-REFLECT:w6-A"
      },
      {
        "text": "(\\(4\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(5\\)). Brought the treetop down to the water line and stopped, counting the \\(3\\) steps to the surface once; the reflection must go the same \\(3\\) steps below the surface as well.",
        "misconceptionId": "G4-REFLECT:w6-B"
      },
      {
        "text": "(\\(4\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. T is \\(8 − 5 = 3\\) steps above the water, so the reflection is \\(3\\) steps below it: \\(5 − 3 = 2\\) up, with the across number still \\(4\\), giving (\\(4\\), \\(2\\))."
      },
      {
        "text": "(\\(4\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(3\\)). Took the water line's number away from the treetop's up number, \\(8 − 5 = 3\\), and used that difference as the answer, though \\(3\\) is only how far the treetop is above the water.",
        "misconceptionId": "G4-COORD:w6-D"
      }
    ],
    "retryHint": "Count the steps from the treetop down to the water line, then count that same number of steps on below the line, and keep the across number unchanged.",
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:w6-A",
        "description": "Chose (\\(1\\), \\(8\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Took the \\(3\\) steps off the across number and kept the up number at \\(8\\), but a horizontal mirror line changes how far up a point is and leaves how far across it is untouched.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:w6-B",
        "description": "Chose (\\(4\\), \\(5\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Brought the treetop down to the water line and stopped, counting the \\(3\\) steps to the surface once; the reflection must go the same \\(3\\) steps below the surface as well.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-COORD:w6-D",
        "description": "Chose (\\(4\\), \\(3\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Took the water line's number away from the treetop's up number, \\(8 − 5 = 3\\), and used that difference as the answer, though \\(3\\) is only how far the treetop is above the water.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "w7",
    "order": 7,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Tara's protractor has its two scales printed one above the other, so each arm of an angle crosses both: the outer scale counts \\(0\\) to \\(180\\) from the left and the inner scale counts \\(0\\) to \\(180\\) from the right. She measures the angle between a laptop screen and its keyboard. The keyboard's edge lies along the \\(0\\) mark of the outer scale, and the screen's edge passes the \\(70\\) mark on the inner scale. How big is the angle?",
    "options": [
      {
        "text": "\\(110\\) degrees",
        "correct": true,
        "feedback": "Correct. The \\(0\\) mark in use is on the outer scale, so the outer scale must be read, and where the inner scale shows \\(70\\) the outer scale shows \\(180\\) take away \\(70\\), which is \\(110\\) degrees."
      },
      {
        "text": "\\(70\\) degrees",
        "correct": false,
        "feedback": "Chose \\(70\\) degrees. Took the number the screen's edge passes without checking which scale carries the zero. The keyboard lies on the outer scale's zero, so the outer number, \\(110\\), is the angle.",
        "misconceptionId": "G4-PROTRACTOR:w7-B"
      },
      {
        "text": "\\(105\\) degrees",
        "correct": false,
        "feedback": "Chose \\(105\\) degrees. Took the mark after the one named, the marks being \\(5\\) degrees apart, and worked \\(180\\) take away \\(75\\). The screen's edge passes the \\(70\\) mark, so the outer scale shows \\(110\\) there.",
        "misconceptionId": "G4-ANGLELINE:w7-C"
      },
      {
        "text": "\\(140\\) degrees",
        "correct": false,
        "feedback": "Chose \\(140\\) degrees. Doubled the inner number, reading each small space on the scale as two degrees. A small space counts one degree, and the outer scale shows \\(110\\) at that arm.",
        "misconceptionId": "G4-PROTRACTOR:w7-D"
      }
    ],
    "retryHint": "Find which scale carries the \\(0\\) mark the first arm lies on, because that is the scale to read; the two scales always make \\(180\\) degrees together at any arm.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PROTRACTOR:w7-B",
        "description": "Chose \\(70\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Took the number the screen's edge passes without checking which scale carries the zero.",
        "remediation": "The keyboard lies on the outer scale's zero, so the outer number, \\(110\\), is the angle."
      },
      {
        "misconceptionId": "G4-ANGLELINE:w7-C",
        "description": "Chose \\(105\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took the mark after the one named, the marks being \\(5\\) degrees apart, and worked \\(180\\) take away \\(75\\).",
        "remediation": "The screen's edge passes the \\(70\\) mark, so the outer scale shows \\(110\\) there."
      },
      {
        "misconceptionId": "G4-PROTRACTOR:w7-D",
        "description": "Chose \\(140\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Doubled the inner number, reading each small space on the scale as two degrees.",
        "remediation": "A small space counts one degree, and the outer scale shows \\(110\\) at that arm."
      }
    ]
  },
  {
    "itemId": "w8",
    "order": 8,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a treasure hunt grid. Kabir's first clue is at point T. The next clue is \\(4\\) steps across to the right of T, in the same row. The first number says how far across and the second how far up. At which pair is the next clue?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 363 264\" width=\"363\" height=\"264\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 9 and up from 0 to 7; point T is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 9 and up from 0 to 7; point T is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"286\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"286\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"286\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"286\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"286\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"286\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"286\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"286\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"230\" x2=\"298\" y2=\"230\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"304,230 295,225 295,235\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"240\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"302\" y=\"250\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"245\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"origin\" x=\"29\" y=\"245\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-T\" cx=\"90\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(5\\)). Moved the \\(4\\) steps upwards rather than to the right, so the up number grew and the across number stayed still. A move to the right changes the first number.",
        "misconceptionId": "G4-REFLECT:w8-A"
      },
      {
        "text": "(\\(6\\), \\(1\\))",
        "correct": true,
        "feedback": "Correct. The first clue is at \\(2\\) across and \\(1\\) up, and \\(4\\) steps to the right makes \\(2 + 4 = 6\\) across with the up number unchanged, giving (\\(6\\), \\(1\\))."
      },
      {
        "text": "(\\(1\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(1\\), \\(6\\)). Made the move correctly and then wrote the up number in front of the across number, turning the pair round.",
        "misconceptionId": "G4-COORD:w8-C"
      },
      {
        "text": "(\\(5\\), \\(1\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(1\\)). Counted the line the first clue stands on as the first of the \\(4\\) steps, so the clue was placed one grid line short of where it belongs.",
        "misconceptionId": "G4-GRIDCOUNT:w8-D"
      }
    ],
    "retryHint": "Decide which of the two numbers a move to the right changes, then add the steps to that number only.",
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:w8-A",
        "description": "Chose (\\(2\\), \\(5\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Moved the \\(4\\) steps upwards rather than to the right, so the up number grew and the across number stayed still.",
        "remediation": "A move to the right changes the first number."
      },
      {
        "misconceptionId": "G4-COORD:w8-C",
        "description": "Chose (\\(1\\), \\(6\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Made the move correctly and then wrote the up number in front of the across number, turning the pair round.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:w8-D",
        "description": "Chose (\\(5\\), \\(1\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the line the first clue stands on as the first of the \\(4\\) steps, so the clue was placed one grid line short of where it belongs.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  }
];

const diagnosticItems = [
  {
    "itemId": "d1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "At \\(3\\) o'clock the two hands of the classroom clock make a right angle of \\(90\\) degrees. At \\(6\\) o'clock the same two hands make a straight line of \\(180\\) degrees. How many right angles bigger is the \\(6\\) o'clock angle than the \\(3\\) o'clock angle?",
    "options": [
      {
        "text": "\\(3\\) right angles",
        "correct": false,
        "feedback": "Chose \\(3\\) right angles. Added the right angles of the two times, \\(2\\) and \\(1\\), instead of taking the smaller away from the bigger. The question asks for the difference between them.",
        "misconceptionId": "G4-ANGLESIZE:d1-A"
      },
      {
        "text": "\\(2\\) right angles",
        "correct": false,
        "feedback": "Chose \\(2\\) right angles. Gave the \\(2\\) right angles of the whole \\(6\\) o'clock angle in place of the amount by which it beats the \\(3\\) o'clock angle. Taking away the one right angle of \\(3\\) o'clock leaves one.",
        "misconceptionId": "G4-ANGLESIZE:d1-B"
      },
      {
        "text": "\\(1\\) right angle",
        "correct": true,
        "feedback": "Correct. \\(180\\) degrees take away \\(90\\) degrees leaves \\(90\\) degrees, and \\(90\\) degrees is one right angle."
      },
      {
        "text": "\\(4\\) right angles",
        "correct": false,
        "feedback": "Chose \\(4\\) right angles. Counted the right angles all the way round the clock face instead of between the two hand positions named. Only those two angles are being compared.",
        "misconceptionId": "G4-ROTSYM:d1-D"
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d1-A",
        "description": "Chose \\(3\\) right angles",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Added the right angles of the two times, \\(2\\) and \\(1\\), instead of taking the smaller away from the bigger.",
        "remediation": "The question asks for the difference between them."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d1-B",
        "description": "Chose \\(2\\) right angles",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Gave the \\(2\\) right angles of the whole \\(6\\) o'clock angle in place of the amount by which it beats the \\(3\\) o'clock angle.",
        "remediation": "Taking away the one right angle of \\(3\\) o'clock leaves one."
      },
      {
        "misconceptionId": "G4-ROTSYM:d1-D",
        "description": "Chose \\(4\\) right angles",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the right angles all the way round the clock face instead of between the two hand positions named.",
        "remediation": "Only those two angles are being compared."
      }
    ]
  },
  {
    "itemId": "d2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "The picture shows a stop sign with every side the same length, and one dashed fold line that runs from one corner of the sign to the corner opposite it. A full turn is \\(360\\) degrees, and the sign fits onto its own outline in as many positions as it has sides, counting the position it starts in. What is the smallest turn that fits the sign shown onto its own outline?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 285.134 292.95\" width=\"285.134\" height=\"292.95\" role=\"img\" aria-label=\"A polygon ABCDEFGH with eight sides; a dashed line through A and E.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCDEFGH with eight sides; a dashed line through A and E.</title>\n<polygon class=\"shape\" data-names=\"ABCDEFGH\" points=\"115.702,211.331 169.431,211.331 207.423,173.34 207.423,119.611 169.431,81.619 115.702,81.619 77.71,119.611 77.71,173.34\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"106.748\" y1=\"232.95\" x2=\"178.386\" y2=\"60\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"110.728\" y=\"223.342\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"174.406\" y=\"223.342\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"219.434\" y=\"178.314\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"219.434\" y=\"114.636\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n<text class=\"vertex\" x=\"174.406\" y=\"69.608\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n<text class=\"vertex\" x=\"110.728\" y=\"69.608\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">F</text>\n<text class=\"vertex\" x=\"65.7\" y=\"114.636\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">G</text>\n<text class=\"vertex\" x=\"65.7\" y=\"178.314\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">H</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(60\\) degrees",
        "correct": false,
        "feedback": "Chose \\(60\\) degrees. Shared \\(360\\) degrees by \\(6\\), taking the sign for a six-sided shape like a hexagonal nut instead of counting its sides one by one.",
        "misconceptionId": "G4-ROTSYM:d2-A"
      },
      {
        "text": "\\(45\\) degrees",
        "correct": true,
        "feedback": "Correct. The sign has eight equal sides, so it fits onto its own outline in \\(8\\) positions, and \\(360\\) degrees shared by \\(8\\) gives a smallest turn of \\(45\\) degrees."
      },
      {
        "text": "\\(40\\) degrees",
        "correct": false,
        "feedback": "Chose \\(40\\) degrees. Counted nine positions by adding the position the sign starts in to the eight turns that move it, and then shared \\(360\\) degrees by \\(9\\).",
        "misconceptionId": "G4-ROTSYM:d2-C"
      },
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Shared \\(360\\) degrees by \\(4\\), taking the sign's eight corners two at a time and allowing one position for every two of them.",
        "misconceptionId": "G4-ROTSYM:d2-D"
      }
    ],
    "backward": "Sharing into equal groups, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d2-A",
        "description": "Chose \\(60\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Shared \\(360\\) degrees by \\(6\\), taking the sign for a six-sided shape like a hexagonal nut instead of counting its sides one by one.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d2-C",
        "description": "Chose \\(40\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted nine positions by adding the position the sign starts in to the eight turns that move it, and then shared \\(360\\) degrees by \\(9\\).",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d2-D",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Shared \\(360\\) degrees by \\(4\\), taking the sign's eight corners two at a time and allowing one position for every two of them.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Kavya measures the angle between a service lane and the main road it joins. The outer scale of her protractor counts \\(0\\) to \\(180\\) from the left; the inner scale counts \\(0\\) to \\(180\\) from the right. The road's edge lies along the \\(0\\) mark of the outer scale. The lane's edge lies exactly halfway between the \\(80\\) mark and the \\(90\\) mark of the outer scale, and those marks are \\(10\\) degrees apart. How big is the angle?",
    "options": [
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Moved on to the mark above, taking a reading between two marks up to the bigger one. Halfway between \\(80\\) and \\(90\\) is \\(5\\) degrees past \\(80\\), which is \\(85\\) degrees.",
        "misconceptionId": "G4-PROTRACTOR:d3-A"
      },
      {
        "text": "\\(95\\) degrees",
        "correct": false,
        "feedback": "Chose \\(95\\) degrees. Added the half step to the bigger mark, \\(90\\), instead of to the smaller one. Counting half of the \\(10\\) degree gap up from \\(80\\) gives \\(85\\) degrees.",
        "misconceptionId": "G4-JOINTAKE:d3-B"
      },
      {
        "text": "\\(80\\) degrees",
        "correct": false,
        "feedback": "Chose \\(80\\) degrees. Dropped back to the mark below, as though a reading between two marks always keeps the smaller number. The arm lies half a gap higher, at \\(85\\) degrees.",
        "misconceptionId": "G4-PROTRACTOR:d3-C"
      },
      {
        "text": "\\(85\\) degrees",
        "correct": true,
        "feedback": "Correct. The marks are \\(10\\) degrees apart, so halfway between the \\(80\\) mark and the \\(90\\) mark is \\(5\\) degrees past \\(80\\), which is \\(85\\) degrees."
      }
    ],
    "backward": "Multiples of \\(5\\) and \\(10\\), from Chapter 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PROTRACTOR:d3-A",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Moved on to the mark above, taking a reading between two marks up to the bigger one.",
        "remediation": "Halfway between \\(80\\) and \\(90\\) is \\(5\\) degrees past \\(80\\), which is \\(85\\) degrees."
      },
      {
        "misconceptionId": "G4-JOINTAKE:d3-B",
        "description": "Chose \\(95\\) degrees",
        "rootCause": "Added Where the Story Takes Away (or the Reverse) — Added the half step to the bigger mark, \\(90\\), instead of to the smaller one.",
        "remediation": "Counting half of the \\(10\\) degree gap up from \\(80\\) gives \\(85\\) degrees."
      },
      {
        "misconceptionId": "G4-PROTRACTOR:d3-C",
        "description": "Chose \\(80\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Dropped back to the mark below, as though a reading between two marks always keeps the smaller number.",
        "remediation": "The arm lies half a gap higher, at \\(85\\) degrees."
      }
    ]
  },
  {
    "itemId": "d4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a classroom seating plan on a grid, with the door corner at the bottom left. Ishaan sits at point I. Meera sits in the same row as Ishaan, \\(9\\) steps across from the door corner. The first number says how far across and the second how far up. Which pair names Meera's seat?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 348\" width=\"447\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 10; point I is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 10; point I is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"382\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,314 379,309 379,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-I\" cx=\"118\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">I</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(9\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. The same row means the same up number, and Ishaan's up number is \\(2\\), so Meera's seat is \\(9\\) across and \\(2\\) up, giving (\\(9\\), \\(2\\))."
      },
      {
        "text": "(\\(2\\), \\(9\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(9\\)). Wrote the up number first and the across number second, so the \\(9\\) steps across were recorded as \\(9\\) steps up.",
        "misconceptionId": "G4-COORD:d4-B"
      },
      {
        "text": "(\\(9\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(3\\)). Took Ishaan's across number \\(3\\) to be the row number, when it is his up number \\(2\\) that tells you the row.",
        "misconceptionId": "G4-COORD:d4-C"
      },
      {
        "text": "(\\(12\\), \\(2\\))",
        "correct": false,
        "feedback": "Chose (\\(12\\), \\(2\\)). Counted the \\(9\\) steps across starting from Ishaan's seat instead of from the door corner, giving \\(3 + 9 = 12\\) across.",
        "misconceptionId": "G4-WRONGOP:d4-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d4-B",
        "description": "Chose (\\(2\\), \\(9\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Wrote the up number first and the across number second, so the \\(9\\) steps across were recorded as \\(9\\) steps up.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d4-C",
        "description": "Chose (\\(9\\), \\(3\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Took Ishaan's across number \\(3\\) to be the row number, when it is his up number \\(2\\) that tells you the row.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-WRONGOP:d4-D",
        "description": "Chose (\\(12\\), \\(2\\))",
        "rootCause": "Wrong Operation Substituted — Counted the \\(9\\) steps across starting from Ishaan's seat instead of from the door corner, giving \\(3 + 9 = 12\\) across.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      }
    ]
  },
  {
    "itemId": "d5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "A paper napkin is the square ABCD, with its corners named in order round the edge. The picture shows one dashed line on the napkin. The napkin is folded along that dashed line and the two halves fit exactly. Which corner lands on which?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 309.093 309.093\" width=\"309.093\" height=\"309.093\" role=\"img\" aria-label=\"A square ABCD with four sides; a dashed line through A and C.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A square ABCD with four sides; a dashed line through A and C.</title>\n<polygon class=\"shape\" data-names=\"ABCD\" points=\"76.546,232.546 232.546,232.546 232.546,76.546 76.546,76.546\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"60\" y1=\"249.093\" x2=\"249.093\" y2=\"60\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"67.354\" y=\"241.739\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"241.739\" y=\"241.739\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"241.739\" y=\"67.354\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"67.354\" y=\"67.354\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n</svg></div>",
    "options": [
      {
        "text": "Corner B of the napkin lands on corner C.",
        "correct": false,
        "feedback": "Chose B onto C. Paired each corner with the next one round the edge, which is what sliding the napkin along would do, not what folding it along the line through A and C does.",
        "misconceptionId": "G4-REFLECT:d5-A"
      },
      {
        "text": "Corner A of the napkin lands on corner C.",
        "correct": false,
        "feedback": "Chose A onto C. Paired up the two corners that the fold line passes through, but a corner sitting on a fold line does not travel anywhere at all.",
        "misconceptionId": "G4-SYMLINE:d5-B"
      },
      {
        "text": "Corner B of the napkin lands on corner D.",
        "correct": true,
        "feedback": "Correct. A and C lie on the fold itself, so they stay where they are, and the fold carries B straight across onto D."
      },
      {
        "text": "Corner A of the napkin lands on corner B.",
        "correct": false,
        "feedback": "Chose A onto B. Matched the first two letters of the square's name, but A sits on the fold and stays still while B swings over the fold onto the far side.",
        "misconceptionId": "G4-SYMLINE:d5-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d5-A",
        "description": "Chose Corner B of the napkin lands on corner C.",
        "rootCause": "Reflection or Translation Moved Wrongly — Paired each corner with the next one round the edge, which is what sliding the napkin along would do, not what folding it along the line through A and C does.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-SYMLINE:d5-B",
        "description": "Chose Corner A of the napkin lands on corner C.",
        "rootCause": "Lines of Symmetry Miscounted — Paired up the two corners that the fold line passes through, but a corner sitting on a fold line does not travel anywhere at all.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d5-D",
        "description": "Chose Corner A of the napkin lands on corner B.",
        "rootCause": "Lines of Symmetry Miscounted — Matched the first two letters of the square's name, but A sits on the fold and stays still while B swings over the fold onto the far side.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "Two dancers stand at the points P and Q shown in the picture, on a studio floor grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(8\\) up. The first number says how far across and the second how far up. The studio mirror stands along a grid line, and each dancer is the same distance from the mirror as the other, on opposite sides of it. Which line is the mirror line?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 292\" width=\"447\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 8; point P at (3, 2); point Q at (9, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 8; point P at (3, 2); point Q at (9, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-P\" cx=\"118\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">P</text>\n<circle class=\"pt\" id=\"pt-Q\" cx=\"286\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"293\" y=\"194\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Q</text>\n</svg></div>",
    "options": [
      {
        "text": "The horizontal line \\(6\\) steps up",
        "correct": false,
        "feedback": "Chose the horizontal line \\(6\\) steps up. Found the halfway number correctly but ran the line the wrong way: a horizontal mirror line would change the dancers' up numbers, and here it is their across numbers that differ.",
        "misconceptionId": "G4-REFLECT:d6-A"
      },
      {
        "text": "The vertical line \\(12\\) steps across",
        "correct": false,
        "feedback": "Chose the vertical line \\(12\\) steps across. Added the two across numbers, \\(3 + 9\\), instead of finding the line halfway between them, which puts the mirror beyond both dancers at the edge of the grid.",
        "misconceptionId": "G4-REFLECT:d6-B"
      },
      {
        "text": "The vertical line \\(3\\) steps across",
        "correct": false,
        "feedback": "Chose the vertical line \\(3\\) steps across. Named the line that P is standing on, taking the mirror to pass through the first dancer, but then Q would be \\(6\\) steps away while P was none.",
        "misconceptionId": "G4-REFLECT:d6-C"
      },
      {
        "text": "The vertical line \\(6\\) steps across",
        "correct": true,
        "feedback": "Correct. The dancers are \\(9 − 3 = 6\\) steps apart along the row, so the mirror is half of \\(6\\), that is \\(3\\) steps, from each of them: \\(3 + 3 = 6\\) steps across."
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d6-A",
        "description": "Chose The horizontal line \\(6\\) steps up",
        "rootCause": "Reflection or Translation Moved Wrongly — Found the halfway number correctly but ran the line the wrong way: a horizontal mirror line would change the dancers' up numbers, and here it is their across numbers that differ.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d6-B",
        "description": "Chose The vertical line \\(12\\) steps across",
        "rootCause": "Reflection or Translation Moved Wrongly — Added the two across numbers, \\(3 + 9\\), instead of finding the line halfway between them, which puts the mirror beyond both dancers at the edge of the grid.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d6-C",
        "description": "Chose The vertical line \\(3\\) steps across",
        "rootCause": "Reflection or Translation Moved Wrongly — Named the line that P is standing on, taking the mirror to pass through the first dancer, but then Q would be \\(6\\) steps away while P was none.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "d7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Kavya keeps four angle cards in her school bag, and each card has one angle size written on it. An obtuse angle is bigger than a right angle and smaller than a straight line. Which card's angle is obtuse?",
    "options": [
      {
        "text": "\\(135\\) degrees",
        "correct": true,
        "feedback": "Correct. A right angle is \\(90\\) degrees and a straight line is \\(180\\) degrees, and \\(135\\) degrees is the only card between them, so it is the obtuse one."
      },
      {
        "text": "\\(85\\) degrees",
        "correct": false,
        "feedback": "Chose \\(85\\) degrees. Picked the card nearest in size to a right angle without checking which side of \\(90\\) degrees it falls on. \\(85\\) degrees is under \\(90\\) degrees, so that card is acute.",
        "misconceptionId": "G4-ANGLESIZE:d7-B"
      },
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Called \\(90\\) degrees obtuse on the grounds that it is not a small angle. \\(90\\) degrees is exactly a right angle, which is neither acute nor obtuse.",
        "misconceptionId": "G4-ANGLESIZE:d7-C"
      },
      {
        "text": "\\(180\\) degrees",
        "correct": false,
        "feedback": "Chose \\(180\\) degrees. Took the biggest size among the four cards to be the obtuse one. \\(180\\) degrees is a straight line, and an obtuse angle stops short of a straight line.",
        "misconceptionId": "G4-ANGLESIZE:d7-D"
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:d7-B",
        "description": "Chose \\(85\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Picked the card nearest in size to a right angle without checking which side of \\(90\\) degrees it falls on.",
        "remediation": "\\(85\\) degrees is under \\(90\\) degrees, so that card is acute."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d7-C",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Called \\(90\\) degrees obtuse on the grounds that it is not a small angle.",
        "remediation": "\\(90\\) degrees is exactly a right angle, which is neither acute nor obtuse."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d7-D",
        "description": "Chose \\(180\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Took the biggest size among the four cards to be the obtuse one.",
        "remediation": "\\(180\\) degrees is a straight line, and an obtuse angle stops short of a straight line."
      }
    ]
  },
  {
    "itemId": "d8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Dev has four paper shapes: an equilateral triangle, a square, a rectangle that is not a square, and a regular pentagon with five equal sides. A regular shape has as many lines of symmetry as it has sides. Which of the four shapes has the most lines of symmetry?",
    "options": [
      {
        "text": "The square has the most lines of symmetry.",
        "correct": false,
        "feedback": "Chose the square. Counted a fold line through each of the square's four corners and another through each of its four sides, making eight, which beat the pentagon's five. A square's fold line through two opposite corners is one line, not two.",
        "misconceptionId": "G4-SYMLINE:d8-A"
      },
      {
        "text": "The regular pentagon has the most lines of symmetry.",
        "correct": true,
        "feedback": "Correct. The triangle folds along \\(3\\) lines, the square along \\(4\\) and the rectangle along \\(2\\), while the pentagon's five equal sides give it \\(5\\) lines of symmetry, the most of the four."
      },
      {
        "text": "The rectangle has the most lines of symmetry.",
        "correct": false,
        "feedback": "Chose the rectangle. Counted the rectangle's two diagonals as fold lines beside its two middle lines, making four, and gave the pentagon only the one upright line through its top corner. A rectangle folded along a diagonal leaves one half sticking out past the other.",
        "misconceptionId": "G4-SYMLINE:d8-C"
      },
      {
        "text": "The equilateral triangle has the most lines of symmetry.",
        "correct": false,
        "feedback": "Chose the equilateral triangle. Counted the triangle's three fold lines and then added its three corners to that count, making six, more than the pentagon's five sides allow.",
        "misconceptionId": "G4-SYMLINE:d8-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d8-A",
        "description": "Chose The square has the most lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted a fold line through each of the square's four corners and another through each of its four sides, making eight, which beat the pentagon's five.",
        "remediation": "A square's fold line through two opposite corners is one line, not two."
      },
      {
        "misconceptionId": "G4-SYMLINE:d8-C",
        "description": "Chose The rectangle has the most lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted the rectangle's two diagonals as fold lines beside its two middle lines, making four, and gave the pentagon only the one upright line through its top corner.",
        "remediation": "A rectangle folded along a diagonal leaves one half sticking out past the other."
      },
      {
        "misconceptionId": "G4-SYMLINE:d8-D",
        "description": "Chose The equilateral triangle has the most lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted the triangle's three fold lines and then added its three corners to that count, making six, more than the pentagon's five sides allow.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A main road runs straight. A lane and a footpath both join it at the same place on the same side, so three angles lie together on the straight road and add up to \\(180\\) degrees. Going round in order from the road, the angle between the road and the lane is \\(95\\) degrees, the angle between the lane and the footpath is \\(35\\) degrees, and the angle between the footpath and the road on the far side is called \\(x\\). How big is the angle \\(x\\)?",
    "options": [
      {
        "text": "\\(50\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(95\\) and \\(35\\) make \\(130\\), and \\(180\\) take away \\(130\\) leaves \\(50\\) degrees."
      },
      {
        "text": "\\(85\\) degrees",
        "correct": false,
        "feedback": "Chose \\(85\\) degrees. Left the \\(35\\) degrees out and took only the \\(95\\) degrees away from \\(180\\) degrees. All three angles share the road, so both given angles must come off the \\(180\\).",
        "misconceptionId": "G4-ANGLELINE:d9-B"
      },
      {
        "text": "\\(130\\) degrees",
        "correct": false,
        "feedback": "Chose \\(130\\) degrees. Added the two given angles and offered their total instead of what is left of the road. That total is what comes away from \\(180\\), which leaves \\(50\\) degrees.",
        "misconceptionId": "G4-WRONGOP:d9-C"
      },
      {
        "text": "\\(60\\) degrees",
        "correct": false,
        "feedback": "Chose \\(60\\) degrees. Shared the \\(180\\) degrees equally between the three angles because three angles meet the road. Two of them are already fixed at \\(95\\) and \\(35\\), so the third is \\(50\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d9-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d9-B",
        "description": "Chose \\(85\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Left the \\(35\\) degrees out and took only the \\(95\\) degrees away from \\(180\\) degrees.",
        "remediation": "All three angles share the road, so both given angles must come off the \\(180\\)."
      },
      {
        "misconceptionId": "G4-WRONGOP:d9-C",
        "description": "Chose \\(130\\) degrees",
        "rootCause": "Wrong Operation Substituted — Added the two given angles and offered their total instead of what is left of the road.",
        "remediation": "That total is what comes away from \\(180\\), which leaves \\(50\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d9-D",
        "description": "Chose \\(60\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Shared the \\(180\\) degrees equally between the three angles because three angles meet the road.",
        "remediation": "Two of them are already fixed at \\(95\\) and \\(35\\), so the third is \\(50\\) degrees."
      }
    ]
  },
  {
    "itemId": "d10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "On a village map the start corner is at the bottom left of the grid. The clinic is \\(4\\) steps across and \\(11\\) steps up. The post office is \\(11\\) steps across and \\(4\\) steps up. The dairy is \\(11\\) steps across and \\(7\\) steps up. The first number says how far across and the second how far up. Which pair tells where the post office is?",
    "options": [
      {
        "text": "(\\(4\\), \\(11\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(11\\)). Took the post office's two counts in the order up first and across second, which is the clinic's place and not the post office's.",
        "misconceptionId": "G4-OTHER:d10-A"
      },
      {
        "text": "(\\(11\\), \\(4\\))",
        "correct": true,
        "feedback": "Correct. The post office is \\(11\\) steps across and \\(4\\) steps up, and across comes first, so the pair is (\\(11\\), \\(4\\))."
      },
      {
        "text": "(\\(11\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(11\\), \\(7\\)). Picked the wrong one of the two places that stand \\(11\\) steps across, and gave the dairy's up number of \\(7\\) instead of the post office's \\(4\\).",
        "misconceptionId": "G4-COORD:d10-C"
      },
      {
        "text": "(\\(12\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(12\\), \\(5\\)). Counted the start corner's own grid line as the first step in each direction, which pushed both of the post office's counts up by one.",
        "misconceptionId": "G4-GRIDCOUNT:d10-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-OTHER:d10-A",
        "description": "Chose (\\(4\\), \\(11\\))",
        "rootCause": "Not Yet Grouped (Grade 4) — Took the post office's two counts in the order up first and across second, which is the clinic's place and not the post office's.",
        "remediation": "Compare your working with the worked solution to find the step that went wrong."
      },
      {
        "misconceptionId": "G4-COORD:d10-C",
        "description": "Chose (\\(11\\), \\(7\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Picked the wrong one of the two places that stand \\(11\\) steps across, and gave the dairy's up number of \\(7\\) instead of the post office's \\(4\\).",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d10-D",
        "description": "Chose (\\(12\\), \\(5\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the start corner's own grid line as the first step in each direction, which pushed both of the post office's counts up by one.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "d11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Tara colours in half of a kolam pattern on squared paper. Her half has \\(13\\) coloured squares, and \\(3\\) of those squares lie on the vertical mirror line. The other half of the pattern is the mirror of her half in that line. How many coloured squares are in the whole pattern?",
    "options": [
      {
        "text": "The whole pattern has \\(26\\) coloured squares.",
        "correct": false,
        "feedback": "Chose \\(26\\) squares. Doubled the \\(13\\) straight off, which counts each of the \\(3\\) squares on the mirror line a second time even though they belong to both halves at once.",
        "misconceptionId": "G4-REFLECT:d11-A"
      },
      {
        "text": "The whole pattern has \\(13\\) coloured squares.",
        "correct": false,
        "feedback": "Chose \\(13\\) squares. Read Tara's coloured half as the finished pattern and never carried any of it across the mirror line.",
        "misconceptionId": "G4-REFLECT:d11-B"
      },
      {
        "text": "The whole pattern has \\(20\\) coloured squares.",
        "correct": false,
        "feedback": "Chose \\(20\\) squares. Took the \\(3\\) squares on the mirror line out of the pattern altogether and doubled only the \\(10\\) that lie off the line.",
        "misconceptionId": "G4-REFLECT:d11-C"
      },
      {
        "text": "The whole pattern has \\(23\\) coloured squares.",
        "correct": true,
        "feedback": "Correct. The \\(10\\) squares off the line come twice and the \\(3\\) on the line come once, so \\(10\\) and \\(10\\) and \\(3\\) make \\(23\\) coloured squares."
      }
    ],
    "backward": "Halves and quarters, from Chapter 5.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d11-A",
        "description": "Chose The whole pattern has \\(26\\) coloured squares.",
        "rootCause": "Reflection or Translation Moved Wrongly — Doubled the \\(13\\) straight off, which counts each of the \\(3\\) squares on the mirror line a second time even though they belong to both halves at once.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d11-B",
        "description": "Chose The whole pattern has \\(13\\) coloured squares.",
        "rootCause": "Reflection or Translation Moved Wrongly — Read Tara's coloured half as the finished pattern and never carried any of it across the mirror line.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:d11-C",
        "description": "Chose The whole pattern has \\(20\\) coloured squares.",
        "rootCause": "Reflection or Translation Moved Wrongly — Took the \\(3\\) squares on the mirror line out of the pattern altogether and doubled only the \\(10\\) that lie off the line.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "d12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "Diya's kolam has a triangle with corners A, B and C, shown in the picture on a dot grid that runs from \\(0\\) to \\(8\\) across and \\(0\\) to \\(12\\) up. She folds the whole pattern along the horizontal mirror line shown, the grid line \\(5\\) steps up. The first number says how far across and the second how far up. Which of these pairs is the place where corner A lands?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 404\" width=\"335\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 12; point A at (2, 8); point B at (6, 8); point C at (2, 6); a broken straight line labelled mirror line passes through (0, 5) and (8, 5); the object shape with vertices A, B, C is drawn.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 12; point A at (2, 8); point B at (6, 8); point C at (2, 6); a broken straight line labelled mirror line passes through (0, 5) and (8, 5); the object shape with vertices A, B, C is drawn.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<polygon class=\"shape-object\" points=\"90,146 202,146 90,202\" fill=\"#1f4fa3\" fill-opacity=\"0.16\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"270\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,370 267,365 267,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<line class=\"line\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#1f4fa3\" stroke-width=\"2.5\" stroke-dasharray=\"9 6\"/>\n<text class=\"line-label\" x=\"252\" y=\"224\" text-anchor=\"end\" font-size=\"14\" font-weight=\"bold\" fill=\"#1f4fa3\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">mirror line</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"90\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"138\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"202\" cy=\"146\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"138\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n<circle class=\"pt\" id=\"pt-C\" cx=\"90\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"220\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">C</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(2\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(5\\)). Folded corner A down as far as the fold line and left it resting there, counting the \\(3\\) steps to the line once; a fold carries the corner \\(3\\) steps past the line as well.",
        "misconceptionId": "G4-SYMLINE:d12-A"
      },
      {
        "text": "(\\(5\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(5\\), \\(8\\)). Added the \\(3\\) steps to the across number and kept the up number at \\(8\\), but folding along a horizontal line sends a corner down the grid and never along its row.",
        "misconceptionId": "G4-COORD:d12-B"
      },
      {
        "text": "(\\(2\\), \\(2\\))",
        "correct": true,
        "feedback": "Correct. A is \\(8 − 5 = 3\\) steps above the fold line, so it lands \\(3\\) steps below it: \\(5 − 3 = 2\\) up, with the across number still \\(2\\), giving (\\(2\\), \\(2\\))."
      },
      {
        "text": "(\\(2\\), \\(11\\))",
        "correct": false,
        "feedback": "Chose (\\(2\\), \\(11\\)). Added the \\(3\\) steps to corner A's own up number, carrying it further above the fold line instead of across to the other side of it.",
        "misconceptionId": "G4-COORD:d12-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d12-A",
        "description": "Chose (\\(2\\), \\(5\\))",
        "rootCause": "Lines of Symmetry Miscounted — Folded corner A down as far as the fold line and left it resting there, counting the \\(3\\) steps to the line once; a fold carries the corner \\(3\\) steps past the line as well.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-COORD:d12-B",
        "description": "Chose (\\(5\\), \\(8\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the \\(3\\) steps to the across number and kept the up number at \\(8\\), but folding along a horizontal line sends a corner down the grid and never along its row.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d12-D",
        "description": "Chose (\\(2\\), \\(11\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the \\(3\\) steps to corner A's own up number, carrying it further above the fold line instead of across to the other side of it.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "d13",
    "order": 13,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Rohan stands at the signpost facing north. He makes a quarter turn to his right, and then he makes a second quarter turn to his right. A quarter turn is a right angle of \\(90\\) degrees. How big is the turn from the direction he began in to the direction he faces at the end?",
    "options": [
      {
        "text": "A quarter turn, which is \\(1\\) right angle",
        "correct": false,
        "feedback": "Chose a quarter turn. Counted the first of the two turns made and left the second one out. Both quarter turns belong to the turn from his first direction to his last.",
        "misconceptionId": "G4-ROTSYM:d13-A"
      },
      {
        "text": "Three quarter turns, which is \\(3\\) right angles",
        "correct": false,
        "feedback": "Chose three quarter turns. Counted the three directions he faces, north, east and south, instead of the two turns between those directions. Two quarter turns make a half turn.",
        "misconceptionId": "G4-ROTSYM:d13-B"
      },
      {
        "text": "A full turn, which is \\(4\\) right angles",
        "correct": false,
        "feedback": "Chose a full turn. Treated two turns to the right as going the whole way round to the start. He ends up facing south, which is opposite north, not north itself.",
        "misconceptionId": "G4-ROTSYM:d13-C"
      },
      {
        "text": "A half turn, which is \\(2\\) right angles",
        "correct": true,
        "feedback": "Correct. Two quarter turns to the right take Rohan from north to east and then on to south, and \\(90\\) degrees and \\(90\\) degrees make a half turn of \\(180\\) degrees."
      }
    ],
    "backward": "Left and right turns, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d13-A",
        "description": "Chose A quarter turn, which is \\(1\\) right angle",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the first of the two turns made and left the second one out.",
        "remediation": "Both quarter turns belong to the turn from his first direction to his last."
      },
      {
        "misconceptionId": "G4-ROTSYM:d13-B",
        "description": "Chose Three quarter turns, which is \\(3\\) right angles",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted the three directions he faces, north, east and south, instead of the two turns between those directions.",
        "remediation": "Two quarter turns make a half turn."
      },
      {
        "misconceptionId": "G4-ROTSYM:d13-C",
        "description": "Chose A full turn, which is \\(4\\) right angles",
        "rootCause": "Order of Rotational Symmetry Miscounted — Treated two turns to the right as going the whole way round to the start.",
        "remediation": "He ends up facing south, which is opposite north, not north itself."
      }
    ]
  },
  {
    "itemId": "d14",
    "order": 14,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Aarav spins a pinwheel toy with \\(4\\) equal bent vanes. Which statement about the pinwheel is true?",
    "options": [
      {
        "text": "The pinwheel fits onto itself after a quarter turn and has \\(4\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose a quarter turn with \\(4\\) lines of symmetry. Counted one fold line along each of the four equal vanes, but every vane bends the same way round, so a fold lays a vane bending one way on top of a vane bending the other way.",
        "misconceptionId": "G4-GRIDCOUNT:d14-A"
      },
      {
        "text": "The pinwheel has \\(4\\) lines of symmetry but does not fit onto itself after any turn smaller than a full turn.",
        "correct": false,
        "feedback": "Chose \\(4\\) lines of symmetry with no turn. Took the four equal vanes to give four fold lines and then ruled out every turn, as though a shape with fold lines could not also fit onto itself after a turn.",
        "misconceptionId": "G4-ROTSYM:d14-B"
      },
      {
        "text": "The pinwheel fits onto itself after a quarter turn and has no line of symmetry.",
        "correct": true,
        "feedback": "Correct. A quarter turn carries each vane onto the next vane, which bends the same way, so the outline matches, and no fold lays one half of the toy on the other."
      },
      {
        "text": "The pinwheel has no line of symmetry and does not fit onto itself after any turn smaller than a full turn.",
        "correct": false,
        "feedback": "Chose no line of symmetry with no turn. Ruled out the quarter turn as well as the fold lines because the vanes are bent, but a quarter turn leaves each bent vane exactly where the vane before it was.",
        "misconceptionId": "G4-ROTSYM:d14-D"
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:d14-A",
        "description": "Chose The pinwheel fits onto itself after a quarter turn and has \\(4\\) lines of symmetry.",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted one fold line along each of the four equal vanes, but every vane bends the same way round, so a fold lays a vane bending one way on top of a vane bending the other way.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-ROTSYM:d14-B",
        "description": "Chose The pinwheel has \\(4\\) lines of symmetry but does not fit onto itself after any turn smaller than a full turn.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Took the four equal vanes to give four fold lines and then ruled out every turn, as though a shape with fold lines could not also fit onto itself after a turn.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d14-D",
        "description": "Chose The pinwheel has no line of symmetry and does not fit onto itself after any turn smaller than a full turn.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Ruled out the quarter turn as well as the fold lines because the vanes are bent, but a quarter turn leaves each bent vane exactly where the vane before it was.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d15",
    "order": 15,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Zoya measures the angle between a ladder and the wall it leans on. Her protractor's outer scale numbers run \\(0\\) to \\(180\\) from the left and its inner scale numbers run \\(0\\) to \\(180\\) from the right. This time she lines the protractor up badly, so neither arm lies on a \\(0\\) mark: the wall's edge lies along the \\(60\\) mark of the outer scale and the ladder's edge passes the \\(80\\) mark of that same outer scale. How big is the angle?",
    "options": [
      {
        "text": "\\(20\\) degrees",
        "correct": true,
        "feedback": "Correct. Both arms are read on the outer scale, so the angle is the gap between the two marks: \\(80\\) take away \\(60\\) leaves \\(20\\) degrees."
      },
      {
        "text": "\\(25\\) degrees",
        "correct": false,
        "feedback": "Chose \\(25\\) degrees. Slid one mark too far along the outer scale and read the ladder's edge at \\(85\\), the marks there being \\(5\\) degrees apart. From the \\(60\\) mark to the \\(80\\) mark is \\(20\\) degrees.",
        "misconceptionId": "G4-PROTRACTOR:d15-B"
      },
      {
        "text": "\\(80\\) degrees",
        "correct": false,
        "feedback": "Chose \\(80\\) degrees. Read off the number the ladder's edge passes as though the wall's edge lay on a \\(0\\) mark, so the \\(60\\) mark it really lies along was never used. The angle is the gap between the two marks.",
        "misconceptionId": "G4-STOPPED:d15-C"
      },
      {
        "text": "\\(10\\) degrees",
        "correct": false,
        "feedback": "Chose \\(10\\) degrees. Counted on from the ladder's \\(80\\) mark to the \\(90\\) mark instead of back to the wall's \\(60\\) mark. The angle reaches from one arm to the other, which is \\(80\\) take away \\(60\\).",
        "misconceptionId": "G4-WRONGOP:d15-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-PROTRACTOR:d15-B",
        "description": "Chose \\(25\\) degrees",
        "rootCause": "Angle Read on the Wrong Protractor Ring — Slid one mark too far along the outer scale and read the ladder's edge at \\(85\\), the marks there being \\(5\\) degrees apart.",
        "remediation": "From the \\(60\\) mark to the \\(80\\) mark is \\(20\\) degrees."
      },
      {
        "misconceptionId": "G4-STOPPED:d15-C",
        "description": "Chose \\(80\\) degrees",
        "rootCause": "Last Step Missing (Stopped Too Soon) — Read off the number the ladder's edge passes as though the wall's edge lay on a \\(0\\) mark, so the \\(60\\) mark it really lies along was never used.",
        "remediation": "The angle is the gap between the two marks."
      },
      {
        "misconceptionId": "G4-WRONGOP:d15-D",
        "description": "Chose \\(10\\) degrees",
        "rootCause": "Wrong Operation Substituted — Counted on from the ladder's \\(80\\) mark to the \\(90\\) mark instead of back to the wall's \\(60\\) mark.",
        "remediation": "The angle reaches from one arm to the other, which is \\(80\\) take away \\(60\\)."
      }
    ]
  },
  {
    "itemId": "d16",
    "order": 16,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a library shelf grid, with the corner of the room at the bottom left. The atlas is at point A. The globe stands in the same column as the atlas, \\(10\\) steps up from the room corner. The first number says how far across and the second how far up. What is the pair for the globe?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 404\" width=\"391\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 12; point A is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 12; point A is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"326\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,370 323,365 323,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"230\" cy=\"286\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"237\" y=\"304\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(10\\), \\(7\\))",
        "correct": false,
        "feedback": "Chose (\\(10\\), \\(7\\)). Wrote the \\(10\\) steps up as the first number of the pair, so the globe's two numbers came out swapped.",
        "misconceptionId": "G4-COORD:d16-A"
      },
      {
        "text": "(\\(7\\), \\(10\\))",
        "correct": true,
        "feedback": "Correct. The same column means the same across number, and the atlas is \\(7\\) across, so the globe is at (\\(7\\), \\(10\\))."
      },
      {
        "text": "(\\(3\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(10\\)). Used the atlas's up number \\(3\\) as the across number, when it is the atlas's across number \\(7\\) that the column shares.",
        "misconceptionId": "G4-COORD:d16-C"
      },
      {
        "text": "(\\(6\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(10\\)). Counted the grid lines across to the atlas without counting the line the atlas itself stands on, so the across number fell one short.",
        "misconceptionId": "G4-GRIDCOUNT:d16-D"
      }
    ],
    "backward": "Perpendicular and parallel lines, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d16-A",
        "description": "Chose (\\(10\\), \\(7\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Wrote the \\(10\\) steps up as the first number of the pair, so the globe's two numbers came out swapped.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d16-C",
        "description": "Chose (\\(3\\), \\(10\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Used the atlas's up number \\(3\\) as the across number, when it is the atlas's across number \\(7\\) that the column shares.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d16-D",
        "description": "Chose (\\(6\\), \\(10\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid lines across to the atlas without counting the line the atlas itself stands on, so the across number fell one short.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "d17",
    "order": 17,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Sneha writes the block capital letter X on the school board in a plain font. The letter is taller than it is wide, and its four arms are all the same length. How many lines of symmetry does the letter X have?",
    "options": [
      {
        "text": "The letter X has \\(4\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose \\(4\\) lines. Counted one fold line along each of the four arms of the X, but each fold runs along two opposite arms at the same time, so four arms give only two folds.",
        "misconceptionId": "G4-GRIDCOUNT:d17-A"
      },
      {
        "text": "The letter X has \\(1\\) line of symmetry.",
        "correct": false,
        "feedback": "Chose \\(1\\) line. Found the upright fold down the middle of the X and stopped there, leaving out the fold across the middle, which matches the two upper arms to the two lower ones.",
        "misconceptionId": "G4-SYMLINE:d17-B"
      },
      {
        "text": "The letter X has no line of symmetry.",
        "correct": false,
        "feedback": "Chose no line. Took a letter built only from slanting strokes to have no fold at all, since neither stroke stands upright, and never tested the line down the middle.",
        "misconceptionId": "G4-SYMLINE:d17-C"
      },
      {
        "text": "The letter X has \\(2\\) lines of symmetry.",
        "correct": true,
        "feedback": "Correct. The X folds down the middle, swapping left and right arms, and across the middle, swapping upper and lower arms, so it has \\(2\\) lines of symmetry."
      }
    ],
    "backward": "Symmetry, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:d17-A",
        "description": "Chose The letter X has \\(4\\) lines of symmetry.",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted one fold line along each of the four arms of the X, but each fold runs along two opposite arms at the same time, so four arms give only two folds.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-SYMLINE:d17-B",
        "description": "Chose The letter X has \\(1\\) line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Found the upright fold down the middle of the X and stopped there, leaving out the fold across the middle, which matches the two upper arms to the two lower ones.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d17-C",
        "description": "Chose The letter X has no line of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Took a letter built only from slanting strokes to have no fold at all, since neither stroke stands upright, and never tested the line down the middle.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d18",
    "order": 18,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A robot toy is at the point A and has to reach the point B, both shown in the picture on a floor grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(8\\) up. The first number says how far across and the second how far up. The robot can slide right, left, up or down, and one straight slide is enough. Which slide takes it from A to B?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 292\" width=\"447\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 8; point A at (10, 3); point B at (3, 3).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 8; point A at (10, 3); point B at (3, 3).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-A\" cx=\"314\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"321\" y=\"166\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">A</text>\n<circle class=\"pt\" id=\"pt-B\" cx=\"118\" cy=\"174\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"111\" y=\"166\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">B</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(6\\) steps to the left",
        "correct": false,
        "feedback": "Chose \\(6\\) steps to the left. Counted the grid line the robot starts on as the first step, so one step of the seven went missing and the robot would stop one line short of B.",
        "misconceptionId": "G4-GRIDCOUNT:d18-A"
      },
      {
        "text": "\\(7\\) steps to the left",
        "correct": true,
        "feedback": "Correct. A and B are on the same row, and the across number falls from \\(10\\) to \\(3\\), so the robot slides \\(10 − 3 = 7\\) steps to the left."
      },
      {
        "text": "\\(13\\) steps to the left",
        "correct": false,
        "feedback": "Chose \\(13\\) steps to the left. Added the two across numbers, \\(10 + 3\\), rather than taking the smaller from the larger, which sends the robot far past the edge of the grid.",
        "misconceptionId": "G4-COORD:d18-C"
      },
      {
        "text": "\\(7\\) steps to the right",
        "correct": false,
        "feedback": "Chose \\(7\\) steps to the right. Worked out the gap of \\(7\\) correctly but slid the robot away from B, towards the larger across numbers, when B lies at the smaller across number.",
        "misconceptionId": "G4-REFLECT:d18-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:d18-A",
        "description": "Chose \\(6\\) steps to the left",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid line the robot starts on as the first step, so one step of the seven went missing and the robot would stop one line short of B.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-COORD:d18-C",
        "description": "Chose \\(13\\) steps to the left",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the two across numbers, \\(10 + 3\\), rather than taking the smaller from the larger, which sends the robot far past the edge of the grid.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-REFLECT:d18-D",
        "description": "Chose \\(7\\) steps to the right",
        "rootCause": "Reflection or Translation Moved Wrongly — Worked out the gap of \\(7\\) correctly but slid the robot away from B, towards the larger across numbers, when B lies at the smaller across number.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "d19",
    "order": 19,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "The angle shown in the picture is the one between Tara's open door and its frame. It is bigger than a right angle of \\(90\\) degrees and smaller than a straight line of \\(180\\) degrees, and it lies nearer to the right angle than to the straight line. Which is the best estimate of that angle?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 221.461 197.854\" width=\"221.461\" height=\"197.854\" role=\"img\" aria-label=\"2 rays from one point, drawn in order round the point; no angle is marked.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 rays from one point, drawn in order round the point; no angle is marked.</title>\n<line class=\"ray\" x1=\"80.861\" y1=\"137.854\" x2=\"161.461\" y2=\"137.854\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"80.861\" y1=\"137.854\" x2=\"60\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(105\\) degrees",
        "correct": true,
        "feedback": "Correct. Of the sizes above \\(90\\) degrees, only \\(105\\) degrees is closer to \\(90\\) degrees than to \\(180\\) degrees: it is \\(15\\) degrees from one and \\(75\\) degrees from the other."
      },
      {
        "text": "\\(135\\) degrees",
        "correct": false,
        "feedback": "Chose \\(135\\) degrees. Chose the size midway between the two benchmarks without testing which benchmark the angle sits closer to. \\(135\\) degrees is \\(45\\) degrees from each of them.",
        "misconceptionId": "G4-INCOMPLETE:d19-B"
      },
      {
        "text": "\\(85\\) degrees",
        "correct": false,
        "feedback": "Chose \\(85\\) degrees. Read \"nearer to the right angle\" as \"just below the right angle\" and chose a size under \\(90\\) degrees. The question says the angle is bigger than a right angle.",
        "misconceptionId": "G4-ANGLESIZE:d19-C"
      },
      {
        "text": "\\(170\\) degrees",
        "correct": false,
        "feedback": "Chose \\(170\\) degrees. Read \"nearer to\" as \"close up to the straight line\" and picked a size just short of \\(180\\) degrees. That size is nearest the straight line, not the right angle.",
        "misconceptionId": "G4-ANGLELINE:d19-D"
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:d19-B",
        "description": "Chose \\(135\\) degrees",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Chose the size midway between the two benchmarks without testing which benchmark the angle sits closer to.",
        "remediation": "\\(135\\) degrees is \\(45\\) degrees from each of them."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d19-C",
        "description": "Chose \\(85\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Read \"nearer to the right angle\" as \"just below the right angle\" and chose a size under \\(90\\) degrees.",
        "remediation": "The question says the angle is bigger than a right angle."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d19-D",
        "description": "Chose \\(170\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Read \"nearer to\" as \"close up to the straight line\" and picked a size just short of \\(180\\) degrees.",
        "remediation": "That size is nearest the straight line, not the right angle."
      }
    ]
  },
  {
    "itemId": "d20",
    "order": 20,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Sneha lays four tiles in a rangoli: an equilateral triangle, a square, a regular hexagon with six equal sides, and an isosceles triangle with exactly two equal sides. Counting the position each shape starts in, which of the four fits onto its own outline in the fewest positions in one full turn?",
    "options": [
      {
        "text": "The equilateral triangle fits onto itself in the fewest positions.",
        "correct": false,
        "feedback": "Chose the equilateral triangle. Took the three turns that fit the equilateral triangle to be one and the same turn made again, giving it one position, and allowed the isosceles triangle a second position for its fold line.",
        "misconceptionId": "G4-ROTSYM:d20-A"
      },
      {
        "text": "The square fits onto itself in the fewest positions.",
        "correct": false,
        "feedback": "Chose the square. Counted only the half turn for the square, as a rectangle fits, giving it two positions, and gave the isosceles triangle three, one for each of its corners.",
        "misconceptionId": "G4-ROTSYM:d20-B"
      },
      {
        "text": "The isosceles triangle fits onto itself in the fewest positions.",
        "correct": true,
        "feedback": "Correct. The equilateral triangle fits in \\(3\\) positions, the square in \\(4\\) and the hexagon in \\(6\\), while the isosceles triangle has no turn smaller than a full turn that fits it, so it fits in \\(1\\) position."
      },
      {
        "text": "The regular hexagon fits onto itself in the fewest positions.",
        "correct": false,
        "feedback": "Chose the regular hexagon. Took the shape with the smallest turn to be the shape with the fewest positions, and the hexagon's turn of \\(60\\) degrees is the smallest of the four; a small turn means more positions, not fewer.",
        "misconceptionId": "G4-ROTSYM:d20-D"
      }
    ],
    "backward": "Naming triangles, from Chapter 9.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:d20-A",
        "description": "Chose The equilateral triangle fits onto itself in the fewest positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Took the three turns that fit the equilateral triangle to be one and the same turn made again, giving it one position, and allowed the isosceles triangle a second position for its fold line.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d20-B",
        "description": "Chose The square fits onto itself in the fewest positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted only the half turn for the square, as a rectangle fits, giving it two positions, and gave the isosceles triangle three, one for each of its corners.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:d20-D",
        "description": "Chose The regular hexagon fits onto itself in the fewest positions.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Took the shape with the smallest turn to be the shape with the fewest positions, and the hexagon's turn of \\(60\\) degrees is the smallest of the four; a small turn means more positions, not fewer.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "d21",
    "order": 21,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A folding chair's seat bar is straight, and the chair's back and one side strut are fixed on it at the same place, both on the same side. A right angle is \\(90\\) degrees. Three angles lie together on the straight bar and add up to \\(180\\) degrees. Going round in order from the bar, the angle between the bar and the chair's back is a right angle, the angle between the back and the strut is \\(35\\) degrees, and the angle between the strut and the bar on the far side is called \\(x\\). How big is the angle \\(x\\)?",
    "options": [
      {
        "text": "\\(50\\) degrees",
        "correct": false,
        "feedback": "Chose \\(50\\) degrees. Rounded the \\(35\\) degrees up to \\(40\\) before taking the two angles off the bar. Using \\(35\\) itself leaves \\(55\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:d21-A"
      },
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Left the \\(35\\) degrees out and took only the right angle off the bar, so \\(180\\) take away \\(90\\) was worked out. The strut's angle sits beyond the back, so both angles come off the \\(180\\).",
        "misconceptionId": "G4-ANGLELINE:d21-B"
      },
      {
        "text": "\\(125\\) degrees",
        "correct": false,
        "feedback": "Chose \\(125\\) degrees. Put the right angle and the \\(35\\) degrees together and gave their total as the answer. That total is what the bar loses, leaving \\(55\\) degrees for the strut.",
        "misconceptionId": "G4-ANGLESIZE:d21-C"
      },
      {
        "text": "\\(55\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(90\\) and \\(35\\) make \\(125\\), and \\(180\\) take away \\(125\\) leaves \\(55\\) degrees."
      }
    ],
    "backward": "Right angles, from Stage 4.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:d21-A",
        "description": "Chose \\(50\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Rounded the \\(35\\) degrees up to \\(40\\) before taking the two angles off the bar.",
        "remediation": "Using \\(35\\) itself leaves \\(55\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:d21-B",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Left the \\(35\\) degrees out and took only the right angle off the bar, so \\(180\\) take away \\(90\\) was worked out.",
        "remediation": "The strut's angle sits beyond the back, so both angles come off the \\(180\\)."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:d21-C",
        "description": "Chose \\(125\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Put the right angle and the \\(35\\) degrees together and gave their total as the answer.",
        "remediation": "That total is what the bar loses, leaving \\(55\\) degrees for the strut."
      }
    ]
  },
  {
    "itemId": "d22",
    "order": 22,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "On a school ground map the corner of the field is at the bottom left of the grid. A cone stands at (\\(4\\), \\(5\\)). Vihaan moves the cone \\(4\\) steps up, keeping it in the same column. The first number says how far across and the second how far up. Which pair gives the cone's new place?",
    "options": [
      {
        "text": "(\\(8\\), \\(5\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(5\\)). Added the \\(4\\) steps to the across number, as though the cone had been moved sideways, so the up number never changed at all.",
        "misconceptionId": "G4-COORD:d22-A"
      },
      {
        "text": "(\\(9\\), \\(4\\))",
        "correct": false,
        "feedback": "Chose (\\(9\\), \\(4\\)). Worked out the new up number of \\(9\\) correctly and then wrote it in front of the across number, turning the pair round.",
        "misconceptionId": "G4-COORD:d22-B"
      },
      {
        "text": "(\\(4\\), \\(9\\))",
        "correct": true,
        "feedback": "Correct. A move up changes only the second number, and \\(5 + 4 = 9\\), so the cone's new place is (\\(4\\), \\(9\\))."
      },
      {
        "text": "(\\(4\\), \\(8\\))",
        "correct": false,
        "feedback": "Chose (\\(4\\), \\(8\\)). Counted the grid line the cone starts on as the first of the \\(4\\) steps up, which stops the cone one line below its new place.",
        "misconceptionId": "G4-GRIDCOUNT:d22-D"
      }
    ],
    "backward": "Column addition and subtraction, from Chapter 2.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:d22-A",
        "description": "Chose (\\(8\\), \\(5\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the \\(4\\) steps to the across number, as though the cone had been moved sideways, so the up number never changed at all.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:d22-B",
        "description": "Chose (\\(9\\), \\(4\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Worked out the new up number of \\(9\\) correctly and then wrote it in front of the across number, turning the pair round.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-GRIDCOUNT:d22-D",
        "description": "Chose (\\(4\\), \\(8\\))",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid line the cone starts on as the first of the \\(4\\) steps up, which stops the cone one line below its new place.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      }
    ]
  },
  {
    "itemId": "d23",
    "order": 23,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Meera folds a square paper napkin in half and then in half again, so there are four layers. She cuts some small shapes out of the middle of the folded napkin, away from every fold, and opens it flat. The opened napkin has \\(12\\) holes. How many shapes did she cut out of the folded napkin?",
    "options": [
      {
        "text": "Meera cut out \\(3\\) shapes from the folded napkin.",
        "correct": true,
        "feedback": "Correct. Two folds make \\(4\\) layers and each shape leaves one hole per layer, so \\(4\\) threes make \\(12\\) and \\(3\\) shapes were cut."
      },
      {
        "text": "Meera cut out \\(6\\) shapes from the folded napkin.",
        "correct": false,
        "feedback": "Chose \\(6\\) shapes. Shared the \\(12\\) holes between two layers only, counting the first fold and leaving the second fold out of the layer count.",
        "misconceptionId": "G4-SYMLINE:d23-B"
      },
      {
        "text": "Meera cut out \\(12\\) shapes from the folded napkin.",
        "correct": false,
        "feedback": "Chose \\(12\\) shapes. Gave each hole a cut of its own, so the four layers played no part and every hole was treated as a separate shape.",
        "misconceptionId": "G4-SYMLINE:d23-C"
      },
      {
        "text": "Meera cut out \\(8\\) shapes from the folded napkin.",
        "correct": false,
        "feedback": "Chose \\(8\\) shapes. Took the \\(4\\) layers away from the \\(12\\) holes instead of sharing the holes equally among the layers.",
        "misconceptionId": "G4-SYMLINE:d23-D"
      }
    ],
    "backward": "Multiplying by a single digit, from Chapter 3.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:d23-B",
        "description": "Chose Meera cut out \\(6\\) shapes from the folded napkin.",
        "rootCause": "Lines of Symmetry Miscounted — Shared the \\(12\\) holes between two layers only, counting the first fold and leaving the second fold out of the layer count.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d23-C",
        "description": "Chose Meera cut out \\(12\\) shapes from the folded napkin.",
        "rootCause": "Lines of Symmetry Miscounted — Gave each hole a cut of its own, so the four layers played no part and every hole was treated as a separate shape.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:d23-D",
        "description": "Chose Meera cut out \\(8\\) shapes from the folded napkin.",
        "rootCause": "Lines of Symmetry Miscounted — Took the \\(4\\) layers away from the \\(12\\) holes instead of sharing the holes equally among the layers.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "d24",
    "order": 24,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A photograph is pinned at the point M on the notice board grid shown in the picture, which runs from \\(0\\) to \\(8\\) across and \\(0\\) to \\(12\\) up, and an empty pin waits at the point N. The first number says how far across and the second how far up. Sneha moves the photograph to the empty pin with one straight slide, up, down, left or right. Which slide does she use?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 404\" width=\"335\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 12; point M at (6, 10); point N at (6, 2).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 12; point M at (6, 10); point N at (6, 2).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"258\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"270\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,370 267,365 267,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-M\" cx=\"202\" cy=\"90\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"82\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">M</text>\n<circle class=\"pt\" id=\"pt-N\" cx=\"202\" cy=\"314\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"209\" y=\"306\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">N</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(8\\) steps up",
        "correct": false,
        "feedback": "Chose \\(8\\) steps up. Counted the gap of \\(8\\) along the column correctly but slid the photograph towards the top of the board, away from N, which sits lower down than M.",
        "misconceptionId": "G4-REFLECT:d24-A"
      },
      {
        "text": "\\(8\\) steps down",
        "correct": true,
        "feedback": "Correct. M and N are in the same column, and the up number falls from \\(10\\) to \\(2\\), so the photograph slides \\(10 − 2 = 8\\) steps down."
      },
      {
        "text": "\\(8\\) steps to the left",
        "correct": false,
        "feedback": "Chose \\(8\\) steps to the left. Used the right number of steps but changed the across number, although M and N share the across number \\(6\\) and differ only in how far up they are.",
        "misconceptionId": "G4-COORD:d24-C"
      },
      {
        "text": "\\(2\\) steps down",
        "correct": false,
        "feedback": "Chose \\(2\\) steps down. Read N's up number \\(2\\) as the number of steps to slide, when that \\(2\\) tells how high N is above the bottom of the board, not how far the photograph must travel.",
        "misconceptionId": "G4-REFLECT:d24-D"
      }
    ],
    "backward": "Reading a scale, from Chapter 7.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:d24-A",
        "description": "Chose \\(8\\) steps up",
        "rootCause": "Reflection or Translation Moved Wrongly — Counted the gap of \\(8\\) along the column correctly but slid the photograph towards the top of the board, away from N, which sits lower down than M.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-COORD:d24-C",
        "description": "Chose \\(8\\) steps to the left",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Used the right number of steps but changed the across number, although M and N share the across number \\(6\\) and differ only in how far up they are.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-REFLECT:d24-D",
        "description": "Chose \\(2\\) steps down",
        "rootCause": "Reflection or Translation Moved Wrongly — Read N's up number \\(2\\) as the number of steps to slide, when that \\(2\\) tells how high N is above the bottom of the board, not how far the photograph must travel.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  }
];

const recheckItems = [
  {
    "itemId": "r1",
    "order": 1,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Ananya is putting away the four angle cards that came in her set-square box, and every card carries an angle size. An acute angle is smaller than a right angle. Which card's angle is acute?",
    "options": [
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Counted the right angle itself as acute, taking acute to mean \"up to a right angle\". A right angle of \\(90\\) degrees is neither acute nor obtuse.",
        "misconceptionId": "G4-ANGLESIZE:r1-A"
      },
      {
        "text": "\\(15\\) degrees",
        "correct": true,
        "feedback": "Correct. A right angle is \\(90\\) degrees, and \\(15\\) degrees is the only card below that, so it is the acute one."
      },
      {
        "text": "\\(105\\) degrees",
        "correct": false,
        "feedback": "Chose \\(105\\) degrees. Picked the card just past the right angle, swapping acute for obtuse. \\(105\\) degrees is bigger than \\(90\\) degrees, so that card is obtuse.",
        "misconceptionId": "G4-ANGLESIZE:r1-C"
      },
      {
        "text": "\\(180\\) degrees",
        "correct": false,
        "feedback": "Chose \\(180\\) degrees. Took the straight line to be the smallest type because its two arms lie flat along one line. \\(180\\) degrees is the biggest size on the four cards.",
        "misconceptionId": "G4-ANGLELINE:r1-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for sorting angle sizes written in degrees into types against a right angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:r1-A",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Counted the right angle itself as acute, taking acute to mean \"up to a right angle\".",
        "remediation": "A right angle of \\(90\\) degrees is neither acute nor obtuse."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r1-C",
        "description": "Chose \\(105\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Picked the card just past the right angle, swapping acute for obtuse.",
        "remediation": "\\(105\\) degrees is bigger than \\(90\\) degrees, so that card is obtuse."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r1-D",
        "description": "Chose \\(180\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took the straight line to be the smallest type because its two arms lie flat along one line.",
        "remediation": "\\(180\\) degrees is the biggest size on the four cards."
      }
    ]
  },
  {
    "itemId": "r2",
    "order": 2,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "The picture shows the nut that holds a bicycle wheel in place, and every side of the nut is the same length. A dashed fold line is marked across it. Call \\(x\\) the turn that carries one corner of the nut round onto the corner next to it; no smaller turn lays the nut back on its own outline, and turns of that size, one after another, bring the nut round to where it began. A full turn is \\(360\\) degrees. How big is the turn \\(x\\)?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 297.8 282.12\" width=\"297.8\" height=\"282.12\" role=\"img\" aria-label=\"A polygon ABCDEF with six sides; a dashed line through A and D.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A polygon ABCDEF with six sides; a dashed line through A and D.</title>\n<polygon class=\"shape\" data-names=\"ABCDEF\" points=\"113.8,201.855 184,201.855 219.1,141.06 184,80.265 113.8,80.265 78.7,141.06\" fill=\"none\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/>\n<line class=\"mirror\" x1=\"102.1\" y1=\"222.12\" x2=\"195.7\" y2=\"60\" stroke=\"#0b7a9e\" stroke-width=\"2\" stroke-dasharray=\"6 4\" stroke-linecap=\"round\"/>\n<text class=\"vertex\" x=\"107.3\" y=\"213.113\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">A</text>\n<text class=\"vertex\" x=\"190.5\" y=\"213.113\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">B</text>\n<text class=\"vertex\" x=\"232.1\" y=\"141.06\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">C</text>\n<text class=\"vertex\" x=\"190.5\" y=\"69.007\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">D</text>\n<text class=\"vertex\" x=\"107.3\" y=\"69.007\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">E</text>\n<text class=\"vertex\" x=\"65.7\" y=\"141.06\" text-anchor=\"middle\" dominant-baseline=\"central\" font-size=\"15\" fill=\"#1d2a3a\" font-style=\"italic\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">F</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(30\\) degrees",
        "correct": false,
        "feedback": "Chose \\(30\\) degrees. Shared \\(360\\) degrees by \\(12\\), counting one turn for every corner of the nut and one more for every side, so twelve turns were shared out where the nut makes only six.",
        "misconceptionId": "G4-ROTSYM:r2-A"
      },
      {
        "text": "\\(180\\) degrees",
        "correct": false,
        "feedback": "Chose \\(180\\) degrees. Counted two positions only, the one the nut is in and the one the marked turn carries it to, and shared \\(360\\) degrees by \\(2\\), although the marked turn can be made again and again before the nut is round.",
        "misconceptionId": "G4-ROTSYM:r2-B"
      },
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Gave a right angle straight off without counting the sides of the nut at all; a nut of six equal sides turns through less than a right angle to carry one corner onto the next.",
        "misconceptionId": "G4-ROTSYM:r2-C"
      },
      {
        "text": "\\(60\\) degrees",
        "correct": true,
        "feedback": "Correct. The nut has six equal sides, so six turns of the marked size carry it right round, and \\(360\\) degrees shared by \\(6\\) makes the turn marked \\(x\\) \\(60\\) degrees."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the smallest turn that fits a regular shape onto its own outline by sharing a full turn of \\(360\\) degrees by the number of sides it is shown to have.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:r2-A",
        "description": "Chose \\(30\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Shared \\(360\\) degrees by \\(12\\), counting one turn for every corner of the nut and one more for every side, so twelve turns were shared out where the nut makes only six.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r2-B",
        "description": "Chose \\(180\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Counted two positions only, the one the nut is in and the one the marked turn carries it to, and shared \\(360\\) degrees by \\(2\\), although the marked turn can be made again and again before the nut is round.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-ROTSYM:r2-C",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Order of Rotational Symmetry Miscounted — Gave a right angle straight off without counting the sides of the nut at all; a nut of six equal sides turns through less than a right angle to carry one corner onto the next.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      }
    ]
  },
  {
    "itemId": "r3",
    "order": 3,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "A ladder and a plank lean against the same wall with their feet at the same place on flat ground, and the ground runs straight away from that place. Three angles lie together on the straight ground and add up to \\(180\\) degrees. Taken in order from the ground up past the ladder to the plank, the angle between the ground and the ladder is \\(70\\) degrees, the angle between the ladder and the plank is \\(15\\) degrees, and the angle between the plank and the ground on the far side is called \\(x\\). How big is the angle \\(x\\)?",
    "options": [
      {
        "text": "\\(110\\) degrees",
        "correct": false,
        "feedback": "Chose \\(110\\) degrees. Stopped after taking the ladder's \\(70\\) degrees off the ground and never used the \\(15\\) degrees between the ladder and the plank. Those two angles make \\(85\\) together, and that is what the \\(180\\) loses.",
        "misconceptionId": "G4-ANGLELINE:r3-A"
      },
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Gave a right angle for the plank without using either given angle, as though anything leaning on a wall stands square to the ground. The working is \\(180\\) take away \\(85\\), which is \\(95\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:r3-B"
      },
      {
        "text": "\\(95\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(70\\) and \\(15\\) make \\(85\\), and \\(180\\) take away \\(85\\) leaves \\(95\\) degrees."
      },
      {
        "text": "\\(100\\) degrees",
        "correct": false,
        "feedback": "Chose \\(100\\) degrees. Rounded the \\(15\\) degrees down to \\(10\\) before adding, so \\(80\\) was taken from \\(180\\) instead of \\(85\\). Keeping \\(15\\) as it is leaves \\(95\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:r3-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the third of three angles that lie together on one straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:r3-A",
        "description": "Chose \\(110\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Stopped after taking the ladder's \\(70\\) degrees off the ground and never used the \\(15\\) degrees between the ladder and the plank.",
        "remediation": "Those two angles make \\(85\\) together, and that is what the \\(180\\) loses."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r3-B",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Gave a right angle for the plank without using either given angle, as though anything leaning on a wall stands square to the ground.",
        "remediation": "The working is \\(180\\) take away \\(85\\), which is \\(95\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r3-D",
        "description": "Chose \\(100\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Rounded the \\(15\\) degrees down to \\(10\\) before adding, so \\(80\\) was taken from \\(180\\) instead of \\(85\\).",
        "remediation": "Keeping \\(15\\) as it is leaves \\(95\\) degrees."
      }
    ]
  },
  {
    "itemId": "r4",
    "order": 4,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a kolam dot grid, with the corner dot at the bottom left. Zoya's dot is at point Z. Arjun's dot is in the same row as Zoya's dot, \\(11\\) steps across from the corner dot. The first number says how far across and the second how far up. At which pair is Arjun's dot?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 404\" width=\"447\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 12; point Z is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 12; point Z is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"370\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"370\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"370\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"370\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"382\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,370 379,365 379,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-Z\" cx=\"146\" cy=\"202\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"139\" y=\"194\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">Z</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(11\\), \\(6\\))",
        "correct": true,
        "feedback": "Correct. Dots in one row share the up number, and Zoya's dot is \\(6\\) up, so Arjun's dot is at (\\(11\\), \\(6\\))."
      },
      {
        "text": "(\\(6\\), \\(11\\))",
        "correct": false,
        "feedback": "Chose (\\(6\\), \\(11\\)). Recorded the up number in front of the across number, so the \\(11\\) steps across were written as \\(11\\) steps up.",
        "misconceptionId": "G4-COORD:r4-B"
      },
      {
        "text": "(\\(11\\), \\(0\\))",
        "correct": false,
        "feedback": "Chose (\\(11\\), \\(0\\)). Used only the count given in words and put \\(0\\) for the up number, as though a dot with no stated up count must sit on the bottom line of the grid.",
        "misconceptionId": "G4-COORD:r4-C"
      },
      {
        "text": "(\\(7\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(7\\), \\(6\\)). Took Zoya's across number away from the \\(11\\) steps, as though the \\(11\\) steps had been counted on from Zoya's dot rather than from the corner dot.",
        "misconceptionId": "G4-COORD:r4-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing number of a point that lies in the same row as a given point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-COORD:r4-B",
        "description": "Chose (\\(6\\), \\(11\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Recorded the up number in front of the across number, so the \\(11\\) steps across were written as \\(11\\) steps up.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:r4-C",
        "description": "Chose (\\(11\\), \\(0\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Used only the count given in words and put \\(0\\) for the up number, as though a dot with no stated up count must sit on the bottom line of the grid.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:r4-D",
        "description": "Chose (\\(7\\), \\(6\\))",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Took Zoya's across number away from the \\(11\\) steps, as though the \\(11\\) steps had been counted on from Zoya's dot rather than from the corner dot.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "r5",
    "order": 5,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Aarav marks half of a window grille pattern on squared paper. His half has \\(9\\) marked points, and \\(4\\) of those points lie on the horizontal mirror line. The other half of the pattern is the mirror of his half in that line. How many marked points are in the whole pattern?",
    "options": [
      {
        "text": "The whole pattern has \\(13\\) marked points.",
        "correct": false,
        "feedback": "Chose \\(13\\) points. Carried only the \\(4\\) points on the mirror line across to the far half and added them to the \\(9\\), when it is the \\(5\\) points off the line that need a partner.",
        "misconceptionId": "G4-REFLECT:r5-A"
      },
      {
        "text": "The whole pattern has \\(14\\) marked points.",
        "correct": true,
        "feedback": "Correct. The \\(5\\) points off the line appear twice and the \\(4\\) on the line appear once, so \\(5\\) and \\(5\\) and \\(4\\) make \\(14\\) marked points."
      },
      {
        "text": "The whole pattern has \\(18\\) marked points.",
        "correct": false,
        "feedback": "Chose \\(18\\) points. Doubled the \\(9\\) marked points and so gave the \\(4\\) points on the mirror line a partner each, although a point on the line already serves both halves.",
        "misconceptionId": "G4-REFLECT:r5-C"
      },
      {
        "text": "The whole pattern has \\(22\\) marked points.",
        "correct": false,
        "feedback": "Chose \\(22\\) points. Doubled the \\(9\\) to get \\(18\\) and then added the \\(4\\) points on the mirror line once more, counting those four points three times over.",
        "misconceptionId": "G4-REFLECT:r5-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for completing a half pattern in a stated mirror line when some of its squares lie on that line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:r5-A",
        "description": "Chose The whole pattern has \\(13\\) marked points.",
        "rootCause": "Reflection or Translation Moved Wrongly — Carried only the \\(4\\) points on the mirror line across to the far half and added them to the \\(9\\), when it is the \\(5\\) points off the line that need a partner.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:r5-C",
        "description": "Chose The whole pattern has \\(18\\) marked points.",
        "rootCause": "Reflection or Translation Moved Wrongly — Doubled the \\(9\\) marked points and so gave the \\(4\\) points on the mirror line a partner each, although a point on the line already serves both halves.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:r5-D",
        "description": "Chose The whole pattern has \\(22\\) marked points.",
        "rootCause": "Reflection or Translation Moved Wrongly — Doubled the \\(9\\) to get \\(18\\) and then added the \\(4\\) points on the mirror line once more, counting those four points three times over.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "r6",
    "order": 6,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "On a village map grid that runs from \\(0\\) to \\(10\\) across and \\(0\\) to \\(12\\) up, a temple stands at the point T and a well at the point W, both shown in the picture. The first number says how far across and the second how far up. A long straight hedge lies along a grid line, and the temple and the well are reflections of each other in it. Which line is the hedge?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 391 404\" width=\"391\" height=\"404\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 10 and up from 0 to 12; point T at (4, 1); point W at (4, 9).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 10 and up from 0 to 12; point T at (4, 1); point W at (4, 9).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"370\" x2=\"314\" y2=\"370\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"342\" x2=\"314\" y2=\"342\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"314\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"314\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"314\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"314\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"314\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"314\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"314\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"314\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"370\" x2=\"326\" y2=\"370\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"332,370 323,365 323,375\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"380\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"330\" y=\"390\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"385\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"346\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"318\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"origin\" x=\"29\" y=\"385\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-T\" cx=\"146\" cy=\"342\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"334\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">T</text>\n<circle class=\"pt\" id=\"pt-W\" cx=\"146\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"153\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">W</text>\n</svg></div>",
    "options": [
      {
        "text": "The horizontal line \\(5\\) steps up",
        "correct": true,
        "feedback": "Correct. The temple and the well are \\(9 − 1 = 8\\) steps apart up the column, so the hedge lies half of \\(8\\), that is \\(4\\) steps, from each: \\(1 + 4 = 5\\) steps up."
      },
      {
        "text": "The horizontal line \\(4\\) steps up",
        "correct": false,
        "feedback": "Chose the horizontal line \\(4\\) steps up. Halved the gap of \\(8\\) to get \\(4\\) and used that as the line's own number, forgetting to count those \\(4\\) steps on from the temple's line at \\(1\\).",
        "misconceptionId": "G4-INCOMPLETE:r6-B"
      },
      {
        "text": "The vertical line \\(4\\) steps across",
        "correct": false,
        "feedback": "Chose the vertical line \\(4\\) steps across. Picked the line that runs through both the temple and the well, since both have the across number \\(4\\), but that line joins them instead of lying halfway between them.",
        "misconceptionId": "G4-COORD:r6-C"
      },
      {
        "text": "The horizontal line \\(10\\) steps up",
        "correct": false,
        "feedback": "Chose the horizontal line \\(10\\) steps up. Added the two up numbers, \\(1 + 9\\), instead of finding the line midway between them, which places the hedge above the well rather than between the two places.",
        "misconceptionId": "G4-COORD:r6-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the mirror line that lies halfway between a point and its reflection.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-INCOMPLETE:r6-B",
        "description": "Chose The horizontal line \\(4\\) steps up",
        "rootCause": "Multi-Step Process Abandoned (Missing Final Step) — Halved the gap of \\(8\\) to get \\(4\\) and used that as the line's own number, forgetting to count those \\(4\\) steps on from the temple's line at \\(1\\).",
        "remediation": "Write the steps as a short plan and tick each off; reread the question before giving the answer."
      },
      {
        "misconceptionId": "G4-COORD:r6-C",
        "description": "Chose The vertical line \\(4\\) steps across",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Picked the line that runs through both the temple and the well, since both have the across number \\(4\\), but that line joins them instead of lying halfway between them.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      },
      {
        "misconceptionId": "G4-COORD:r6-D",
        "description": "Chose The horizontal line \\(10\\) steps up",
        "rootCause": "Coordinates Read in the Wrong Order (Across and Up) — Added the two up numbers, \\(1 + 9\\), instead of finding the line midway between them, which places the hedge above the well rather than between the two places.",
        "remediation": "The first number is how far across, the second how far up: \"along the corridor, then up the stairs\"."
      }
    ]
  },
  {
    "itemId": "r7",
    "order": 7,
    "cluster": "C1",
    "clusterName": "Angle types and estimating",
    "question": "Kabir's book lies open on the desk, and the picture shows the angle at its spine. Measured from one cover across to the other, that angle is more than a right angle of \\(90\\) degrees, and it falls only a little short of a straight line of \\(180\\) degrees. Which estimate fits it best?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 278.454 140.861\" width=\"278.454\" height=\"140.861\" role=\"img\" aria-label=\"2 rays from one point, drawn in order round the point; no angle is marked.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>2 rays from one point, drawn in order round the point; no angle is marked.</title>\n<line class=\"ray\" x1=\"137.854\" y1=\"80.861\" x2=\"218.454\" y2=\"80.861\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n<line class=\"ray\" x1=\"137.854\" y1=\"80.861\" x2=\"60\" y2=\"60\" stroke=\"#1d2a3a\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>\n</svg></div>",
    "options": [
      {
        "text": "\\(95\\) degrees",
        "correct": false,
        "feedback": "Chose \\(95\\) degrees. Took the first clue alone and chose a size just over the right angle. An angle just over \\(90\\) degrees is nowhere near a straight line.",
        "misconceptionId": "G4-ANGLESIZE:r7-A"
      },
      {
        "text": "\\(130\\) degrees",
        "correct": false,
        "feedback": "Chose \\(130\\) degrees. Picked a size sitting between the two benchmarks rather than one pressed up against the straight line. \\(130\\) degrees is \\(50\\) degrees short of \\(180\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:r7-B"
      },
      {
        "text": "\\(45\\) degrees",
        "correct": false,
        "feedback": "Chose \\(45\\) degrees. Read \"a little short of a straight line\" as a little short of half a right angle and halved the \\(90\\) degrees. That size is below a right angle, which the question rules out.",
        "misconceptionId": "G4-ANGLELINE:r7-C"
      },
      {
        "text": "\\(165\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(165\\) degrees is past \\(90\\) degrees and only \\(15\\) degrees short of \\(180\\) degrees, so it is the one that is a little less than a straight line."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for choosing the best estimate of an angle shown in a picture by comparing it with a right angle and a straight line.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLESIZE:r7-A",
        "description": "Chose \\(95\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Took the first clue alone and chose a size just over the right angle.",
        "remediation": "An angle just over \\(90\\) degrees is nowhere near a straight line."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r7-B",
        "description": "Chose \\(130\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Picked a size sitting between the two benchmarks rather than one pressed up against the straight line.",
        "remediation": "\\(130\\) degrees is \\(50\\) degrees short of \\(180\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r7-C",
        "description": "Chose \\(45\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Read \"a little short of a straight line\" as a little short of half a right angle and halved the \\(90\\) degrees.",
        "remediation": "That size is below a right angle, which the question rules out."
      }
    ]
  },
  {
    "itemId": "r8",
    "order": 8,
    "cluster": "C4",
    "clusterName": "Rotational symmetry and regular polygons",
    "question": "Kavya prints the block capital letter N on a tile. Which statement about the letter N is true?",
    "options": [
      {
        "text": "The letter N fits onto itself after a quarter turn and has \\(1\\) line of symmetry.",
        "correct": false,
        "feedback": "Chose a quarter turn with \\(1\\) line of symmetry. Matched the two upright strokes after a quarter turn because they stand the same height, and counted the slanting stroke as a fold line; a quarter turn lays both uprights flat.",
        "misconceptionId": "G4-ROTSYM:r8-A"
      },
      {
        "text": "The letter N has \\(1\\) line of symmetry and does not fit onto itself after any turn smaller than a full turn.",
        "correct": false,
        "feedback": "Chose \\(1\\) line of symmetry with no turn. Counted the line down the middle of the N as a fold line; folding there lays the slanting stroke against an upright stroke, which it does not match.",
        "misconceptionId": "G4-SYMLINE:r8-B"
      },
      {
        "text": "The letter N fits onto itself after a half turn and has no line of symmetry.",
        "correct": true,
        "feedback": "Correct. A half turn carries the top of each upright stroke to the bottom of the other and the slanting stroke onto itself, while no fold lays one half of the N on the other."
      },
      {
        "text": "The letter N fits onto itself after a half turn and has \\(2\\) lines of symmetry.",
        "correct": false,
        "feedback": "Chose a half turn with \\(2\\) lines of symmetry. Counted a fold line down the middle of the N and another across it, taking the letter to match in both directions as the letter H does.",
        "misconceptionId": "G4-SYMLINE:r8-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for deciding whether a shape that fits onto itself after a turn also has a line of symmetry.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ROTSYM:r8-A",
        "description": "Chose The letter N fits onto itself after a quarter turn and has \\(1\\) line of symmetry.",
        "rootCause": "Order of Rotational Symmetry Miscounted — Matched the two upright strokes after a quarter turn because they stand the same height, and counted the slanting stroke as a fold line; a quarter turn lays both uprights flat.",
        "remediation": "Turn the shape and count the positions where it fits its outline in one full turn, counting the starting position once."
      },
      {
        "misconceptionId": "G4-SYMLINE:r8-B",
        "description": "Chose The letter N has \\(1\\) line of symmetry and does not fit onto itself after any turn smaller than a full turn.",
        "rootCause": "Lines of Symmetry Miscounted — Counted the line down the middle of the N as a fold line; folding there lays the slanting stroke against an upright stroke, which it does not match.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r8-D",
        "description": "Chose The letter N fits onto itself after a half turn and has \\(2\\) lines of symmetry.",
        "rootCause": "Lines of Symmetry Miscounted — Counted a fold line down the middle of the N and another across it, taking the letter to match in both directions as the letter H does.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "r9",
    "order": 9,
    "cluster": "C2",
    "clusterName": "Measuring angles and angles on a line",
    "question": "Meera lays a set square and a ruler on a straight line in her notebook, with both meeting the line at the same place and on the same side. A right angle measures \\(90\\) degrees. Her three angles lie together on the straight line and add up to \\(180\\) degrees. Taken in order from the line round to the ruler, the angle between the line and the set square is a right angle, the angle between the set square and the ruler is \\(25\\) degrees, and the angle between the ruler and the line is called \\(x\\). How big is that angle?",
    "options": [
      {
        "text": "\\(70\\) degrees",
        "correct": false,
        "feedback": "Chose \\(70\\) degrees. Used \\(20\\) degrees for the gap between the two tools instead of the \\(25\\) degrees given, so \\(110\\) came off the \\(180\\). With \\(25\\) the total taken off is \\(115\\), leaving \\(65\\) degrees.",
        "misconceptionId": "G4-ANGLELINE:r9-A"
      },
      {
        "text": "\\(90\\) degrees",
        "correct": false,
        "feedback": "Chose \\(90\\) degrees. Stopped after taking the set square's right angle off the line, so the \\(25\\) degree gap never entered the working. The ruler sits beyond the set square, which leaves \\(65\\) degrees.",
        "misconceptionId": "G4-ANGLESIZE:r9-B"
      },
      {
        "text": "\\(155\\) degrees",
        "correct": false,
        "feedback": "Chose \\(155\\) degrees. Took only the \\(25\\) degrees away from \\(180\\) degrees and left the right angle standing. Both the \\(90\\) and the \\(25\\) lie on the line, so \\(115\\) comes off the \\(180\\).",
        "misconceptionId": "G4-ANGLELINE:r9-C"
      },
      {
        "text": "\\(65\\) degrees",
        "correct": true,
        "feedback": "Correct. \\(90\\) and \\(25\\) make \\(115\\), and \\(180\\) take away \\(115\\) leaves \\(65\\) degrees."
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the third angle on a straight line when one of the other two is a right angle.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-ANGLELINE:r9-A",
        "description": "Chose \\(70\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Used \\(20\\) degrees for the gap between the two tools instead of the \\(25\\) degrees given, so \\(110\\) came off the \\(180\\).",
        "remediation": "With \\(25\\) the total taken off is \\(115\\), leaving \\(65\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLESIZE:r9-B",
        "description": "Chose \\(90\\) degrees",
        "rootCause": "Angle Size Misjudged (Acute, Right or Obtuse) — Stopped after taking the set square's right angle off the line, so the \\(25\\) degree gap never entered the working.",
        "remediation": "The ruler sits beyond the set square, which leaves \\(65\\) degrees."
      },
      {
        "misconceptionId": "G4-ANGLELINE:r9-C",
        "description": "Chose \\(155\\) degrees",
        "rootCause": "Angles on a Straight Line Not Totalled to 180 Degrees — Took only the \\(25\\) degrees away from \\(180\\) degrees and left the right angle standing.",
        "remediation": "Both the \\(90\\) and the \\(25\\) lie on the line, so \\(115\\) comes off the \\(180\\)."
      }
    ]
  },
  {
    "itemId": "r10",
    "order": 10,
    "cluster": "C5",
    "clusterName": "Coordinates",
    "question": "The picture shows a park map on a grid, with the gate corner at the bottom left. The bird bath is at point W. The slide stands in the same column as the bird bath, \\(8\\) steps up from the gate corner. The first number says how far across and the second how far up. Which pair names the slide?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 335 348\" width=\"335\" height=\"348\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 8 and up from 0 to 10; point W is plotted at a grid point, for its coordinates to be read from the picture.\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 8 and up from 0 to 10; point W is plotted at a grid point, for its coordinates to be read from the picture.</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"314\" x2=\"258\" y2=\"314\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"286\" x2=\"258\" y2=\"286\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"258\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"258\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"258\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"258\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"258\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"258\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"258\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"258\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"314\" x2=\"270\" y2=\"314\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"276,314 267,309 267,319\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"324\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"274\" y=\"334\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"329\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"290\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"262\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"origin\" x=\"29\" y=\"329\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-W\" cx=\"118\" cy=\"258\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"125\" y=\"276\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">W</text>\n</svg></div>",
    "options": [
      {
        "text": "(\\(8\\), \\(3\\))",
        "correct": false,
        "feedback": "Chose (\\(8\\), \\(3\\)). Put the \\(8\\) steps up at the front of the pair, so the slide's across and up numbers changed places.",
        "misconceptionId": "G4-REFLECT:r10-A"
      },
      {
        "text": "(\\(3\\), \\(10\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(10\\)). Counted the \\(8\\) steps up starting at the bird bath instead of at the gate corner, giving \\(2 + 8 = 10\\) up.",
        "misconceptionId": "G4-WRONGOP:r10-B"
      },
      {
        "text": "(\\(3\\), \\(8\\))",
        "correct": true,
        "feedback": "Correct. Points in one column share the across number, and the bird bath is \\(3\\) across, so the slide is at (\\(3\\), \\(8\\))."
      },
      {
        "text": "(\\(3\\), \\(6\\))",
        "correct": false,
        "feedback": "Chose (\\(3\\), \\(6\\)). Took the bird bath's own up number off the \\(8\\) steps, \\(8 − 2 = 6\\), instead of using \\(8\\) as the slide's up number.",
        "misconceptionId": "G4-REFLECT:r10-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for finding the missing number of a point that lies in the same column as a given point.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-REFLECT:r10-A",
        "description": "Chose (\\(8\\), \\(3\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Put the \\(8\\) steps up at the front of the pair, so the slide's across and up numbers changed places.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-WRONGOP:r10-B",
        "description": "Chose (\\(3\\), \\(10\\))",
        "rootCause": "Wrong Operation Substituted — Counted the \\(8\\) steps up starting at the bird bath instead of at the gate corner, giving \\(2 + 8 = 10\\) up.",
        "remediation": "Say in words what the question asks before calculating, and check the answer makes sense."
      },
      {
        "misconceptionId": "G4-REFLECT:r10-D",
        "description": "Chose (\\(3\\), \\(6\\))",
        "rootCause": "Reflection or Translation Moved Wrongly — Took the bird bath's own up number off the \\(8\\) steps, \\(8 − 2 = 6\\), instead of using \\(8\\) as the slide's up number.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      }
    ]
  },
  {
    "itemId": "r11",
    "order": 11,
    "cluster": "C3",
    "clusterName": "Line symmetry",
    "question": "Zoya makes a paper-cut Diwali decoration. She folds a square sheet in half the same way one or more times, cuts \\(3\\) small shapes out of the middle of the folded sheet, away from every fold, and opens the sheet flat. The opened sheet has \\(12\\) holes in it. How many times did she fold the sheet?",
    "options": [
      {
        "text": "Zoya folded the sheet \\(4\\) times.",
        "correct": false,
        "feedback": "Chose \\(4\\) times. Worked out that there were \\(4\\) layers and then reported the layers as the folds, although the first fold already gives two layers.",
        "misconceptionId": "G4-SYMLINE:r11-A"
      },
      {
        "text": "Zoya folded the sheet \\(2\\) times.",
        "correct": true,
        "feedback": "Correct. \\(3\\) shapes left \\(12\\) holes, so each shape passed through \\(4\\) layers, and folding a sheet in half twice is what makes \\(4\\) layers."
      },
      {
        "text": "Zoya folded the sheet \\(3\\) times.",
        "correct": false,
        "feedback": "Chose \\(3\\) times. Read the \\(3\\) cut shapes as the number of folds, as though every shape had come from a fold of its own.",
        "misconceptionId": "G4-SYMLINE:r11-C"
      },
      {
        "text": "Zoya folded the sheet \\(1\\) time.",
        "correct": false,
        "feedback": "Chose \\(1\\) time. Settled on a single fold because one fold already puts a second layer under the cut, without checking that \\(3\\) shapes through \\(2\\) layers leave only \\(6\\) holes.",
        "misconceptionId": "G4-SYMLINE:r11-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for working back from the holes in an opened paper to what was cut from the folded paper.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-SYMLINE:r11-A",
        "description": "Chose Zoya folded the sheet \\(4\\) times.",
        "rootCause": "Lines of Symmetry Miscounted — Worked out that there were \\(4\\) layers and then reported the layers as the folds, although the first fold already gives two layers.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r11-C",
        "description": "Chose Zoya folded the sheet \\(3\\) times.",
        "rootCause": "Lines of Symmetry Miscounted — Read the \\(3\\) cut shapes as the number of folds, as though every shape had come from a fold of its own.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      },
      {
        "misconceptionId": "G4-SYMLINE:r11-D",
        "description": "Chose Zoya folded the sheet \\(1\\) time.",
        "rootCause": "Lines of Symmetry Miscounted — Settled on a single fold because one fold already puts a second layer under the cut, without checking that \\(3\\) shapes through \\(2\\) layers leave only \\(6\\) holes.",
        "remediation": "Test every possible fold (down, across and corner to corner): a line of symmetry folds the shape onto itself exactly."
      }
    ]
  },
  {
    "itemId": "r12",
    "order": 12,
    "cluster": "C6",
    "clusterName": "Reflection and translation",
    "question": "A dancer starts at the point D and must finish at the point E, both shown in the picture on a studio floor grid that runs from \\(0\\) to \\(12\\) across and \\(0\\) to \\(8\\) up. The first number says how far across and the second how far up. She crosses the floor in one straight slide to the left. How many steps is her slide?<div class=\"mb-diagram\" style=\"margin:14px 0;\"><svg style=\"max-width:100%;height:auto\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 447 292\" width=\"447\" height=\"292\" role=\"img\" aria-label=\"A coordinate grid with across from 0 to 12 and up from 0 to 8; point D at (11, 5); point E at (2, 5).\" font-family=\"Helvetica, Arial, sans-serif\">\n<title>A coordinate grid with across from 0 to 12 and up from 0 to 8; point D at (11, 5); point E at (2, 5).</title>\n<line class=\"gx\" x1=\"34\" y1=\"34\" x2=\"34\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"62\" y1=\"34\" x2=\"62\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"90\" y1=\"34\" x2=\"90\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"118\" y1=\"34\" x2=\"118\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"146\" y1=\"34\" x2=\"146\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"174\" y1=\"34\" x2=\"174\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"202\" y1=\"34\" x2=\"202\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"230\" y1=\"34\" x2=\"230\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"258\" y1=\"34\" x2=\"258\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"286\" y1=\"34\" x2=\"286\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"314\" y1=\"34\" x2=\"314\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"342\" y1=\"34\" x2=\"342\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gx\" x1=\"370\" y1=\"34\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"258\" x2=\"370\" y2=\"258\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"230\" x2=\"370\" y2=\"230\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"202\" x2=\"370\" y2=\"202\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"174\" x2=\"370\" y2=\"174\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"146\" x2=\"370\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"118\" x2=\"370\" y2=\"118\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"90\" x2=\"370\" y2=\"90\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"62\" x2=\"370\" y2=\"62\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"gy\" x1=\"34\" y1=\"34\" x2=\"370\" y2=\"34\" stroke=\"#d1d5db\" stroke-width=\"1\"/>\n<line class=\"axis-x\" x1=\"24\" y1=\"258\" x2=\"382\" y2=\"258\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"388,258 379,253 379,263\" fill=\"#111827\"/>\n<line class=\"axis-y\" x1=\"34\" y1=\"268\" x2=\"34\" y2=\"22\" stroke=\"#111827\" stroke-width=\"2\"/>\n<polygon points=\"34,16 29,25 39,25\" fill=\"#111827\"/>\n<text class=\"axis-name\" x=\"386\" y=\"278\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">across</text>\n<text class=\"axis-name\" x=\"44\" y=\"22\" font-size=\"16\" font-style=\"italic\" fill=\"#1f2937\">up</text>\n<text class=\"xt\" x=\"62\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"xt\" x=\"90\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"xt\" x=\"118\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"xt\" x=\"146\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"xt\" x=\"174\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"xt\" x=\"202\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"xt\" x=\"230\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"xt\" x=\"258\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"xt\" x=\"286\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">9</text>\n<text class=\"xt\" x=\"314\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">10</text>\n<text class=\"xt\" x=\"342\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">11</text>\n<text class=\"xt\" x=\"370\" y=\"273\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">12</text>\n<text class=\"yt\" x=\"29\" y=\"234\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">1</text>\n<text class=\"yt\" x=\"29\" y=\"206\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">2</text>\n<text class=\"yt\" x=\"29\" y=\"178\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">3</text>\n<text class=\"yt\" x=\"29\" y=\"150\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">4</text>\n<text class=\"yt\" x=\"29\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">5</text>\n<text class=\"yt\" x=\"29\" y=\"94\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">6</text>\n<text class=\"yt\" x=\"29\" y=\"66\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">7</text>\n<text class=\"yt\" x=\"29\" y=\"38\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">8</text>\n<text class=\"origin\" x=\"29\" y=\"273\" text-anchor=\"end\" font-size=\"11\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">0</text>\n<circle class=\"pt\" id=\"pt-D\" cx=\"342\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"349\" y=\"110\" text-anchor=\"start\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">D</text>\n<circle class=\"pt\" id=\"pt-E\" cx=\"90\" cy=\"118\" r=\"4.5\" fill=\"#1f2937\"/>\n<text class=\"pt-label\" x=\"83\" y=\"110\" text-anchor=\"end\" font-size=\"16\" font-weight=\"bold\" fill=\"#1f2937\" paint-order=\"stroke\" stroke=\"white\" stroke-width=\"3\">E</text>\n</svg></div>",
    "options": [
      {
        "text": "\\(9\\) steps to the left",
        "correct": true,
        "feedback": "Correct. D and E lie on the same row, and the across number falls from \\(11\\) to \\(2\\), so the slide is \\(11 − 2 = 9\\) steps to the left."
      },
      {
        "text": "\\(8\\) steps to the left",
        "correct": false,
        "feedback": "Chose \\(8\\) steps to the left. Counted the grid line the dancer begins on as the first step of the slide, so the count finished one line before E.",
        "misconceptionId": "G4-GRIDCOUNT:r12-B"
      },
      {
        "text": "\\(11\\) steps to the left",
        "correct": false,
        "feedback": "Chose \\(11\\) steps to the left. Used the dancer's own across number \\(11\\) as the length of the slide, which would carry her past E and off the left-hand edge of the floor.",
        "misconceptionId": "G4-REFLECT:r12-C"
      },
      {
        "text": "\\(5\\) steps to the left",
        "correct": false,
        "feedback": "Chose \\(5\\) steps to the left. Read the up number \\(5\\) that both places share as the number of steps, but that number tells how far up the row is, not how long the slide across it must be.",
        "misconceptionId": "G4-REFLECT:r12-D"
      }
    ],
    "backward": "Earlier in this chapter the same skill was used for naming the single slide that takes one point to another along the same row.",
    "forward": "",
    "misconceptions": [
      {
        "misconceptionId": "G4-GRIDCOUNT:r12-B",
        "description": "Chose \\(8\\) steps to the left",
        "rootCause": "Grid Lines Counted Instead of Steps — Counted the grid line the dancer begins on as the first step of the slide, so the count finished one line before E.",
        "remediation": "Count the gaps (steps) between grid lines, not the lines themselves; the line you start on is step 0."
      },
      {
        "misconceptionId": "G4-REFLECT:r12-C",
        "description": "Chose \\(11\\) steps to the left",
        "rootCause": "Reflection or Translation Moved Wrongly — Used the dancer's own across number \\(11\\) as the length of the slide, which would carry her past E and off the left-hand edge of the floor.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
      },
      {
        "misconceptionId": "G4-REFLECT:r12-D",
        "description": "Chose \\(5\\) steps to the left",
        "rootCause": "Reflection or Translation Moved Wrongly — Read the up number \\(5\\) that both places share as the number of steps, but that number tells how far up the row is, not how long the slide across it must be.",
        "remediation": "A reflection lands as far on the other side of the mirror line as the point started; a slide moves every point the same steps across and up."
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
  title: "Angles, Symmetry and Position — Advanced Core",
  subtitle: "Grade 4 · Level 2 · Advanced Core",
  description: "Angle types and estimating, measuring angles and angles on a line, line symmetry, rotational symmetry and regular polygons, coordinates, and reflection and translation — warm-up, diagnostic, and spaced recheck for advanced core.",
  clusterNames: CLUSTER_NAMES,
  gateReviewHTML: "<p><strong>Warm-up done.</strong> This level goes one step further than Level 1: the same six topics, with questions that take two steps instead of one, such as a missing angle, a count of lines of symmetry, or the place a point lands after a reflection. It is untimed. Write your working on paper before you choose. Many questions have a picture to look at, and the rest are described in words. Angles are written in degrees, for example 65 degrees, and a position on a grid is written as a pair such as (3, 4): the first number says how far across and the second how far up.</p><p>You will meet all six topics, mixed together. Take your time.</p>",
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
